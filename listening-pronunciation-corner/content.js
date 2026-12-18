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
