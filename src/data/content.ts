const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

export const IMAGES = {
  hero: u('photo-1507679799987-c73779587ccf', 2200),
  suitMan: u('photo-1519085360753-af0119f7cbe7'),
  classicSuit: u('photo-1594938298603-c8148c4dae35'),
  winterStreet: u('photo-1520975954732-35dd22299614'),
  library: u('photo-1507842217343-583bb7270b66', 2000),
  reading: u('photo-1512820790803-83ca734da794'),
  writing: u('photo-1455390582262-044cdead277a'),
  cafe: u('photo-1521017432531-fbd92d768814'),
  dinner: u('photo-1414235077428-338989a2e8c0'),
  cityDusk: u('photo-1513635269975-59663e0ac1ad'),
  suit: u('photo-1507679799987-c73779587ccf'),
  portrait: u('photo-1507003211169-0a1dd7228f2d'),
  watch: u('photo-1523170335258-f5ed11844a49'),
  coffeeJournal: u('photo-1499750310107-5fef28a66643'),
  books: u('photo-1497633762265-9d179a990aa6'),
  shelves: u('photo-1521587760476-6c12a4b040da'),
  atelier: u('photo-1558769132-cb1aea458c5e'),
  clothes: u('photo-1434389677669-e08b4cac3105'),
  stars: u('photo-1444703686981-a3abbc4d4fe3'),
  nebula: u('photo-1462331940025-496dfbfc7564'),
  landscape: u('photo-1470071459604-3b5ec3a7fe05'),
  mountain: u('photo-1506905925346-21bda4d32df4'),
  friends: u('photo-1511632765486-a01980e01a18'),
  chess: u('photo-1529699211952-734e80c4d42b'),
  fitness: u('photo-1534438327276-14e5300c3a48'),
  beard: u('photo-1506794778202-cad84cf45f1d'),
  handshake: u('photo-1521791136064-7986c2920216'),
  building: u('photo-1486406146926-c627a92ad1ab'),
}

export interface Lesson { heading: string; body: string; points: string[] }
export interface Pillar {
  id: string; numeral: string; title: string; subtitle: string; short: string;
  image: string; quote: string; quoteBy: string;
  intro: string[]; why: string; lessons: Lesson[]; mistakes: string[];
  exercise: { title: string; steps: string[] }; reflection: string; practiceLabel: string;
}

