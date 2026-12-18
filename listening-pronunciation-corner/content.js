/* Listening & Pronunciation Corner · shared library · original content
   Audio uses the device's built-in read-aloud voice (works best in Chrome, Edge or Safari). */
window.LIB = {
  key: 'lib_listening_v1',
  title: 'Listening & Pronunciation Corner',
  intro: 'Train your ears and your voice. Listen with 🔊, repeat, and practise dictation. Tip: use headphones and repeat each sentence out loud.',
  sections: [
    {
      id: 'sounds', icon: '👂', title: 'Tricky sounds',
      intro: 'Sounds that Arabic speakers often mix up: p/b, f/v, short i / long ee.',
      blocks: [
        { type: 'lesson', title: 'How to make the sounds', html: '<ul><li><b>/p/ vs /b/</b>: both use the lips. /p/ has a puff of air (put your hand in front of your mouth). /b/ uses your voice.</li><li><b>/f/ vs /v/</b>: top teeth on the bottom lip. /v/ vibrates (feel your throat).</li><li><b>/ɪ/ vs /iː/</b>: <i>ship</i> is short and relaxed; <i>sheep</i> is long with a smile.</li></ul>' },
        { type: 'phrases', title: 'Listen and repeat: minimal pairs', groups: [
          { title: '/p/ – /b/', items: ['pen – Ben', 'pack – back', 'pie – buy', 'cap – cab'] },
          { title: '/f/ – /v/', items: ['fan – van', 'fine – vine', 'leaf – leave', 'safe – save'] },
          { title: 'short /ɪ/ – long /iː/', items: ['ship – sheep', 'live – leave', 'fill – feel', 'sit – seat'] }
        ] },
        { type: 'quiz', id: 'q1', title: 'Which word has the sound?', qs: [
          { q: 'Which word has a LONG "ee" sound?', o: ['seat', 'sit', 'fill'], a: 0, why: 'seat /iː/.' },
          { q: 'Which word starts with /v/?', o: ['very', 'ferry', 'berry'], a: 0, why: 'very.' },
          { q: 'Which word ends with /p/?', o: ['cap', 'cab', 'calf'], a: 0, why: 'cap.' },
          { q: 'Which pair has DIFFERENT vowel sounds?', o: ['live – leave', 'sheep – cheap', 'fit – sit'], a: 0, why: 'live /ɪ/ vs leave /iː/.' }
        ] }
      ]
    },
    {
      id: 'ed-endings', icon: '🔚', title: '-ed endings and silent letters',
      intro: 'Past tense -ed has three sounds, and many English words have letters you don\'t say.',
      blocks: [
        { type: 'table', title: 'Three ways to say -ed', head: ['Sound', 'When?', 'Examples'], rows: [
          ['/t/', 'after p, k, s, sh, ch, f', 'helped, walked, watched, laughed'],
          ['/d/', 'after voiced sounds', 'played, cleaned, lived, called'],
          ['/ɪd/ (extra syllable)', 'after t or d', 'wanted, needed, visited, decided']
        ] },
        { type: 'phrases', title: 'Listen and repeat', groups: [
          { title: '-ed endings', items: ['I walked to school.', 'She played tennis.', 'We wanted to win.', 'They decided to stay.'] },
          { title: 'Silent letters', items: ['knife', 'write', 'listen', 'island', 'hour', 'climb', 'Wednesday', 'answer'] }
        ] },
        { type: 'quiz', id: 'q2', title: 'Sound check', qs: [
          { q: 'Which verb has an EXTRA syllable /ɪd/?', o: ['visited', 'watched', 'played'], a: 0, why: 'after t → /ɪd/.' },
          { q: 'Which verb ends with a /t/ sound?', o: ['helped', 'lived', 'needed'], a: 0, why: 'after p → /t/.' },
          { q: 'Which letter is silent in "listen"?', o: ['t', 's', 'n'], a: 0, why: 'lis(t)en.' },
          { q: 'Which letter is silent in "knife"?', o: ['k', 'n', 'f'], a: 0, why: '(k)nife.' },
          { q: 'Which word has a silent "h"?', o: ['hour', 'house', 'happy'], a: 0, why: '(h)our.' }
        ] }
      ]
    },
    {
      id: 'stress', icon: '🎵', title: 'Word stress and intonation',
      intro: 'English words have one strong syllable. The tune of your voice also changes meaning.',
      blocks: [
        { type: 'table', title: 'Stress patterns', head: ['Pattern', 'Examples (stressed syllable in CAPITALS)'], rows: [
          ['Most 2-syllable nouns/adjectives: first', 'TEACHer, HAPpy, PROject (noun)'],
          ['Most 2-syllable verbs: second', 'deCIDE, proJECT (verb), reLAX'],
          ['-tion / -sion: just before', 'eduCAtion, deCIsion, inforMAtion'],
          ['-ic: just before', 'eLECtric, sciENtific, poLITical'],
          ['-ity: just before', 'acTIVity, comMUnity, possiBILity']
        ] },
        { type: 'phrases', title: 'Listen to the stress', groups: [
          { title: 'Words', items: ['education', 'environment', 'technology', 'photograph', 'photographer', 'community'] },
          { title: 'Intonation', items: ['Are you coming?', 'Where are you going?', 'I bought apples, bananas and oranges.', 'Really? That\'s amazing!'] }
        ] },
        { type: 'quiz', id: 'q3', title: 'Where is the stress?', qs: [
          { q: 'Where is the stress in "information"?', o: ['in-for-MA-tion', 'IN-for-ma-tion', 'in-FOR-ma-tion'], a: 0, why: '-tion → stress just before.' },
          { q: 'Where is the stress in "community"?', o: ['com-MU-ni-ty', 'COM-mu-ni-ty', 'com-mu-NI-ty'], a: 0, why: '-ity → stress just before.' },
          { q: 'Which word is stressed on the SECOND syllable?', o: ['decide', 'teacher', 'happy'], a: 0, why: 'verb deCIDE.' },
          { q: 'A yes/no question like "Are you coming?" usually ends…', o: ['going up', 'going down', 'staying flat'], a: 0, why: 'Yes/no questions rise at the end.' },
          { q: 'A wh-question like "Where are you going?" usually ends…', o: ['going down', 'going up', 'with a pause'], a: 0, why: 'Wh-questions usually fall.' }
        ] }
      ]
    },
    {
      id: 'dictation', icon: '⌨️', title: 'Dictation practice',
      intro: 'Listen and type. Dictation trains your ears, your spelling and your grammar at the same time.',
      blocks: [
        { type: 'dictation', id: 'd1', title: 'Dictation 1: everyday sentences', items: [
          'I usually walk to school with my sister.',
          'The library opens at eight o\'clock.',
          'We should drink more water every day.',
          'My grandmother tells the best stories.',
          'Please turn off the lights when you leave.'
        ] },
        { type: 'dictation', id: 'd2', title: 'Dictation 2: exam topics', items: [
          'Technology has changed the way we communicate.',
          'Although the weather was hot, the race continued.',
          'Volunteering helps young people develop new skills.',
          'Teenagers need between eight and ten hours of sleep.',
          'Recycling plastic protects the environment.'
        ] }
      ]
    },
    {
      id: 'listen-answer', icon: '🎧', title: 'Listen and answer',
      intro: 'Press 🔊 to hear a short talk (don\'t read it first!), then answer the questions.',
      blocks: [
        { type: 'lesson', title: 'Talk 1: A school announcement', html: '<p class="small">Press Listen. Try to answer without reading the text.</p><details><summary>Show the text (after listening)</summary><p>Good morning, students. Next Thursday, our school will hold a book fair in the sports hall from nine until one. Each class will visit for forty minutes. Please bring a reusable bag. All money from the fair will buy new books for the library.</p></details>',
          listen: 'Good morning, students. Next Thursday, our school will hold a book fair in the sports hall from nine until one. Each class will visit for forty minutes. Please bring a reusable bag. All money from the fair will buy new books for the library.' },
        { type: 'quiz', id: 'q4', title: 'Questions on Talk 1', qs: [
          { q: 'When is the book fair?', o: ['next Thursday', 'this Thursday', 'next Tuesday'], a: 0, why: '"Next Thursday".' },
          { q: 'Where will it take place?', o: ['in the sports hall', 'in the school library', 'in the school canteen'], a: 0, why: '"in the sports hall".' },
          { q: 'How long will each class stay?', o: ['forty minutes', 'fourteen minutes', 'four hours'], a: 0, why: '"forty minutes".' },
          { q: 'What will the money be used for?', o: ['new library books', 'a sports trip for each class', 'reusable bags for everyone'], a: 0, why: '"buy new books for the library".' }
        ] },
        { type: 'lesson', title: 'Talk 2: A voice message', html: '<p class="small">Press Listen, then answer.</p><details><summary>Show the text (after listening)</summary><p>Hi Layla, it\'s Fatima. I\'m sorry, but I can\'t meet you at the mall at five today. My mum needs me to look after my little brother. Can we meet tomorrow at six instead? I\'ll bring your science book. Call me back when you can. Bye!</p></details>',
          listen: 'Hi Layla, it\'s Fatima. I\'m sorry, but I can\'t meet you at the mall at five today. My mum needs me to look after my little brother. Can we meet tomorrow at six instead? I\'ll bring your science book. Call me back when you can. Bye!' },
        { type: 'quiz', id: 'q5', title: 'Questions on Talk 2', qs: [
          { q: 'Why is Fatima calling?', o: ['to change their plan', 'to invite Layla home', 'to borrow a book'], a: 0, why: 'She can\'t meet today.' },
          { q: 'Why can\'t Fatima go to the mall?', o: ['She must look after her brother.', 'She has to do her science homework.', 'Her mother is ill at home.'], a: 0, why: '"look after my little brother".' },
          { q: 'What time does Fatima suggest for tomorrow?', o: ['six', 'five', 'seven'], a: 0, why: '"tomorrow at six".' },
          { q: 'What will Fatima bring?', o: ['Layla\'s science book', 'her little brother', 'some snacks for both of them'], a: 0, why: '"I\'ll bring your science book".' }
        ] }
      ]
    }
  ]
};

