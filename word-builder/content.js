/* Word Builder · shared library · original content */
window.LIB = {
  key: 'lib_wordbuilder_v1',
  title: 'Word Builder',
  intro: 'Grow your vocabulary: prefixes, suffixes, word families, collocations and phrasal verbs. Very useful for the vocabulary MAZE.',
  sections: [
    {
      id: 'prefixes', icon: '⬅️', title: 'Prefixes',
      intro: 'A prefix goes at the start of a word and changes its meaning.',
      blocks: [
        { type: 'table', title: 'Common prefixes', head: ['Prefix', 'Meaning', 'Examples'], rows: [
          ['un- / in- / im- / dis-', 'not, opposite', 'unhappy, incorrect, impossible, disagree'],
          ['re-', 'again', 'rewrite, recycle, rebuild'],
          ['mis-', 'wrongly', 'misunderstand, misspell'],
          ['pre-', 'before', 'preview, prepare'],
          ['over- / under-', 'too much / too little', 'overeat, underestimate'],
          ['inter-', 'between', 'international, interact'],
          ['co-', 'together', 'cooperate, co-worker']
        ] },
        { type: 'quiz', id: 'q1', title: 'Choose the right word', qs: [
          { q: 'It is ___ to finish this project in one day. (possible)', o: ['impossible', 'unpossible', 'dispossible'], a: 0, why: 'im- before p.' },
          { q: 'Please ___ your essay and correct the mistakes. (write)', o: ['rewrite', 'miswrite', 'prewrite'], a: 0, why: 're- = again.' },
          { q: 'Sorry, I ___ the question. (understand)', o: ['misunderstood', 'disunderstood', 'ununderstood'], a: 0, why: 'mis- = wrongly.' },
          { q: 'Teams must ___ to win. (operate)', o: ['cooperate', 'interoperate', 'reoperate'], a: 0, why: 'co- = together.' },
          { q: 'I ___ with your opinion. (agree)', o: ['disagree', 'unagree', 'misagree'], a: 0, why: 'disagree.' },
          { q: 'Don\'t ___ at parties; it\'s bad for you. (eat)', o: ['overeat', 'undereat', 'preeat'], a: 0, why: 'over- = too much.' }
        ] }
      ]
    },
    {
      id: 'suffixes', icon: '➡️', title: 'Suffixes and word families',
      intro: 'A suffix goes at the end and changes the word type (noun, verb, adjective, adverb).',
      blocks: [
        { type: 'table', title: 'Word families', head: ['Verb', 'Noun', 'Adjective', 'Adverb'], rows: [
          ['create', 'creation / creativity', 'creative', 'creatively'],
          ['succeed', 'success', 'successful', 'successfully'],
          ['protect', 'protection', 'protective', 'protectively'],
          ['decide', 'decision', 'decisive', 'decisively'],
          ['develop', 'development', 'developing / developed', '—'],
          ['care', 'care', 'careful / careless', 'carefully'],
          ['danger → endanger', 'danger', 'dangerous', 'dangerously']
        ] },
        { type: 'lesson', title: 'Clues for the word type', html: '<ul><li>After <b>a / an / the / my</b> → usually a <b>noun</b>: <i>the decision</i></li><li>Before a noun or after <b>is / very</b> → <b>adjective</b>: <i>a creative idea, very careful</i></li><li>After a verb, describing how → <b>adverb</b>: <i>she worked carefully</i></li><li>After <b>to / can / will</b> → <b>verb</b>: <i>to protect</i></li></ul><p>Noun suffixes: -tion, -ment, -ness, -ity, -er · Adjective suffixes: -ful, -less, -ous, -ive, -able · Adverb: -ly</p>' },
        { type: 'maze', id: 'm1', title: 'Word form MAZE', maze: { title: 'A Young Inventor',
          text: 'Salem is a very {1} student. His {2} to build a small robot surprised everyone. He worked {3} for months. The robot helps to {4} plants by watering them. His project was a great {5}.',
          gaps: [
            { o: ['creative', 'create', 'creatively'], a: 0, why: 'very + adjective.' },
            { o: ['decision', 'decide', 'decisive'], a: 0, why: 'His + noun.' },
            { o: ['carefully', 'careful', 'care'], a: 0, why: 'how he worked → adverb.' },
            { o: ['protect', 'protection', 'protective'], a: 0, why: 'to + verb.' },
            { o: ['success', 'succeed', 'successful'], a: 0, why: 'a great + noun.' }
          ] } }
      ]
    },
    {
      id: 'collocations', icon: '🧲', title: 'Collocations',
      intro: 'Words that naturally go together. Learn them as pairs.',
      blocks: [
        { type: 'table', title: 'Useful collocations', head: ['Verb', 'Goes with'], rows: [
          ['make', 'a decision, a mistake, progress, an effort, a difference'],
          ['do', 'homework, research, exercise, your best, a favour'],
          ['take', 'a break, a photo, part in, care of, responsibility'],
          ['pay', 'attention, a visit, a compliment'],
          ['have', 'fun, a good time, an effect on, a conversation'],
          ['save', 'time, money, energy, a life']
        ] },
        { type: 'quiz', id: 'q2', title: 'Which verb fits?', qs: [
          { q: 'Please ___ attention to the instructions.', o: ['pay', 'make', 'do'], a: 0, why: 'pay attention.' },
          { q: 'Everyone can ___ a mistake.', o: ['make', 'do', 'take'], a: 0, why: 'make a mistake.' },
          { q: 'Let\'s ___ a short break.', o: ['take', 'make', 'have got'], a: 0, why: 'take a break.' },
          { q: 'I need to ___ some research for my project.', o: ['do', 'make', 'take'], a: 0, why: 'do research.' },
          { q: 'Volunteers can ___ a real difference.', o: ['make', 'do', 'pay'], a: 0, why: 'make a difference.' },
          { q: 'Social media can ___ an effect on sleep.', o: ['have', 'do', 'take'], a: 0, why: 'have an effect on.' }
        ] }
      ]
    },
    {
      id: 'phrasal', icon: '🔀', title: 'Phrasal verbs',
      intro: 'Verb + small word = new meaning. Common in reading texts.',
      blocks: [
        { type: 'table', title: 'Top phrasal verbs', head: ['Phrasal verb', 'Meaning', 'Example'], rows: [
          ['give up', 'stop trying', 'Don\'t give up!'],
          ['look after', 'take care of', 'She looks after her grandmother.'],
          ['find out', 'discover', 'I found out the answer.'],
          ['carry on', 'continue', 'Carry on reading.'],
          ['set up', 'start (a business/club)', 'They set up a reading club.'],
          ['turn down', 'refuse', 'He turned down the offer.'],
          ['come up with', 'think of (an idea)', 'She came up with a great plan.'],
          ['get on with', 'have a good relationship', 'I get on well with my cousin.']
        ] },
        { type: 'quiz', id: 'q3', title: 'Choose the phrasal verb', qs: [
          { q: 'Who will ___ your cat while you travel?', o: ['look after', 'give up', 'turn down'], a: 0, why: 'look after = take care of.' },
          { q: 'Our class decided to ___ a recycling club.', o: ['set up', 'carry on', 'find out'], a: 0, why: 'set up = start.' },
          { q: 'It was hard, but she didn\'t ___.', o: ['give up', 'set up', 'look after'], a: 0, why: 'give up = stop trying.' },
          { q: 'Can you ___ an idea for the poster?', o: ['come up with', 'get on with', 'turn down'], a: 0, why: 'come up with = think of.' },
          { q: 'He ___ the job because the pay was low.', o: ['turned down', 'found out', 'carried on'], a: 0, why: 'turn down = refuse.' }
        ] }
      ]
    },
    {
      id: 'synonyms', icon: '🎨', title: 'Synonyms and better words',
      intro: 'Replace basic words with stronger ones to raise your vocabulary mark.',
      blocks: [
        { type: 'table', title: 'Upgrade your words', head: ['Instead of…', 'Try…'], rows: [
          ['good', 'excellent, beneficial, valuable, positive'],
          ['bad', 'harmful, negative, poor, serious'],
          ['big', 'huge, enormous, significant, major'],
          ['very important', 'essential, vital, crucial'],
          ['show', 'demonstrate, reveal, prove'],
          ['help', 'support, assist, benefit'],
          ['think', 'believe, consider, feel'],
          ['a lot of', 'many, numerous, a great deal of']
        ] },
        { type: 'quiz', id: 'q4', title: 'Choose the best upgrade', qs: [
          { q: 'Sleep is very important for teenagers. → Sleep is ___ for teenagers.', o: ['essential', 'nice', 'very big'], a: 0, why: 'essential = very important.' },
          { q: 'Junk food is bad for your health. → Junk food is ___ to your health.', o: ['harmful', 'helpful', 'useful'], a: 0, why: 'harmful = bad for.' },
          { q: 'The study shows that exercise helps. → The study ___ that exercise helps.', o: ['demonstrates', 'decorates', 'describes to'], a: 0, why: 'demonstrate = show.' },
          { q: 'Technology has a big effect on our lives. → a ___ effect', o: ['significant', 'sufficient', 'similar'], a: 0, why: 'significant = big/important.' }
        ] }
      ]
    }
  ]
};
