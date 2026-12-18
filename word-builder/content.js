/* Word Builder · shared library · uses each grade's Term 2 CCG vocabulary (loaded from the Term 2 grade sites) */
window.LIB = {
  key: 'lib_wordbuilder_v2',
  title: 'Word Builder',
  intro: 'Learn <b>your own Term 2 words</b>, the vocabulary from your class\'s CCG chapters. Choose your class once, then use flashcards, the weekly challenge and your printable word list.',
  sections: [
    {
      id: 'flashcards', icon: '🃏', title: 'My Term 2 flashcards',
      intro: 'Flip each card, listen, and mark it. Words you mark "Still learning" come back first until you know them.',
      blocks: [
        { type: 'flashcards', id: 'fc', title: 'Flashcards' },
        { type: 'lesson', title: 'How to learn a new word', html: '<ol><li><b>See it</b>: read the word and guess the meaning.</li><li><b>Hear it</b>: press 🔊 and say it aloud twice.</li><li><b>Check it</b>: flip the card and read the example.</li><li><b>Use it</b>: say your own sentence with the word.</li><li><b>Review it</b>: come back tomorrow. Short daily practice beats one long session.</li></ol>' }
      ]
    },
    {
      id: 'weekly-challenge', icon: '🏆', title: 'Weekly word challenge',
      intro: '10 words from your Term 2 chapters, a new set every week. Can you get 10/10?',
      blocks: [ { type: 'wordchallenge', id: 'wc', title: 'This week\'s challenge' } ]
    },
    {
      id: 'word-list', icon: '📄', title: 'My printable word list',
      intro: 'All your Term 2 words with meanings and examples. Print it and tick the words you know.',
      blocks: [ { type: 'wordlist', id: 'wl', title: 'Word list' } ]
    },
    {
      id: 'use-your-words', icon: '✍️', title: 'Use your words',
      intro: 'A word is yours when you can use it. Write with your Term 2 words.',
      blocks: [
        { type: 'write', id: 'uw1', title: 'Five-word story', min: 50, max: 90,
          task: 'Choose 5 words from your Term 2 list. Write a short story or paragraph (50–90 words) that uses all five. Underline or CAPITALISE them.',
          checklist: ['I used 5 words from my list.', 'Each word is used with the correct meaning.', 'My sentences are complete.', 'I checked spelling and punctuation.'],
          models: [ { label: 'Example (Grade 9 Adv & 10 Gen words)', text: 'Last month, our school organised a FUNDRAISER for the animal SHELTER. I decided to VOLUNTEER on Saturday morning. The best part was meeting people from our COMMUNITY who wanted to SUPPORT the animals. We raised enough money to buy food for three months!' } ] },
        { type: 'write', id: 'uw2', title: 'Word in three sentences', min: 30, max: 70,
          task: 'Pick ONE difficult word from your list. Write three different sentences with it: a question, a negative sentence and a sentence about you.',
          checklist: ['one question', 'one negative sentence', 'one sentence about me'],
          models: [ { label: 'Example (word: perseverance)', text: 'Do you think perseverance is more important than talent? Without perseverance, she wouldn\'t have finished the marathon. My perseverance helped me improve my English this year.' } ] }
      ]
    }
  ]
};
