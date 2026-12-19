/* Question format: [type, question, [correct, wrong, wrong, wrong], explanation]. Options are shuffled on screen.
   Error spotting:  ["Error", "part / part / part", 0-based faulty part (3 = no error), explanation].
   Words: word~meaning~synonym~antonym~example. Each day is one theme, so drill distractors come from other days. */
const PASS = {
p6: `Most cities treat rainwater as a nuisance. Drains carry it away as quickly as possible, and within hours a storm that could have filled thousands of tanks has run into the sea. A few months later the same cities buy water from tankers. The problem is not a shortage of rain but a failure to hold on to it.

Some towns have begun to change this. They have replaced paving with surfaces that let water soak through, dug shallow ponds in public parks, and required new buildings to store the rain that falls on their roofs. None of these measures is expensive or technically difficult. What they demand is maintenance: a pond that is never cleared of silt soon stops working. Officials who visit these towns usually admire the ponds and forget to ask who cleans them.`,
p17: `When calculators entered classrooms, many teachers feared that pupils would forget how to reason. The fear was not foolish, but it was aimed at the wrong target. Studies of the period suggested that pupils who already understood arithmetic used the machines to attempt harder problems, while those who did not simply made their mistakes faster.

The same argument has now returned with software that writes and translates. Once again the loudest voices insist either that the tool will ruin thinking or that it will set it free. Both camps make the same error: they speak of the tool as though it acted alone. A tool enlarges whatever its user brings to it. The sensible question for a school is therefore not whether to admit the software but what a pupil must be able to do before using it. That question is harder to answer, which may be why it is so seldom asked.`,
p21: `The night shift at a large hospital depends on a kind of conversation that rarely appears in its official records. When one nurse hands over to another, the charts supply the numbers, but the warnings come in passing remarks: this patient says he is fine when he is not; that one's daughter should be called early. Several hospitals, eager to save time, have replaced the spoken handover with an electronic form. The forms are complete, legible and quick. Yet some nurses have quietly continued to meet in the corridor for a few minutes, unpaid, before the shift begins.

Managers tend to read this as resistance to change. It is more accurately read as evidence that the form answers a different question from the one the nurses are asking. The form records what is known; the conversation passes on what is suspected.`,
p22: `Bamboo is often described as a miracle material. It grows quickly, needs little fertiliser and, weight for weight, can be remarkably strong in tension. In many parts of Asia it has been used for scaffolding for centuries. Why, then, is it still uncommon in permanent buildings?

Part of the answer is biological. Untreated bamboo is rich in starch, which attracts insects and fungi, and in damp conditions it may decay within a few years. Treatment can extend its life considerably, but it adds cost. The other part is administrative. Steel bars are made to fixed dimensions, so engineers can calculate with confidence; no two bamboo poles are identical. Building codes, which rest on predictable behaviour, have therefore been slow to include it. Engineered bamboo, in which strips are glued into uniform boards, may solve this difficulty, though at the price of some of the simplicity that made the plant attractive in the first place.`,
p24: `It is tempting to suppose that a map becomes better as it becomes more detailed. Yet the most widely copied transport maps succeed by leaving things out. They straighten lines that in reality wander, space stations evenly that in reality crowd together, and ignore the streets above altogether. A passenger who tried to walk by such a map would soon be lost; a passenger who wishes to know where to change trains is perfectly served.

The lesson is not that accuracy is unimportant, but that accuracy is always accuracy for a purpose. A map that distorted the order of the stations would be useless, because order is precisely what the traveller needs. The designer's skill lies in deciding which truths may be sacrificed and which may not. Critics who complain that these maps are "wrong" have measured them against a purpose they never claimed to serve.`,
p30: `For most of history, people who wanted to preserve food had to change it. Salting, drying, smoking and pickling all work by making food inhospitable to microbes, and all leave it tasting different. Refrigeration appeared to end this bargain: food could be kept without being transformed. In consequence, many preserved foods should have disappeared. They did not. Pickles, dried fish and smoked cheese remain popular in homes where every one of them is unnecessary.

The explanation is that methods adopted out of need had, over generations, become tastes. What began as a compromise was remembered as a flavour, and flavours are more durable than the conditions that produce them. A similar process can be seen elsewhere. Photographers add artificial grain to digital pictures, and designers give electronic books the sound of turning paper. In each case a limitation has outlived its cause and returned as a choice.`
};

