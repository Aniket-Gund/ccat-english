// Optional GitHub Secret Gist sync for ccat-eng-1 progress.
// Keeps data.js, more.js, and the app UI untouched; stores credentials only in this browser.
(function () {
  "use strict";

  const K = "ccat-eng-1";
  const MK = "ccat-eng-1-sync";
  const RELOAD_FLAG = "ccat-eng-1-sync-reloaded";
  const GIST_FILE = "ccat-eng-1.json";
  const DEBOUNCE_MS = 2000;
  const SYNC_MAPS = ["done", "a", "miss", "test"];
  const RELOAD_COOLDOWN_MS = 10000;
  const API_HEADERS = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };

  const origGet = Storage.prototype.getItem;
  const origSet = Storage.prototype.setItem;

  function safeParse(str, fallback) {
    if (typeof str !== "string" || !str) return fallback;
    try {
      const v = JSON.parse(str);
      return v && typeof v === "object" && !Array.isArray(v) ? v : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function emptyState() {
    return { day: 0, done: {}, a: {}, miss: {}, test: {} };
  }

  function isPlainObj(v) {
    return Boolean(v && typeof v === "object" && !Array.isArray(v));
  }

  function cloneVal(v) {
    if (v === undefined) return undefined;
    try { return JSON.parse(JSON.stringify(v)); } catch (_) { return v; }
  }

  function extractSyncState(obj) {
    const src = isPlainObj(obj) ? obj : {};
    const out = emptyState();
    if (typeof src.day === "number" && Number.isFinite(src.day) && src.day >= 0) {
      out.day = Math.floor(src.day);
    }
    for (const m of SYNC_MAPS) {
      if (isPlainObj(src[m])) out[m] = cloneVal(src[m]);
    }
    return out;
  }

  function extractGistId(input) {
    const raw = String(input || "").trim();
    if (!raw) return "";
    const urlMatch = raw.match(/gist\.github\.com\/(?:[^/\s?#]+\/)?([0-9a-f]{8,})/i);
    if (urlMatch) return urlMatch[1];
    const idMatch = raw.match(/^([0-9a-f]{8,})$/i);
    return idMatch ? idMatch[1] : "";
  }

  function seedFieldTs(state, existingTs, now) {
    const ts = Object.assign({}, isPlainObj(existingTs) ? existingTs : {});
    if (state.day > 0 && !ts.day) ts.day = now;
    for (const m of SYNC_MAPS) {
      const map = state[m] || {};
      for (const k of Object.keys(map)) {
        const p = m + "." + k;
        if (!ts[p]) ts[p] = now;
      }
    }
    return ts;
  }

  function diffAndStamp(prevState, nextState, fieldTs, now) {
    const ts = Object.assign({}, isPlainObj(fieldTs) ? fieldTs : {});
    let changed = false;
    if ((prevState.day || 0) !== (nextState.day || 0)) {
      ts.day = now;
      changed = true;
    }
    for (const m of SYNC_MAPS) {
      const prevMap = prevState[m] || {};
      const nextMap = nextState[m] || {};
      const keys = new Set(Object.keys(prevMap).concat(Object.keys(nextMap)));
      for (const k of keys) {
        const hasP = Object.prototype.hasOwnProperty.call(prevMap, k);
        const hasN = Object.prototype.hasOwnProperty.call(nextMap, k);
        if (hasP !== hasN || JSON.stringify(prevMap[k]) !== JSON.stringify(nextMap[k])) {
          ts[m + "." + k] = now;
          changed = true;
        }
      }
    }
    return { changed, fieldTs: ts };
  }

  function mergeStates(localState, localTs, remoteState, remoteTs) {
    const lTsMap = isPlainObj(localTs) ? localTs : {};
    const rTsMap = isPlainObj(remoteTs) ? remoteTs : {};
    const merged = emptyState();
    const outTs = {};
    let localChanged = false;
    let remoteChanged = false;

    const lDayTs = Number(lTsMap.day || 0);
    const rDayTs = Number(rTsMap.day || 0);
    if (rDayTs > lDayTs) {
      merged.day = remoteState.day || 0;
      outTs.day = rDayTs;
    } else if (lDayTs > rDayTs) {
      merged.day = localState.day || 0;
      outTs.day = lDayTs;
    } else {
      merged.day = localState.day || remoteState.day || 0;
      if (lDayTs > 0) outTs.day = lDayTs;
    }
    if (merged.day !== (localState.day || 0)) localChanged = true;
    if (merged.day !== (remoteState.day || 0)) remoteChanged = true;

    for (const m of SYNC_MAPS) {
      const lMap = localState[m] || {};
      const rMap = remoteState[m] || {};
      const keys = new Set(Object.keys(lMap).concat(Object.keys(rMap)));
      for (const prefix of [lTsMap, rTsMap]) {
        for (const p of Object.keys(prefix)) {
          if (p.startsWith(m + ".")) keys.add(p.slice(m.length + 1));
        }
      }
      for (const k of keys) {
        const p = m + "." + k;
        const lTs = Number(lTsMap[p] || 0);
        const rTs = Number(rTsMap[p] || 0);
        const hasL = Object.prototype.hasOwnProperty.call(lMap, k);
        const hasR = Object.prototype.hasOwnProperty.call(rMap, k);
        let winHas = false;
        let winVal;
        let winTs = 0;

        if (rTs > lTs) {
          winHas = hasR;
          winVal = rMap[k];
          winTs = rTs;
        } else if (lTs > rTs) {
          winHas = hasL;
          winVal = lMap[k];
          winTs = lTs;
        } else {
          if (hasL) {
            winHas = true;
            winVal = lMap[k];
          } else if (hasR) {
            winHas = true;
            winVal = rMap[k];
          }
          winTs = lTs;
        }

        if (winHas) merged[m][k] = cloneVal(winVal);
        if (winTs > 0) outTs[p] = winTs;

        if (winHas !== hasL || (winHas && JSON.stringify(winVal) !== JSON.stringify(lMap[k]))) {
          localChanged = true;
        }
        if (winHas !== hasR || (winHas && JSON.stringify(winVal) !== JSON.stringify(rMap[k]))) {
          remoteChanged = true;
        }
      }
    }

    return { state: merged, fieldTs: outTs, localChanged, remoteChanged };
  }

  function parseRemotePayload(rawText) {
    if (!rawText || !rawText.trim()) return { state: emptyState(), fieldTs: {}, empty: true };
    const parsed = safeParse(rawText, null);
    if (!parsed || Object.keys(parsed).length === 0) {
      return { state: emptyState(), fieldTs: {}, empty: true };
    }
    if (parsed.v === 1 && isPlainObj(parsed.state)) {
      return {
        state: extractSyncState(parsed.state),
        fieldTs: isPlainObj(parsed.fieldTs) ? parsed.fieldTs : {},
        empty: false
      };
    }
    // Legacy raw state format fallback.
    return { state: extractSyncState(parsed), fieldTs: {}, empty: false };
  }

  function loadMeta() {
    const raw = safeParse(origGet.call(localStorage, MK), {});
    return {
      gistId: typeof raw.gistId === "string" ? raw.gistId : "",
      token: typeof raw.token === "string" ? raw.token : "",
      lastSyncAt: Number(raw.lastSyncAt || 0),
      dirty: Boolean(raw.dirty),
      fieldTs: isPlainObj(raw.fieldTs) ? raw.fieldTs : {}
    };
  }

  function saveMeta(meta) {
    try { origSet.call(localStorage, MK, JSON.stringify(meta)); } catch (_) {}
  }

  function readLocalFull() {
    return safeParse(origGet.call(localStorage, K), {});
  }

  function writeLocalMerged(syncState) {
    const full = readLocalFull();
    full.day = syncState.day || 0;
    for (const m of SYNC_MAPS) full[m] = syncState[m] || {};
    try { origSet.call(localStorage, K, JSON.stringify(full)); } catch (_) {}
  }

  function isConfigured(meta) {
    return Boolean(meta.gistId && meta.token);
  }

  function hasAnyData(st) {
    if (st.day > 0) return true;
    return SYNC_MAPS.some(m => Object.keys(st[m] || {}).length > 0);
  }

  let meta = loadMeta();
  let inMemoryState = extractSyncState(readLocalFull());
  let overlayState = cloneVal(inMemoryState);
  let pushTimer = 0;
  let syncing = false;
  let writeEpoch = 0;
  let needsReload = false;
  let userInteracted = false;
  let lastStatus = isConfigured(meta) ? (meta.dirty ? "offline" : "ready") : "off";
  let lastError = "";
  let statusNode = null;

  function fmtTime(ms) {
    try {
      return new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      return "";
    }
  }

  function ensureStatusNode() {
    if (statusNode && statusNode.isConnected) return statusNode;
    const footerPs = document.querySelectorAll("footer p");
    if (!footerPs.length) return null;
    statusNode = footerPs[footerPs.length - 1];
    return statusNode;
  }

  function addLink(parent, label, action) {
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = label;
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (action === "setup") setup();
      else if (action === "now") syncNow();
      else if (action === "reload") location.reload();
    });
    parent.appendChild(a);
  }

  function renderStatus() {
    const el = ensureStatusNode();
    if (!el) return;
    while (el.firstChild) el.removeChild(el.firstChild);

    if (!isConfigured(meta)) {
      el.appendChild(document.createTextNode("Progress is saved only in this browser. "));
      addLink(el, "Enable cloud sync", "setup");
      return;
    }

    if (needsReload) {
      el.appendChild(document.createTextNode("Newer progress synced from another device. "));
      addLink(el, "Reload to apply", "reload");
      el.appendChild(document.createTextNode(" · "));
      addLink(el, "Sync settings", "setup");
      return;
    }

    let msg = "";
    let showRetry = false;
    if (lastStatus === "syncing") {
      msg = "Syncing with your private GitHub Gist… ";
    } else if (lastStatus === "pending") {
      msg = "Saving changes to your private GitHub Gist… ";
      showRetry = true;
    } else if (lastStatus === "error") {
      msg = "Sync paused" + (lastError ? " (" + lastError + ")" : "") + ". Progress stays safe in this browser. ";
      showRetry = true;
    } else if (lastStatus === "offline" || meta.dirty) {
      msg = "Saved offline — will sync when online. ";
      showRetry = true;
    } else if (meta.lastSyncAt > 0) {
      msg = "Synced to your private GitHub Gist at " + fmtTime(meta.lastSyncAt) + ". ";
      showRetry = true;
    } else {
      msg = "Connected to your private GitHub Gist. ";
      showRetry = true;
    }

    el.appendChild(document.createTextNode(msg));
    if (showRetry) {
      addLink(el, lastStatus === "offline" || lastStatus === "error" ? "Retry" : "Sync now", "now");
      el.appendChild(document.createTextNode(" · "));
    }
    addLink(el, "Sync settings", "setup");
  }

  function setStatus(st, err) {
    lastStatus = st;
    lastError = err || "";
    renderStatus();
  }

  function canAutoReload() {
    if (userInteracted) return false;
    if (document.getElementById("clock")) return false;
    try {
      const last = Number(sessionStorage.getItem(RELOAD_FLAG) || 0);
      if (last > 0 && Date.now() - last < RELOAD_COOLDOWN_MS) return false;
    } catch (_) {
      return false;
    }
    return true;
  }

  function maybeReloadForRemote() {
    if (canAutoReload()) {
      try { sessionStorage.setItem(RELOAD_FLAG, String(Date.now())); } catch (_) {}
      location.reload();
      return;
    }
    needsReload = true;
    renderStatus();
  }

  function authHeaders(cfg) {
    return Object.assign({}, API_HEADERS, { Authorization: "Bearer " + cfg.token });
  }

  async function fetchRemote(cfg) {
    const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(cfg.gistId), {
      method: "GET",
      headers: authHeaders(cfg),
      cache: "no-store"
    });
    if (!res.ok) {
      const err = new Error(
        res.status === 401 ? "token invalid or expired" :
        res.status === 403 ? "permission denied" :
        res.status === 404 ? "Gist not found" :
        "HTTP " + res.status
      );
      err.status = res.status;
      throw err;
    }
    const data = await res.json();
    const file = data && data.files && data.files[GIST_FILE];
    if (!file) return { state: emptyState(), fieldTs: {}, empty: true };
    let content = file.content;
    if (file.truncated && file.raw_url) {
      const rawRes = await fetch(file.raw_url, { cache: "no-store" });
      if (!rawRes.ok) throw new Error("failed to read large Gist file");
      content = await rawRes.text();
    }
    return parseRemotePayload(content);
  }

  async function pushRemote(cfg, state, fieldTs, opts) {
    const body = JSON.stringify({
      files: {
        [GIST_FILE]: {
          content: JSON.stringify({ v: 1, updatedAt: Date.now(), state, fieldTs })
        }
      }
    });
    const useKeepalive = Boolean(opts && opts.keepalive && body.length < 60000);
    const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(cfg.gistId), {
      method: "PATCH",
      headers: Object.assign({}, authHeaders(cfg), { "Content-Type": "application/json" }),
      body,
      keepalive: useKeepalive
    });
    if (!res.ok) {
      const err = new Error(
        res.status === 401 ? "token invalid or expired" :
        res.status === 403 ? "need Gists read & write" :
        res.status === 404 ? "Gist not found" :
        "HTTP " + res.status
      );
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  async function syncNow(opts) {
    const cfg = meta;
    if (!isConfigured(cfg) || syncing) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setStatus("offline");
      return;
    }
    if (pushTimer) { clearTimeout(pushTimer); pushTimer = 0; }

    syncing = true;
    const allowReload = !(opts && opts.noReload);
    const epochAtStart = writeEpoch;
    let shouldRepush = false;
    setStatus("syncing");
    try {
      const remote = await fetchRemote(cfg);
      const localStored = extractSyncState(readLocalFull());
      const now = Date.now();
      const lTs = Object.keys(meta.fieldTs).length ? meta.fieldTs : seedFieldTs(localStored, {}, now);
      const rTs = remote.empty ? {} : (Object.keys(remote.fieldTs).length ? remote.fieldTs : seedFieldTs(remote.state, {}, 1));
      const merged = mergeStates(localStored, lTs, remote.state, rTs);

      meta.fieldTs = merged.fieldTs;
      overlayState = cloneVal(merged.state);
      const inMemDiff = mergeStates(inMemoryState, lTs, merged.state, merged.fieldTs).localChanged;
      if (merged.localChanged) writeLocalMerged(merged.state);

      if (merged.remoteChanged || remote.empty) {
        await pushRemote(cfg, merged.state, merged.fieldTs, opts);
      }

      if (writeEpoch === epochAtStart) {
        meta.dirty = false;
      } else {
        meta.dirty = true;
        shouldRepush = true;
      }
      meta.lastSyncAt = Date.now();
      saveMeta(meta);

      if (inMemDiff && allowReload) {
        maybeReloadForRemote();
      } else if (inMemDiff) {
        needsReload = true;
        setStatus(shouldRepush ? "pending" : "ready");
      } else {
        needsReload = false;
        inMemoryState = cloneVal(merged.state);
        setStatus(shouldRepush ? "pending" : "ready");
      }
    } catch (err) {
      const offline = (typeof navigator !== "undefined" && navigator.onLine === false) || err.name === "TypeError";
      if (offline) setStatus("offline");
      else setStatus("error", err && err.message ? err.message : "sync error");
      saveMeta(meta);
    } finally {
      syncing = false;
      if (shouldRepush && isConfigured(meta)) schedulePush();
    }
  }

  function schedulePush() {
    if (!isConfigured(meta)) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = 0;
      syncNow({ noReload: userInteracted });
    }, DEBOUNCE_MS);
  }

  function handleLocalWrite(rawVal) {
    const nextFull = safeParse(rawVal, null);
    if (!nextFull) return;
    const nextState = extractSyncState(nextFull);
    const now = Date.now();
    const diff = diffAndStamp(inMemoryState, nextState, meta.fieldTs, now);
    if (!diff.changed) {
      if (needsReload) writeLocalMerged(overlayState);
      return;
    }

    const deltaMerged = mergeStates(overlayState, meta.fieldTs, nextState, diff.fieldTs);
    inMemoryState = nextState;
    overlayState = cloneVal(deltaMerged.state);
    meta.fieldTs = deltaMerged.fieldTs;
    meta.dirty = true;
    writeEpoch += 1;
    saveMeta(meta);

    if (needsReload) writeLocalMerged(overlayState);

    if (isConfigured(meta)) {
      setStatus(typeof navigator !== "undefined" && navigator.onLine === false ? "offline" : "pending");
      schedulePush();
    }
  }

  async function setup() {
    const curGist = meta.gistId || "";
    const gistPrompt = window.prompt(
      "Paste your Secret GitHub Gist ID or full Gist URL.\n(Leave empty to keep current; type CLEAR to disconnect sync.)",
      curGist
    );
    if (gistPrompt === null) return;
    const trimmed = gistPrompt.trim();
    if (trimmed.toUpperCase() === "CLEAR") {
      if (pushTimer) { clearTimeout(pushTimer); pushTimer = 0; }
      meta = { gistId: "", token: "", lastSyncAt: 0, dirty: false, fieldTs: {} };
      saveMeta(meta);
      needsReload = false;
      setStatus("off");
      return;
    }
    const gistId = extractGistId(trimmed || curGist);
    if (!gistId) {
      window.alert("Could not find a valid GitHub Gist ID. Copy the ID or full URL from gist.github.com and try again.");
      return;
    }

    const tokenPrompt = window.prompt(
      meta.token
        ? "Paste your GitHub fine-grained token (Gists: Read and write).\n(Leave blank to keep your saved token.)"
        : "Paste your GitHub fine-grained token (Account permissions → Gists: Read and write, No repositories).",
      ""
    );
    if (tokenPrompt === null) return;
    const token = tokenPrompt.trim() || meta.token;
    if (!token) {
      window.alert("A GitHub token with Gists read & write permission is required.");
      return;
    }

    const nextCfg = { gistId, token };
    setStatus("syncing");
    try {
      await fetchRemote(nextCfg);
    } catch (err) {
      setStatus(isConfigured(meta) ? "error" : "off", err && err.message ? err.message : "check credentials");
      window.alert("Could not connect to that Gist: " + (err && err.message ? err.message : "network error") + ".");
      return;
    }

    const localStored = extractSyncState(readLocalFull());
    meta = {
      gistId,
      token,
      lastSyncAt: 0,
      dirty: hasAnyData(localStored),
      fieldTs: seedFieldTs(localStored, meta.fieldTs, Date.now())
    };
    saveMeta(meta);
    // Allow immediate reload if remote already holds newer progress on initial link.
    userInteracted = false;
    await syncNow();
  }

  // Intercept only localStorage writes to ccat-eng-1; leave all other keys alone.
  Storage.prototype.setItem = function (key, value) {
    origSet.call(this, key, value);
    if (this === localStorage && key === K) handleLocalWrite(String(value));
  };

  function markInteracted(ev) {
    const t = ev.target;
    if (t && typeof t.closest === "function" && t.closest("footer")) return;
    userInteracted = true;
  }

  document.addEventListener("pointerdown", markInteracted, { capture: true, passive: true });
  document.addEventListener("keydown", markInteracted, { capture: true, passive: true });

  window.addEventListener("online", function () {
    if (isConfigured(meta)) syncNow({ noReload: userInteracted });
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      if (isConfigured(meta) && meta.dirty) {
        if (pushTimer) { clearTimeout(pushTimer); pushTimer = 0; }
        syncNow({ keepalive: true, noReload: true });
      }
    } else if (document.visibilityState === "visible" && isConfigured(meta)) {
      syncNow({ noReload: userInteracted });
    }
  });

  window.addEventListener("pagehide", function () {
    if (isConfigured(meta) && meta.dirty) {
      if (pushTimer) { clearTimeout(pushTimer); pushTimer = 0; }
      syncNow({ keepalive: true, noReload: true });
    }
  });

  window.addEventListener("DOMContentLoaded", function () {
    renderStatus();
    if (isConfigured(meta)) syncNow();
  });

  if (document.readyState !== "loading") {
    renderStatus();
    if (isConfigured(meta)) syncNow();
  }

  window.CCATSync = {
    setup,
    syncNow,
    status: function () { return { configured: isConfigured(meta), lastStatus, dirty: meta.dirty, lastSyncAt: meta.lastSyncAt, needsReload }; },
    _merge: mergeStates,
    _diff: diffAndStamp,
    _parseGistId: extractGistId,
    _parseRemote: parseRemotePayload,
    _extract: extractSyncState
  };
})();