export const PILLARS: Pillar[] = [
  {
    id: 'physical', numeral: 'I', title: 'Physical Excellence', subtitle: 'The Architecture of an Attractive Presence',
    short: 'A strong, well-kept body and considered presentation — fitness, grooming, style and posture.',
    image: IMAGES.fitness, quote: 'A healthy body is the guest-chamber of the soul; a sick body is a prison.', quoteBy: 'After Epicurus',
    intro: [
      'Physical attractiveness is never only a matter of facial features, height or genetics. Grooming, health, posture, clothing and energy influence how a person is perceived — often before a single word is spoken.',
      'The goal here is not an unrealistic bodybuilding standard. It is a body that is strong, capable and energetic, presented with care. Think less “cover model”, more “a man who takes himself seriously enough to be well-kept”.',
    ],
    why: 'People instinctively read health and self-respect from appearance. Clean grooming, good posture and clothes that fit signal competence and attentiveness — qualities others trust long before they know your name.',
    lessons: [
      { heading: 'Train for capability, not display', body: 'Build an athletic base through strength training, cardiovascular endurance, core strength and mobility. Strength, endurance, cardiovascular fitness, flexibility and body composition are different qualities — train each deliberately, but sustainably.', points: ['2–4 strength sessions weekly: compound movements first', 'Zone-2 cardio or brisk walks for heart and recovery', 'Daily mobility: hips, thoracic spine, shoulders', 'Sleep 7–9 hours — muscle, skin and mood are built at night'] },
      { heading: 'Grooming is quiet communication', body: 'Facial skincare, haircare, beard maintenance or a clean shave, oral hygiene, nails, fragrance and clean clothes are not vanity. They are courtesy toward everyone who meets you.', points: ['Cleanse, moisturise, SPF — three steps, every day', 'Haircut every 3–4 weeks; nails trimmed and clean', 'Fragrance: one or two sprays, never announced before you', 'Brush, floss, and keep lips and hands matter-of-factly cared for'] },
      { heading: 'Fit beats fashion', body: 'Elegance without desperate effort comes from fit, fabric and restraint. A tailored navy suit, a well-cut knit, quality basics — timeless pieces worn confidently will outlast any trend cycle.', points: ['Shoulders and trousers hemmed correctly matter most', 'Build a capsule wardrobe around navy, charcoal, white, olive, brown', 'Natural fabrics — wool, cotton, linen, leather — breathe and drape', 'Footwear polished; watch and accessories minimal'] },
      { heading: 'Posture is presence made visible', body: 'Stand naturally upright, shoulders relaxed, comfortable eye contact, unhurried gestures. Confidence should look natural, never rehearsed.', points: ['Chin level, chest open, weight evenly distributed', 'Walk as if you have somewhere worthwhile to be', 'Sit composed; hands visible, movements deliberate', 'Drop nervous habits — fidgeting tells the opposite story'] },
    ],
    mistakes: ['Chasing a physique copied from social media instead of sustainable strength', 'Over-applying fragrance so the room meets you before you speak', 'Wearing clothes a size too small to “look bigger”', 'Neglecting sleep, teeth and nails while buying expensive labels'],
    exercise: { title: 'The 7-Day Presentation Audit', steps: ['Day 1 — Photograph your everyday posture; note one correction', 'Day 2–3 — Establish the three-step skincare routine', 'Day 4 — Try on every garment; donate what does not fit', 'Day 5 — One full workout + 10 minutes of mobility', 'Day 6 — Polish shoes, clean accessories, choose tomorrow’s outfit tonight', 'Day 7 — Walk one route with deliberate posture and greet people with eye contact'] },
    reflection: 'If a stranger judged only my grooming, posture and energy today, what story would they tell about me? What is one small, visible upgrade I can make this week?',
    practiceLabel: 'I completed today’s training / grooming ritual',
  },
  {
    id: 'presence', numeral: 'II', title: 'Masculine Presence', subtitle: 'Quiet Confidence — Commanding Respect Without Demanding It',
    short: 'Composure, self-respect, decisiveness and emotional stability. Strength that reassures rather than intimidates.',
    image: IMAGES.suitMan, quote: 'He who is not contented with what he has would not be contented with what he would like to have.', quoteBy: 'Socrates',
    intro: [
      'Masculine presence is not loudness. It is the combination of composure, self-respect, decisiveness, reliability, courage and emotional stability — a grounded centre that others can lean on without feeling diminished.',
      'A strong man is not someone who never experiences difficult emotions. He is someone who can experience them without allowing them to dictate every action.',
    ],
    why: 'People relax around a man who is steady. Presence earned through reliability and calm under pressure invites trust; presence performed through dominance invites resistance.',
    lessons: [
      { heading: 'Confidence vs. arrogance', body: 'Confidence says, “I know what I bring to the table.” Arrogance says, “I am better than everyone at the table.” The first is quiet; the second needs an audience.', points: ['Know your strengths — and accept your limitations aloud', 'Be comfortable with silence; do not fill every pause', 'Speak without rushing; avoid over-explaining yourself', 'Receive criticism without emotional collapse'] },
      { heading: 'Self-respect in practice', body: 'Boundaries, kept promises and a respected calendar are the daily mechanics of self-respect. Saying no without hostility protects both parties.', points: ['Keep small promises exactly — they compound into character', 'Leave one-sided relationships; do not beg for inclusion', 'Take responsibility for mistakes first, before being asked', 'Never trade moral principles for approval'] },
      { heading: 'Emotional composure', body: 'Recognise triggers before they steer you. Process embarrassment, anger and rejection privately where possible; communicate disagreement respectfully in public.', points: ['Pause four seconds before reacting when provoked', 'Name the emotion silently: “I am embarrassed” — naming tames it', 'Disagree with ideas, never with a person’s dignity', 'Rejection stings; composure decides what it means'] },
      { heading: 'Leadership and responsibility', body: 'Take initiative, make decisions, accept accountability. Protect without controlling; support without keeping score.', points: ['Volunteer for the unglamorous task', 'When plans fail, you own your part first', 'Calm during uncertainty is a form of leadership', 'Dependability: be the person arrangements can be built around'] },
    ],
    mistakes: ['Mistaking emotional suppression for strength — numbness is not composure', 'Dominating conversations to feel significant', 'Seeking constant validation and calling it confidence', 'Competing with everyone, including people you love'],
    exercise: { title: 'The Composure Drill (5 days)', steps: ['Notice one trigger each day and write it down verbatim', 'Practise the 4-second pause before your next three responses', 'Say no once, kindly and without a long explanation', 'Keep one small promise with exactness', 'End the week: which situation tested you most, and how did you answer?'] },
    reflection: 'When was the last time pressure revealed my character? Did I become louder — or steadier? What would steadiness have looked like?',
    practiceLabel: 'I chose composure over reaction today',
  },
  {
    id: 'intellect', numeral: 'III', title: 'Intellectual Sophistication', subtitle: 'Become a Man With an Interesting Mind',
    short: 'Curiosity across philosophy, science, literature and art — and the humility to say “I don’t know”.',
    image: IMAGES.library, quote: 'The possession of knowledge does not kill the sense of wonder and mystery. There is always more mystery.', quoteBy: 'Anaïs Nin',
    intro: [
      'An intellectually curious person can make ordinary conversations extraordinary. Imagine discussing astronomy, literature, psychology, history, philosophy, music and art — without making anyone feel lectured.',
      'That lightness is intellectual sophistication: depth held with humility, learning worn like good tailoring — present, never boastful.',
    ],
    why: 'Minds are attractive. A man who asks wonderful questions and explains complex ideas simply gives people something rarer than flattery: a fascinating hour.',
    lessons: [
      { heading: 'Develop a curious mind', body: 'Rotate through philosophy, psychology, literature, astronomy, physics, history, economics, art, music, technology and biology. One honest question a day builds a remarkable inner library.', points: ['Follow one thread for a week: maps, stars, Stoics, jazz…', 'Ask “why does this actually happen?” before memorising facts', 'Keep a commonplace book — one quotation, one idea, one question daily', 'Learn to explain simply; if you cannot, you do not yet understand'] },
      { heading: 'Conversational intelligence', body: 'Replace “What do you do?” with “What is something you have been genuinely interested in lately?” Then explore their answer before offering your own.', points: ['Ask thoughtful questions; follow the thread, not your ego', 'Listen actively — summarise before you respond', 'Share observations, not lectures', 'Know when to stop talking; leave people wanting more'] },
      { heading: 'Literature and expression', body: 'Poetry, classic novels and essays train empathy, imagination and expression. Pride and Prejudice teaches perception; Meditations teaches governance of the self.', points: ['Read 20 minutes daily — fiction is empathy practice', 'Journal: write to think clearly, not to impress', 'Build vocabulary by reading aloud occasionally', 'Collect one line you wish you had written'] },
      { heading: 'Intellectual humility', body: '“I don’t know.” “I hadn’t considered that.” “Tell me more.” A sophisticated mind does not need to win disagreements; it wants reality more accurately.', points: ['Say “I don’t know, but I’ll find out” — then actually find out', 'Change your mind in public when evidence asks you to', 'Separate ideas from identities when debating', 'Curiosity beats certainty in every room'] },
    ],
    mistakes: ['Name-dropping books instead of having read them', 'Correcting people on trivia to feel superior', 'Monologues disguised as conversation', 'Treating learning as performance for dates rather than joy'],
    exercise: { title: 'One Week of Wonder', steps: ['Pick one fascinating question per day from the Observatory below', 'Read one short essay or chapter aligned to it', 'Write three sentences: what changed in your understanding?', 'Use one great question in a real conversation', 'Friday: record the best conversation of the week in your journal'] },
    reflection: 'What did I learn this week that I could talk about for ten joyful minutes without preparing? What subject have I ignored out of fear of looking foolish?',
    practiceLabel: 'I learned one fascinating thing today',
  },
  {
    id: 'emotional', numeral: 'IV', title: 'Emotional Intelligence', subtitle: 'Become Someone People Feel Comfortable Around',
    short: 'Self-awareness, empathy and regulation — the pillar that decides how every other quality lands.',
    image: IMAGES.landscape, quote: 'Between stimulus and response there is a space. In that space is our power to choose our response.', quoteBy: 'Viktor Frankl',
    intro: [
      'A man can be physically attractive, intelligent and well-dressed, yet still be unpleasant to be around. Emotional intelligence determines whether people leave your presence calmer or more guarded.',
      'It is learning to understand emotions — your own first — communicate honestly, respond to conflict without cruelty, and build relationships where people feel seen rather than managed.',
    ],
    why: 'Most romantic and social failures are not failures of looks or charm; they are failures of attunement. Emotional intelligence is what turns acquaintance into trust.',
    lessons: [
      { heading: 'Self-awareness first', body: 'Identify your emotional patterns, insecurities, fears, triggers and recurring mistakes. You cannot regulate what you refuse to notice.', points: ['Keep a trigger log for one week — situations, feelings, actions', 'Name emotions precisely: envy is not anger; shame is not fear', 'Ask one trusted person how you come across under stress', 'Notice your communication habits when tired or hungry'] },
      { heading: 'Empathy without performance', body: 'Understand perspectives, read emotional cues, listen without immediately correcting, and validate feelings without pretending to agree.', points: ['Listen fully before advising — most people want to be heard first', '“That sounds frustrating” costs nothing and gives much', 'Suspend judgment long enough to understand a story', 'Remember meaningful details; they prove you were listening'] },
      { heading: 'Regulation, not suppression', body: 'Emotional availability is not weakness. Express appreciation, affection and even anger honestly — cleanly, without dumping or disappearing.', points: ['Apologise sincerely, specifically, without “if I offended you”', 'Ask for help when you need it; support others without becoming their saviour', 'Communicate difficult feelings before they become explosions', 'Repair ruptures quickly with people you value'] },
      { heading: 'Making people feel seen', body: 'Recognise achievements, give sincere compliments, ask follow-ups. The goal is not psychological tricks — it is genuine attentiveness to other human beings.', points: ['Compliment effort and character, not only appearance', 'Follow up days later: “How did the presentation go?”', 'Celebrate others without making it about you', 'Respect boundaries visibly — trust follows'] },
    ],
    mistakes: ['Suppressing everything until it erupts sideways', 'Fixing every feeling instead of hearing it', 'Weaponising calm: going silent to punish', 'Calling jealousy or control “protectiveness”'],
    exercise: { title: 'The Emotional Mirror — Daily (7 min)', steps: ['Morning: predict one likely trigger today', 'When it happens: pause, breathe, choose the mature response', 'Evening: write the trigger, your impulse, your actual response', 'Note what the mature response protected: dignity, trust, time', 'Weekly: spot the pattern. That pattern is your curriculum'] },
    reflection: 'Which emotion do I least like admitting — in myself or to others? What would change if I handled it with honesty instead of armour?',
    practiceLabel: 'I responded thoughtfully instead of reacting today',
  },
  {
    id: 'social', numeral: 'V', title: 'Social Charisma', subtitle: 'Interesting, Approachable and Memorable — Without Performance',
    short: 'Conversation, humour, etiquette and body language that make rooms warmer wherever you enter.',
    image: IMAGES.cafe, quote: 'No man is an island, entire of itself; every man is a piece of the continent.', quoteBy: 'John Donne',
    intro: [
      'A gentleman navigates formal dinners, college events, professional rooms and quiet friendships without losing authenticity. Social ease is a learnable skill, not a personality lottery.',
      'Charisma, rightly understood, is not manipulation. It is the visible sum of attention, warmth and poise — people remember how you made them feel included.',
    ],
    why: 'Opportunities, friendships and romance all begin socially. A man who can enter a room gracefully — greet, listen, contribute, leave well — multiplies every other quality he owns.',
    lessons: [
      { heading: 'Social confidence', body: 'Introduce yourself naturally, join group discussions, speak to unfamiliar people, handle awkward silences, participate without dominating, and leave gracefully.', points: ['Open with context, not a résumé: “I enjoyed the talk — what struck you?”', 'Comfortable eye contact: roughly 70% while listening', 'Silences are not emergencies; let the other person breathe', 'Closing well — “Good speaking with you” — is a skill itself'] },
      { heading: 'Body language that relaxes rooms', body: 'Open posture, natural gestures, relaxed expression, respectful distance and confident walking demonstrate natural confidence — never an exaggerated performance.', points: ['Uncross arms and body when greeting someone new', 'Face people fully; angles read as disinterest', 'Nod, smile genuinely, mirror energy modestly', 'Respectful distance: close enough to hear, far enough to relax'] },
      { heading: 'Humour with a clean edge', body: 'Observational humour, playfulness, timing and storytelling elevate any gathering. Mild self-deprecation works; humiliating others never does.', points: ['Observe what everyone notices but nobody says — kindly', 'Self-deprecating once, lightly; never your core identity', 'Timing beats volume — land the line and move on', 'If the joke needs a victim, drop it'] },
      { heading: 'Etiquette is social intelligence', body: 'Introductions, table manners, punctuality, gratitude and respect for service staff are simply other people’s comfort taken seriously.', points: ['Introduce people by name and one interesting fact', 'Be on time; treat waiting staff with conspicuous respect', 'Thank people specifically, promptly, warmly', 'Handle disagreements quietly and without theatrics'] },
    ],
    mistakes: ['Regarding charisma as tricks instead of attentiveness', 'Dominating groups to prove worth', 'Phone in hand while someone is speaking', 'Forgetting names — the smallest gift is free to give'],
    exercise: { title: 'The Conversation Room, Practised Live', steps: ['Start one conversation daily with an open, curious question', 'Practise one story told in under two minutes', 'At one gathering: introduce two people to each other', 'Give one sincere, specific compliment daily', 'Write down the best exchange of the week — what made it work?'] },
    reflection: 'After my company, do people tend to feel more included or more compared? What is one social habit I can improve this month?',
    practiceLabel: 'I practised social ease with someone today',
  },
  {
    id: 'romance', numeral: 'VI', title: 'Romantic Depth', subtitle: 'The Art of Being a Thoughtful and Genuine Romantic',
    short: 'Attraction without manipulation: thoughtfulness, honest communication, courtship — and grace in rejection.',
    image: IMAGES.dinner, quote: 'He loved her, not for herself alone, but for herself and himself.', quoteBy: 'After Jane Austen',
    intro: [
      'Romance is not a collection of techniques for obtaining attention. It is an expression of affection, emotional courage, thoughtfulness, respect and genuine appreciation.',
      'There is no universal formula for making every woman attracted to you — nor should there be. A healthy relationship requires mutual interest, shared values and two whole people choosing each other freely.',
    ],
    why: 'Attraction is multifaceted: appearance, personality, compatibility, humour, values, communication, confidence, timing and individual preference. The part fully in your control is becoming someone thoughtful, honest and consistent.',
    lessons: [
      { heading: 'Becoming a thoughtful romantic', body: 'Remember meaningful occasions, plan considerate dates, express appreciation, give thoughtful gifts and write heartfelt messages. Consistency is romance’s love language.', points: ['Notice preferences and honour them — her tea, his quiet table', 'Plan dates around the person, not a generic script', 'Small, timely appreciation beats grand occasional gestures', 'Be consistent: enthusiasm that vanishes confuses everyone'] },
      { heading: 'Romantic communication', body: 'Express attraction honestly, compliment meaningfully, communicate intentions clearly, discuss expectations early, and handle rejection gracefully.', points: ['Compliment something specific and true — effort, wit, courage', 'State interest plainly once; do not play hard-to-get games', 'Vulnerability shared gradually builds real intimacy', 'Clear intentions protect both people from confusion'] },
      { heading: 'The art of courtship', body: 'Get to know someone, build mutual comfort, express interest honestly, respect boundaries, understand consent, recognise reciprocal attraction — and accept incompatibility with dignity.', points: ['Courtship is discovery, not a campaign to “win” someone', 'Boundaries are information to respect, not obstacles to overcome', 'Reciprocity matters: pursue mutuality, not conquest', 'Consent is enthusiastic, ongoing and freely given'] },
      { heading: 'Becoming a good partner', body: 'Reliability, loyalty, emotional availability, shared responsibility, mutual respect, healthy independence and graceful conflict resolution — sustained for years, not performed for weeks.', points: ['Be the person who shows up on ordinary Tuesdays', 'Maintain your own friendships, missions and growth', 'Resolve conflict about the problem, never attack the person', 'Appreciation expressed daily keeps love intelligible'] },
    ],
    mistakes: ['Treating romance as strategy and people as scores', 'Grand gestures without everyday attentiveness', 'Pursuing someone who has clearly declined — dignity begins with hearing “no”', 'Jealousy and control disguised as devotion'],
    exercise: { title: 'The Thoughtful Gesture List', steps: ['Write a handwritten note to someone you appreciate — send it', 'Curate a five-track playlist for a friend’s hard week', 'Plan one detail-perfect afternoon around another person’s tastes', 'Remember one meaningful date or achievement and acknowledge it', 'Reflect: how did thoughtfulness, not expense, create the memory?'] },
    reflection: 'A gentleman knows how to express interest — and how to gracefully accept when it is not reciprocated. Where in my romantic life do I need more honesty, and where more restraint?',
    practiceLabel: 'I expressed appreciation thoughtfully today',
  },
  {
    id: 'character', numeral: 'VII', title: 'Character & Integrity', subtitle: 'The Foundation of Everything',
    short: 'Without character, every other quality becomes performance. This pillar gives the rest their meaning.',
    image: IMAGES.mountain, quote: 'The soul becomes dyed with the colour of its thoughts.', quoteBy: 'Marcus Aurelius',
    intro: [
      'A well-dressed man without integrity is merely well-dressed. An intelligent man without humility becomes arrogant. A confident man without empathy becomes intimidating. A romantic man without respect becomes manipulative.',
      'Character is the foundation that gives every other quality meaning — and it should remain recognisable when nobody is watching, when you are frustrated, unsuccessful, or have nothing to gain.',
    ],
    why: 'People eventually meet the man behind the presentation. Integrity is what makes all six other pillars believable over a lifetime.',
    lessons: [
      { heading: 'Moral integrity', body: 'Honesty, accountability, reliability, fairness, compassion, respect, humility, courage and gratitude — practised when they cost something.', points: ['Tell the truth even when a polished lie is available', 'Admit mistakes before being caught', 'Treat service staff, strangers and rivals identically: with dignity', 'Gratitude spoken aloud, often'] },
      { heading: 'Personal discipline', body: 'Consistent routines, kept commitments, time and finance managed responsibly, destructive habits refused. Discipline is self-respect organised.', points: ['Small promises kept daily build an unshakeable reputation', 'Manage money and time as if your future self is a friend', 'Finish postponed commitments — they tax the mind', 'Routines free willpower for worthy things'] },
      { heading: 'Purpose beyond approval', body: 'Career, craft, friendships, family, creativity and personal missions give a man a life no romantic attention could ever replace.', points: ['Develop professional competence quietly and deeply', 'Pursue one creative or physical mastery for its own sake', 'Keep friendships alive with initiative, not nostalgia', 'Ambition without sacrificing humanity'] },
      { heading: 'Humility and consistency', body: 'Respect people regardless of status, learn from criticism, and remain the same man in success, failure, frustration and solitude.', points: ['No superiority complexes — dignity is not hierarchical', 'Criticism is data; extract it, discard the sting', 'Same character when nobody is watching', 'Success without looking down; failure without collapsing'] },
    ],
    mistakes: ['Performing virtue for an audience', 'Compromising principles for approval or romance', 'Confusing stubbornness with integrity', 'Being impressive in public and careless in private'],
    exercise: { title: 'Write Your Gentleman’s Code', steps: ['Draft ten principles in your own words (starter code is in the Dashboard)', 'Choose one principle to be tested by this week’s circumstances', 'When tested: act on it once, visibly to yourself', 'Evening reflection: did my conduct match my code when it cost me?', 'Revise the code quarterly — character is edited, not declared'] },
    reflection: 'If my closest friends described my character when I am frustrated or unsuccessful, would they describe the man I aspire to be? What single habit would close that gap?',
    practiceLabel: 'I acted on my code today, quietly',
  },
]

