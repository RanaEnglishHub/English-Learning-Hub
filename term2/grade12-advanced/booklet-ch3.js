/* Term 2 Activity Booklet · Grade 12 Advanced · Chapter 3: Compete or Cooperate?
   Original activities that follow the CCG lesson order. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 3: Compete or Cooperate?',
  weeks: [
    { week: 1, lessons: [
      { n: '1–2', title: 'What Do You Mean?', focus: 'Listening', goal: 'use intonation, stress and context to understand implied meaning.',
        vocab: ['off guard', 'residential', 'administrative', 'commercial', 'sector', 'rush'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['off guard', 'residential', 'administrative', 'commercial', 'sector', 'rush'],
            right: ['not prepared for something sudden', 'where people live rather than work', 'related to managing an organisation', 'related to buying and selling', 'one part of an economy, e.g. education', 'a time when many people hurry to do something'] },
          { t: 'gap', title: 'Use the words', box: ['off guard', 'residential', 'administrative', 'commercial', 'sector', 'rush'],
            items: [['The interviewer\'s question caught me ___.', 'off guard'], ['Please take the form to the ___ office.', 'administrative'], ['This is a quiet ___ area with no shops.', 'residential'], ['The tourism ___ employs thousands of people.', 'sector'], ['Avoid the morning ___ by leaving early.', 'rush'], ['The district has become a busy ___ centre.', 'commercial']] },
          { t: 'mcq', title: 'Implied meaning', intro: 'What does the speaker really mean?', qs: [
            { q: '"Well, it\'s an… interesting idea." (slow, falling tone)', o: ['The speaker has doubts.', 'The speaker loves the idea.', 'The speaker didn\'t hear it.'], a: 0 },
            { q: '"Oh, GREAT. Another meeting." (stress on great)', o: ['The speaker is annoyed.', 'The speaker is genuinely happy about it.', 'The speaker forgot the meeting.'], a: 0 },
            { q: '"So you\'re saying the deadline is Monday?"', o: ['checking understanding', 'disagreeing with someone', 'changing the subject'], a: 0 },
            { q: '"I wouldn\'t say no to a coffee."', o: ['a polite yes', 'a clear refusal', 'a complaint about coffee'], a: 0 }
          ] },
          { t: 'listen', title: 'Listening: at the registration office', intro: 'Listen for meaning and implied attitude.',
            script: 'Student: Excuse me, is this where I register for the summer internship? Officer: Yes, but did you preregister online? Student: Preregister? Sorry, I didn\'t know I had to. Officer: Well, it was on the website. In capital letters. Student: Oh… I see. Is it too late? Officer: Technically, the deadline was yesterday. But… let me check. You\'re lucky; there\'s one place left in the commercial sector. Fill in this form and turn it in before five. Student: Thank you so much! Could you tell me where the administrative office is? Officer: Second floor, next to the lifts.',
            qs: [
              { q: 'What does the student want to do?', o: ['register for an internship', 'apply for a university course', 'complain about the website'], a: 0 },
              { q: 'What does "In capital letters" imply?', o: ['The information was very clear.', 'The website has a spelling mistake.', 'The officer can\'t read small text.'], a: 0 },
              { q: 'How does the officer\'s attitude change?', o: ['from critical to helpful', 'from friendly and polite to angry', 'from helpful to rude'], a: 0 },
              { q: 'When must the form be turned in?', o: ['before five', 'tomorrow', 'at the end of next week'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Reading Between the Lines', correct: true,
            text: ['Linguists say that up to half of what we mean is never said directly. Instead, we rely on tone, stress and shared knowledge. "Could you possibly…?" sounds polite, but in a workplace it is often an instruction. Misunderstandings happen most when people from different cultures assume that others will "read between the lines" in the same way.'],
            items: [['Linguists say we always say exactly what we mean.', false, 'up to half is implied'], ['"Could you possibly…?" can be an instruction.', true], ['Cultural differences can cause misunderstandings.', true]] },
          { t: 'write', title: 'Short writing', task: 'Write 4 short dialogues where the speaker\'s meaning is implied, not stated. Explain the real meaning under each.', lines: 6 }
        ] },
      { n: '3–4', title: 'What Do You Mean?', focus: 'Speaking', grammar: 'Indirect questions', fl: 'FL.42 Checking understanding and clarifying', goal: 'use formal language and indirect questions in role-plays.',
        vocab: ['defense', 'preregister', 'turn in', 'revenue', 'administrative', 'residential'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['defense', 'preregister', 'turn in', 'revenue', 'administrative'],
            right: ['protection against attack or criticism', 'register in advance', 'submit; hand in', 'income, especially of a business or government', 'concerned with organisation and management'] },
          { t: 'gap', title: 'Use the words', box: ['defense', 'preregister', 'turn in', 'revenue', 'administrative', 'residential'],
            items: [['You must ___ online before the event.', 'preregister'], ['Please ___ your application by Thursday.', 'turn in'], ['Tourism generates significant ___ for the city.', 'revenue'], ['She spoke in ___ of her decision.', 'defense'], ['___ staff handle student records.', 'Administrative'], ['The new tower is ___, not commercial.', 'residential']] },
          { t: 'transform', title: 'Grammar: indirect questions', intro: 'Rewrite as polite indirect questions.', items: [
            ['Where is the administrative office? (Could you tell me…)', 'Could you tell me where the administrative office is?'], ['When is the deadline? (Do you know…)', 'Do you know when the deadline is?'], ['Did I fill in the form correctly? (I was wondering if…)', 'I was wondering if I had filled in the form correctly.'], ['How much does the course cost? (Would you mind telling me…)', 'Would you mind telling me how much the course costs?'], ['Why was my application rejected? (Could you explain…)', 'Could you explain why my application was rejected?']] },
          { t: 'gap', title: 'Functional language: checking and clarifying', box: ['Sorry, I didn\'t quite catch', 'Do you mean that', 'Just to confirm', 'Could you clarify', 'In other words'],
            items: [['___ your surname. Could you spell it?', 'Sorry, I didn\'t quite catch'], ['___, the interview is at 10 a.m.?', 'Just to confirm'], ['___ what "residential" includes?', 'Could you clarify'], ['___ I need to come in person?', 'Do you mean that'], ['___, the fee is non-refundable.', 'In other words']] },
          { t: 'speak', title: 'Formal role-plays', cards: [['Situation 1', 'A student asks a university officer about scholarship requirements.'], ['Situation 2', 'A customer asks a bank employee about opening an account.'], ['Situation 3', 'An applicant checks interview details with an HR manager.']],
            bank: 'Could you tell me…? · I was wondering if… · Just to confirm… · Sorry, I didn\'t quite catch… · Would you mind…?' },
          { t: 'mcq', title: 'Extra reading: an email of enquiry',
            text: ['Dear Admissions Office, I am writing to enquire about the Engineering Foundation Programme. I was wondering whether students who did not preregister can still apply. In addition, could you tell me when the final deadline for turning in documents is? I would be grateful if you could clarify whether an interview is required. Yours faithfully, Maryam Al Ali'],
            qs: [
              { q: 'What is the purpose of the email?', o: ['to ask for information', 'to complain about a programme', 'to withdraw an application'], a: 0 },
              { q: 'Which phrase is an indirect question?', o: ['could you tell me when the deadline is', 'Dear Admissions Office, I am writing to enquire', 'Yours faithfully'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: formal email', task: 'Write a formal email (100–120 words) asking about a summer course. Include at least three indirect questions.', lines: 8 }
        ] }
    ] },
    { week: 2, lessons: [
      { n: '5–6', title: 'I Never Made It to the NFL', focus: 'Reading & Viewing', goal: 'identify tone and attitude in a personal narrative.',
        vocab: ['perseverance', 'adversity', 'fundamentals', 'sportsmanship', 'ambition', 'head-fake learning'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['perseverance', 'adversity', 'fundamentals', 'sportsmanship', 'ambition', 'head-fake learning'],
            right: ['continuing despite difficulties', 'difficult or unlucky situations', 'the basic, most important skills', 'fair and respectful behaviour in sport', 'a strong wish to achieve something', 'learning something important indirectly while doing something else'] },
          { t: 'gap', title: 'Use the words', box: ['perseverance', 'adversity', 'fundamentals', 'sportsmanship', 'ambition', 'head-fake learning'],
            items: [['Her ___ is to become a surgeon.', 'ambition'], ['Shaking hands after losing shows good ___.', 'sportsmanship'], ['The coach made us practise the ___ every day.', 'fundamentals'], ['___ helped him finish the marathon.', 'Perseverance'], ['She succeeded despite great ___.', 'adversity'], ['Through football, we learned teamwork; that was ___.', 'head-fake learning']] },
          { t: 'mcq', title: 'Reading: a personal narrative', text: [
            'When I was nine, I had one ambition: to play in the NFL. I never made it. At the time, that felt like the greatest failure of my life. Looking back, however, I realise that football taught me far more than how to throw a ball.',
            'My coach was tough. He made us practise the fundamentals until our legs shook, and he never accepted excuses. Once, after a terrible practice, he shouted at me for twenty minutes. An assistant later told me: "When he stops criticising you, that\'s when you should worry: it means he\'s given up on you."',
            'That lesson has stayed with me. Feedback, even harsh feedback, is a sign that someone believes in you.'],
            qs: [
              { q: 'What is the writer\'s attitude to not reaching the NFL now?', o: ['grateful for what he learned', 'still bitter and very disappointed', 'indifferent to it'], a: 0 },
              { q: 'What does the assistant\'s comment imply?', o: ['Criticism showed the coach cared.', 'The coach disliked the writer.', 'The writer should quit football and try another sport.'], a: 0 },
              { q: 'Which word best describes the tone of the last paragraph?', o: ['reflective', 'light and humorous', 'angry'], a: 0 },
              { q: 'What is the main message?', o: ['Feedback is a sign of belief in you.', 'Coaches should never shout at players.', 'Football is the best sport for children.'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Failure as a Teacher', correct: true,
            text: ['Many successful people describe failure as their best teacher. Before becoming a bestselling author, J.K. Rowling was rejected by twelve publishers. The inventor James Dyson built over 5,000 prototypes before his vacuum cleaner worked. Psychologists say what matters is not avoiding failure but developing the perseverance to learn from it.'],
            items: [['Rowling was rejected by twelve publishers.', true], ['Dyson\'s first prototype worked perfectly.', false, 'he built over 5,000'], ['Psychologists advise avoiding failure at all costs.', false, 'learn from it']] },
          { t: 'write', title: 'Short writing', task: 'Describe a time when criticism helped you improve. What was the tone of the feedback, and how did you feel? (80–100 words)', lines: 7 }
        ] },
      { n: '7–8', title: 'Dreams and Ambitions', focus: 'Writing & Representing', grammar: 'Past simple', fl: 'FL.31 Describing past experiences', goal: 'write a reflective narrative about a past ambition.',
        vocab: ['self-esteem', 'criticism', 'ambition', 'achievement', 'feedback loop', 'perseverance', 'adversity'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['self-esteem', 'criticism', 'achievement', 'feedback loop'],
            right: ['how much you value yourself', 'comments about what is wrong', 'something successful you have done', 'a process where results are used to improve'] },
          { t: 'gap', title: 'Use the words', box: ['self-esteem', 'criticism', 'ambition', 'achievement', 'feedback loop', 'perseverance'],
            items: [['Winning the debate was her greatest ___.', 'achievement'], ['Constructive ___ helps students grow.', 'criticism'], ['Praise can boost a child\'s ___.', 'self-esteem'], ['Weekly quizzes create a ___ for learning.', 'feedback loop'], ['His ___ is to study medicine abroad.', 'ambition'], ['With ___, she passed on her third try.', 'perseverance']] },
          { t: 'gap', title: 'Grammar: past simple', intro: 'Write the past simple.', items: [
            ['When I ___ (be) ten, I ___ (want) to be an astronaut.', 'was / wanted'], ['I ___ (spend) hours reading about space.', 'spent'], ['My teacher ___ (give) me a book about NASA.', 'gave'], ['I ___ (not / become) an astronaut, but I ___ (choose) engineering.', 'didn\'t become / chose'], ['That dream ___ (teach) me to aim high.', 'taught']] },
          { t: 'mcq', title: 'Extra reading: a reflective paragraph',
            text: ['As a child, I dreamed of becoming a professional swimmer. I trained every morning at five and competed in national events. When I was fifteen, a shoulder injury ended that ambition. At first, I felt lost. However, the discipline I developed in the pool helped me in my studies, and I now coach young swimmers. Looking back, I realise that the dream did not fail; it simply changed shape.'],
            qs: [
              { q: 'What ended the writer\'s ambition?', o: ['an injury', 'losing interest', 'a lack of money'], a: 0 },
              { q: 'What does "it simply changed shape" mean?', o: ['The dream led to something new.', 'The writer still swims every day.', 'The pool was rebuilt.'], a: 0 },
              { q: 'Which phrase signals reflection?', o: ['Looking back, I realise', 'I trained every morning at five', 'When I was fifteen'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: reflective narrative', task: 'Write a reflective narrative (180–220 words) about an ambition you had as a child. What happened, and what did you learn?', lines: 13,
            plan: ['The ambition', 'What you did', 'The turning point', 'Your feelings', 'What you learned'], check: ['past simple', 'feelings', 'reflection (Looking back…)', 'paragraphs'] }
        ] }
    ] },
    { week: 3, lessons: [
      { n: '9–10', title: 'Competition and Cooperation in Nature', focus: 'Listening', goal: 'identify the main points and details in a lecture.',
        vocab: ['ecosystem', 'migratory', 'predatory', 'ferocious', 'desolate', 'reserves', 'teem', 'marathon'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['ecosystem', 'migratory', 'predatory', 'ferocious', 'desolate', 'reserves', 'teem'],
            right: ['all living things in an area and how they interact', 'travelling to another region each year', 'hunting other animals for food', 'very fierce and violent', 'empty and without life', 'supplies kept for later use', 'be full of living things'] },
          { t: 'gap', title: 'Use the words', box: ['ecosystem', 'migratory', 'predatory', 'ferocious', 'desolate', 'reserves', 'teem', 'marathon'],
            items: [['Coral reefs ___ with fish.', 'teem'], ['Flamingos are ___ birds.', 'migratory'], ['The penguins\' journey is a true ___.', 'marathon'], ['Antarctica can seem a ___ place.', 'desolate'], ['Penguins rely on fat ___ during winter.', 'reserves'], ['Sharks are ___ fish.', 'predatory'], ['The mangroves form a rich ___.', 'ecosystem'], ['A ___ storm hit the colony.', 'ferocious']] },
          { t: 'listen', title: 'Listening: a lecture on emperor penguins', intro: 'Listen and note the main points.',
            script: 'Today we\'ll look at one of nature\'s most remarkable examples of cooperation: the emperor penguin. Every winter, these birds walk up to one hundred kilometres across the ice to their breeding grounds, a true polar marathon. Temperatures can fall to minus forty degrees, with ferocious winds. To survive, thousands of males huddle together, taking turns to move from the cold outer edge to the warm centre. Each male protects an egg on his feet for about two months, surviving only on his fat reserves. Without cooperation, very few would survive. Yet the same penguins compete fiercely for mates and food in summer. Nature, it seems, rewards both competition and cooperation.',
            qs: [
              { q: 'What is the main point of the lecture?', o: ['Penguins survive by cooperating.', 'Penguins are predatory birds.', 'Antarctica is far too cold for any life.'], a: 0 },
              { q: 'How far do the penguins walk?', o: ['up to 100 km', 'about 10 km', 'over 1,000 km'], a: 0 },
              { q: 'How do males stay warm?', o: ['by taking turns in the huddle', 'by digging under the snow', 'by moving north to the warmer open sea'], a: 0 },
              { q: 'What does the speaker conclude?', o: ['Nature rewards both strategies.', 'Competition is always more useful.', 'Cooperation never happens in summer.'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Cleaner Fish', correct: true,
            text: ['On coral reefs, small cleaner wrasse fish remove parasites from much larger, predatory fish. Remarkably, the big fish wait patiently at "cleaning stations" and do not eat the cleaners. Both benefit: the big fish stay healthy, and the cleaners get food. Scientists call this kind of relationship mutualism.'],
            items: [['Cleaner fish eat parasites from bigger fish.', true], ['The big fish usually eat the cleaners.', false, 'they do not'], ['Only the cleaner fish benefits.', false, 'both benefit']] },
          { t: 'write', title: 'Short writing: lecture notes', task: 'Write organised notes on the penguin lecture: main point, three details, conclusion.', lines: 6, plan: ['Main point', 'Details', 'Conclusion'] }
        ] },
      { n: '11–12', title: 'Speaking from an Outline', focus: 'Speaking', grammar: 'Adverbial linkers', fl: 'FL.25 Giving presentations', goal: 'give a presentation about cooperation or competition in nature.',
        vocab: ['affectionate', 'awkward', 'catastrophic', 'disposition', 'retreat', 'ecosystem', 'migratory'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['affectionate', 'awkward', 'catastrophic', 'disposition', 'retreat'],
            right: ['showing love and care', 'clumsy or uncomfortable', 'causing great damage', 'a person\'s or animal\'s natural character', 'move back or away'] },
          { t: 'gap', title: 'Use the words', box: ['affectionate', 'awkward', 'catastrophic', 'disposition', 'retreat'],
            items: [['Penguins look ___ on land but graceful in water.', 'awkward'], ['Dolphins have a friendly ___.', 'disposition'], ['Melting ice could be ___ for polar bears.', 'catastrophic'], ['Elephants are ___ towards their young.', 'affectionate'], ['The wolves had to ___ when the bear appeared.', 'retreat']] },
          { t: 'gap', title: 'Grammar: adverbial linkers for presentations', box: ['To begin with', 'Moreover', 'Conversely', 'As a result', 'To sum up'],
            items: [['___, let\'s define cooperation.', 'To begin with'], ['Ants work together to build nests. ___, they share food.', 'Moreover'], ['Lions cooperate when hunting. ___, they compete for status.', 'Conversely'], ['The pack shares the work. ___, more cubs survive.', 'As a result'], ['___, nature needs both strategies.', 'To sum up']] },
          { t: 'mcq', title: 'Extra reading: an outline',
            text: ['Title: Wolves: Team Players · I. Introduction: wolves live in packs of 6–10 · II. Cooperation: hunting large prey together; raising pups · III. Competition: strict hierarchy; fights over food · IV. Conclusion: success depends on balance'],
            qs: [
              { q: 'What is the purpose of an outline?', o: ['to organise key points', 'to write every word', 'to replace the whole speech word for word'], a: 0 },
              { q: 'Which section shows competition?', o: ['section III', 'section II', 'the introduction'], a: 0 }
            ] },
          { t: 'speak', title: 'Prepare your presentation from an outline', intro: 'Choose an animal and prepare an outline. Speak from notes only.',
            cards: [['I. Introduction', 'Hook + animal + aim'], ['II. Cooperation', 'Two examples'], ['III. Competition', 'Two examples'], ['IV. Conclusion', 'Your judgement']],
            bank: 'To begin with… · Moreover… · Conversely… · As a result… · To sum up…', notes: 5 },
          { t: 'write', title: 'Short writing: your outline', task: 'Write your full presentation outline with at least two details per section.', lines: 7 }
        ] }
    ] },
    { week: 4, lessons: [
      { n: '13–14', title: 'Furnishing the Globe', focus: 'Reading & Viewing', goal: 'identify main points, scan for numbers and make inferences about global business.',
        vocab: ['retailer', 'founder', 'chairman', 'distribution', 'diversify', 'market demands', 'retail outlet'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['retailer', 'founder', 'chairman', 'distribution', 'diversify', 'retail outlet'],
            right: ['a business that sells goods to the public', 'the person who started a company', 'the person in charge of a company\'s board', 'moving goods to shops and customers', 'start offering different kinds of products', 'a shop where products are sold'] },
          { t: 'gap', title: 'Use the words', box: ['retailer', 'founder', 'chairman', 'distribution', 'diversify', 'market demands', 'retail outlet'],
            items: [['The company\'s ___ started it in his garage.', 'founder'], ['Online shopping has changed ___.', 'market demands'], ['They opened a new ___ in Dubai Mall.', 'retail outlet'], ['The ___ announced record results to the board.', 'chairman'], ['Fast ___ means products reach shops quickly.', 'distribution'], ['The brand decided to ___ into home electronics.', 'diversify'], ['It is the largest furniture ___ in Europe.', 'retailer']] },
          { t: 'mcq', title: 'Reading: The Flat-Pack Revolution', text: [
            'In 1943, a 17-year-old in rural Sweden started a small mail-order business. Decades later, his company had become one of the world\'s largest furniture retailers, with more than 460 stores in over 60 countries.',
            'Its success came from a simple idea: flat-pack furniture. Because customers assemble products themselves, the company saves on distribution and storage, keeping prices affordable. As market demands changed, it diversified into food, home electronics and even renewable energy.',
            'However, growth has brought responsibility. The company now uses millions of cubic metres of wood each year, and critics question whether cheap furniture encourages people to throw things away too quickly.'],
            qs: [
              { q: 'How old was the founder when he started?', o: ['17', '43', 'over 60'], a: 0 },
              { q: 'Why is flat-pack furniture cheaper?', o: ['lower distribution and storage costs', 'it uses much cheaper wood than other companies', 'it is made by machines'], a: 0 },
              { q: 'What concern do critics raise?', o: ['Cheap furniture may be thrown away quickly.', 'The company has far too few stores around the world.', 'Assembly is too difficult.'], a: 0 },
              { q: 'What can we infer about the company\'s strategy?', o: ['It adapts to customers\' needs.', 'It has never changed its products.', 'It only sells online.'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: A Local Success Story', correct: true,
            text: ['A family business that began as a single shop in Dubai\'s Deira souk in 1960 now runs more than 200 retail outlets across the region. The founder\'s grandchildren have diversified into restaurants and online sales. "Our grandfather taught us that the customer comes first," says the current chairman.'],
            items: [['The business started in 1960.', true], ['It now has about 20 outlets.', false, 'more than 200'], ['It has expanded into online sales.', true]] },
          { t: 'write', title: 'Short writing', task: 'Summarise "The Flat-Pack Revolution" in 4–5 sentences, including one figure.', lines: 6 }
        ] },
      { n: '15–16', title: 'Global Brands and Responsible Business', focus: 'Writing & Representing', grammar: 'Adverbial linkers', fl: 'FL.46 Evidence-based argument', goal: 'write an evidence-based response about responsible business.',
        vocab: ['sales revenue', 'net profit', 'affordable', 'renewable energy', 'comply with', 'diversify'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['sales revenue', 'net profit', 'affordable', 'renewable energy', 'comply with'],
            right: ['total money from selling products', 'money left after all costs are paid', 'cheap enough for most people', 'energy from sun, wind or water', 'obey a rule or law'] },
          { t: 'gap', title: 'Use the words', box: ['sales revenue', 'net profit', 'affordable', 'renewable energy', 'comply with', 'diversify'],
            items: [['Companies must ___ environmental laws.', 'comply with'], ['___ rose by 12%, but costs also increased.', 'Sales revenue'], ['After taxes, the ___ was $2 million.', 'net profit'], ['Solar panels provide ___ for the factory.', 'renewable energy'], ['The aim is to make healthy food ___.', 'affordable'], ['Smart firms ___ to reduce risk.', 'diversify']] },
          { t: 'gap', title: 'Functional language: evidence-based argument', box: ['According to', 'This is supported by', 'The evidence suggests', 'For instance', 'Consequently'],
            items: [['___ the company\'s 2025 report, 60% of its energy is renewable.', 'According to'], ['___ that consumers prefer responsible brands.', 'The evidence suggests'], ['___ a survey of 10,000 shoppers.', 'This is supported by'], ['___, some brands now recycle old furniture.', 'For instance'], ['___, profits and reputation both improved.', 'Consequently']] },
          { t: 'mcq', title: 'Extra reading: evaluating evidence', qs: [
            { q: 'Which is the strongest evidence?', o: ['a peer-reviewed study of 5,000 consumers', 'a comment by one very happy customer on social media', 'the company\'s own advert'], a: 0 },
            { q: 'Why is a company\'s own report less reliable?', o: ['It may be biased.', 'It is always too long.', 'It uses numbers.'], a: 0 }
          ] },
          { t: 'write', title: 'Short writing: evidence-based response', task: '"Global brands care more about profit than responsibility." Write a response (200–250 words) using evidence from Lessons 13–16.', lines: 14,
            plan: ['Introduction + position', 'Evidence 1', 'Evidence 2', 'Counterargument + reply', 'Conclusion'], check: ['clear position', 'evidence + sources', 'linkers', 'counterargument'] }
        ] }
    ] }
  ]
});