/* ===== Interactive tools (added) ===== */
window.LIB.sections.splice(0, 0,
  {
    id: 'clarity-check', icon: '🎤', title: 'Speak & check (clarity score)',
    intro: 'Read each sentence aloud. The browser writes down what it heard and gives you a clarity score. Works best in Google Chrome or Edge.',
    blocks: [
      { type: 'pronounce', id: 'pr1', title: 'Level 1 · Everyday sentences', items: ['I usually walk to school with my sister.', 'We should eat more fruit and vegetables.', 'Could you tell me the way to the library?', 'My favourite place is the park near my house.'] },
      { type: 'pronounce', id: 'pr2', title: 'Level 2 · Tricky sounds (p/b, f/v, th)', items: ['The brave volunteers visited the village.', 'Please put the big bags by the bus.', 'I think three thousand people were there.', 'The fifth festival was very popular.'] },
      { type: 'pronounce', id: 'pr3', title: 'Level 3 · Term 2 topics (Grades 11–12)', items: ['Perseverance is often more important than natural talent.', 'Cooperation between countries is essential for the environment.', 'A healthy work-life balance improves our well-being.', 'Ultra-processed food has become increasingly popular.'] }
    ]
  },
  {
    id: 'shadowing', icon: '👥', title: 'Shadowing practice',
    intro: 'Shadowing: listen to the model, then record yourself saying it at the same speed and with the same rhythm. Turn on 🐢 Slower audio at the top if it\'s too fast.',
    blocks: [
      { type: 'record', id: 'sh1', title: 'Shadow the speaker', intro: 'Step 1: listen twice. Step 2: record. Step 3: compare. Copy the stressed words and the pauses.', lines: [
        'Good morning, everyone. | Today, I\'d like to talk about | volunteering in our community.',
        'Firstly, | it helps people in need. | Secondly, | it helps us grow.',
        'If you have one free hour a week, | why not give it | to someone who needs it?'] }
    ]
  },
  {
    id: 'term2-listening', icon: '🎧', title: 'Listening on Term 2 topics',
    intro: 'Short talks on the topics of each grade\'s Term 2 chapters. Press 🔊 Listen (don\'t read the text first!), then answer.',
    blocks: [
      { type: 'lesson', title: 'Grade 9 General · Keeping in touch', html: '<details><summary>Show the text (after listening)</summary><p>My grandparents live in Egypt, so I don\'t see them often. But every Friday after lunch, we have a video call. My grandmother shows me her garden, and I tell her about school. Last month, she learned to send voice messages, so now she sends me a short message every morning to wish me a good day.</p></details>',
        listen: 'My grandparents live in Egypt, so I don\'t see them often. But every Friday after lunch, we have a video call. My grandmother shows me her garden, and I tell her about school. Last month, she learned to send voice messages, so now she sends me a short message every morning to wish me a good day.' },
      { type: 'quiz', id: 'tl1', title: 'Questions · Keeping in touch', qs: [
        { q: 'When do they have a video call?', o: ['every Friday after lunch', 'every morning before school', 'once a month at night'], a: 0 },
        { q: 'What did the grandmother learn last month?', o: ['to send voice messages', 'to plant a garden', 'to use a new tablet computer'], a: 0 },
        { q: 'How does the speaker probably feel about the messages?', o: ['happy and cared for', 'bored and annoyed', 'worried and a little sad'], a: 0 }
      ] },
      { type: 'lesson', title: 'Grade 9 Adv & 10 Gen · A healthy snack plan', html: '<details><summary>Show the text (after listening)</summary><p>Hi everyone, this is Coach Salma. Many of you asked me what to eat after school before training. My advice is simple: choose a snack with carbohydrates and a little protein. A banana with a glass of milk, or wholegrain toast with peanut butter, is perfect. Avoid crisps and fizzy drinks, because they give you energy for only a short time. And remember to drink water before, during and after training.</p></details>',
        listen: 'Hi everyone, this is Coach Salma. Many of you asked me what to eat after school before training. My advice is simple: choose a snack with carbohydrates and a little protein. A banana with a glass of milk, or wholegrain toast with peanut butter, is perfect. Avoid crisps and fizzy drinks, because they give you energy for only a short time. And remember to drink water before, during and after training.' },
      { type: 'quiz', id: 'tl2', title: 'Questions · A healthy snack plan', qs: [
        { q: 'Who is the speaker?', o: ['a sports coach', 'a school nurse', 'a chef'], a: 0 },
        { q: 'Which snack does she recommend?', o: ['a banana with milk', 'crisps with juice', 'a chocolate bar'], a: 0 },
        { q: 'Why should students avoid fizzy drinks?', o: ['The energy doesn\'t last long.', 'They are too expensive.', 'They make you hungry at night.'], a: 0 }
      ] },
      { type: 'lesson', title: 'Grade 10 Adv & 11 Gen · Weekend plans', html: '<details><summary>Show the text (after listening)</summary><p>Reem: Are you free on Saturday? A few of us are going hiking in Hatta. Laila: That sounds fun, but I\'m not very fit. Is it a difficult trail? Reem: Not really. We\'re taking the easy one, about five kilometres. We\'re meeting at seven in the morning, before it gets hot. Laila: Seven? That\'s early! But OK, I\'ll come. Should I bring anything? Reem: Just water, a hat and some snacks. My brother is driving us.</p></details>',
        listen: 'Reem: Are you free on Saturday? A few of us are going hiking in Hatta. Laila: That sounds fun, but I\'m not very fit. Is it a difficult trail? Reem: Not really. We\'re taking the easy one, about five kilometres. We\'re meeting at seven in the morning, before it gets hot. Laila: Seven? That\'s early! But OK, I\'ll come. Should I bring anything? Reem: Just water, a hat and some snacks. My brother is driving us.' },
      { type: 'quiz', id: 'tl3', title: 'Questions · Weekend plans', qs: [
        { q: 'Why is Laila worried at first?', o: ['She isn\'t very fit.', 'She has no transport.', 'She dislikes Hatta.'], a: 0 },
        { q: 'Why are they meeting early?', o: ['to avoid the heat', 'to see the sunrise', 'to beat the traffic'], a: 0 },
        { q: 'How long is the trail?', o: ['about five kilometres', 'about fifteen kilometres', 'about one kilometre'], a: 0 }
      ] },
      { type: 'lesson', title: 'Grade 11 Adv & 12 Gen · Living in a global village', html: '<details><summary>Show the text (after listening)</summary><p>Thirty years ago, most people only knew what was happening in their own city. Today, we can watch events on the other side of the world as they happen. This has clear benefits: we learn about other cultures and can respond quickly to disasters. However, some experts warn that local traditions may disappear as everyone watches the same shows and eats the same food. The challenge for our generation is to stay connected to the world without losing our own identity.</p></details>',
        listen: 'Thirty years ago, most people only knew what was happening in their own city. Today, we can watch events on the other side of the world as they happen. This has clear benefits: we learn about other cultures and can respond quickly to disasters. However, some experts warn that local traditions may disappear as everyone watches the same shows and eats the same food. The challenge for our generation is to stay connected to the world without losing our own identity.' },
      { type: 'quiz', id: 'tl4', title: 'Questions · Living in a global village', qs: [
        { q: 'What is the main topic of the talk?', o: ['the effects of global connection', 'the history of television', 'how to plan a cheap holiday abroad'], a: 0 },
        { q: 'What concern do some experts have?', o: ['Local traditions may disappear.', 'Natural disasters are increasing.', 'News is often wrong.'], a: 0 },
        { q: 'What is the speaker\'s view?', o: ['We need balance between global and local.', 'Global culture is always harmful to everyone.', 'Traditions are no longer important.'], a: 0 }
      ] },
      { type: 'lesson', title: 'Grade 12 Advanced · Compete or cooperate?', html: '<details><summary>Show the text (after listening)</summary><p>Interviewer: Your start-up began with two competitors. Why did you decide to work with them? Founder: At first, we saw each other as rivals. But we realised we were all struggling with the same problem: the cost of research. By sharing a laboratory, we cut our costs by almost half. We still compete for customers, but we cooperate on research. Interviewer: Any advice for young entrepreneurs? Founder: Don\'t assume that every competitor is an enemy. Sometimes your rival is your best partner.</p></details>',
        listen: 'Interviewer: Your start-up began with two competitors. Why did you decide to work with them? Founder: At first, we saw each other as rivals. But we realised we were all struggling with the same problem: the cost of research. By sharing a laboratory, we cut our costs by almost half. We still compete for customers, but we cooperate on research. Interviewer: Any advice for young entrepreneurs? Founder: Don\'t assume that every competitor is an enemy. Sometimes your rival is your best partner.' },
      { type: 'quiz', id: 'tl5', title: 'Questions · Compete or cooperate?', qs: [
        { q: 'Why did the companies start working together?', o: ['to reduce research costs', 'to merge into one company', 'to stop competing completely'], a: 0 },
        { q: 'What do they still compete for?', o: ['customers', 'scientists', 'laboratories'], a: 0 },
        { q: 'What is the founder\'s main message?', o: ['Rivals can also be partners.', 'Competition is always harmful.', 'Start-ups should avoid research.'], a: 0 }
      ] }
    ]
  }
);