export interface Book { title: string; author: string; category: string; why: string; lesson: string; difficulty: 'Gentle' | 'Moderate' | 'Demanding'; order: number }
export const BOOKS: Book[] = [
  { title: 'Meditations', author: 'Marcus Aurelius', category: 'Philosophy', why: 'A Roman emperor’s private notebook on governing himself — the founding text of composed masculinity.', lesson: 'Control what is yours: judgment, impulse, desire. Accept the rest.', difficulty: 'Moderate', order: 1 },
  { title: 'Letters to a Young Poet', author: 'Rainer Maria Rilke', category: 'Poetry', why: 'Advice on solitude, patience and living the questions — written with unmatched tenderness.', lesson: 'Live the questions now; perhaps you will gradually live into the answers.', difficulty: 'Gentle', order: 2 },
  { title: "Man's Search for Meaning", author: 'Viktor Frankl', category: 'Psychology', why: 'Written from the camps, a psychiatrist’s map of meaning, dignity and inner freedom.', lesson: 'Between stimulus and response lies our freedom to choose attitude.', difficulty: 'Moderate', order: 3 },
  { title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Literature', why: 'The sharpest training in perception, pride, prejudice and how first impressions deceive.', lesson: 'Notice your own prejudices before judging anyone else’s character.', difficulty: 'Gentle', order: 4 },
  { title: 'The Picture of Dorian Gray', author: 'Oscar Wilde', category: 'Literature', why: 'A dazzling, unsettling novel about beauty, youth and the price of unexamined desire.', lesson: 'Charm without character corrodes; beauty pursued above all else devours.', difficulty: 'Moderate', order: 5 },
  { title: 'Great Expectations', author: 'Charles Dickens', category: 'Literature', why: 'Ambition, class, gratitude and love — a young man’s education in becoming worthy.', lesson: 'True gentility is conduct, not circumference of wealth or welcome.', difficulty: 'Moderate', order: 6 },
  { title: 'Letters from a Stoic', author: 'Seneca', category: 'Philosophy', why: '124 letters on time, wealth, death and friendship — practical Stoicism at its finest.', lesson: 'We suffer more in imagination than in reality; learn to use time well.', difficulty: 'Moderate', order: 7 },
  { title: 'Emotional Intelligence', author: 'Daniel Goleman', category: 'Psychology', why: 'The landmark popular account of self-awareness, empathy and social skill.', lesson: 'Knowing your emotions is the first skill of governing them.', difficulty: 'Gentle', order: 8 },
  { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', category: 'Psychology', why: 'How intuition misleads and deliberate thought protects — essential intellectual hygiene.', lesson: 'Your first judgment is a hypothesis, not a verdict.', difficulty: 'Demanding', order: 9 },
  { title: 'Nonviolent Communication', author: 'Marshall Rosenberg', category: 'Communication', why: 'A compassionate grammar for expressing needs without blame or demand.', lesson: 'Say what you observe, feel, need and request — leave accusation out.', difficulty: 'Gentle', order: 10 },
  { title: 'How to Win Friends and Influence People', author: 'Dale Carnegie', category: 'Communication', why: 'The classic manual of sincere appreciation, listening and making others feel important.', lesson: 'Talk in terms of the other person’s interests; remember their name.', difficulty: 'Gentle', order: 11 },
  { title: 'The Republic', author: 'Plato', category: 'Philosophy', why: 'Justice, virtue and the well-ordered soul — demanding, rewarding, foundational.', lesson: 'Order in the soul precedes order in any city, or any life.', difficulty: 'Demanding', order: 12 },
]

export const WEEKS = [
  { title: 'Week One — Personal Foundation', days: ['Evaluate your current habits honestly', 'Improve your grooming routine', 'Organise your wardrobe; remove what does not fit', 'Practise comfortable, natural posture', 'Train — strength or a long walk', 'Read for 30 minutes', 'Reflect on your first week in the journal'] },
  { title: 'Week Two — Social Confidence', days: ['Initiate a conversation with someone new', 'Practise active listening — summarise before responding', 'Give someone a sincere, specific compliment', 'Tell a two-minute story well', 'Participate in one group discussion', 'Practise comfortable eye contact', 'Reflect on your social interactions'] },
  { title: 'Week Three — Emotional Intelligence', days: ['Identify one emotional trigger', 'Respond rather than react — take the pause', 'Listen without interrupting, three times', 'Express appreciation to someone', 'Practise accepting criticism calmly', 'Acknowledge a mistake aloud', 'Reflect on your emotional development'] },
  { title: 'Week Four — Character & Romance', days: ['Complete a postponed commitment', 'One act of kindness with no recognition', 'Explore a new intellectual subject deeply', 'Write a thoughtful personal reflection', 'Communicate a boundary kindly and clearly', 'Express genuine appreciation to someone', 'Reflect on your relationships'] },
].map((w, wi) => ({ title: w.title, days: w.days.map((d, di) => ({ day: wi * 7 + di + 1, title: d })) }))
export const ALL_DAYS = WEEKS.flatMap(w => w.days)
export const DAY_29_30 = [
  { day: 29, title: 'Evaluate all seven pillars — retake the assessment' },
  { day: 30, title: 'Write your personal Gentleman’s Code' },
]
export const CHALLENGES = [...ALL_DAYS, ...DAY_29_30]

export const DAILY_ROUTINE = [
  { time: 'Morning', items: ['Wake consistently; make the bed', 'Hygiene — skincare, teeth, grooming', 'Move: train, walk or stretch', 'A real breakfast', 'Dress deliberately for the day ahead', 'Review three priorities'] },
  { time: 'During the Day', items: ['Work with concentration; phone away', 'Treat every person with respect', 'Practise active listening once, consciously', 'Learn one interesting thing', 'Hold your posture; keep commitments', 'Communicate thoughtfully'] },
  { time: 'Evening', items: ['Train if not completed earlier', 'Read — twenty minutes minimum', 'One hobby or craft, screen-free', 'Maintain a friendship with initiative', 'Reflect: one lesson from today', 'Prepare tomorrow; sleep adequately'] },
]

export const GROOMING_CHECKLIST = ['AM skincare: cleanse, moisturise, SPF', 'Hair styled; beard trimmed or clean shave', 'Teeth brushed + flossed; breath fresh', 'Nails clean and trimmed', 'Body hygiene; deodorant, not perfume clouds', 'Fragrance: 1–2 sprays, wrists or chest', 'Clothes clean, ironed, lint-free', 'Shoes polished; watch & accessories clean']

export const ASSESSMENT: { pillar: string; label: string; qs: string[] }[] = [
  { pillar: 'physical', label: 'Physical Presentation', qs: ['I train consistently and sleep adequately', 'My grooming (skin, hair, teeth, nails) is deliberate', 'My clothes fit well and suit the occasion', 'My posture communicates ease and confidence'] },
  { pillar: 'presence', label: 'Masculine Presence', qs: ['I remain composed under criticism or pressure', 'I keep small promises exactly', 'I can say no kindly, without hostility or long excuses', 'I take responsibility for mistakes before being asked'] },
  { pillar: 'intellect', label: 'Intellectual Curiosity', qs: ['I read or study something new every week', 'I can explain complex ideas simply', 'I ask questions that open conversations, not close them', 'I can comfortably say “I don’t know”'] },
  { pillar: 'emotional', label: 'Emotional Intelligence', qs: ['I recognise my emotional triggers as they happen', 'I listen fully before advising or correcting', 'I apologise sincerely and specifically when wrong', 'People seem relaxed and heard around me'] },
  { pillar: 'social', label: 'Social Confidence', qs: ['I can start conversations with unfamiliar people', 'I participate in groups without dominating', 'My humour lifts rooms without targets', 'I remember names and meaningful details'] },
  { pillar: 'romance', label: 'Romantic Maturity', qs: ['I express interest honestly and directly, once', 'I respect boundaries and hear “no” with grace', 'I am consistent — not intense one week, absent the next', 'My affection is thoughtful rather than performative'] },
  { pillar: 'character', label: 'Character & Integrity', qs: ['My conduct is the same when nobody is watching', 'I treat people identically regardless of status', 'I finish postponed commitments rather than avoiding them', 'I have purpose and responsibilities beyond approval'] },
]

export interface ConvChoice { text: string; curiosity: number; respect: number; clarity: number; feedback: string }
export interface ConvScenario { title: string; setting: string; prompt: string; choices: ConvChoice[] }
export const CONVERSATIONS: ConvScenario[] = [
  { title: 'Meeting Someone New', setting: 'A bookshop café. She is reading Rilke.', prompt: 'You would like to speak. What do you open with?', choices: [
    { text: '“What do you do?”', curiosity: 1, respect: 3, clarity: 3, feedback: 'Safe, but closed. It asks for a job title and ends most conversations there. Trade the résumé question for curiosity about her inner life.' },
    { text: '“You picked Rilke — are you a poetry person, or is he new to you?”', curiosity: 5, respect: 5, clarity: 4, feedback: 'Excellent. Observant, specific, and it invites a story rather than a label. Notice the detail; ask about the person.' },
    { text: '“I read that last year. Honestly it changed my life — let me tell you why…”', curiosity: 1, respect: 2, clarity: 2, feedback: 'You made it about you within ten seconds. Interest in her experience must precede your own.' },
  ]},
  { title: 'A Difference of Opinion', setting: 'Dinner with friends. A lively debate about cities vs. countryside life.', prompt: 'Your view differs from the group’s favourite speaker. You…', choices: [
    { text: 'Wait for a breath, then: “I see it differently — may I offer the other side briefly?”', curiosity: 3, respect: 5, clarity: 4, feedback: 'Firm and courteous. You asked permission, kept it brief, and protected the relationship while disagreeing.' },
    { text: 'Correct him firmly with three statistics.', curiosity: 1, respect: 1, clarity: 4, feedback: 'Accurate, perhaps — and socially costly. Winning a point by diminishing a person is a poor trade among friends.' },
    { text: 'Say nothing; let it go entirely.', curiosity: 1, respect: 3, clarity: 1, feedback: 'Peaceful, but if dishonest silence is your habit, your real views disappear. Disagreement, done kindly, is a gift.' },
  ]},
  { title: 'With an Intellectually Curious Person', setting: 'A colleague mentions an article about memory and dreams.', prompt: 'Best response?', choices: [
    { text: '“Tell me more — what part of it stayed with you?”', curiosity: 5, respect: 5, clarity: 4, feedback: 'Perfect follow-up: it hands her the thread and asks about experience, not abstracts. Conversations deepen on such questions.' },
    { text: '“Dreams research is mostly speculation, honestly.”', curiosity: 1, respect: 1, clarity: 3, feedback: 'You dismissed her enthusiasm to display superiority. Curiosity first; critique, if needed, much later.' },
    { text: 'Change the subject to your weekend plans.', curiosity: 1, respect: 2, clarity: 2, feedback: 'A missed door. She offered you her mind; the gentleman walks through.' },
  ]},
  { title: 'Joining a Group Discussion', setting: 'Friends are discussing a film none of you expected to love.', prompt: 'You have a thought. You…', choices: [
    { text: 'Add one observation and invite responses: “The last scene rewrote the whole film for me — did it land for you?”', curiosity: 4, respect: 5, clarity: 4, feedback: 'Contribute, then distribute the floor. This is participation without domination.' },
    { text: 'Deliver a five-minute analysis of the director’s career.', curiosity: 1, respect: 2, clarity: 3, feedback: 'Knowledge delivered as a monologue becomes furniture. Short turns keep the conversation alive.' },
    { text: 'Scroll your phone until a lull you can own completely.', curiosity: 1, respect: 1, clarity: 1, feedback: 'Absence dressed as waiting. Groups forgive quiet; they notice contempt.' },
  ]},
  { title: 'Meeting Someone With Different Interests', setting: 'A new acquaintance is passionate about competitive chess. You know little.', prompt: 'You…', choices: [
    { text: '“I know almost nothing — what do you love most about it?”', curiosity: 5, respect: 5, clarity: 4, feedback: 'Honest ignorance plus genuine interest is irresistible. People teach willingly when not made to feel superior for knowing.' },
    { text: 'Pretend enthusiasm and nod along.', curiosity: 1, respect: 2, clarity: 1, feedback: 'Feigned interest leaks quickly and reads as condescension. Ask one real question instead.' },
    { text: 'Steer back to topics you know well.', curiosity: 2, respect: 2, clarity: 3, feedback: 'Safe for your ego, dull for everyone else. Let expertise rotate around the table.' },
  ]},
  { title: 'A Misunderstanding', setting: 'A friend believes you criticised her work behind her back. You did not.', prompt: 'You…', choices: [
    { text: '“I’m sorry you heard that — it isn’t true, and I can see why it would hurt. Let me show you what I actually said.”', curiosity: 3, respect: 5, clarity: 5, feedback: 'Empathy first, facts second, evidence third. Repair relationships the way you would want yours repaired.' },
    { text: '“You’re overreacting — I never said anything.”', curiosity: 1, respect: 1, clarity: 3, feedback: 'Even if true, dismissal makes an enemy of a friend. Acknowledge the feeling before defending the fact.' },
    { text: 'Avoid her until it hopefully blows over.', curiosity: 1, respect: 1, clarity: 1, feedback: 'Silence reads as guilt. Ruptures heal fastest when approached directly and kindly.' },
  ]},
]

export const MIRROR = [
  { title: 'Someone jokes about your appearance', impulsive: 'Snap back with a sharper insult about theirs — and enjoy it for exactly one second.', mature: 'Smile, own it lightly: “Guilty — my barber and I are working on it.” Then move the moment on.', why: 'Self-deprecating ease signals security. Counter-attacks signal that the joke found its nerve. Confidence absorbs; insecurity retaliates.' },
  { title: 'Someone disagrees with your opinion', impulsive: 'Raise your voice, repeat yourself louder, and treat agreement as surrender terms.', mature: '“What’s your strongest reason?” — then genuinely weigh it before replying.', why: 'Disagreement is information about another mind. The man who can hear it without flinching keeps both his dignity and his friendships.' },
  { title: 'Someone you like does not reciprocate', impulsive: 'Pursue harder, withdraw in punishment, or recruit mutual friends to campaign for you.', mature: 'Express interest once, clearly. If it is not returned, accept with quiet dignity and invest in your life.', why: 'Attraction cannot be demanded, and “no” is not an insult to your worth. Grace under rejection is the truest test of romantic maturity.' },
  { title: 'Someone misunderstands your intentions', impulsive: 'Accuse them of bad faith and relitigate every past conversation at volume.', mature: 'Clarify once, calmly, with evidence — then let your subsequent conduct do the rest.', why: 'Most misunderstandings are accidents of wording, not malice. Clarity without heat protects both the truth and the relationship.' },
  { title: 'You realise you made a mistake', impulsive: 'Hide it, blame circumstances, or hope nobody connects it to you.', mature: 'Name it first, specifically: “That error was mine. Here is how I am fixing it.”', why: 'Voluntary accountability builds more trust in a minute than a year of flawless performance. Integrity is mistake owned, not mistake avoided.' },
]

export interface Outfit { name: string; category: string; pieces: string[]; palette: string[]; fabric: string; footwear: string; note: string; image: string }
export const OUTFITS: Outfit[] = [
  { name: 'The Navy Classic', category: 'Formal', pieces: ['Single-breasted navy suit', 'White Oxford shirt', 'Silk navy tie, subtle knit optional', 'Pocket square — white, simple fold'], palette: ['#1d2a4a', '#f5f2ea', '#6b4f2e', '#111111'], fabric: 'Super 120s worsted wool', footwear: 'Brown Oxford shoes', note: 'The suit that fits every serious room. Tailoring first; logo nowhere.', image: IMAGES.suitMan },
  { name: 'The Boardroom, Softened', category: 'Business Casual', pieces: ['Charcoal blazer', 'Light blue shirt, open collar', 'Stone chinos', 'Minimal leather belt'], palette: ['#2b2b2e', '#b9c9d8', '#cfc3a8', '#5a3d24'], fabric: 'Wool-blend blazer, cotton twill', footwear: 'Suede loafers', note: 'Authority without armour. The blazer does the work; the shirt relaxes it.', image: IMAGES.suit },
  { name: 'Coffee & Conversation', category: 'Smart Casual', pieces: ['Cream knit polo or fine turtleneck', 'Tailored olive trousers', 'Unstructured blazer optional'], palette: ['#e8dcc3', '#5b5b45', '#8a6a45', '#20242a'], fabric: 'Merino knit, cotton herringbone', footwear: 'Leather sneakers or boots', note: 'Approachable intelligence. Knitwear invites; tailoring reassures.', image: IMAGES.cafe },
  { name: 'The Clean Everyday', category: 'Everyday Casual', pieces: ['Quality white tee or Oxford shirt', 'Dark straight jeans, no distressing', 'Canvas or denim jacket'], palette: ['#f5f2ea', '#23262b', '#33506e', '#ffffff'], fabric: 'Heavy cotton, Japanese denim', footwear: 'Clean white sneakers', note: 'Basics executed perfectly beat novelty executed loudly. Fit is everything.', image: IMAGES.clothes },
  { name: 'Evening, Considered', category: 'Evening Wear', pieces: ['Black suit or midnight-blue tuxedo', 'Black bow tie or slim black tie', 'Patent or polished dress shoes'], palette: ['#0d0d10', '#171b26', '#f5f2ea', '#C6A36B'], fabric: 'Wool barathea, satin lapel', footwear: 'Black patent Oxfords', note: 'Evening elegance is restraint in low light: one texture, one shine, nothing shouted.', image: IMAGES.dinner },
  { name: 'Summer Linen', category: 'Summer Wear', pieces: ['Stone or sand linen suit', 'White or sky-blue linen shirt', 'No tie; loafers without socks'], palette: ['#d8cbb2', '#f5f2ea', '#b9c9d8', '#8a6a45'], fabric: 'Linen or linen-wool blend', footwear: 'Tan suede loafers', note: 'Wrinkles are permitted; slovenliness is not. Linen breathes like manners should.', image: IMAGES.cityDusk },
  { name: 'Winter Layers', category: 'Winter Wear', pieces: ['Charcoal overcoat, knee-length', 'Turtleneck or roll-neck knit', 'Wool trousers; scarf in deep tone'], palette: ['#232326', '#4a3f35', '#6e2f2f', '#8a8378'], fabric: 'Camel-hair blend coat, merino knit', footwear: 'Leather Chelsea boots', note: 'An overcoat is the gentleman’s signature in winter. Buy once, wear a decade.', image: IMAGES.winterStreet },
  { name: 'The Nehru Jacket', category: 'Traditional Indian', pieces: ['Ivory or sand kurta', 'Charcoal Nehru jacket (modi jacket)', 'Tailored churidar or trousers'], palette: ['#efe6d4', '#2b2b2e', '#8a6a45', '#6b4f2e'], fabric: 'Cotton-silk kurta, textured jacket', footwear: 'Tan juttis or polished loafers', note: 'Tradition tailored clean. Let one piece — the jacket — carry the ceremony.', image: IMAGES.library },
]

export const STYLE_IDENTITIES = [
  { name: 'The Classic Gentleman', image: IMAGES.classicSuit, essence: 'Timeless tailoring, navy and white, Oxford shoes, minimal accessories.', pieces: ['Navy suit, white shirt', 'Brown Oxford shoes', 'Simple strap watch', 'No visible logos, ever'] },
  { name: 'The Intellectual Romantic', image: IMAGES.reading, essence: 'Knitwear, turtlenecks, tailored trousers, leather footwear, earthy colours — a man from a good bookshop.', pieces: ['Camel or olive turtleneck', 'Tailored corduroy or wool trousers', 'Leather Chelsea boots', 'A book carried like an accessory — because it is one'] },
  { name: 'The Modern Minimalist', image: IMAGES.portrait, essence: 'Neutral palettes, clean silhouettes, quality basics, contemporary tailoring.', pieces: ['Monochrome knit + trouser', 'Structured minimal coat', 'Matte leather sneakers', 'One quiet timepiece'] },
]

export const OBSERVATORY = [
  { q: 'Why does the universe expand — and what is it expanding into?', field: 'Astronomy', seed: 'Space is not a container filling up; spacetime itself stretches. Galaxies ride that stretching like raisins in rising dough — and there is no “edge” asking to be filled.' },
  { q: 'How does the brain construct a memory?', field: 'Neuroscience', seed: 'Memory is reconstruction, not recording. Each recall rebuilds the scene — which is why two honest people remember one evening differently.' },
  { q: 'Why does music move us before we understand it?', field: 'Music & Mind', seed: 'Melody plays with expectation: tension, delay, release. The shiver you feel at a resolved chord is prediction, rewarded.' },
  { q: 'How do social hierarchies emerge in a new group?', field: 'Society', seed: 'Within minutes, groups sort by warmth cues — voice, posture, generosity with attention. Status follows who makes others feel valued.' },
  { q: 'What makes a line of poetry unforgettable?', field: 'Literature', seed: 'Compression plus surprise: familiar words arranged so precisely that a lifetime feeling fits in eight syllables.' },
  { q: 'How does the body adapt to exercise — really?', field: 'Body', seed: 'Stress, then repair, then surplus. Muscle, bone and heart all overbuild slightly beyond yesterday’s demand. Character, trained rightly, does the same.' },
  { q: 'Why do we judge character so quickly — and so wrongly?', field: 'Psychology', seed: 'The halo effect: one pleasing trait dyes everything else gold. Knowing this is the first step to judging people fairly — including yourself.' },
]

export const DEFAULT_CODE = [
  'I will respect every individual regardless of status.',
  'I will never sacrifice integrity for approval.',
  'I will communicate honestly, even when honesty is inconvenient.',
  'I will remain curious throughout my life.',
  'I will take responsibility for my actions before being asked.',
  'I will respect boundaries — mine and everyone else’s.',
  'I will develop my physical and intellectual capabilities steadily.',
  'I will express affection without manipulation.',
  'I will remain humble in success and composed in failure.',
  'I will treat myself and others with dignity.',
]

export const JOURNAL_PROMPTS = [
  'What did I learn today that surprised me?',
  'Which conversation mattered most, and why?',
  'Where did I respond rather than react — or wish I had?',
  'What am I grateful for, specifically?',
  'Which small promise did I keep today?',
  'What would my future self thank me for doing now?',
]
