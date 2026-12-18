/* Functional Language Bank · shared library · original content */
window.LIB = {
  key: 'lib_functional_v1',
  title: 'Functional Language Bank',
  intro: 'Useful phrases for speaking and writing: giving opinions, agreeing and disagreeing, advice, suggestions, describing, comparing and more. Press 🔊 to hear each phrase.',
  sections: [
    {
      id: 'opinions', icon: '💬', title: 'Opinions, agreeing and disagreeing',
      intro: 'Say what you think politely and clearly.',
      blocks: [
        { type: 'phrases', title: 'Phrase bank', groups: [
          { title: 'Giving your opinion', items: ['In my opinion, …', 'I strongly believe that…', 'From my point of view, …', 'It seems to me that…', 'As far as I\'m concerned, …'] },
          { title: 'Agreeing', items: ['I completely agree with you.', 'That\'s a good point.', 'You\'re absolutely right.', 'I couldn\'t agree more.'] },
          { title: 'Disagreeing politely', items: ['I see your point, but…', 'I\'m not sure I agree.', 'I\'m afraid I disagree.', 'That may be true, but…'] },
          { title: 'Partly agreeing', items: ['I agree up to a point.', 'You may be right, but on the other hand…'] }
        ] },
        { type: 'quiz', id: 'q1', title: 'Choose the best response', qs: [
          { q: 'Your friend says, "Homework should be banned." You partly agree. You say:', o: ['I agree up to a point, but some homework helps.', 'You\'re absolutely right about everything you said.', 'That\'s a silly idea and you are wrong.'], a: 0, why: '"Up to a point" = partly agree.' },
          { q: 'Which phrase is the most POLITE way to disagree?', o: ['I see your point, but…', 'No, that\'s not true.', 'You don\'t understand anything.'], a: 0, why: 'Acknowledge the idea first, then disagree.' },
          { q: 'Which phrase gives a STRONG opinion?', o: ['I strongly believe that…', 'I\'m not really sure, but…', 'Maybe it is possible that…'], a: 0, why: '"strongly believe" is strong.' },
          { q: '"I couldn\'t agree more" means…', o: ['I agree completely.', 'I can\'t agree with you.', 'I need more information.'], a: 0, why: 'It is not possible to agree more → total agreement.' },
          { q: 'Which phrase is best to start an opinion essay?', o: ['From my point of view, …', 'Hey, listen to this cool thing…', 'Whatever, I just think that…'], a: 0, why: 'Formal and clear.' }
        ] }
      ]
    },
    {
      id: 'advice', icon: '🤝', title: 'Advice, suggestions and requests',
      intro: 'Help people, make plans together and ask for things politely.',
      blocks: [
        { type: 'phrases', title: 'Phrase bank', groups: [
          { title: 'Giving advice', items: ['You should…', 'You shouldn\'t…', 'If I were you, I would…', 'It\'s a good idea to…', 'Why don\'t you…?'] },
          { title: 'Making suggestions', items: ['Let\'s…', 'How about going…?', 'What about…?', 'Shall we…?', 'We could…'] },
          { title: 'Polite requests', items: ['Could you please…?', 'Would you mind opening the window?', 'Is it possible to…?', 'I was wondering if you could…'] },
          { title: 'Responding', items: ['That sounds great!', 'Good idea!', 'I\'d love to, but…', 'Sure, no problem.'] }
        ] },
        { type: 'maze', id: 'm1', title: 'Functional language MAZE', maze: { title: 'A conversation between friends',
          text: 'Huda: I feel so tired these days. — Maryam: If I {1} you, I would sleep earlier. — Huda: Good idea. {2} about going for a walk after school? — Maryam: That sounds great! {3} we invite Noura too? — Huda: Sure. Could you {4} send her a message? — Maryam: No {5}!',
          gaps: [
            { o: ['were', 'am', 'will be'], a: 0, why: 'If I were you…' },
            { o: ['How', 'Why', 'Let\'s'], a: 0, why: 'How about + -ing?' },
            { o: ['Shall', 'Must', 'Would'], a: 0, why: 'Shall we…? = suggestion.' },
            { o: ['please', 'mind', 'sure'], a: 0, why: 'Could you please…?' },
            { o: ['problem', 'way', 'idea'], a: 0, why: 'No problem!' }
          ] } }
      ]
    },
    {
      id: 'describing', icon: '🖼️', title: 'Describing and comparing',
      intro: 'Describe people, places and pictures, and compare two things.',
      blocks: [
        { type: 'phrases', title: 'Phrase bank', groups: [
          { title: 'Describing a picture', items: ['In the picture, I can see…', 'In the background, there is…', 'On the left / On the right, …', 'It looks like…', 'They seem to be…'] },
          { title: 'Describing people', items: ['She is in her twenties.', 'He has short curly hair.', 'She is kind and very patient.', 'What I like most about him is…'] },
          { title: 'Comparing', items: ['… is more … than …', 'Both … and … are…', '… is not as … as …', 'Whereas…, …', 'The main difference is that…'] }
        ] },
        { type: 'quiz', id: 'q2', title: 'Choose the correct phrase', qs: [
          { q: 'Which sentence compares two things correctly?', o: ['The bus is not as fast as the metro.', 'The bus is not as faster than the metro.', 'The bus is not so fastest as the metro.'], a: 0, why: 'not as + adjective + as.' },
          { q: 'Which sentence describes the back of a picture?', o: ['In the background, there are mountains.', 'In the backside, there are mountains.', 'At the back side, there is many mountains.'], a: 0, why: 'In the background, there are…' },
          { q: 'Which shows a guess about a picture?', o: ['They seem to be at a wedding.', 'They are definitely at a wedding.', 'They were at a wedding last year.'], a: 0, why: 'seem to be / look like → a guess.' },
          { q: 'Which sentence shows a contrast?', o: ['Whereas Dubai is busy, Hatta is calm.', 'Both Dubai and Hatta are calm.', 'Dubai and Hatta are both cities in the UAE.'], a: 0, why: 'whereas shows contrast.' }
        ] }
      ]
    },
    {
      id: 'formal', icon: '📨', title: 'Emails, complaints and apologies',
      intro: 'Formal and informal phrases for emails, complaints, apologies and thanks.',
      blocks: [
        { type: 'table', title: 'Formal or informal?', head: ['Purpose', 'Formal', 'Informal'], rows: [
          ['Greeting', 'Dear Mr Ahmed, / Dear Sir or Madam,', 'Hi Sara! / Hello!'],
          ['Reason for writing', 'I am writing to complain about…', 'Just a quick message about…'],
          ['Asking', 'I would be grateful if you could…', 'Can you…?'],
          ['Apologising', 'Please accept my apologies for…', 'Sorry about…'],
          ['Thanking', 'Thank you for your help.', 'Thanks a lot!'],
          ['Ending', 'I look forward to hearing from you. Yours sincerely,', 'See you soon! / Take care,']
        ] },
        { type: 'phrases', title: 'Listen and repeat', groups: [
          { title: 'Complaints', items: ['I am writing to complain about the delivery.', 'Unfortunately, the product was damaged.', 'I would like a refund, please.'] },
          { title: 'Apologies and thanks', items: ['I\'m really sorry for being late.', 'It won\'t happen again.', 'Thank you so much for your support.'] }
        ] },
        { type: 'quiz', id: 'q3', title: 'Formal or informal?', qs: [
          { q: 'Which ending is best for a formal email to a school principal?', o: ['Yours sincerely,', 'See ya!', 'Take care, bye!'], a: 0, why: 'Formal letter → Yours sincerely.' },
          { q: 'Which opening is best for a complaint?', o: ['I am writing to complain about…', 'Hey, guess what happened to me today…', 'Just a quick hello from me…'], a: 0, why: 'Formal reason for writing.' },
          { q: 'Which is the most formal request?', o: ['I would be grateful if you could reply.', 'Can you reply to me soon?', 'Reply to me quickly, OK? Thanks a lot, bye!'], a: 0, why: '"I would be grateful if…" is very polite.' },
          { q: 'Which phrase apologises formally?', o: ['Please accept my apologies.', 'Oops, my bad, sorry about that.', 'Sorry, whatever, it doesn\'t matter.'], a: 0, why: 'Formal apology.' }
        ] }
      ]
    },
    {
      id: 'discussion', icon: '🗣️', title: 'Discussions and presentations',
      intro: 'Take part in a group discussion or give a short presentation.',
      blocks: [
        { type: 'phrases', title: 'Phrase bank', groups: [
          { title: 'Starting a presentation', items: ['Good morning, everyone.', 'Today I\'m going to talk about…', 'My presentation has three parts.'] },
          { title: 'Moving on', items: ['First of all, …', 'Let\'s move on to…', 'Another important point is…'] },
          { title: 'Ending', items: ['To sum up, …', 'Thank you for listening.', 'Are there any questions?'] },
          { title: 'In a discussion', items: ['What do you think, Mariam?', 'Can I add something?', 'Sorry to interrupt, but…', 'Could you explain what you mean?', 'So, are we all agreed?'] }
        ] },
        { type: 'quiz', id: 'q4', title: 'What would you say?', qs: [
          { q: 'You want to give the next speaker a chance. You say:', o: ['What do you think, Mariam?', 'Be quiet, it\'s my turn.', 'I don\'t want to hear more.'], a: 0, why: 'Invite others politely.' },
          { q: 'You didn\'t understand an idea. You say:', o: ['Could you explain what you mean?', 'That makes no sense at all.', 'I will just ignore that idea, then.'], a: 0, why: 'Ask for clarification politely.' },
          { q: 'You are finishing your presentation. You say:', o: ['To sum up, …', 'First of all, …', 'Let\'s move on to…'], a: 0, why: 'To sum up = conclusion.' },
          { q: 'You need to speak while someone is talking. You say:', o: ['Sorry to interrupt, but…', 'Stop talking, please now.', 'Excuse, I talk now.'], a: 0, why: 'Polite interruption.' }
        ] }
      ]
    }
  ]
};

