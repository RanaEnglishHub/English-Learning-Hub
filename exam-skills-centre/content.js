/* Exam Skills Centre · shared library · original content */
window.LIB = {
  key: 'lib_examskills_v1',
  title: 'Exam Skills Centre',
  intro: 'Get ready for your exams: how to manage your time, how to answer each question type, MAZE strategies and what the markers look for.',
  sections: [
    {
      id: 'papers', icon: '🗂️', title: 'Know your exam',
      intro: 'The exam format can change from term to term. Always check the latest exam information from your teacher, then use these strategies.',
      blocks: [
        { type: 'lesson', title: 'Before the exam: find out', html: '<ul><li>How many <b>papers</b> are there, and how long is each one?</li><li>Is the exam <b>on paper or on a device</b>?</li><li>How many <b>reading texts</b>, <b>questions</b> and <b>MAZE gaps</b> are there?</li><li>What <b>writing tasks</b> are there (summary, essay, email…) and how many words?</li><li>Which <b>chapters, grammar and vocabulary</b> are included?</li></ul><p class="small">Your teacher shares this information before each exam. Write it in your notebook and plan your revision around it.</p>' },
        { type: 'lesson', title: 'Planning your time (works for any format)', html: '<ol><li>At the start, <b>look through the whole paper</b> and count the sections.</li><li><b>Divide your time</b> by the marks: more marks = more time.</li><li>Keep <b>5–10 minutes</b> at the end to check your answers.</li><li>If a question is too hard, <b>flag it and move on</b>; come back later.</li><li>In writing, <b>plan before you write</b>, even for a few minutes.</li></ol>' },
        { type: 'quiz', id: 'q1', title: 'Quick check', qs: [
          { q: 'Where should you find the exam format for this term?', o: ['from your teacher\'s exam information', 'from an old exam paper only', 'from a friend in another school'], a: 0, why: 'The format can change, so use the latest information from your teacher.' },
          { q: 'You have 10 minutes left and two answers are empty. What should you do?', o: ['Choose the best answer for both.', 'Leave them empty to save time.', 'Go back and read the first text again.'], a: 0, why: 'Never leave a multiple-choice answer empty.' },
          { q: 'How should you divide your time?', o: ['by the marks of each section', 'equally between all sections', 'most time on the first section'], a: 0, why: 'More marks deserve more time.' },
          { q: 'What should you do with a very hard question?', o: ['Flag it and come back later.', 'Spend as long as you need on it.', 'Skip it and never return to it.'], a: 0, why: 'Don\'t lose time; return when the easier questions are done.' }
        ] }
      ]
    },
    {
      id: 'question-types', icon: '🔍', title: 'Reading question types',
      intro: 'Recognise the type of question and use the right strategy for each one.',
      blocks: [
        { type: 'table', title: 'Question types and strategies', head: ['Type', 'It looks like…', 'Strategy'], rows: [
          ['Main idea', 'What is the text mainly about?', 'Choose the answer that covers the WHOLE text, not one paragraph.'],
          ['Detail', 'According to paragraph 2, …', 'Find the key word, scan for it, and read the sentence around it.'],
          ['Vocabulary in context', 'The word "remote" in paragraph 1 means…', 'Read the sentence; replace the word with each option.'],
          ['Inference', 'What does … suggest?', 'The answer is not written directly. Look for clues and choose what MUST be true.'],
          ['Purpose', 'Why does the writer mention…?', 'Ask: what job does this sentence do? (example, contrast, warning…)'],
          ['Attitude / tone', 'How does the writer feel about…?', 'Look at adjectives and adverbs: <i>sadly, luckily, surprisingly</i>.'],
          ['Reference', 'What does "it" refer to?', 'Look at the nouns in the sentence BEFORE.']
        ] },
        { type: 'lesson', title: 'Watch out for traps', html: '<ul><li><b>True but not the answer:</b> an option can be true in the text but not answer the question.</li><li><b>Too strong:</b> words like <i>always, never, all, only</i> often make an option wrong.</li><li><b>Copied words:</b> an option that copies words from the text is not always correct. Check the meaning.</li><li><b>Length is not a clue:</b> the longest answer is not always right.</li></ul>' },
        { type: 'quiz', id: 'q2', title: 'Name the question type', qs: [
          { q: '"Why does the writer mention her grandmother in paragraph 3?"', o: ['purpose', 'detail', 'reference'], a: 0, why: '"Why does the writer mention" asks about purpose.' },
          { q: '"What does the word \'they\' in line 4 refer to?"', o: ['reference', 'vocabulary', 'main idea'], a: 0, why: 'Pronoun → reference.' },
          { q: '"What can we infer about Omar from paragraph 2?"', o: ['inference', 'detail', 'attitude'], a: 0, why: '"Infer" means the answer is not stated directly.' },
          { q: '"According to the text, how many people visited the museum?"', o: ['detail', 'inference', 'purpose'], a: 0, why: '"According to the text" + a number → detail.' },
          { q: 'Option: "Teenagers NEVER exercise." Why is this option probably wrong?', o: ['It is too strong.', 'It is too short.', 'It copies the text.'], a: 0, why: 'Absolute words like never are usually too strong.' },
          { q: 'Text: "The new law surprisingly made traffic worse." The writer\'s attitude is…', o: ['disappointed surprise', 'strong approval of the law', 'calm and neutral'], a: 0, why: '"surprisingly" + "worse" shows the result was unexpected and negative.' }
        ] }
      ]
    },
    {
      id: 'maze', icon: '🧩', title: 'MAZE strategies',
      intro: 'In a MAZE you choose the right word for each gap. Grammar MAZEs test form; vocabulary MAZEs test meaning.',
      blocks: [
        { type: 'lesson', title: 'Four steps for every gap', html: '<ol><li>Read the <b>whole sentence</b>, not just the words next to the gap.</li><li>Ask: what <b>kind of word</b> is missing? (verb, noun, adjective, linker…)</li><li>Look for <b>time words</b> (yesterday, now, since, if) and <b>subject</b> (he/they).</li><li>Read the sentence again with your choice. Does it sound and mean right?</li></ol><div class="ex">Yesterday, she ___ (goes / went / going) to the clinic. → <b>Yesterday</b> = past → <b>went</b></div>' },
        { type: 'maze', id: 'm1', title: 'Practice MAZE', maze: { title: 'Grammar MAZE: A School Trip',
          text: 'Last month, our class {1} a trip to the Museum of the Future. We had {2} amazing time. The guide, {3} was very friendly, explained everything. If we have time next term, we {4} visit the Louvre Abu Dhabi. It is {5} than I expected!',
          gaps: [
            { o: ['went on', 'goes on', 'has go on'], a: 0, why: 'Last month → past simple.' },
            { o: ['an', 'a', 'the'], a: 0, why: '"amazing" starts with a vowel sound → an.' },
            { o: ['who', 'which', 'where'], a: 0, why: 'who for people.' },
            { o: ['will', 'would', 'did'], a: 0, why: 'First conditional: If + present, will.' },
            { o: ['more interesting', 'interestinger', 'most interesting'], a: 0, why: 'Long adjective + than → more …' }
          ] } },
        { type: 'maze', id: 'm2', title: 'Vocabulary MAZE', maze: { title: 'Vocabulary MAZE: Saving Energy',
          text: 'Our school wants to {1} the amount of electricity it uses. Students turn off lights when a room is {2}. Solar panels on the roof {3} clean energy. These small changes have a big {4} on the environment and help us {5} money.',
          gaps: [
            { o: ['reduce', 'increase', 'repeat'], a: 0, why: 'Use less → reduce.' },
            { o: ['empty', 'crowded', 'bright'], a: 0, why: 'Turn off lights when nobody is there.' },
            { o: ['produce', 'consume', 'waste'], a: 0, why: 'Panels make (produce) energy.' },
            { o: ['effect', 'affect', 'event'], a: 0, why: 'have an effect on (noun).' },
            { o: ['save', 'spend', 'earn'], a: 0, why: 'save money.' }
          ] } }
      ]
    },
    {
      id: 'writing-exam', icon: '🖊️', title: 'Writing exam: plan and rubric',
      intro: 'What the markers look for, and how to plan a 5-paragraph essay in 10 minutes.',
      blocks: [
        { type: 'table', title: 'The writing rubric (25 marks)', head: ['Criterion', 'Out of', 'What the marker checks'], rows: [
          ['Task completion', '5', 'You answered ALL 3 prompts, kept to the topic and wrote enough words.'],
          ['Structure', '5', 'Introduction with a thesis, 3 body paragraphs, conclusion; linking words; clear paragraphs.'],
          ['Grammar', '5', 'Correct tenses, sentence variety (simple, compound, complex), agreement.'],
          ['Vocabulary', '5', 'Topic words from the unit, precise words, no repetition.'],
          ['Spelling & punctuation', '5', 'Capital letters, full stops, commas after linkers, correct spelling.']
        ] },
        { type: 'lesson', title: 'A 10-minute plan', html: '<ol><li><b>Underline</b> the topic and the 3 prompts.</li><li><b>Decide</b> your opinion (if it is an opinion essay).</li><li><b>Write the thesis</b>: opinion + 3 points, or the 3 prompt points.</li><li><b>Note 2 ideas</b> for each body paragraph (a reason + an example).</li><li><b>Choose linkers</b>: Firstly, In addition, However, As a result, In conclusion.</li></ol><div class="ex"><b>Thesis example:</b> In my opinion, school uniforms are a good idea because they save time, reduce competition and create a sense of belonging.</div>' },
        { type: 'quiz', id: 'q3', title: 'What would the marker say?', qs: [
          { q: 'A student writes about only 2 of the 3 prompts. Which mark goes down most?', o: ['task completion', 'spelling and punctuation', 'vocabulary'], a: 0, why: 'All three prompts are part of the task.' },
          { q: 'A student writes one long paragraph. Which mark goes down most?', o: ['structure', 'grammar', 'vocabulary'], a: 0, why: 'Paragraphs are part of structure.' },
          { q: 'Which sentence is the best thesis?', o: ['I believe teenagers should volunteer because it builds skills, helps others and creates friendships.', 'Volunteering is a topic that many people talk about these days in schools and in the news.', 'In this essay I am going to write about some different things about volunteering and also some other things.'], a: 0, why: 'A thesis gives the opinion and the 3 points.' },
          { q: '"Firstly I think phones are useful" — what is missing?', o: ['a comma', 'a capital letter at the start', 'a question mark at the end'], a: 0, why: 'Put a comma after a linker at the start of a sentence.' },
          { q: 'Which sentence shows the best vocabulary?', o: ['Exercise significantly improves concentration.', 'Exercise is good and it is very very good.', 'Exercise is a nice thing to do for everyone, every day.'], a: 0, why: 'Precise words, no repetition.' }
        ] }
      ]
    },
    {
      id: 'exam-day', icon: '✅', title: 'Exam day checklist',
      intro: 'Small habits that protect your marks on the day.',
      blocks: [
        { type: 'lesson', title: 'Before, during and after', html: '<p><b>The night before:</b> sleep 8–10 hours, prepare your device charger and pens, revise vocabulary lists only.</p><p><b>During the reading paper:</b> read the questions first, then the text; answer every question; flag hard ones and come back.</p><p><b>During the writing paper:</b> plan before you write; leave a line between paragraphs; check the word count.</p><p><b>Last 5 minutes:</b> check capital letters, full stops, verb tenses and that every question has an answer.</p>' },
        { type: 'phrases', title: 'Calm and confident: say these to yourself', groups: [
          { title: 'Positive self-talk', items: ['I have practised for this.', 'One question at a time.', 'If I don\'t know, I will come back later.', 'I will check my work before I finish.'] }
        ] }
      ]
    }
  ]
};

