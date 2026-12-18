/* Common Errors Clinic · shared library · original content */
window.LIB = {
  key: 'lib_errors_v1',
  title: 'Common Errors Clinic',
  intro: 'The mistakes students make most often in writing, and how to fix them. Learn the rule, then find and correct the errors.',
  sections: [
    {
      id: 'verbs', icon: '⚙️', title: 'Verbs and tenses',
      intro: 'Subject–verb agreement, tense mistakes and missing verbs.',
      blocks: [
        { type: 'table', title: 'Spot the difference', head: ['✘ Wrong', '✔ Right', 'Rule'], rows: [
          ['<span class="bad-s">She go to school by bus.</span>', '<span class="good-s">She goes to school by bus.</span>', 'he/she/it + verb-s in the present simple'],
          ['<span class="bad-s">My friends is kind.</span>', '<span class="good-s">My friends are kind.</span>', 'plural subject → are'],
          ['<span class="bad-s">Yesterday I go to the mall.</span>', '<span class="good-s">Yesterday I went to the mall.</span>', 'yesterday → past simple'],
          ['<span class="bad-s">I am agree with you.</span>', '<span class="good-s">I agree with you.</span>', '"agree" is a verb; no am'],
          ['<span class="bad-s">He very happy.</span>', '<span class="good-s">He is very happy.</span>', 'every sentence needs a verb'],
          ['<span class="bad-s">I have visited Oman last year.</span>', '<span class="good-s">I visited Oman last year.</span>', 'finished time (last year) → past simple'],
          ['<span class="bad-s">Everyone have a phone.</span>', '<span class="good-s">Everyone has a phone.</span>', 'everyone / nobody / each → singular']
        ] },
        { type: 'quiz', id: 'q1', title: 'Which sentence is correct?', qs: [
          { q: 'Choose the correct sentence.', o: ['My brother works in Dubai.', 'My brother work in Dubai.', 'My brother working in Dubai.'], a: 0, why: 'he → works.' },
          { q: 'Choose the correct sentence.', o: ['The students are ready.', 'The students is ready.', 'The students ready.'], a: 0, why: 'plural → are.' },
          { q: 'Choose the correct sentence.', o: ['I saw her two days ago.', 'I have seen her two days ago.', 'I see her two days ago.'], a: 0, why: 'ago → past simple.' },
          { q: 'Choose the correct sentence.', o: ['Each student has a laptop.', 'Each student have a laptop.', 'Each students has a laptop.'], a: 0, why: 'each + singular noun + has.' },
          { q: 'Choose the correct sentence.', o: ['We disagree with this idea.', 'We are disagree with this idea.', 'We disagreeing with this idea.'], a: 0, why: 'disagree is a verb.' },
          { q: 'Choose the correct sentence.', o: ['She has lived here since 2020.', 'She lives here since 2020.', 'She is living here since 2020.'], a: 0, why: 'since + a point in time → present perfect.' }
        ] }
      ]
    },
    {
      id: 'words', icon: '🧱', title: 'Articles, prepositions and plurals',
      intro: 'Small words cause big mistakes: a/an/the, in/on/at, and plural nouns.',
      blocks: [
        { type: 'table', title: 'Spot the difference', head: ['✘ Wrong', '✔ Right', 'Rule'], rows: [
          ['<span class="bad-s">She is a engineer.</span>', '<span class="good-s">She is an engineer.</span>', 'an before a vowel sound'],
          ['<span class="bad-s">I like the football.</span>', '<span class="good-s">I like football.</span>', 'no "the" for sports or things in general'],
          ['<span class="bad-s">The life is short.</span>', '<span class="good-s">Life is short.</span>', 'no "the" for general ideas'],
          ['<span class="bad-s">I was born in 5 May.</span>', '<span class="good-s">I was born on 5 May.</span>', 'on + date/day; in + month/year; at + time'],
          ['<span class="bad-s">We discussed about the problem.</span>', '<span class="good-s">We discussed the problem.</span>', 'discuss has no preposition'],
          ['<span class="bad-s">I have many homeworks.</span>', '<span class="good-s">I have a lot of homework.</span>', 'homework, advice, information are uncountable'],
          ['<span class="bad-s">one of my friend</span>', '<span class="good-s">one of my friends</span>', 'one of + plural noun']
        ] },
        { type: 'maze', id: 'm1', title: 'Fix-it MAZE', maze: { title: 'Choose the correct small word',
          text: 'My cousin is {1} university student. She studies {2} Sharjah. Her classes start {3} 8 o\'clock {4} Sunday. She gave me some useful {5} about studying.',
          gaps: [
            { o: ['a', 'an', 'the'], a: 0, why: 'university starts with a "you" sound → a.' },
            { o: ['in', 'on', 'at'], a: 0, why: 'in + city.' },
            { o: ['at', 'in', 'on'], a: 0, why: 'at + clock time.' },
            { o: ['on', 'in', 'at'], a: 0, why: 'on + day.' },
            { o: ['advice', 'advices', 'an advice'], a: 0, why: 'advice is uncountable.' }
          ] } }
      ]
    },
    {
      id: 'sentences', icon: '🔗', title: 'Sentences and punctuation',
      intro: 'Run-on sentences, fragments, commas and capital letters.',
      blocks: [
        { type: 'table', title: 'Spot the difference', head: ['✘ Wrong', '✔ Right', 'Rule'], rows: [
          ['<span class="bad-s">I love reading, it is relaxing.</span>', '<span class="good-s">I love reading because it is relaxing.</span>', 'don\'t join two sentences with only a comma'],
          ['<span class="bad-s">Because I was tired.</span>', '<span class="good-s">I went to bed early because I was tired.</span>', 'a because-clause cannot stand alone'],
          ['<span class="bad-s">However I disagree.</span>', '<span class="good-s">However, I disagree.</span>', 'comma after a linker at the start'],
          ['<span class="bad-s">i live in abu dhabi.</span>', '<span class="good-s">I live in Abu Dhabi.</span>', 'capitals for I, names and places'],
          ['<span class="bad-s">Although it rained but we played.</span>', '<span class="good-s">Although it rained, we played.</span>', 'although and but don\'t go together'],
          ['<span class="bad-s">Do you know where is the clinic?</span>', '<span class="good-s">Do you know where the clinic is?</span>', 'indirect question → normal word order']
        ] },
        { type: 'quiz', id: 'q2', title: 'Find the correct version', qs: [
          { q: 'Choose the correct sentence.', o: ['It was late, so we went home.', 'It was late, we went home.', 'It was late so, we went home.'], a: 0, why: 'Use a linker (so) to join two sentences.' },
          { q: 'Choose the correct sentence.', o: ['Although he studied, he failed.', 'Although he studied, but he failed.', 'Although he studied but failed.'], a: 0, why: 'although OR but, never both.' },
          { q: 'Choose the correct sentence.', o: ['On the other hand, it is expensive.', 'On the other hand it is expensive', 'on the other hand, it is expensive.'], a: 0, why: 'Capital letter, comma after the linker, full stop.' },
          { q: 'Choose the correct sentence.', o: ['Can you tell me what time it is?', 'Can you tell me what time is it?', 'Can you tell me what is time it?'], a: 0, why: 'Indirect question: subject before verb.' },
          { q: 'Which is a complete sentence?', o: ['We stayed inside because of the dust.', 'Because of the dust storm yesterday.', 'Which was very strong and long.'], a: 0, why: 'The others have no main clause.' }
        ] }
      ]
    },
    {
      id: 'confusing', icon: '🤔', title: 'Confusing words',
      intro: 'Words that look or sound alike but have different meanings.',
      blocks: [
        { type: 'table', title: 'Word pairs', head: ['Word', 'Meaning', 'Example'], rows: [
          ['affect / effect', 'affect = verb; effect = noun', 'Screens <b>affect</b> sleep. Screens have an <b>effect</b> on sleep.'],
          ['their / there / they\'re', 'belonging to them / a place / they are', '<b>They\'re</b> in <b>their</b> class over <b>there</b>.'],
          ['your / you\'re', 'belonging to you / you are', '<b>You\'re</b> right about <b>your</b> plan.'],
          ['its / it\'s', 'belonging to it / it is', '<b>It\'s</b> a good app; <b>its</b> design is simple.'],
          ['lose / loose', 'not find / not tight', 'Don\'t <b>lose</b> your keys. These shoes are <b>loose</b>.'],
          ['advice / advise', 'noun / verb', 'I <b>advise</b> you to rest. Thanks for the <b>advice</b>.'],
          ['then / than', 'next / for comparing', 'She is taller <b>than</b> me. We ate, <b>then</b> left.'],
          ['make / do', 'make = create; do = tasks', '<b>make</b> a mistake, <b>do</b> homework']
        ] },
        { type: 'maze', id: 'm2', title: 'Confusing words MAZE', maze: { title: 'Choose the right word',
          text: 'Sleeping late can {1} your concentration. {2} important to sleep early. My teacher gave me good {3}: put your phone away {4} go to bed. My grades are now better {5} before.',
          gaps: [
            { o: ['affect', 'effect', 'effects'], a: 0, why: 'verb → affect.' },
            { o: ['It\'s', 'Its', 'It is\''], a: 0, why: 'It is → It\'s.' },
            { o: ['advice', 'advise', 'advices'], a: 0, why: 'noun → advice.' },
            { o: ['then', 'than', 'that'], a: 0, why: 'sequence → then.' },
            { o: ['than', 'then', 'that'], a: 0, why: 'comparison → than.' }
          ] } }
      ]
    },
    {
      id: 'editor', icon: '🩺', title: 'Be the editor',
      intro: 'Each paragraph has mistakes. Find the error in each sentence.',
      blocks: [
        { type: 'quiz', id: 'q3', title: 'Where is the error?', qs: [
          { q: '"Last summer, my family travel to Salalah and stayed for a week." Which part is wrong?', o: ['travel', 'stayed', 'for a week'], a: 0, why: 'Last summer → travelled.' },
          { q: '"The people in Salalah was very friendly and helpful." Which part is wrong?', o: ['was', 'friendly', 'helpful'], a: 0, why: 'people (plural) → were.' },
          { q: '"We visited an beautiful beach near the city." Which part is wrong?', o: ['an', 'visited', 'near'], a: 0, why: 'beautiful starts with a consonant sound → a.' },
          { q: '"The weather was more cooler than in Abu Dhabi." Which part is wrong?', o: ['more cooler', 'The weather was', 'than in Abu Dhabi'], a: 0, why: 'cool → cooler (no more).' },
          { q: '"My father gave us an important informations about the area." Which part is wrong?', o: ['informations', 'gave us an', 'about the area'], a: 0, why: 'information is uncountable; no an and no -s.' },
          { q: '"I enjoyed the trip, I want to go back next year." Which part is wrong?', o: ['the comma', 'I enjoyed', 'go back'], a: 0, why: 'Use and/so or a full stop instead of a comma.' }
        ] },
        { type: 'write', id: 'w1', title: 'Correct the paragraph', min: 40, max: 90,
          task: 'Rewrite this paragraph with all the mistakes corrected: "my best friend name is Sara. She live near my house and we goes to school together. She is more taller then me. Yesterday we watch a film, it was very funny. I am agree that friends is important in our life."',
          checklist: ['I fixed the capital letters.', 'I fixed the verbs (live, goes, watch).', 'I fixed more taller / then.', 'I fixed the comma between two sentences.', 'I fixed am agree / friends is / our life.'],
          models: [
            { label: 'Corrected version', text: 'My best friend\'s name is Sara. She lives near my house, and we go to school together. She is taller than me. Yesterday, we watched a film, and it was very funny. I agree that friends are important in life.', note: '11 corrections: capital M, friend\'s, lives, go, taller, than, watched, and, agree, are, in life.' }
          ] }
      ]
    }
  ]
};