const DAYS = [
{t:"Parts of speech", f:"Grammar base", th:"Describing people",
l:`<p>Eight jobs a word can do. The same word can change jobs, so always ask what it does <b>in this sentence</b>.</p>
<ul><li><b>Noun</b> names: <i>courage</i>. <b>Pronoun</b> replaces a noun: <i>they</i>.</li><li><b>Verb</b> shows action or state: <i>seems</i>.</li><li><b>Adjective</b> describes a noun: <i>a <u>fast</u> train</i>. <b>Adverb</b> describes a verb, adjective or adverb: <i>runs <u>fast</u></i>.</li><li><b>Preposition</b> links a noun to the sentence: <i>under the desk</i>.</li><li><b>Conjunction</b> joins: <i>although, and</i>.</li><li><b>Interjection</b> stands alone: <i>Alas!</i> It has no grammatical link to the rest.</li></ul>
<p class="tip">After <i>be, seem, look, feel, taste</i>, use an adjective: “The soup tastes <b>good</b>”, not “well”.</p>`,
u:"Write five sentences about yourself. Label every adjective and adverb.",
q:[
["Grammar","In “She works <u>hard</u>”, the underlined word is",["an adverb","an adjective","a noun","a preposition"],"It tells us how she works, so it describes the verb."],
["Grammar","In “It was a <u>hard</u> question”, the underlined word is",["an adjective","an adverb","a verb","a conjunction"],"It describes the noun question."],
["Grammar","Choose the correct sentence.",["The flowers smell sweet.","The flowers smell sweetly.","The flowers smells sweet.","The flowers are smell sweet."],"Smell is a linking verb here, so it takes an adjective."],
["Grammar","Which word is an interjection in “Alas, the train had already left”?",["Alas","already","had","the"],"Alas shows feeling and has no grammatical link to the rest."],
["Grammar","“He stayed home <u>because</u> it rained.” The underlined word is",["a conjunction","a preposition","an adverb","a pronoun"],"It joins two clauses. Because of would be a preposition."],
["Fill","She answered the question very ____.",["confidently","confident","confidence","confide"],"The word describes answered, so an adverb is needed."],
["Fill","His ____ in the project surprised everyone.",["involvement","involve","involved","involving"],"After his we need a noun."],
["Error","The child / spoke so quiet / that nobody heard.",1,"Spoke needs the adverb quietly."]],
w:`diligent~careful and hard-working~industrious~lazy~A diligent student revises every day.
candid~honest and direct~frank~evasive~Give me your candid opinion.
arrogant~too proud~haughty~humble~His arrogant tone upset the team.
benevolent~kind and generous~charitable~malevolent~A benevolent donor paid the fees.
timid~easily frightened~shy~bold~The timid boy never raised his hand.
prudent~careful about the future~cautious~reckless~It is prudent to save money.
obstinate~refusing to change one's mind~stubborn~flexible~The obstinate man ignored all advice.
gregarious~enjoying the company of others~sociable~solitary~She is gregarious and loves parties.`},

{t:"Subject and verb agreement", f:"Grammar, error spotting", th:"Speech and writing",
l:`<p>Find the real subject, then match the verb. Ignore whatever sits between them.</p>
<ul><li>The <b>box</b> of chocolates <b>is</b> open.</li><li><b>Each, every, either, neither, everyone, nobody</b> take a singular verb.</li><li><b>Neither A nor B, either A or B</b>: the verb agrees with the nearer subject. <i>Neither the manager nor the clerks <b>were</b> there.</i></li><li><b>As well as, along with, together with</b> do not make the subject plural.</li><li><b>One of the</b> + plural noun + singular verb: <i>One of the boys <b>is</b> late.</i> But <i>one of the boys who <b>play</b> chess</i>.</li><li><b>The number of</b> is singular. <b>A number of</b> is plural.</li><li>Amounts of money, time and distance are singular: <i>Ten kilometres <b>is</b> far.</i></li></ul>`,
u:"Describe your family in six sentences, using each, neither, one of, and as well as.",
q:[
["Fill","Neither Python nor Java ____ hard to learn.",["is","are","have","were"],"The nearer subject, Java, is singular."],
["Fill","The quality of the mangoes ____ poor this year.",["is","are","were","have been"],"The subject is quality, not mangoes."],
["Fill","A number of students ____ absent today.",["are","is","was","has been"],"A number of means many, so it is plural."],
["Fill","The number of applicants ____ every year.",["increases","increase","are increasing","have increased"],"The number of is singular."],
["Error","One of my friends / have moved / to Pune.",1,"One is the subject, so use has moved."],
["Error","The captain, along with his players, / was given / a warm welcome.",3,"Captain is the subject and along with does not change it."],
["Error","Each of the machines / need / regular servicing.",1,"Each is singular: needs."],
["Correction","Choose the correct sentence.",["Five hundred rupees is enough.","Five hundred rupees are enough.","Five hundred rupee are enough.","Five hundred rupees have enough."],"A sum of money is treated as one amount."]],
w:`concise~short and clear~brief~wordy~Keep your answer concise.
eloquent~speaking in a clear, moving way~articulate~inarticulate~Her eloquent speech won the vote.
ambiguous~having more than one meaning~unclear~explicit~The ambiguous rule confused us.
verbose~using too many words~long-winded~succinct~The report was verbose and dull.
reticent~unwilling to speak~reserved~talkative~He was reticent about his past.
assert~to state firmly~declare~deny~She asserted that the data was correct.
criticise~to point out faults~censure~commend~They criticised the plan openly.
lucid~easy to understand~intelligible~obscure~He gave a lucid explanation.`},

{t:"Tenses that cause mistakes", f:"Grammar, error spotting", th:"Change and growth",
l:`<ul><li><b>Past simple</b> for a finished time: <i>I saw him yesterday.</i> Never “have seen yesterday”.</li><li><b>Present perfect</b> for past linked to now: <i>I have lived here since 2020.</i></li><li><b>Since</b> + starting point. <b>For</b> + length of time.</li><li><b>Present perfect continuous</b> for action still going on: <i>It has been raining for two hours.</i></li><li><b>Past perfect</b> for the earlier of two past actions: <i>The train <b>had left</b> before we arrived.</i></li><li>After <b>when, if, until, as soon as</b> about the future, use the present: <i>I will call when I <b>reach</b>.</i></li><li>General facts stay in the present: <i>Muslims <b>fast</b>, water <b>boils</b>.</i></li></ul>`,
u:"Tell the story of your last journey aloud for two minutes, using past simple and past perfect.",
q:[
["Fill","She ____ in this company since 2021.",["has been working","is working","works","was working"],"Since with action still going on takes the present perfect continuous."],
["Fill","The film ____ before we reached the hall.",["had started","has started","starts","will start"],"The earlier of two past actions takes the past perfect."],
["Fill","I will inform you as soon as he ____.",["arrives","will arrive","arrived","would arrive"],"Use the present after as soon as for future meaning."],
["Error","I have completed / the assignment / last night.",0,"Last night is finished time: I completed."],
["Error","He is suffering / from fever / for three days.",0,"He has been suffering, because of for three days."],
["Fill","Humans ____ the planet for centuries, and the damage is still growing.",["have been polluting","are polluting","polluted","had polluted"],"The action began in the past and continues."],
["Correction","Choose the correct sentence.",["Water boils at 100°C at sea level.","Water is boiling at 100°C at sea level.","Water boil at 100°C at sea level.","Water has boiled at 100°C at sea level."],"A general fact takes the present simple."],
["Fill","When I entered, they ____ the results.",["were discussing","are discussing","have discussed","discuss"],"A past action in progress when another happened."]],
w:`augment~to increase~enlarge~diminish~She augmented her income by teaching.
deteriorate~to become worse~decline~improve~His health deteriorated quickly.
abate~to become less strong~subside~intensify~The storm abated by evening.
expedite~to make faster~accelerate~delay~Please expedite my request.
flourish~to grow well~thrive~wither~The business flourished.
transient~lasting a short time~temporary~permanent~Fame can be transient.
stagnant~not moving or growing~motionless~flowing~Stagnant water breeds mosquitoes.
curtail~to cut short~reduce~extend~The trip was curtailed by rain.`},

{t:"Articles and determiners", f:"Grammar, fill in the blanks", th:"Quantity and size",
l:`<ul><li><b>A / an</b> depends on <b>sound</b>, not spelling: <i>a university, a European, an hour, an MBA</i>.</li><li><b>The</b> for something known, unique or superlative: <i>the sun, the best</i>.</li><li><b>No article</b> for general plurals and uncountables: <i>Honesty matters.</i></li><li><b>The</b> with rivers, seas, mountain ranges, newspapers, and plural countries: <i>the Ganga, the Himalayas, the USA</i>. Not with single peaks or most countries.</li><li><b>Few</b> = almost none. <b>A few</b> = some. The same for <b>little / a little</b> with uncountables.</li><li><b>Fewer</b> for things you count, <b>less</b> for what you cannot.</li></ul>
<p class="tip">Never add -s to <i>advice, information, equipment, furniture, luggage, news</i>.</p>`,
u:"Read one news paragraph aloud and explain why each a, an and the is there.",
q:[
["Fill","It was ____ unique opportunity.",["a","an","some","no article"],"Unique begins with a “y” sound."],
["Fill","He is ____ honest officer.",["an","a","much","no article"],"The h in honest is silent."],
["Fill","____ Himalayas lie to the north of India.",["The","A","An","No article"],"Mountain ranges take the."],
["Fill","There is ____ milk left, so we can still make tea.",["a little","little","few","a few"],"Milk is uncountable and the meaning is positive."],
["Fill","The road was empty; ____ people were outside.",["few","a few","little","a little"],"Almost none, with a countable noun."],
["Error","She gave me / many useful advices / before the interview.",1,"Advice is uncountable: much useful advice."],
["Error","There were less students / in the hall / than we expected.",0,"Students are countable: fewer."],
["Error","He wants to become / an engineer / like his mother.",3,"Professions take a or an, and engineer begins with a vowel sound."]],
w:`abundant~more than enough~plentiful~scarce~Water is abundant in this region.
meagre~too small in amount~scanty~ample~He lived on a meagre salary.
colossal~extremely large~gigantic~tiny~They built a colossal statue.
negligible~too small to matter~insignificant~considerable~The cost is negligible.
surplus~more than is needed~excess~shortage~The surplus grain was exported.
profuse~given in large amounts~lavish~sparse~He offered profuse apologies.
minute~extremely small~microscopic~enormous~There are minute cracks in the glass.
comprehensive~including everything~thorough~partial~We need a comprehensive review.`},

{t:"Prepositions of time and place", f:"Prepositions", th:"Time and order",
l:`<ul><li><b>Time:</b> <i>at</i> 9 pm, <i>on</i> Monday, <i>in</i> June or 2027. <i>On</i> the morning of 9 January.</li><li><b>Place:</b> <i>at</i> a point, <i>on</i> a surface, <i>in</i> an enclosed space.</li><li><b>By</b> = not later than. <b>Until</b> = up to that time: <i>Submit by Friday. Wait until Friday.</i></li><li><b>Between</b> separate items, <b>among</b> a group.</li><li><b>Beside</b> = next to. <b>Besides</b> = in addition to.</li><li><b>In</b> for position, <b>into</b> for movement: <i>He jumped into the pool.</i></li><li><b>No preposition</b> after <i>discuss, enter, reach, marry, resemble, order</i>.</li></ul>`,
u:"Give spoken directions from your home to the nearest station.",
q:[
["Fill","The exam begins ____ 9:30 am.",["at","on","in","by the"],"Clock times take at."],
["Fill","Please return the form ____ Friday at the latest.",["by","until","since","in"],"By means not later than."],
["Fill","The prize money was shared ____ the twelve players.",["among","between","beside","besides"],"Among is used for a group."],
["Fill","____ English, she speaks Tamil and Marathi.",["Besides","Beside","Among","Except"],"Besides means in addition to."],
["Error","We discussed about / the syllabus / for an hour.",0,"Discuss takes no preposition."],
["Error","The cat jumped / into the table / and slept.",1,"A table is a surface: onto or on."],
["Fill","He was born ____ the morning of 5 May.",["on","in","at","by"],"A particular morning takes on."],
["Error","She entered into / the room / without knocking.",0,"Enter takes no preposition for a place."]],
w:`prior~happening before~previous~subsequent~No prior experience is needed.
obsolete~no longer used~outdated~modern~Floppy disks are obsolete.
perpetual~never ending~everlasting~momentary~They lived in perpetual fear.
imminent~about to happen~impending~distant~A storm is imminent.
punctual~on time~prompt~late~Be punctual for the exam.
sporadic~happening irregularly~occasional~constant~There was sporadic rain.
contemporary~belonging to the present~current~ancient~I enjoy contemporary art.
commence~to begin~start~conclude~The class will commence at ten.`},

{t:"Reading for the main idea", f:"Reading comprehension", th:"Problems and help", p:"p6",
l:`<ol><li>Read the <b>questions</b> first, not the options. It takes fifteen seconds and tells you what to look for.</li><li>Read the passage once, steadily. After each paragraph, say its point in six words.</li><li><b>Detail question</b>: go back and find the line. Do not trust memory.</li><li><b>Main idea question</b>: reject options that cover only one paragraph, and options wider than the passage.</li></ol>
<p>Wrong options are usually one of four kinds: <b>too strong</b> (always, only, never), <b>true but not in the passage</b>, <b>the opposite</b>, or <b>right words with the wrong link</b>.</p>
<p class="tip">Give a four or five question passage about five minutes. It is worth up to 15 marks.</p>`,
u:"Read one newspaper editorial. Write its main point in a single sentence.",
q:[
["RC","What is the main point of the passage?",["Cities lack water because they fail to keep the rain they receive.","Cities receive too little rain.","Tankers are an expensive way to supply water.","Public parks should be used for ponds only."],"The last line of paragraph one states it, and paragraph two shows the remedy."],
["RC","According to the passage, the new measures mainly require",["regular maintenance","large sums of money","advanced technology","more rainfall"],"“What they demand is maintenance.”"],
["RC","Which of these is NOT mentioned as a measure?",["Building dams on rivers","Surfaces that absorb water","Ponds in parks","Storing water from roofs"],"Dams never appear in the passage."],
["RC","The last sentence suggests that visiting officials",["overlook the most important part","dislike the ponds","clean the ponds themselves","refuse to copy the idea"],"They admire the ponds but do not ask about upkeep, which is the key demand."],
["RC","As used in the passage, “nuisance” is closest in meaning to",["something troublesome","something valuable","something rare","something dangerous"],"The cities just want to get rid of the water."],
["Vocab","Choose the word closest in meaning to SILT.",["mud","leaves","fish","steam"],"Silt is fine mud carried by water."],
["Fill","The measures are cheap; ____, few cities have adopted them.",["however","therefore","moreover","likewise"],"The second part contrasts with the first."],
["Error","A pond that is / never cleared of silt / soon stop working.",2,"Pond is singular: soon stops working."]],
w:`alleviate~to make less severe~relieve~aggravate~This medicine alleviates pain.
hinder~to make difficult~impede~facilitate~Noise hinders study.
adverse~harmful or unfavourable~unfavourable~favourable~The drug has adverse effects.
hazard~a danger~peril~safety~Smoking is a health hazard.
remedy~a cure or solution~cure~disease~Honey is an old remedy for coughs.
resilient~recovering quickly~tough~fragile~Children are often resilient.
calamity~a great disaster~catastrophe~blessing~The flood was a calamity.
assist~to give help~aid~obstruct~The guide will assist you.`},

{t:"Review and timed test 1", f:"Mixed test", th:"Agreement and conflict", test:15, bank:5,
l:`<p>First, spend twenty minutes on days 1 to 6: reread your wrong answers in <b>Mistakes</b> and run two word drills.</p><p>Then take the test: 15 questions in 15 minutes, with the exam's marking of <b>+3 for right, −1 for wrong, 0 for blank</b>.</p><p class="tip">A blind guess among four options gains nothing on average. If you can remove even one option, guessing pays.</p>`,
u:"Explain two of your mistakes aloud, as if you were teaching a friend.",
q:[
["Fill","Either the students or the teacher ____ responsible.",["is","are","were","have been"],"The nearer subject is teacher."],
["Fill","He has been ill ____ last Monday.",["since","for","from","by"],"Last Monday is a starting point."],
["Fill","She bought ____ umbrella and ____ one-way ticket.",["an; a","a; an","an; an","a; a"],"One begins with a “w” sound."],
["Grammar","In “They arrived <u>late</u>”, late is",["an adverb","an adjective","a noun","a verb"],"It tells when they arrived."],
["Error","The furnitures / in this office / are old.",0,"Furniture is uncountable: The furniture in this office is old."],
["Error","Every boy and girl / in the class / has a laptop.",3,"Every makes the subject singular."],
["Error","When I reached the station, / the train / already left.",2,"The earlier past action needs had already left."],
["Fill","We reached ____ the airport at midnight.",["no word needed","to","at","in"],"Reach takes a direct object."],
["Correction","Choose the correct sentence.",["The news is good.","The news are good.","The news were good.","The news have been good."],"News is singular."],
["Fill","The evidence was so ____ that the jury could not decide.",["ambiguous","lucid","concise","explicit"],"Unclear evidence prevents a decision."]],
w:`consensus~general agreement~accord~disagreement~The team reached a consensus.
hostile~unfriendly~antagonistic~friendly~He faced a hostile crowd.
reconcile~to make friendly again~reunite~estrange~The brothers were reconciled.
endorse~to support publicly~approve~oppose~The minister endorsed the plan.
controversy~public disagreement~dispute~harmony~The book caused controversy.
comply~to obey a rule~obey~defy~You must comply with the rules.
provoke~to make angry~incite~pacify~Do not provoke the dog.
refute~to prove wrong~disprove~confirm~She refuted every charge.`},

{t:"Word parts and context clues", f:"Synonyms and antonyms", th:"Truth and deception",
l:`<p>You cannot memorise every word, so learn to <b>work out</b> unknown ones.</p>
<ul><li><b>Prefixes of “not”</b>: un-, in-, im-, ir-, dis-, mis-, non-.</li><li><b>bene</b> good, <b>mal</b> bad, <b>ante</b> before, <b>post</b> after, <b>anti</b> against, <b>sub</b> under, <b>super</b> above, <b>inter</b> between, <b>omni</b> all.</li><li><b>Roots</b>: <i>dict</i> say, <i>cred</i> believe, <i>spect</i> look, <i>port</i> carry, <i>chron</i> time, <i>voc</i> call, <i>scrib</i> write, <i>loqu</i> speak.</li></ul>
<p>In a synonym question: think of <b>your own</b> meaning first, decide whether the word is positive or negative, then match. In an antonym question, expect a <b>synonym placed as a trap</b>.</p>
<p class="tip">Exception list: <i>invaluable</i> means extremely valuable, and <i>inflammable</i> means easily set on fire.</p>`,
u:"Pick five roots above and write two words for each. Check them in a dictionary.",
q:[
["Synonym","INCREDIBLE",["Unbelievable","Dishonest","Ordinary","Careless"],"In (not) + cred (believe)."],
["Antonym","MALICE",["Kindness","Hatred","Illness","Anger"],"Mal means bad. Hatred is the synonym trap."],
["Synonym","CHRONIC",["Long-lasting","Severe","Sudden","Painful"],"Chron means time. Chronic is about length, not strength."],
["Antonym","INVALUABLE",["Worthless","Precious","Cheap","Expensive"],"Invaluable means extremely valuable."],
["Synonym","OMNIPOTENT",["All-powerful","All-knowing","Everywhere","Very old"],"Omni (all) + potent (powerful)."],
["Antonym","SUBSEQUENT",["Preceding","Following","Final","Frequent"],"Subsequent means coming after."],
["Vocab","“Unlike his loquacious sister, Ravi hardly spoke.” Loquacious means",["talkative","clever","silent","elderly"],"Unlike signals a contrast with hardly spoke."],
["Vocab","A speaker who <u>contradicts</u> himself",["says the opposite of what he said before","repeats himself","praises himself","speaks too softly"],"Contra (against) + dict (say)."]],
w:`authentic~real, not copied~genuine~fake~This is an authentic signature.
deceptive~giving a false idea~misleading~truthful~Appearances can be deceptive.
fabricate~to invent something false~concoct~verify~He fabricated the whole story.
credible~able to be believed~believable~implausible~We need a credible witness.
conceal~to hide~hide~reveal~He concealed the letter.
hypocrisy~pretending to be better than one is~insincerity~sincerity~Voters hate hypocrisy.
integrity~being honest and principled~honesty~dishonesty~She is a leader of integrity.
spurious~false, though seeming real~bogus~legitimate~He made a spurious claim.`},

{t:"Fixed prepositions", f:"Prepositions, error spotting", th:"Skill and knowledge",
l:`<p>These pairs must simply be known. Learn them as one unit.</p>
<ul><li><b>at</b>: good at, surprised at, aim at</li><li><b>for</b>: responsible for, famous for, eligible for, apologise for</li><li><b>from</b>: suffer from, differ from, prevent from, abstain from</li><li><b>in</b>: interested in, succeed in, believe in, result in</li><li><b>of</b>: afraid of, capable of, aware of, accused of, deprived of</li><li><b>on</b>: depend on, insist on, congratulate on, rely on</li><li><b>to</b>: prefer… to, senior to, superior to, accustomed to, according to, married to</li><li><b>with</b>: comply with, cope with, angry with a person, satisfied with</li></ul>
<p class="tip">After a preposition the verb takes -ing: “look forward <b>to meeting</b>”, “used <b>to driving</b>”.</p>`,
u:"Write eight true sentences about yourself with eight pairs from the list.",
q:[
["Fill","She is senior ____ me by two years.",["to","than","from","of"],"Senior, junior, superior and inferior take to."],
["Fill","He was accused ____ stealing data.",["of","for","with","from"],"Accused of; but charged with."],
["Fill","I look forward to ____ from you.",["hearing","hear","heard","be hearing"],"To is a preposition here, so use -ing."],
["Fill","All devices must comply ____ the safety rules.",["with","to","by","for"],"Comply with."],
["Error","He insisted / to pay / for everyone.",1,"Insist on paying."],
["Error","I prefer tea / than coffee / in the morning.",1,"Prefer tea to coffee."],
["Error","She is capable of / solving / any problem.",3,"Capable of + -ing is correct."],
["Fill","The heavy rain prevented us ____ going out.",["from","to","of","for"],"Prevent someone from doing."]],
w:`adept~very skilled~proficient~clumsy~She is adept at coding.
novice~a beginner~beginner~expert~The course suits a novice.
erudite~having great learning~scholarly~ignorant~An erudite professor gave the lecture.
competent~able to do something well~capable~incompetent~We need a competent technician.
ingenious~clever and original~inventive~unimaginative~That is an ingenious solution.
versatile~able to do many things~adaptable~limited~He is a versatile actor.
naive~lacking experience of life~innocent~worldly~It was naive to trust him.
astute~quick to judge well~shrewd~foolish~She is an astute investor.`},

{t:"Phrasal verbs", f:"Vocabulary, prepositions", th:"Feelings",
l:`<p>A small word changes the whole meaning of the verb.</p>
<ul><li><b>look</b> up (search), after (care for), into (investigate), down on (despise), up to (respect)</li><li><b>give</b> up (stop), in (surrender), away (reveal)</li><li><b>put</b> off (postpone), up with (tolerate), out (extinguish), on (wear)</li><li><b>turn</b> down (refuse), up (arrive), into (become)</li><li><b>call</b> off (cancel), on (visit), for (demand)</li><li><b>bring</b> up (raise), about (cause), out (publish)</li><li><b>break</b> down (stop working), out (start suddenly), into (enter by force)</li><li><b>carry</b> on (continue), out (perform)</li><li><b>run</b> out of (have none left), into (meet by chance)</li></ul>`,
u:"Describe yesterday using at least six phrasal verbs.",
q:[
["Fill","If you do not know a word, look it ____ in a dictionary.",["up","after","into","down"],"Look up means search for information."],
["Fill","The match was called ____ because of rain.",["off","on","for","up"],"Call off means cancel."],
["Fill","I cannot put ____ with this noise.",["up","off","on","out"],"Put up with means tolerate."],
["Fill","The police are looking ____ the matter.",["into","up","after","for"],"Look into means investigate."],
["Vocab","“She <u>turned down</u> the offer” means she",["refused it","accepted it","improved it","forgot it"],"Turn down means refuse."],
["Vocab","“War <u>broke out</u>” means war",["started suddenly","ended","was avoided","slowed"],"Break out is used for wars, fires and disease."],
["Fill","We have run ____ of sugar.",["out","off","into","over"],"Run out of means have none left."],
["Error","He was brought out / by his grandparents / in a village.",0,"Raising a child is bring up: brought up."]],
w:`elated~extremely happy~overjoyed~miserable~She was elated at the result.
melancholy~deep sadness~gloom~cheerfulness~The song is full of melancholy.
apathy~lack of interest~indifference~enthusiasm~Voter apathy is growing.
anxious~worried~uneasy~calm~He felt anxious before the test.
irate~very angry~furious~delighted~An irate customer shouted.
content~satisfied~satisfied~dissatisfied~He is content with his job.
remorse~deep regret~regret~shamelessness~The thief showed no remorse.
compassion~pity with a wish to help~sympathy~cruelty~Nurses need compassion.`},

{t:"Pronouns and their cases", f:"Grammar, sentence correction", th:"Strength and weakness",
l:`<ul><li><b>Subject or object?</b> Remove the other person: “He gave it to Ravi and <b>me</b>” (gave it to me).</li><li>After a preposition, use the object form: <i>between you and <b>me</b></i>.</li><li><b>Who</b> = he or she. <b>Whom</b> = him or her.</li><li><b>Its</b> belongs to it. <b>It's</b> = it is.</li><li>A pronoun must point to <b>one clear noun</b>. “Ravi told Amit that he had failed”: who failed?</li><li>Reflexive pronouns need their subject: <i>I hurt myself</i>, not “Myself went there”.</li><li><b>Who</b> for people, <b>which</b> for things, <b>that</b> for either in a defining clause.</li><li><b>Whose</b> shows possession for people and things.</li></ul>`,
u:"Retell a conversation between two friends so that every he, she and they is clear.",
q:[
["Fill","This secret is between you and ____.",["me","I","myself","mine"],"The object form follows between."],
["Fill","The manager, ____ I met yesterday, has resigned.",["whom","who","whose","which"],"I met him, so whom."],
["Fill","The company changed ____ policy last year.",["its","it's","their's","its'"],"Its shows possession."],
["Fill","Is this the student ____ project won the prize?",["whose","who's","whom","which"],"Whose shows possession."],
["Error","Myself and Rohan / will attend / the seminar.",0,"Rohan and I will attend."],
["Error","Let you and I / finish / this work today.",0,"Let takes the object form: Let you and me."],
["Error","The boy who / won the race / is my cousin.",3,"Who is the correct subject form."],
["Correction","Choose the clearest sentence.",["Amit admitted to Ravi that he himself had lost the keys.","Amit told Ravi that he had lost his keys.","Amit told Ravi he lost his keys.","Amit and Ravi said he lost his keys."],"Only this one makes clear who lost the keys."]],
w:`robust~strong and healthy~sturdy~feeble~They built a robust system.
vulnerable~easily harmed~defenceless~protected~Old software is vulnerable.
formidable~causing fear or respect~daunting~unimpressive~She is a formidable opponent.
lethargic~lacking energy~sluggish~energetic~Heat makes me lethargic.
tenacious~not giving up~persistent~irresolute~He is a tenacious fighter.
brittle~hard but easily broken~breakable~supple~Dry leaves are brittle.
vigorous~full of energy~forceful~listless~Take vigorous exercise.
indispensable~absolutely necessary~essential~unnecessary~Water is indispensable to life.`},

{t:"Modifiers and parallel structure", f:"Sentence correction", th:"Praise and blame",
l:`<p><b>Modifiers.</b> An opening phrase must describe the very next noun.</p>
<p class="bad">Walking to school, the rain began.</p><p class="good">Walking to school, I was caught in the rain.</p>
<p>Put <i>only, nearly, almost</i> directly before the word they limit.</p>
<p><b>Parallel structure.</b> Items in a list or pair take the same form.</p>
<p class="bad">She likes reading, swimming and to cook.</p><p class="good">She likes reading, swimming and cooking.</p>
<p>This also applies to <i>not only… but also, either… or, both… and</i>: whatever follows the first half must match what follows the second.</p>
<p class="tip">Among grammatical options, prefer the shortest one that keeps the whole meaning.</p>`,
u:"Write three sentences that begin with an -ing phrase. Check who is doing the action.",
q:[
["Correction","<u>Driving through the hills, the view was splendid.</u>",["Driving through the hills, we had a splendid view.","Driving through the hills, the view had been splendid.","While driving through the hills, the view was splendid.","The view was splendid, driving through the hills."],"We were driving, not the view."],
["Correction","He enjoys <u>cricket, reading and to travel</u>.",["playing cricket, reading and travelling","cricket, to read and travelling","to play cricket, reading and travel","cricket, reading and to travelling"],"All three items take the -ing form."],
["Correction","Before applying for a job, <u>your CV should be updated</u>.",["you should update your CV","your CV must be updated","updating your CV is needed","the CV should be updated by you"],"The person applying must follow the comma."],
["Correction","She is not only <u>intelligent but also works hard</u>.",["intelligent but also hard-working","intelligent but also she works hard","intelligent but also hard work","intelligence but also hard-working"],"Adjective must match adjective."],
["Error","The job involves / writing code, testing it / and to fix errors.",2,"Parallel form: and fixing errors."],
["Error","Having finished the meal, / the plates / were washed by us.",1,"The plates did not finish the meal. The noun after the comma must be we."],
["Correction","Which sentence means that nobody except Ravi passed?",["Only Ravi passed the test.","Ravi only passed the test.","Ravi passed only the test.","Ravi passed the only test."],"Only limits the word right after it."],
["Correction","The reason he failed is <u>because he did not study</u>.",["that he did not study","because of not studying","due to he did not study","because that he did not study"],"The reason is that… avoids saying the cause twice."]],
w:`laudable~deserving praise~praiseworthy~shameful~Her effort was laudable.
reprimand~to scold officially~rebuke~compliment~He was reprimanded for being late.
notorious~famous for something bad~infamous~reputable~He is a notorious thief.
venerate~to respect deeply~revere~despise~They venerate their teachers.
flatter~to praise insincerely~cajole~insult~He flattered the boss.
exonerate~to clear of blame~acquit~convict~The report exonerated her.
condemn~to express strong disapproval~denounce~applaud~All parties condemned the attack.
impeccable~without any fault~flawless~defective~Her record is impeccable.`},

{t:"Comparisons and connectors", f:"Sentence correction, grammar", th:"Similarity and difference",
l:`<ul><li><b>As… as</b>, <b>more… than</b>. Never mix: “twice as many <b>as</b>”, not “twice as many than”.</li><li>Compare like with like: <i>The climate of Pune is better than <b>that of</b> Delhi.</i></li><li>Use <b>other</b> inside the same group: <i>taller than any <b>other</b> boy in the class</i>.</li><li>No double comparison: not “more better”.</li><li><b>Pairs</b>: although… (no <i>but</i>), no sooner… than, hardly… when, such… that, whether… or, lest… should.</li><li><b>Unless</b> = if not, so never “unless you do not”.</li><li>Two complete sentences cannot be joined by a comma alone. Use a full stop, a semicolon or a conjunction.</li></ul>`,
u:"Compare two phones, cities or jobs in eight sentences.",
q:[
["Correction","The city has twice as many buses <u>than it had</u> in 2015.",["as it had","than it has","as it has","then it had"],"As many must be completed by as, and 2015 needs the past."],
["Correction","The population of Mumbai is larger than <u>Nagpur</u>.",["that of Nagpur","of Nagpur","those of Nagpur","Nagpur has"],"Compare population with population."],
["Error","Although he was tired, / but he finished / the report.",1,"Although is never followed by but."],
["Error","No sooner did the bell ring / when the students / ran out.",1,"No sooner is paired with than."],
["Fill","You will miss the bus ____ you hurry.",["unless","if","until","lest"],"Unless means if you do not."],
["Error","She is more smarter / than her brother / in mathematics.",0,"Double comparison: she is smarter."],
["Fill","It was ____ hot day that we stayed indoors.",["such a","so a","so","such"],"Such a + adjective + singular noun + that."],
["Error","Iron is heavier / than any other metal / in this box.",3,"Iron is itself a metal, so any other is right."]],
w:`analogous~similar in some way~comparable~dissimilar~The heart is analogous to a pump.
disparity~a great difference~inequality~parity~There is a disparity in pay.
homogeneous~made of the same kind~uniform~heterogeneous~It was a homogeneous group.
distinct~clearly separate~different~identical~There are two distinct types.
replicate~to make an exact copy~duplicate~originate~They replicated the experiment.
diverge~to move apart~separate~converge~Our opinions diverge here.
compatible~able to exist together~well-matched~conflicting~Is the part compatible with my laptop?
peculiar~strange or unusual~odd~commonplace~There was a peculiar smell.`},

{t:"Timed test 2 and the 10 December 2017 paper", f:"Past paper, mixed test", th:"Movement and place", test:15, bank:5,
l:`<p><b>Part 1.</b> Open <b>Past papers</b> and solve questions 1 to 20 of the Section A paper of 10 December 2017. Give yourself 20 minutes, then check with the worked answers there.</p><p><b>Part 2.</b> Take today's test below: 15 questions, 15 minutes.</p><p>Notice the pattern of that paper: five synonyms, five antonyms, three corrections, three completions and one passage with four questions.</p>`,
u:"Write down the three question types that cost you most. Those are your targets for next week.",
q:[
["Correction","Having studied all night, <u>the exam seemed easy to Meera</u>.",["Meera found the exam easy","the exam was easy for Meera","the exam seemed easy","it was an easy exam for Meera"],"Meera studied, so Meera follows the comma."],
["Fill","He is superior ____ his rivals ____ skill.",["to; in","than; in","from; at","to; by"],"Superior to someone in something."],
["Error","Neither of the two roads / lead / to the station.",1,"Neither is singular: leads."],
["Fill","The meeting has been put ____ until Monday.",["off","up","out","on"],"Put off means postpone."],
["Error","Hardly had I sat down / than the phone / rang.",1,"Hardly is paired with when."],
["Fill","The scientist ____ theory was rejected proved to be right.",["whose","who","whom","which"],"The theory belongs to the scientist."],
["Synonym","BENEFACTOR",["Patron","Enemy","Student","Factory"],"Bene (good) + fact (do): a person who helps."],
["Antonym","TRANSPARENT",["Opaque","Clear","Thin","Fragile"],"Opaque means not letting light through. Clear is the trap."],
["Correction","The salary of a manager is higher than <u>a clerk</u>.",["that of a clerk","of a clerk","a clerk's is","those of a clerk"],"Compare salary with salary."],
["Error","He is used to / work late / on weekdays.",1,"Used to here means accustomed to: working late."]],
w:`nomadic~moving from place to place~wandering~settled~They led a nomadic life.
adjacent~next to~neighbouring~remote~Our seats were adjacent.
retreat~to move back~withdraw~advance~The army retreated at dawn.
agile~quick and light in movement~nimble~awkward~A cat is agile.
disperse~to spread in different directions~scatter~gather~The crowd dispersed slowly.
congested~too full or crowded~crowded~uncrowded~The roads are congested.
ascend~to go up~climb~descend~The balloon ascended.
expel~to force out~eject~admit~He was expelled from school.`},

{t:"Logic of fill in the blanks", f:"Sentence completion", th:"Support and opposition to ideas",
l:`<ol><li>Cover the options. Decide what kind of word is needed: <b>positive or negative, noun or verb</b>.</li><li>Find the <b>signal word</b>.<ul><li><b>Same direction</b>: and, moreover, because, so, thus, a semicolon</li><li><b>Opposite direction</b>: but, although, despite, while, unlike, yet</li><li><b>Result</b>: so… that, therefore, thereby</li></ul></li><li>With <b>two blanks</b>, test one blank at a time. Start with the easier one, usually the second. One bad word removes the whole option.</li><li>Read the full sentence with your choice before you mark it.</li></ol>
<p class="tip">Example: “Although the task looked ____, it was ____.” You need opposites: simple and difficult.</p>`,
u:"Write four sentences using although, despite, thereby and whereas.",
q:[
["Fill","Although the medicine was ____, it had several ____ effects.",["effective; harmful","useless; harmful","effective; helpful","cheap; pleasant"],"Although needs a contrast: good result, bad effects."],
["Fill","His argument was so ____ that even his opponents were ____.",["persuasive; convinced","weak; convinced","persuasive; bored","long; delighted"],"So… that shows a result."],
["Fill","The witness gave a ____ account; every detail was later ____.",["reliable; confirmed","reliable; disproved","false; confirmed","vague; admired"],"The semicolon continues the same idea."],
["Fill","Unlike her ____ brother, Asha spends money ____.",["thrifty; freely","thrifty; carefully","generous; freely","rich; happily"],"Unlike needs opposites."],
["Fill","The new law, far from ____ the problem, has made it ____.",["solving; worse","solving; easier","creating; worse","hiding; smaller"],"Far from solving means it did the opposite."],
["Fill","The desert is not ____; it supports hundreds of species.",["lifeless","crowded","fertile","beautiful"],"The second part denies the first blank."],
["Fill","Early critics ____ the novel, but today it is ____ as a classic.",["dismissed; regarded","praised; regarded","dismissed; forgotten","ignored; rejected"],"But calls for a change from bad to good."],
["Fill","The company cut its prices, thereby ____ more customers.",["attracting","attract","attracted","to attract"],"Thereby is followed by the -ing form."]],
w:`advocate~to support publicly~champion~discourage~She advocates free education.
corroborate~to support with evidence~substantiate~contradict~Two witnesses corroborated his story.
dubious~doubtful~questionable~certain~I am dubious about the offer.
plausible~seeming reasonable~conceivable~improbable~That is a plausible excuse.
dogmatic~sure one is right, without proof~opinionated~open-minded~He is dogmatic about diet.
speculate~to guess without full facts~conjecture~know~Experts speculate about the cause.
compelling~very convincing~persuasive~unconvincing~She made a compelling case.
sceptical~not easily convinced~doubting~trusting~I was sceptical at first.`},

{t:"Idioms and proverbs", f:"Phrases and idioms", th:"Beginnings and endings",
l:`<p>The meaning is never the literal one. If an option describes the actual picture, it is usually wrong.</p>
<ul class="two"><li><b>once in a blue moon</b>: very rarely</li><li><b>a piece of cake</b>: very easy</li><li><b>bite the bullet</b>: face something unpleasant</li><li><b>burn the midnight oil</b>: work late</li><li><b>let the cat out of the bag</b>: reveal a secret</li><li><b>beat about the bush</b>: avoid the main point</li><li><b>at the eleventh hour</b>: at the last moment</li><li><b>a blessing in disguise</b>: good that first looked bad</li><li><b>hit the nail on the head</b>: say exactly the right thing</li><li><b>turn a deaf ear</b>: ignore</li><li><b>cry over spilt milk</b>: regret uselessly</li><li><b>spill the beans</b>: reveal a secret</li><li><b>under the weather</b>: unwell</li><li><b>a white elephant</b>: costly but useless</li><li><b>bury the hatchet</b>: make peace</li><li><b>in the same boat</b>: sharing a problem</li></ul>
<p><b>Proverbs</b>: A stitch in time saves nine. All that glitters is not gold. Empty vessels make the most noise. Make hay while the sun shines. Too many cooks spoil the broth. Barking dogs seldom bite.</p>`,
u:"Tell a short funny story that uses four idioms naturally.",
q:[
["Idiom","“The new stadium turned out to be a white elephant.” It was",["costly and useless","large and beautiful","a lucky success","built for animals"],"A white elephant costs a lot and gives little use."],
["Idiom","He submitted the form <u>at the eleventh hour</u>.",["at the last moment","at 11 o'clock","very early","after the deadline"],"The eleventh hour is the last possible moment."],
["Idiom","Stop ____ and tell me what you want.",["beating about the bush","burning the midnight oil","burying the hatchet","biting the bullet"],"Beat about the bush means avoid the point."],
["Idiom","After years of quarrels, the brothers <u>buried the hatchet</u>.",["made peace","hid a weapon","fought again","divided the land"],"It means ending a quarrel."],
["Idiom","I was <u>under the weather</u> yesterday.",["slightly ill","out in the rain","very busy","on holiday"],"It means unwell."],
["Proverb","“A ____ in time saves nine.”",["stitch","minute","penny","step"],"Fix a small problem before it grows."],
["Proverb","“Too many cooks ____ the broth.”",["spoil","boil","enjoy","prepare"],"Too many people in charge ruin the work."],
["Idiom","Losing that job was <u>a blessing in disguise</u>, because it meant",["good came from something that seemed bad","the loss was a punishment","the job was secretly religious","someone hid the truth"],"The benefit was hidden at first."]],
w:`initiate~to start something~launch~terminate~They initiated a new scheme.
culminate~to reach a final point~climax~begin~The event culminated in a concert.
eradicate~to remove completely~eliminate~establish~Vaccines helped eradicate smallpox.
abandon~to leave for ever~forsake~retain~They abandoned the car.
inaugurate~to open formally~open~close~The bridge was inaugurated today.
revive~to bring back to life~resuscitate~extinguish~They want to revive old crafts.
cease~to stop~halt~continue~The noise ceased at midnight.
nascent~just beginning to develop~emerging~mature~It is a nascent industry.`},

{t:"Inference, tone and title", f:"Reading comprehension", th:"Cause and influence", p:"p17",
l:`<ul><li><b>Inference</b> (“it can be inferred”, “the author implies”): the answer is not stated, but it <b>must be true</b> if the passage is true. Choose the smallest safe step.</li><li><b>Tone</b>: underline the judging words. <i>Sensible, fortunately</i> show approval. <i>Merely, so-called</i> show criticism. If there are none, the tone is <b>neutral</b>. Extreme tones such as furious are rarely right.</li><li><b>Purpose</b> (“the author mentions X in order to”): ask what the sentence <b>before</b> X claims. X usually supports it.</li><li><b>Title</b>: it must fit the whole passage, not one paragraph.</li><li><b>EXCEPT</b> questions: tick off the three you find. The one left is the answer.</li></ul>`,
u:"Read an opinion article. Write its tone in one word and give two phrases that prove it.",
q:[
["RC","The author mentions calculators mainly in order to",["show that a similar debate has happened before","prove that machines harm reasoning","explain how arithmetic is taught","argue against new software"],"“The same argument has now returned…”"],
["RC","It can be inferred that pupils who did not understand arithmetic",["were not helped by calculators","refused to use calculators","soon caught up with the others","avoided harder subjects"],"They “simply made their mistakes faster”."],
["RC","The author's attitude to the two “camps” is best described as",["critical of both","supportive of the first","supportive of the second","indifferent"],"“Both camps make the same error.”"],
["RC","The author would most likely agree that a school should",["decide what skills pupils need before using the software","ban the software","give it to every pupil at once","wait for more studies of calculators"],"This is called the sensible question."],
["RC","The best title for the passage is",["A Tool Is Only as Good as Its User","The History of the Calculator","Why Software Should Be Banned","How Pupils Learn Arithmetic"],"“A tool enlarges whatever its user brings to it.”"],
["RC","The word “seldom” in the last line means",["rarely","often","wrongly","secretly"],"Seldom means not often."],
["Vocab","A passage that gives facts without taking sides has a tone that is",["neutral","sarcastic","hostile","nostalgic"],"No judging words means neutral."],
["Vocab","A writer who “endorses” an idea",["supports it","doubts it","explains it","ignores it"],"Endorse means approve publicly."]],
w:`catalyst~something that causes change~stimulus~deterrent~The strike was a catalyst for reform.
deter~to discourage from acting~dissuade~encourage~High fines deter speeding.
inevitable~certain to happen~unavoidable~avoidable~Change is inevitable.
incidental~happening by chance or as a minor part~secondary~fundamental~Those costs are incidental.
induce~to cause or persuade~prompt~prevent~This drug induces sleep.
futile~having no useful result~pointless~fruitful~It was a futile attempt.
potent~powerful in effect~powerful~ineffective~It is a potent medicine.
repercussion~an indirect result~consequence~cause~The decision had serious repercussions.`},

{t:"Voice, speech and conditionals", f:"Grammar", th:"Law and power",
l:`<ul><li><b>Passive</b> = be + past participle: <i>They built it → It was built.</i> Only <b>transitive</b> verbs (with an object) can be passive. <i>Happen, occur, arrive</i> cannot.</li><li><b>Reported speech</b>: move one tense back. <i>“I am busy” → He said that he was busy.</i> Tomorrow → the next day. Facts need not change.</li><li><b>Reported questions</b> use statement order: <i>He asked where I <b>lived</b>.</i></li><li><b>Conditionals</b><br>Real: If it rains, we <b>will</b> stay.<br>Unreal now: If I <b>were</b> rich, I <b>would</b> travel.<br>Unreal past: If he <b>had</b> studied, he <b>would have</b> passed.</li><li>After <i>suggest, demand, insist that</i>: base verb. <i>They demanded that he <b>resign</b>.</i></li></ul>`,
u:"Say five things you would do if you were the prime minister.",
q:[
["Fill","If I ____ you, I would accept the offer.",["were","am","will be","had been"],"Unreal present uses were."],
["Fill","If she had left earlier, she ____ the train.",["would have caught","would catch","will catch","had caught"],"Unreal past."],
["Grammar","Which verb can be used in the passive?",["write","occur","arrive","sleep"],"Only write takes an object."],
["Grammar","Passive of “Someone has stolen my phone”:",["My phone has been stolen.","My phone was being stolen.","My phone is stolen by.","My phone had stolen."],"Present perfect passive: has been + participle."],
["Grammar","He said, “I am leaving tomorrow.” Reported:",["He said that he was leaving the next day.","He said that I am leaving tomorrow.","He said that he is leaving the next day.","He told that he was leaving tomorrow."],"The tense, pronoun and time word all shift."],
["Error","She asked me / where was I going / that evening.",1,"Statement order: where I was going."],
["Error","The accident was occurred / near the bridge / last night.",0,"Occur has no passive: The accident occurred."],
["Error","The board demanded / that the manager resign / at once.",3,"The base verb after demanded that is right."]],
w:`authoritarian~demanding strict obedience~dictatorial~democratic~They lived under authoritarian rule.
lenient~not strict~merciful~strict~The judge was lenient.
abolish~to end a law or custom~repeal~enact~They abolished the tax.
mandatory~required by rule~compulsory~optional~Helmets are mandatory.
illicit~not allowed by law~unlawful~legal~They seized illicit goods.
autonomy~the right to govern oneself~independence~dependence~The college has full autonomy.
impartial~not favouring any side~unbiased~prejudiced~A judge must be impartial.
jurisdiction~the area of legal authority~authority~powerlessness~It is outside our jurisdiction.`},

{t:"Confusing words and word forms", f:"Vocabulary, fill in the blanks", th:"Appearance and clarity",
l:`<ul class="two"><li><b>affect</b> (verb) / <b>effect</b> (noun)</li><li><b>accept</b> take / <b>except</b> leaving out</li><li><b>principal</b> main, head / <b>principle</b> rule</li><li><b>stationary</b> not moving / <b>stationery</b> paper</li><li><b>complement</b> complete / <b>compliment</b> praise</li><li><b>loose</b> not tight / <b>lose</b> misplace</li><li><b>advice</b> noun / <b>advise</b> verb</li><li><b>eminent</b> famous / <b>imminent</b> about to happen</li><li><b>elicit</b> draw out / <b>illicit</b> illegal</li><li><b>fare</b> travel price / <b>fair</b> just</li><li><b>economic</b> of the economy / <b>economical</b> saving money</li><li><b>historic</b> important / <b>historical</b> of the past</li></ul>
<p><b>How words are made</b>: <i>brunch, smog</i> are portmanteaus (blends). <i>NASA</i> is an acronym, said as a word. <i>Dr</i> is an abbreviation. <i>Can't</i> is a contraction.</p>`,
u:"Write one sentence for each pair, using both words.",
q:[
["Fill","Lack of sleep can ____ your memory.",["affect","effect","affection","effective"],"A verb is needed."],
["Fill","The ____ reason for the delay was rain.",["principal","principle","principled","principally"],"Principal means main."],
["Fill","Her shoes ____ her dress perfectly.",["complement","compliment","complaint","compliant"],"Complement means go well with."],
["Fill","The car was ____ when the truck hit it.",["stationary","stationery","stationed","station"],"Stationary means not moving."],
["Vocab","“Smog” (smoke + fog) is an example of",["a portmanteau","an acronym","a contraction","an antonym"],"It blends two words."],
["Vocab","Choose the correctly spelt word.",["accommodation","accomodation","acommodation","accomodattion"],"Double c and double m."],
["Error","This scooter is / very economic / to run.",1,"Saving money is economical."],
["Fill","Please ____ my sincere apologies.",["accept","except","expect","aspect"],"Accept means receive."]],
w:`conspicuous~easily noticed~noticeable~unnoticeable~He wore a conspicuous red hat.
vivid~bright and clear~striking~faint~I have vivid memories of it.
obvious~easy to see or understand~evident~hidden~The answer is obvious.
opaque~not letting light through~cloudy~transparent~The glass is opaque.
elegant~graceful in style~graceful~inelegant~She chose an elegant design.
shabby~old and in poor condition~scruffy~smart~He wore a shabby coat.
pristine~clean and as if new~spotless~soiled~The beach was pristine.
ostentatious~meant to impress others~showy~modest~They held an ostentatious wedding.`},

{t:"Error spotting and the June 2019 paper", f:"Past paper, error spotting", th:"Money and value",
l:`<p>Check every sentence in the same order. After a few days it takes ten seconds.</p>
<ol><li><b>Verb</b>: does it agree with the real subject?</li><li><b>Tense</b>: does it fit the time words?</li><li><b>Preposition</b>: is the pair right?</li><li><b>Article and noun</b>: countable or not?</li><li><b>Pronoun</b>: case and clear reference?</li><li><b>Pairs, lists and comparisons</b>: do both sides match?</li></ol>
<p>If all six pass, mark <b>No error</b> without fear.</p>
<p><b>Then</b> open <b>Past papers</b> and solve questions 1 to 20 of 23 June 2019. It looks quite different from 2017: one passage and then fifteen mixed grammar, idiom and usage questions.</p>`,
u:"Take a message you wrote this week and run the six checks on it.",
q:[
["Error","The committee have submitted / its report / to the minister.",0,"Its shows the committee is treated as singular, so has submitted."],
["Error","I am knowing him / since childhood / very well.",0,"Know is a state, and since needs the perfect: I have known him."],
["Error","He is one of the best player / in the team / this year.",0,"One of the best players."],
["Error","Despite of the rain, / the match / continued.",0,"Despite takes no of."],
["Error","The teacher, as well as the students, / was pleased / with the result.",3,"The verb agrees with teacher."],
["Error","She sings / more sweetly than / any girl in her class.",2,"She is in the class herself: any other girl."],
["Error","Scarcely had we reached home / when it began / to rain.",3,"Scarcely… when is correct."],
["Error","He told me yesterday / that he will come / if he had time.",1,"Past reporting verb: he would come."]],
w:`frugal~careful with money~thrifty~extravagant~She leads a frugal life.
affluent~rich~wealthy~impoverished~They live in an affluent suburb.
lucrative~making a lot of money~profitable~unprofitable~It is a lucrative business.
bankrupt~unable to pay debts~insolvent~solvent~The airline went bankrupt.
miserly~hating to spend money~stingy~generous~The miserly man had no heating.
squander~to waste~waste~conserve~He squandered his savings.
compensate~to pay for a loss~reimburse~penalise~The firm compensated the workers.
depreciate~to lose value~devalue~appreciate~Cars depreciate quickly.`},

{t:"Exam rehearsal", f:"Exam simulation", th:"Nature and health", test:20, bank:6, p:"p21",
l:`<p>No new topic today. Do the daily mix first, then one full mock: twenty questions in 20 minutes. Sit somewhere quiet, with no dictionary and no pause.</p><p>In the real Section A you have 60 minutes for 50 questions across English, aptitude, reasoning and computer fundamentals, so an average of 72 seconds each. Aim to finish English <b>early</b> and give the saved time to aptitude.</p><p><b>After it</b>: spend as long reviewing as you spent on the test.</p>`,
u:"Summarise the mock passage aloud in four sentences.",
q:[
["RC","The main point of the passage is that",["spoken handovers carry information that forms miss","electronic forms are inaccurate","nurses dislike technology","night shifts are too long"],"The form records what is known, and the conversation passes on what is suspected."],
["RC","The passage describes the electronic forms as all of the following EXCEPT",["unreliable","complete","legible","quick"],"The passage says complete, legible and quick."],
["RC","The author believes the managers' view of the nurses is",["mistaken","fair","generous","well researched"],"“It is more accurately read as…” corrects them."],
["RC","It can be inferred that the nurses who meet in the corridor",["think the conversation is worth their own time","are paid extra","have been ordered to meet","do not fill in the forms"],"They do it unpaid."],
["Correction","Before buying a laptop, <u>the price should be compared</u>.",["you should compare prices","comparing prices is needed","prices should be compared","the prices must be compared"],"The buyer must follow the comma."],
["Correction","This phone costs three times as much <u>than that one</u>.",["as that one","then that one","that one","than that one does"],"As much… as."],
["Correction","The course teaches you <u>to design circuits, testing them and how to repair them</u>.",["to design, test and repair circuits","designing, to test and repair circuits","to design circuits, testing and repair","how to design, testing and repairing circuits"],"The shortest parallel form."],
["Fill","Although the island is ____, it is ____ by thousands of birds.",["uninhabited; visited","crowded; visited","beautiful; admired","uninhabited; ignored"],"Although signals contrast: no people, many birds."],
["Fill","The data was ____, so the team had to ____ the experiment.",["unreliable; repeat","accurate; repeat","unreliable; publish","clear; cancel"],"So gives the result of bad data."],
["Fill","Critics called the plan ____, but it ____ beyond all expectations.",["unworkable; succeeded","excellent; succeeded","unworkable; failed","simple; collapsed"],"But reverses the expectation."],
["Error","Each of the candidates / were asked / to show an identity card.",1,"Each takes was."],
["Error","He has been working here / since five years / without a break.",1,"For a length of time: for five years."],
["Idiom","To <u>turn a deaf ear</u> to advice is to",["ignore it","hear it badly","follow it","repeat it"],"It means refusing to listen."],
["Fill","The results will be declared ____ 21 January.",["on","in","at","since"],"Dates take on."]],
w:`arid~very dry~parched~humid~Cacti grow in arid land.
fertile~able to produce crops~productive~barren~The valley is fertile.
toxic~poisonous~poisonous~harmless~The factory released toxic gas.
contagious~spreading by contact~infectious~non-communicable~Flu is contagious.
immune~protected from a disease~resistant~susceptible~Most adults are immune to it.
lethal~able to kill~deadly~life-giving~It was a lethal dose.
pollute~to make dirty or harmful~contaminate~purify~Plastic pollutes the sea.
hygienic~clean and free from germs~sanitary~unsanitary~Keep the kitchen hygienic.`},

{t:"Last full practice day", f:"Exam simulation", th:"Importance and interest", test:20, bank:6, p:"p22",
l:`<p>No new topic today. Take one mock in the morning and one in the evening, at the same hours as your exam slots if you can.</p><p>Compare your scores with the earlier mocks. A useful target is <b>45 out of 60</b>: sixteen right, three wrong, one left blank.</p><p><b>After it</b>: open <b>Mistakes</b> and clear as many as you can.</p>`,
u:"Say aloud the rule behind every question you got wrong.",
q:[
["RC","The passage is mainly concerned with",["why bamboo is rarely used in permanent buildings","how bamboo is grown in Asia","the superiority of steel","the history of scaffolding"],"The first paragraph ends with exactly that question."],
["RC","Untreated bamboo decays partly because it",["contains starch that attracts insects and fungi","grows too quickly","is too heavy","needs fertiliser"],"This is stated in paragraph two."],
["RC","Building codes have been slow to include bamboo because",["its poles vary from one to another","it is weak","it is illegal in Asia","engineers dislike plants"],"Codes rest on predictable behaviour, and no two poles are identical."],
["RC","The author's view of engineered bamboo is",["hopeful but balanced","completely negative","wildly enthusiastic","uninterested"],"It “may solve” the problem, “though at the price of” some simplicity."],
["Fill","Neither the driver nor the passengers ____ hurt.",["were","was","is","has been"],"The nearer subject is passengers."],
["Fill","They have already ____ their decision.",["made","make","did","making"],"Have + participle, and the pair is make a decision."],
["Fill","She rarely visits; we see her ____.",["once in a blue moon","at the eleventh hour","in the same boat","under the weather"],"It means very rarely."],
["Grammar","In “Better safe than sorry”, safe and sorry are",["adjectives","adverbs","nouns","verbs"],"Both describe a state of a person."],
["Fill","The old bridge is no longer ____.",["safe","safely","safety","save"],"After is we need an adjective."],
["Fill","He is ____ only child and ____ heir to the estate.",["an; an","a; an","an; a","a; a"],"Only has a vowel sound, and the h of heir is silent."],
["Error","If I would have known, / I would have / helped you.",0,"If I had known."],
["Error","The scenery / of Kashmir / are beautiful.",2,"Scenery is uncountable: is beautiful."],
["Vocab","“LASER” is read as a single word made of initial letters. It is",["an acronym","a portmanteau","a contraction","a synonym"],"Initial letters said as a word form an acronym."],
["Fill","He congratulated me ____ my success.",["on","for","at","with"],"Congratulate on."]],
w:`crucial~extremely important~vital~unimportant~This is a crucial step.
trivial~of little importance~petty~significant~Do not fight over trivial matters.
prominent~well known or standing out~eminent~unknown~She is a prominent lawyer.
tedious~long and boring~monotonous~fascinating~Data entry is tedious.
mundane~ordinary and dull~humdrum~extraordinary~He escaped his mundane routine.
intriguing~arousing curiosity~absorbing~uninteresting~That is an intriguing idea.
paramount~more important than anything~supreme~minor~Safety is paramount.
superfluous~more than is needed~redundant~necessary~Remove superfluous words.`},

{t:"Light review before the exam", f:"Revision only", th:"Calm and effort",
l:`<p>No new grammar today. One hour at most, then rest.</p>
<ul><li><b>20 minutes</b>: your Mistakes list.</li><li><b>20 minutes</b>: two word drills from all days.</li><li><b>10 minutes</b>: the eight quick questions below.</li></ul>
<p><b>Ten rules to carry in</b></p><ul class="two"><li>Nearer subject decides with nor and or.</li><li>Each and every are singular.</li><li>Since + point, for + length.</li><li>Finished time takes past simple.</li><li>A or an follows the sound.</li><li>Senior to, prefer to, insist on.</li><li>The opening phrase describes the next noun.</li><li>Lists keep one form.</li><li>As… as, more… than.</li><li>The answer to a passage is in the passage.</li></ul>
<p class="tip">Pack your admit card and an identity proof tonight, and follow the instructions printed on the admit card.</p>`,
u:"Nothing today. Sleep early.",
q:[
["Fill","Neither the teacher nor the students ____ late.",["were","was","is","has been"],"The nearer subject is students."],
["Fill","I have known her ____ 2019.",["since","for","from","by"],"2019 is a point in time."],
["Fill","She waited for ____ hour.",["an","a","the","no article"],"The h is silent."],
["Error","He is junior / than me / by a year.",1,"Junior to me."],
["Error","She likes / dancing, singing / and to paint.",2,"Parallel form: and painting."],
["Fill","The trip was called ____ owing to the storm.",["off","up","on","in"],"Call off means cancel."],
["Synonym","OBLIGATORY",["Compulsory","Voluntary","Helpful","Grateful"],"It means required."],
["Antonym","SCARCE",["Plentiful","Rare","Frightened","Empty"],"Rare is the synonym trap."]],
w:`serene~calm and peaceful~tranquil~turbulent~The lake was serene.
composed~calm and in control~poised~agitated~She stayed composed throughout.
endeavour~to try hard~strive~neglect~We endeavour to help.
persevere~to continue despite difficulty~persist~surrender~Persevere and you will pass.
meticulous~very careful about detail~painstaking~careless~He keeps meticulous notes.
strenuous~needing great effort~arduous~effortless~It was a strenuous climb.
placid~not easily upset~even-tempered~excitable~She has a placid nature.
fortitude~courage in pain or difficulty~courage~cowardice~He bore it with fortitude.`},

{t:"Harder reading passages", f:"Reading comprehension", th:"Planning and judgement", p:"p24",
l:`<p>Harder passages argue against a common belief. Follow the <b>turns</b>: <i>yet, but, however, the lesson is not… but</i>. The author's real view comes after the turn.</p>
<ul><li>Number the author's steps: common belief, problem, real view, example.</li><li>An option that repeats the <b>common belief</b> is a favourite trap.</li><li>For “the author would agree”, test each option against the final paragraph.</li></ul>`,
u:"Find an article that argues against a common belief. State the belief and the reply in two sentences.",
q:[
["RC","The author's main claim is that",["accuracy should be judged by a map's purpose","detailed maps are always better","transport maps are badly designed","accuracy does not matter"],"“Accuracy is always accuracy for a purpose.”"],
["RC","The first sentence of the passage presents",["a belief the author goes on to question","the author's conclusion","a proven fact","a quotation from a critic"],"Yet, in the next sentence, turns against it."],
["RC","Why would a map with stations in the wrong order be useless?",["Order is what the traveller needs","It would look untidy","It would show too many streets","Critics would complain"],"“Order is precisely what the traveller needs.”"],
["RC","The author regards the critics in the last sentence as",["using the wrong standard","careful and fair","entirely dishonest","skilled designers"],"They measured the maps against a purpose the maps never claimed."],
["RC","Which situation best matches the author's argument?",["A summary that leaves out details the reader does not need","A photograph enlarged to show every detail","A clock that shows the wrong time","A dictionary with missing pages"],"It omits things on purpose to serve its user."],
["RC","“Sacrificed” in this passage means",["given up deliberately","killed","lost by accident","offered to a god"],"The designer chooses what to leave out."],
["Fill","The lesson is not that speed is bad ____ that care comes first.",["but","and","or","so"],"Not… but… is the pair."],
["Error","The designer's skill / lies on deciding / what to omit.",1,"Lie in: lies in deciding."]],
w:`deliberate~done on purpose~intentional~accidental~It was a deliberate mistake.
impulsive~acting without thinking~rash~considered~Avoid impulsive purchases.
foresight~the ability to plan ahead~forethought~short-sightedness~Their foresight saved the firm.
feasible~possible to do~achievable~impracticable~Is the plan feasible?
arbitrary~based on chance, not reason~random~reasoned~The rule seems arbitrary.
pragmatic~practical rather than ideal~practical~idealistic~Take a pragmatic view.
rational~based on reason~logical~irrational~There is a rational explanation.
hasty~done too quickly~hurried~unhurried~Do not make a hasty choice.`},

{t:"One-word substitution", f:"Vocabulary", th:"People and society",
l:`<ul class="two"><li><b>-cracy</b> rule: democracy</li><li><b>-phobia</b> fear: claustrophobia, acrophobia</li><li><b>-logy</b> study: biology</li><li><b>-cide</b> killing: pesticide</li><li><b>-vorous</b> eating: herbivorous</li><li><b>philanthropist</b>: one who helps mankind</li><li><b>optimist / pessimist</b>: hopes for the best / expects the worst</li><li><b>illegible</b>: cannot be read</li><li><b>bilingual</b>: speaks two languages</li><li><b>posthumous</b>: after death</li><li><b>unanimous</b>: agreed by all</li><li><b>ambidextrous</b>: uses both hands equally well</li><li><b>anonymous</b>: without a name</li><li><b>amateur</b>: does it for pleasure, not money</li></ul>`,
u:"Describe five people you know with one exact word each, and say why.",
q:[
["Vocab","One who does something for pleasure, not money:",["amateur","veteran","professional","novice"],"From the Latin for lover."],
["Vocab","Handwriting that cannot be read is",["illegible","illiterate","eligible","invisible"],"Legible means readable."],
["Vocab","A decision agreed by everyone is",["unanimous","anonymous","autonomous","ambiguous"],"Anonymous means without a name."],
["Vocab","An award given after a person's death is",["posthumous","postponed","premature","perpetual"],"Post means after."],
["Vocab","Fear of closed spaces:",["claustrophobia","acrophobia","hydrophobia","xenophobia"],"Acrophobia is fear of heights."],
["Vocab","One who always expects the worst:",["pessimist","optimist","egoist","linguist"],"The opposite is optimist."],
["Vocab","Animals that eat only plants are",["herbivorous","carnivorous","omnivorous","voracious"],"Voracious means very hungry."],
["Vocab","A person who gives money to help others:",["philanthropist","philosopher","philatelist","misanthrope"],"A philatelist collects stamps, and a misanthrope dislikes people."]],
w:`orthodox~following accepted beliefs~conventional~unconventional~She holds orthodox views.
altruistic~caring for others before oneself~unselfish~selfish~It was an altruistic act.
eccentric~behaving oddly~unconventional~normal~My eccentric uncle keeps owls.
rustic~of the countryside~rural~urban~They rent a rustic cottage.
indigenous~originally from a place~native~foreign~These are indigenous plants.
secluded~quiet and away from people~isolated~exposed~We found a secluded beach.
cosmopolitan~including people of many countries~multicultural~provincial~Mumbai is cosmopolitan.
elite~the best or most powerful group~aristocracy~masses~Only the elite could attend.`},

{t:"Mixed grammar challenge", f:"Grammar, error spotting", th:"Thought and memory",
l:`<p>Four finer points that separate good scores from very good ones.</p>
<ul><li><b>Inversion</b>: after an opening negative, the helping verb comes first. <i>Never <b>have I</b> seen this.</i> <i>Not only <b>did he</b> sing…</i></li><li><b>Gerund or infinitive</b>: enjoy, avoid, finish, mind, deny + -ing. Want, decide, hope, refuse, promise + to.</li><li><b>Make, let, see, hear</b> + base verb: <i>made him <b>wait</b></i>. In the passive: <i>was made <b>to wait</b></i>.</li><li><b>Question tags</b>: positive with negative. <i>She can swim, <b>can't she</b>? Let's go, <b>shall we</b>? I am late, <b>aren't I</b>?</i></li></ul>`,
u:"Write three sentences that start with Never, Rarely and Not only.",
q:[
["Fill","Never ____ such a beautiful sunset.",["have I seen","I have seen","I saw","I had seen"],"Inversion after Never."],
["Fill","He avoided ____ my question.",["answering","to answer","answer","answered"],"Avoid + -ing."],
["Fill","Let's start now, ____?",["shall we","will we","don't we","let us"],"Let's takes shall we."],
["Fill","She made me ____ for an hour.",["wait","to wait","waiting","waited"],"Make + object + base verb."],
["Error","Not only he forgot / the tickets, / but he also lost his phone.",0,"Not only did he forget."],
["Error","He denied / to take / the money.",1,"Deny + -ing: taking."],
["Error","She was made / to repeat / the whole test.",3,"The passive of make takes to."],
["Fill","You have finished the report, ____?",["haven't you","have you","didn't you","don't you"],"Positive have takes haven't."]],
w:`contemplate~to think deeply about~ponder~disregard~He contemplated a career change.
recollect~to remember~recall~forget~I cannot recollect his name.
oblivious~not aware~unaware~conscious~He was oblivious to the danger.
perplexed~confused~baffled~enlightened~She looked perplexed.
profound~very deep or wise~deep~superficial~It had a profound effect.
discern~to see or recognise clearly~perceive~overlook~I could discern a faint light.
comprehend~to understand fully~understand~misunderstand~I did not comprehend the rule.
abstract~existing as an idea~theoretical~concrete~Beauty is an abstract idea.`},

{t:"Two-blank sentences at exam level", f:"Sentence completion", th:"Excess and restraint",
l:`<p>Difficult blanks use rarer words, but the logic stays the same. Plan the <b>direction</b> first, then remove options.</p>
<ul><li><b>Definition clue</b>: the sentence explains the blank itself after a comma, colon or semicolon.</li><li><b>Degree clue</b>: <i>not merely… but</i>, <i>even</i>, <i>indeed</i> ask for a <b>stronger</b> word of the same kind.</li><li><b>Time clue</b>: <i>once… now, initially… later</i> ask for opposites.</li><li>Watch natural pairs: <i>pass a test, allay fears, pose a threat, reach a verdict</i>.</li></ul>`,
u:"Create two blank-filling questions and try them on a friend.",
q:[
["Fill","Once ____ as a genius, the inventor died in ____.",["celebrated; obscurity","mocked; poverty","celebrated; glory","known; fame"],"Once signals a change from fame to being unknown."],
["Fill","The minister tried to ____ public fears, but his vague reply only ____ them.",["allay; increased","increase; allayed","allay; removed","ignore; calmed"],"But shows that the attempt failed."],
["Fill","She was not merely tired but utterly ____.",["exhausted","sleepy","rested","bored"],"A stronger word of the same kind."],
["Fill","The style is ____: not one word is wasted.",["concise","verbose","ornate","careless"],"The colon gives the definition."],
["Fill","Initially ____ of the new method, the farmers later adopted it with ____.",["sceptical; enthusiasm","fond; enthusiasm","sceptical; reluctance","aware; sorrow"],"Initially and later call for opposites."],
["Fill","The virus ____ a serious threat to public health.",["poses","puts","does","keeps"],"The natural pair is pose a threat."],
["Fill","His ____ lifestyle soon ____ the fortune he had inherited.",["extravagant; exhausted","frugal; exhausted","extravagant; doubled","simple; wasted"],"Spending freely uses up money."],
["Fill","The theory has ____ many tests, each of which has ____ its accuracy.",["survived; confirmed","failed; confirmed","survived; weakened","avoided; proved"],"Surviving tests and confirming go in the same direction."]],
w:`moderate~not extreme~temperate~extreme~Take moderate exercise.
abstain~to choose not to do~refrain~indulge~He abstains from alcohol.
insatiable~never satisfied~unquenchable~satisfiable~She has an insatiable curiosity.
austere~strict and simple~spartan~luxurious~The monks led an austere life.
exorbitant~far too expensive~overpriced~inexpensive~The rent is exorbitant.
restrain~to hold back~curb~release~He could not restrain his laughter.
gluttony~eating too much~overeating~abstemiousness~Festivals invite gluttony.
exaggerate~to make seem greater than true~overstate~understate~Do not exaggerate the risk.`},

{t:"Ordering sentences", f:"Reading, coherence", th:"Joining and breaking",
l:`<p>Sentence ordering trains the same skill that reading passages need: seeing how ideas connect.</p>
<ol><li>The <b>opening sentence</b> stands alone. It has no <i>this, he, however</i> that points backwards.</li><li>Find <b>pairs</b>: a noun first, its pronoun later; a problem, then its solution; <i>a</i> machine, then <i>the</i> machine.</li><li>Use time words: first, then, finally.</li><li>Use the options: if two begin with Q, start by testing Q.</li></ol>`,
u:"Cut a short news story into sentences, shuffle them, and rebuild it.",
q:[
["Order","P: It soon became the busiest in the state. Q: A small library opened in our town in 2010. R: Today it lends a thousand books a week.",["Q P R","P Q R","R Q P","Q R P"],"It refers to the library; today comes last."],
["Order","P: However, the lamp still did not work. Q: Ravi bought a new bulb. R: He then discovered that the plug was loose.",["Q P R","P Q R","R P Q","Q R P"],"However answers the purchase, and then gives the discovery."],
["Order","P: These waves can travel across an entire ocean. Q: When they reach shallow water, they rise sharply. R: An earthquake under the sea may create powerful waves.",["R P Q","P R Q","Q R P","R Q P"],"“These waves” needs R first, and reaching the shore comes last."],
["Order","P: As a result, the crops failed. Q: The rains did not come that year. R: Many families therefore left for the city.",["Q P R","P Q R","R Q P","Q R P"],"Cause, result, further result."],
["Fill","The lake was polluted. ____, fishing was banned.",["Consequently","Nevertheless","Similarly","Otherwise"],"The ban is a result."],
["Fill","He had no experience. ____, he was given the job.",["Nevertheless","Therefore","Moreover","Hence"],"It is an unexpected result."],
["Fill","Leave now; ____ you will miss the train.",["otherwise","therefore","however","besides"],"Otherwise means if not."],
["Fill","The flat is large. ____, it is close to the station.",["Moreover","However","Instead","Otherwise"],"It adds another advantage."]],
w:`cohesive~forming a united whole~united~fragmented~They are a cohesive team.
amalgamate~to join into one~merge~divide~The two banks amalgamated.
sever~to cut off~detach~attach~They severed all ties.
collaborate~to work together~cooperate~compete~Scientists collaborated on the vaccine.
rupture~to break or burst~burst~mend~The pipe ruptured.
disintegrate~to break into small pieces~crumble~assemble~The paper disintegrated in water.
affiliate~to connect formally~associate~disassociate~The college is affiliated to the university.
intact~complete and not damaged~unbroken~damaged~The parcel arrived intact.`},

{t:"More idioms, and cloze passage", f:"Idioms, fill in the blanks", th:"Hard words that appear often",
l:`<ul class="two"><li><b>break the ice</b>: start a conversation</li><li><b>burn one's fingers</b>: suffer from a risky act</li><li><b>a bolt from the blue</b>: a complete surprise</li><li><b>a storm in a teacup</b>: fuss about nothing</li><li><b>the last straw</b>: the final problem</li><li><b>read between the lines</b>: find the hidden meaning</li><li><b>leave no stone unturned</b>: try everything</li><li><b>by leaps and bounds</b>: very fast</li><li><b>in black and white</b>: in writing</li><li><b>cut corners</b>: do it cheaply or badly</li><li><b>on cloud nine</b>: very happy</li><li><b>a hard nut to crack</b>: a difficult problem</li></ul>
<p><b>Cloze passages</b>: read the whole text once before filling anything. A later sentence often decides an earlier blank.</p>`,
u:"Write a paragraph about your exam preparation with three of these idioms.",
q:[
["Idiom","News of his resignation came as <u>a bolt from the blue</u>.",["a complete surprise","a relief","a flash of lightning","an expected event"],"It means something sudden and unexpected."],
["Idiom","The police <u>left no stone unturned</u>.",["searched everywhere","broke the road","left quickly","gave up"],"It means trying every possibility."],
["Idiom","I want the agreement <u>in black and white</u>.",["in writing","without colour","in simple words","by tomorrow"],"It means written down."],
["Idiom","The builder cut corners, so the house was",["badly made","round in shape","finished late","very strong"],"Cutting corners means doing work cheaply and badly."],
["Cloze","Sleep is not wasted time. While we rest, the brain ____ what it learned during the day.",["strengthens","forgets","refuses","spends"],"The first sentence says that sleep is useful."],
["Cloze","Students who study all night ____ remember less than those who sleep.",["therefore","however","instead","otherwise"],"This is the result of the previous point."],
["Cloze","A short walk before bed may also help, ____ a bright screen often does the opposite.",["whereas","because","so that","unless"],"Whereas sets up a contrast."],
["Idiom","Our quarrel was only <u>a storm in a teacup</u>.",["a fuss about something small","a serious fight","a wet afternoon","an accident"],"It means much excitement over little."]],
w:`ubiquitous~found everywhere~omnipresent~rare~Phones are ubiquitous.
ephemeral~lasting a very short time~short-lived~enduring~Online trends are ephemeral.
enigma~a mystery~puzzle~clarification~He remains an enigma.
zealous~full of strong enthusiasm~fervent~apathetic~She is a zealous campaigner.
precarious~not safe or steady~insecure~secure~The ladder looked precarious.
exemplary~so good it should be copied~commendable~deplorable~His conduct was exemplary.
innate~present from birth~inborn~acquired~She has an innate sense of rhythm.
auspicious~suggesting future success~promising~ominous~It was an auspicious start.`},

{t:"Final mock and next steps", f:"Exam simulation", th:"Final set", test:20, bank:6, p:"p30",
l:`<p>The last mock: 20 questions, 20 minutes.</p><p>Compare it with mocks 1 and 2. If one question type is still weak, repeat that day's lesson and clear its items in <b>Mistakes</b>.</p><p>To keep your English growing: one editorial and eight new words a day, always learned inside a sentence.</p>`,
u:"Write half a page on how your English has changed this month.",
q:[
["RC","The passage mainly explains why",["old necessities survive as preferences","refrigeration failed","pickles are healthy","digital pictures are poor"],"“A limitation has outlived its cause and returned as a choice.”"],
["RC","According to the passage, salting and drying preserve food by",["making it unfit for microbes","cooling it","sealing it from air","improving its taste"],"“Inhospitable to microbes.”"],
["RC","The photographers are mentioned in order to",["give another example of the same process","criticise digital cameras","change the subject","show how film works"],"“A similar process can be seen elsewhere.”"],
["RC","It can be inferred that people today eat pickles mostly because",["they like the taste","they have no refrigerator","pickles are cheap","pickles are needed to survive"],"They are popular where they are unnecessary."],
["Correction","Looking out of the window, <u>a parade was seen by me</u>.",["I saw a parade","a parade was passing","there was a parade","the parade could be seen"],"I was looking."],
["Correction","The roads of this city are wider than <u>my town</u>.",["those of my town","that of my town","my town's are","of my town"],"Roads is plural, so those of."],
["Correction","He not only <u>speaks French but also German</u>.",["speaks not only French but also German","speaks French but also speaking German","French speaks but also German","speak French but also German"],"Read it as: He speaks not only French but also German. Each half must be followed by a noun."],
["Fill","The speech was meant to ____ the crowd, but it only ____ their anger.",["calm; deepened","anger; deepened","calm; cooled","amuse; ended"],"But shows that the aim failed."],
["Fill","Because the instructions were ____, no one was in ____.",["clear; doubt","vague; doubt","clear; agreement","long; time"],"Clear instructions leave no doubt."],
["Fill","Rarely ____ such a difficult question.",["have we faced","we have faced","we faced","we had faced"],"Inversion after Rarely."],
["Error","The informations / you gave me / was useful.",0,"Information has no plural: The information."],
["Error","Unless you do not work hard, / you will not / succeed.",0,"Unless already means if not: Unless you work hard."],
["Error","Neither of them / has replied / to my email.",3,"Neither is singular, so has is right."],
["Idiom","The project is growing <u>by leaps and bounds</u>.",["very quickly","very slowly","with many errors","in secret"],"It means with fast progress."]],
w:`adversity~difficulty and misfortune~hardship~prosperity~She showed courage in adversity.
acclaim~public praise~applause~criticism~The film won wide acclaim.
tangible~real and able to be touched~palpable~intangible~We need tangible results.
aloof~not friendly, keeping apart~standoffish~approachable~He seemed aloof.
verdict~a decision, especially in court~ruling~indecision~The jury gave its verdict.
rectify~to put right~amend~worsen~We will rectify the error.
amiable~friendly and pleasant~genial~disagreeable~He is an amiable host.
pinnacle~the highest point~summit~nadir~She is at the pinnacle of her career.`}
];