/* ===== Interactive tools (added) ===== */
window.LIB.sections.splice(2, 0,
  {
    id: 'drills', icon: '⏱️', title: 'Timed question-type drills',
    intro: 'Short timed drills. After every answer you see why each option is right or wrong, and your results are added to "My weak spots".',
    blocks: [
      { type: 'drill', id: 'dr1', title: 'Drill 1 · The Night Market (main idea, detail, vocabulary)', minutes: 6,
        text: ['Every Thursday evening, an empty car park in the old town turns into a busy night market. More than sixty small sellers set up stalls selling street food, handmade jewellery and second-hand books.', 'The market started five years ago when a group of young Emiratis wanted to support small local businesses. At first, only twelve sellers joined. Today, there is a long waiting list, and the market attracts tourists as well as residents.', 'Some neighbours complain about noise and traffic. To solve this, the organisers now close the market at 11 p.m. and run a free shuttle bus from the metro station.'],
        qs: [
          { tag: 'Main idea', q: 'What is the text mainly about?', o: ['how a weekly market grew and deals with problems', 'why tourists prefer night markets to big shopping malls', 'how to start a small jewellery business'], a: 0, why: ['It covers the start, growth and problems of the market.', 'Tourists are mentioned once; malls are not mentioned.', 'Jewellery is only one example of what is sold.'] },
          { tag: 'Detail', q: 'How many sellers joined at the beginning?', o: ['twelve', 'sixty', 'five'], a: 0, why: ['"At first, only twelve sellers joined."', '"More than sixty" is the number today.', '"Five" is the number of years.'] },
          { tag: 'Vocabulary in context', q: 'In paragraph 2, "attracts" is closest in meaning to…', o: ['brings in', 'sells to', 'surprises'], a: 0, why: ['The market brings tourists and residents to it.', 'The market doesn\'t sell to tourists in this sentence.', 'Nothing in the sentence suggests surprise.'] },
          { tag: 'Purpose', q: 'Why does the writer mention the shuttle bus?', o: ['to show how a complaint was solved', 'to advertise the city\'s new public transport', 'to explain why tourists come'], a: 0, why: ['It follows the complaints about traffic.', 'The text is not an advert.', 'Tourists are explained in paragraph 2, not here.'] },
          { tag: 'Inference', q: 'What can we infer from "there is a long waiting list"?', o: ['More sellers want to join than there is space for.', 'Customers must wait in long queues to buy their food.', 'The market is going to close down soon.'], a: 0, why: ['A waiting list for sellers means demand is higher than space.', 'The list is for sellers, not customers.', 'Nothing suggests closing; it is growing.'] },
          { tag: 'Reference', q: 'In paragraph 3, "this" refers to…', o: ['the noise and traffic', 'the free shuttle bus', 'the time it closes'], a: 0, why: ['"To solve this" = the problem just mentioned.', 'The bus is the solution, not the problem.', 'Closing at 11 p.m. is part of the solution.'] }
        ] },
      { type: 'drill', id: 'dr2', title: 'Drill 2 · Higher-order thinking (inference, attitude, purpose)', minutes: 7,
        text: ['When my grandfather was young, he knew every family in his neighbourhood. If someone was ill, neighbours brought food; if a child misbehaved, any adult could correct them. "We didn\'t need a group chat," he likes to say, "we had a front door."', 'Today, I know the names of perhaps three neighbours, yet I am part of five online groups with people I have never met. At first, I thought this proved my generation had lost something important. Then, last winter, our building\'s online group organised help for a family whose flat had flooded. Within hours, strangers were carrying furniture and sharing spare rooms.', 'Perhaps community has not disappeared; it has simply moved. The question is whether it can still reach the people who never open the app.'],
        qs: [
          { tag: 'Purpose', q: 'Why does the writer quote the grandfather in paragraph 1?', o: ['to show a different idea of community', 'to prove that older people dislike phones', 'to give advice about neighbours'], a: 0, why: ['The quote sets up the contrast between past and present community.', 'He doesn\'t say he dislikes phones; that is too strong.', 'It describes; it doesn\'t advise.'] },
          { tag: 'Attitude', q: 'How did the writer feel at first about online groups?', o: ['concerned that something had been lost', 'proud of how modern and connected they were', 'confused about how to use them'], a: 0, why: ['"my generation had lost something important"', 'There is no pride at that point.', 'Nothing suggests confusion about using them.'] },
          { tag: 'Inference', q: 'What changed the writer\'s mind?', o: ['seeing an online group help people in real life', 'reading a new study about neighbours and friendship', 'talking to her grandfather again'], a: 0, why: ['The flood story shows online contact leading to real help.', 'No study is mentioned.', 'The grandfather appears only in paragraph 1.'] },
          { tag: 'Inference', q: '"Strangers were carrying furniture" suggests that…', o: ['people helped even without knowing the family', 'the family had to pay a lot of money for the help', 'the furniture was stolen'], a: 0, why: ['"Strangers" + helping = help without a personal connection.', 'Nothing mentions payment.', 'The context is help, not crime.'] },
          { tag: 'Main idea', q: 'Which sentence best expresses the writer\'s final view?', o: ['Community still exists but in a new form.', 'Online communities are better than real ones.', 'Neighbours today never help each other.'], a: 0, why: ['"it has simply moved"', 'Too strong; she raises a concern at the end.', 'The flood story shows the opposite.'] },
          { tag: 'Attitude', q: 'What concern does the writer raise at the end?', o: ['Some people may be left out.', 'Apps may stop working one day.', 'Floods may become more common.'], a: 0, why: ['"people who never open the app" may miss the help.', 'Not mentioned.', 'The flood is just the example.'] }
        ] },
      { type: 'drill', id: 'dr3', title: 'Drill 3 · Grammar & vocabulary MAZE skills', minutes: 4,
        qs: [
          { tag: 'Grammar: tenses', q: 'She ___ in Al Ain since 2019.', o: ['has lived', 'lived', 'is living'], a: 0, why: ['since + a point in time → present perfect.', 'Past simple can\'t go with "since 2019" here.', 'Present continuous doesn\'t go with "since".'] },
          { tag: 'Grammar: linkers', q: 'The test was hard; ___, most students passed.', o: ['nevertheless', 'therefore', 'because of this'], a: 0, why: ['Contrast between hard test and passing.', '"therefore" shows a result, which is illogical here.', '"because" can\'t follow a semicolon like this.'] },
          { tag: 'Grammar: passive', q: 'The new hospital ___ next year.', o: ['will be built', 'will build', 'is going to build'], a: 0, why: ['Future passive: the hospital doesn\'t build itself.', 'Active voice: the hospital can\'t build something.', 'Also active: the hospital isn\'t the builder.'] },
          { tag: 'Vocabulary: meaning', q: 'The volunteers raised money for the animal ___.', o: ['shelter', 'landmark', 'route'], a: 0, why: ['A shelter cares for animals.', 'A landmark is a famous place.', 'A route is a way to travel.'] },
          { tag: 'Vocabulary: collocation', q: 'Sleep has a big ___ on your concentration.', o: ['effect', 'affect', 'result'], a: 0, why: ['"have an effect on" is the collocation.', '"affect" is a verb.', 'We say "a result of", not "result on".'] },
          { tag: 'Vocabulary: word form', q: 'Good ___ is important in any team.', o: ['communication', 'communicate', 'communicative'], a: 0, why: ['A noun is needed as the subject.', 'This is a verb.', 'This is an adjective.'] }
        ] }
    ]
  },
  {
    id: 'weak-spots', icon: '🎯', title: 'My weak spots',
    intro: 'Your accuracy for each question type from all the drills you have done on this device.',
    blocks: [ { type: 'weakspots', id: 'ws', title: 'My results by question type' } ]
  },
  {
    id: 'be-the-marker', icon: '🧑‍🏫', title: 'Be the marker',
    intro: 'Read each essay and mark it with the 25-mark rubric. Then compare your marks with the teacher\'s and read the comments.',
    blocks: [
      { type: 'essaymark', id: 'em1', title: 'Topic: Should schools ban mobile phones? (prompts: benefits, problems, your opinion)', essays: [
        { title: 'Essay A', scores: [3, 2, 3, 3, 2],
          text: 'Phones is very important in our life. Many students bring phones to school. I think there is good and bad.\n\nPhones help students for research and calling parents. also they can use dictionary app. However some students play games in class and this is very bad because teacher get angry.\n\nIn my opinion schools should not ban phones but students must use them good. In conclusion phones are good and bad.',
          comments: ['Answers 2 prompts; problems and opinion are thin. Only 3 short paragraphs.', 'No clear thesis; not 5 paragraphs; few linkers.', 'Errors: "Phones is", "teacher get", "use them good".', 'Simple, repeated words (good, bad, very).', 'Missing commas after linkers; lowercase "also".'],
          tip: 'To move up: write 5 paragraphs, give a thesis with 3 points, and use a comma after every linker.' },
        { title: 'Essay B', scores: [5, 5, 4, 4, 5],
          text: 'Mobile phones have become part of every teenager\'s life, and many schools are debating whether to ban them. In my view, schools should not ban phones completely; instead, they should set clear rules, because phones support learning, keep students safe and teach responsibility.\n\nFirstly, phones can be powerful learning tools. Students can check meanings in an online dictionary, take photos of the board and join quizzes. As a result, lessons become more interactive.\n\nSecondly, phones help students stay in contact with their families. For example, if a bus is late, a student can quickly inform a parent. This gives both parents and students peace of mind.\n\nHowever, phones can also distract students, especially during lessons. Therefore, schools should ask students to keep phones in their bags unless the teacher allows them, and they should give consequences for misuse.\n\nIn conclusion, a total ban is not the answer. With sensible rules, schools can enjoy the benefits of phones while reducing the problems.',
          comments: ['All three prompts answered fully and clearly.', 'Clear thesis, 5 paragraphs, excellent linkers.', 'Accurate; could add one or two more complex structures.', 'Good range (interactive, peace of mind, consequences); a few more topic words possible.', 'Accurate punctuation and spelling.'],
          tip: 'This is a Level 3 essay: notice the thesis with three points and the comma after every linker.' }
      ] }
    ]
  }
);