/* ===== Interactive tools (added) ===== */
window.LIB.sections.unshift(
  {
    id: 'check-my-paragraph', icon: '🩺', title: 'Check my paragraph',
    intro: 'Paste your own writing and the clinic highlights the most common mistakes, with the rule for each one.',
    blocks: [
      { type: 'checker', id: 'chk1', title: 'Paragraph checker',
        sample: 'In my opinion schools should teach cooking. Firstly cooking is a important life skill and it make students more independent. Moreover students learns about healthy food and they can cook for there families. However some people thinks it is waste of time. i am agree that students have alot of homeworks, but cooking is more better than playing games.' },
      { type: 'lesson', title: 'How to use the checker', html: '<ul><li>Start with the sample paragraph: press <b>Check</b> and read each comment.</li><li>Then paste your own paragraph from any writing task on the hub.</li><li>Fix the highlighted parts, then check again until it is clean.</li><li>The checker finds common patterns only. Always read your work again for tenses and spelling.</li></ul>' }
    ]
  },
  {
    id: 'error-hunt', icon: '🎯', title: 'Error hunt (timed game)',
    intro: 'Find the wrong word in each sentence before the time runs out. Play again to beat your score!',
    blocks: [
      { type: 'errorhunt', id: 'eh1', title: 'Error hunt · Round 1', seconds: 90, items: [
        { s: 'She have three brothers and one sister.', w: 1, fix: 'has', why: 'she → has' },
        { s: 'Yesterday we go to the beach with our cousins.', w: 2, fix: 'went', why: 'yesterday → past simple' },
        { s: 'He is more taller than his father now.', w: 2, fix: '(remove "more")', why: 'taller already compares' },
        { s: 'My teacher gave me a useful advice today.', w: 4, fix: '(remove "a")', why: 'advice is uncountable' },
        { s: 'The students was very excited about the trip.', w: 2, fix: 'were', why: 'plural subject' },
        { s: 'I am agree with your idea about the project.', w: 1, fix: '(remove "am")', why: 'agree is a verb' },
        { s: 'Their going to the museum on Friday morning.', w: 0, fix: 'They\'re', why: 'They are → They\'re' },
        { s: 'Sleep has a big affect on your memory.', w: 4, fix: 'effect', why: 'noun → effect' },
        { s: 'We discussed about the problem in class.', w: 2, fix: '(remove "about")', why: 'discuss + object' },
        { s: 'She has lived in Dubai since five years.', w: 6, fix: 'for', why: 'for + a period of time' },
        { s: 'Everyone have a laptop in our school.', w: 1, fix: 'has', why: 'everyone is singular' },
        { s: 'I didn\'t went to school because I was ill.', w: 2, fix: 'go', why: 'didn\'t + base verb' }
      ] },
      { type: 'errorhunt', id: 'eh2', title: 'Error hunt · Round 2 (harder)', seconds: 90, items: [
        { s: 'Although it was raining, but we continued the match.', w: 5, fix: '(remove "but")', why: 'although OR but' },
        { s: 'The informations on this website are very useful.', w: 1, fix: 'information', why: 'uncountable' },
        { s: 'If I will see her, I will tell her the news.', w: 2, fix: '(remove "will")', why: 'If + present simple' },
        { s: 'He suggested to visit the new science museum.', w: 2, fix: 'visiting', why: 'suggest + -ing' },
        { s: 'The man which lives next door is a doctor.', w: 2, fix: 'who', why: 'who for people' },
        { s: 'I look forward to hear from you soon.', w: 4, fix: 'hearing', why: 'look forward to + -ing' },
        { s: 'This is the most cheapest phone in the shop.', w: 3, fix: '(remove "most")', why: 'cheapest already = most' },
        { s: 'She is used to wake up early every day.', w: 4, fix: 'waking', why: 'be used to + -ing' },
        { s: 'My brother and me went to the stadium.', w: 2, fix: 'I', why: 'subject pronoun' },
        { s: 'Each of the students have a different opinion.', w: 4, fix: 'has', why: 'each of … + singular' }
      ] }
    ]
  }
);
