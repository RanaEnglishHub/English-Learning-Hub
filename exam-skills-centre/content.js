/* Exam Skills Centre · shared library · original content */
window.LIB = {
  key: 'lib_examskills_v1',
  title: 'Exam Skills Centre',
  intro: 'Get ready for the end-of-term exam: how the papers work, how to manage your time, how to answer each question type and what the markers look for.',
  sections: [
    {
      id: 'papers', icon: '🗂️', title: 'Know your exam',
      intro: 'What is in the reading paper and the writing paper, and how long each part should take.',
      blocks: [
        { type: 'table', title: 'The two papers', head: ['Paper', 'Time', 'What is in it'], rows: [
          ['📖 Reading', '60 minutes', 'Text 1 (8 questions) · Text 2 (8 questions, more thinking) · Grammar MAZE (5 gaps) · Vocabulary MAZE (5 gaps)'],
          ['✍️ Writing', '90 minutes', 'Part A: main ideas / summary in 4–5 sentences · Part B: a 5-paragraph essay with 3 prompts']
        ] },
        { type: 'table', title: 'Suggested time plan', head: ['Reading paper (60 min)', 'Writing paper (90 min)'], rows: [
          ['Text 1: 18 min', 'Part A: read and plan 10 min, write 15 min'],
          ['Text 2: 22 min', 'Part B: plan 10 min'],
          ['Grammar MAZE: 8 min', 'Part B: write 45 min'],
          ['Vocabulary MAZE: 8 min', 'Check everything: 10 min'],
          ['Check: 4 min', '']
        ] },
        { type: 'quiz', id: 'q1', title: 'Quick check', qs: [
          { q: 'How many sentences should your Part A summary have?', o: ['4–5', '2–3', '8–10'], a: 0, why: 'Part A asks for 4–5 sentences.' },
          { q: 'How many paragraphs should your Part B essay have?', o: ['five', 'three', 'one long one'], a: 0, why: 'Introduction, three body paragraphs (one per prompt), conclusion.' },
          { q: 'You have 10 minutes left and two MAZE gaps are empty. What should you do?', o: ['Choose the best answer for both.', 'Leave them empty to save time.', 'Go back and read Text 1 again carefully.'], a: 0, why: 'Never leave a multiple-choice answer empty.' },
          { q: 'Why does Text 2 usually need more time than Text 1?', o: ['It has more thinking questions.', 'It always has more questions.', 'It is always a story or a poem.'], a: 0, why: 'Text 2 tests inference, purpose and opinion.' }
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
          { q: 'Which sentence shows the best vocabulary?', o: ['Exercise significantly improves concentration.', 'Exercise is good and it is very very good.', 'Exercise is a nice thing to do for everyone.'], a: 0, why: 'Precise words, no repetition.' }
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