/* ===== Interactive tools (added) ===== */
window.LIB.sections.unshift(
  {
    id: 'ccg-codes', icon: '🏷️', title: 'Phrases by CCG code',
    intro: 'The functional language (FL) codes from your Term 2 lessons, with phrases you can hear. Find the code your teacher mentions.',
    blocks: [
      { type: 'table', title: 'Where you meet each code in Term 2', head: ['Code', 'Function', 'Used in'], rows: [
        ['FL.5 / FL.6', 'Describing people and places', 'G9 Gen · G9 Adv & 10 Gen (Describing Locations)'],
        ['FL.11', 'Asking for and giving directions', 'G9 Adv & 10 Gen (Ch 4)'],
        ['FL.13', 'Describing processes', 'G9 Adv & 10 Gen (Recipes)'],
        ['FL.15', 'Describing graphs and charts', 'G9 Adv & 10 Gen · G11 Adv & 12 Gen'],
        ['FL.16', 'Expressing opinion', 'All grades'],
        ['FL.24', 'Asking for and giving advice', 'G9 Gen · G9 Adv & 10 Gen'],
        ['FL.25', 'Giving presentations', 'All grades'],
        ['FL.26', 'Comparing and contrasting', 'All grades'],
        ['FL.28', 'Making suggestions', 'G12 Adv'],
        ['FL.31', 'Describing past experiences', 'G9 Gen · G9 Adv & 10 Gen · G12 Adv'],
        ['FL.32', 'Agreeing and disagreeing', 'G12 Adv'],
        ['FL.41', 'Causes and consequences', 'G9 Adv & 10 Gen · G12 Adv'],
        ['FL.42', 'Checking understanding and clarifying', 'G12 Adv'],
        ['FL.46', 'Evidence-based argument', 'G12 Adv']
      ] },
      { type: 'phrases', title: 'Phrase bank by code', groups: [
        { title: 'FL.13 · Describing processes', items: ['First of all, …', 'The next step is to…', 'Once it is ready, …', 'After that, … is added.', 'The final stage is…'] },
        { title: 'FL.15 · Describing graphs and charts', items: ['The chart shows…', 'There was a sharp rise in…', 'The figure reached a peak of…', 'It fell gradually to…', 'Overall, the trend was upward.'] },
        { title: 'FL.28 · Making suggestions', items: ['Why don\'t we…?', 'I suggest that we…', 'It might be a good idea to…', 'Have you considered…?'] },
        { title: 'FL.31 · Describing past experiences', items: ['I\'ll never forget the day when…', 'At first, I felt…', 'While I was…, suddenly…', 'Looking back, I realise that…'] },
        { title: 'FL.41 · Causes and consequences', items: ['This is mainly due to…', '… leads to…', 'As a result, …', 'Consequently, …', 'One reason for this is…'] },
        { title: 'FL.42 · Checking understanding and clarifying', items: ['Do you see what I mean?', 'Sorry, could you repeat that?', 'What I mean is…', 'In other words, …', 'So, are you saying that…?'] },
        { title: 'FL.46 · Evidence-based argument', items: ['Research shows that…', 'According to a recent study, …', 'This is supported by evidence that…', 'The figures suggest that…'] }
      ] }
    ]
  },
  {
    id: 'dialogue-builder', icon: '🧩', title: 'Dialogue builder',
    intro: 'Click the lines in the right order to build each conversation, then listen to it.',
    blocks: [
      { type: 'dialogue', id: 'dg1', title: 'FL.11 · At the mall: asking for directions', situation: 'A visitor is looking for the pharmacy.', bank: 'Excuse me, could you tell me… · Go straight… · Turn left… · It\'s next to…', lines: [
        ['Visitor', 'Excuse me, could you tell me where the pharmacy is?'], ['Assistant', 'Of course. Go straight past the food court.'], ['Visitor', 'Past the food court. And then?'], ['Assistant', 'Turn left at the escalators. It\'s next to the bookshop.'], ['Visitor', 'Thank you so much!'], ['Assistant', 'You\'re welcome.'] ] },
      { type: 'dialogue', id: 'dg2', title: 'FL.24 · Asking for and giving advice', situation: 'Alia is nervous about her presentation.', bank: 'What should I do? · If I were you… · Why don\'t you…? · That\'s a good idea.', lines: [
        ['Alia', 'I\'m so nervous about my presentation tomorrow. What should I do?'], ['Sara', 'If I were you, I\'d practise it in front of your family tonight.'], ['Alia', 'That\'s a good idea. What if I forget my words?'], ['Sara', 'Why don\'t you write key words on small cards?'], ['Alia', 'Great! I\'ll try that. Thanks, Sara.'] ] },
      { type: 'dialogue', id: 'dg3', title: 'FL.28 & FL.32 · Planning a class event', situation: 'Two students plan a charity day.', bank: 'Why don\'t we…? · I see your point, but… · Have you considered…? · I agree.', lines: [
        ['Mira', 'Why don\'t we organise a bake sale for the charity day?'], ['Hind', 'I see your point, but we did a bake sale last year.'], ['Mira', 'True. Have you considered a sports competition instead?'], ['Hind', 'I like that! Students could pay a small fee to join.'], ['Mira', 'I agree. Let\'s ask our teacher tomorrow.'] ] },
      { type: 'dialogue', id: 'dg4', title: 'FL.42 · Checking understanding (Grade 11–12)', situation: 'A student asks a teacher about an assignment.', bank: 'Sorry, could you repeat…? · So, are you saying that…? · In other words…', lines: [
        ['Student', 'Sorry, could you repeat the deadline for the research project?'], ['Teacher', 'It\'s next Thursday, but the outline is due on Monday.'], ['Student', 'So, are you saying that we need to send the outline first?'], ['Teacher', 'Exactly. In other words, I\'ll check your plan before you write.'], ['Student', 'That makes sense. Thank you for clarifying.'] ] }
    ]
  },
  {
    id: 'say-it', icon: '🎙️', title: 'Say it! Record and compare',
    intro: 'Listen to the model, record yourself, and play it back to compare. Recordings stay on your device.',
    blocks: [
      { type: 'record', id: 'rc1', title: 'Opinions and suggestions', lines: ['In my opinion, schools should teach more practical skills.', 'I see your point, but I\'m not sure I agree.', 'Why don\'t we start a reading club at school?', 'I strongly believe that volunteering helps young people grow.'] },
      { type: 'record', id: 'rc2', title: 'Presentation openings and endings', lines: ['Good morning, everyone. Today I\'m going to talk about healthy eating habits.', 'Let\'s move on to my second point.', 'To sum up, small changes can make a big difference.', 'Thank you for listening. Are there any questions?'] }
    ]
  }
);
