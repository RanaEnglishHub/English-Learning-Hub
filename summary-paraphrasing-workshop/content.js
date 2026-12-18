/* Summary & Paraphrasing Workshop · shared library · original content */
window.LIB = {
  key: 'lib_summary_v1',
  title: 'Summary & Paraphrasing Workshop',
  intro: 'Learn how to find the main idea, say it in your own words and write a short summary, a skill you need in the writing exam and in every subject.',
  sections: [
    {
      id: 'main-idea', icon: '🎯', title: 'Finding the main idea',
      intro: 'Every good summary starts with the main idea. Learn to tell the main idea apart from details and examples.',
      blocks: [
        { type: 'lesson', title: 'Main idea or detail?', html:
          '<p>The <b>main idea</b> is the most important point of a paragraph or text. It answers: <i>What is the writer mainly telling me?</i></p>' +
          '<ul><li>It is often in the <b>first or last sentence</b> (the topic sentence or the conclusion).</li>' +
          '<li><b>Details</b> support it: examples, numbers, names, dates and quotes.</li>' +
          '<li>A main idea is <b>general</b>; a detail is <b>specific</b>.</li></ul>' +
          '<div class="ex"><b>Paragraph:</b> Many teenagers now learn languages with apps. Some apps give points for every lesson, and others let you talk to native speakers. Students say they practise more because it feels like a game.<br><b>Main idea:</b> Apps are helping teenagers learn languages.<br><b>Details:</b> points for lessons, talking to native speakers.</div>' },
        { type: 'quiz', id: 'q1', title: 'Practice: choose the main idea', qs: [
          { q: 'Paragraph: "Desert plants survive with very little water. Cacti store water in their thick stems, and some plants have very long roots that reach deep under the sand." What is the main idea?', o: ['Desert plants can live with little water.', 'Cacti keep water in their thick stems.', 'Some plants grow very long roots deep under the sand.'], a: 0, why: 'The other two are details (examples) that support the first sentence.' },
          { q: 'Paragraph: "Volunteering helps young people in many ways. They learn new skills, such as teamwork. They also meet new people and feel proud of helping their community." What is the main idea?', o: ['Volunteering benefits young people.', 'Young people learn teamwork skills.', 'Volunteers meet many new people.'], a: 0, why: 'The first sentence is the topic sentence; the rest are examples.' },
          { q: 'Paragraph: "In 1971, seven emirates had different leaders. On 2 December, six of them joined together, and Ras Al Khaimah joined a few months later. This union created the UAE." What is the main idea?', o: ['The emirates joined to form the UAE.', 'Ras Al Khaimah joined the union a few months later.', 'The union happened on 2 December.'], a: 0, why: 'The paragraph explains how the UAE was formed; the dates are details.' },
          { q: 'Which sentence is a DETAIL, not a main idea?', o: ['About 70% of the Earth is water.', 'Water is essential for life on Earth.', 'Oceans affect the world\'s climate.'], a: 0, why: 'A number is usually a supporting detail.' },
          { q: 'Where do writers OFTEN put the main idea of a paragraph?', o: ['in the first sentence', 'in the middle sentence', 'in a quotation'], a: 0, why: 'The topic sentence usually comes first.' },
          { q: 'Paragraph: "Some people think homework is useful because it helps students revise. Others say it causes stress and leaves no time for family. The debate continues in many schools." What is the main idea?', o: ['People disagree about homework.', 'Homework helps students revise.', 'Homework causes a lot of stress.'], a: 0, why: 'The paragraph gives both sides, so the main idea is the disagreement.' }
        ] }
      ]
    },
    {
      id: 'paraphrase', icon: '🔄', title: 'Paraphrasing toolkit',
      intro: 'Paraphrasing means saying the same idea in different words. Use these five tools.',
      blocks: [
        { type: 'table', title: 'Five paraphrasing tools', head: ['Tool', 'Original', 'Paraphrase'], rows: [
          ['1. Use synonyms', 'The trip was <b>expensive</b>.', 'The trip <b>cost a lot of money</b>.'],
          ['2. Change the word form', 'Exercise <b>improves</b> health.', 'Exercise leads to an <b>improvement</b> in health.'],
          ['3. Active ↔ passive', 'Engineers <b>built</b> the bridge in 2010.', 'The bridge <b>was built</b> by engineers in 2010.'],
          ['4. Change the sentence order', 'Because it rained, the match was cancelled.', 'The match was cancelled because of the rain.'],
          ['5. Change the linker', 'She was tired, <b>but</b> she finished.', '<b>Although</b> she was tired, she finished.']
        ] },
        { type: 'lesson', title: 'Golden rules', html: '<ul><li>Keep the <b>same meaning</b>. Don\'t add your opinion.</li><li>Don\'t change <b>names, numbers or key terms</b> (e.g. <i>solar energy</i>).</li><li>Changing just one word is <b>not</b> enough. Use at least two tools.</li><li>Read your paraphrase again: does it still say the same thing?</li></ul>' },
        { type: 'quiz', id: 'q2', title: 'Practice: choose the best paraphrase', qs: [
          { q: '"Many people use public transport to save money."', o: ['Lots of people take buses and trains because it is cheaper.', 'Public transport is the cheapest thing for all people.', 'Many people save money so that they can buy their own cars.'], a: 0, why: 'Same meaning, new words. The other options change the meaning.' },
          { q: '"The museum was opened by the minister last year."', o: ['The minister opened the museum last year.', 'The minister visits the museum every year.', 'The museum will open next year.'], a: 0, why: 'Passive changed to active; the meaning stays the same.' },
          { q: '"Although the test was difficult, most students passed."', o: ['The test was hard, but most students passed.', 'Most students failed because the test was hard.', 'The test was easy, so everyone passed.'], a: 0, why: 'although → but keeps the contrast.' },
          { q: '"Reading every day improves your vocabulary."', o: ['Your vocabulary gets better if you read daily.', 'You must read the dictionary every day.', 'Reading every day is very boring for most students.'], a: 0, why: 'improves → gets better; every day → daily.' },
          { q: 'Which is NOT a good paraphrase of "Fast food is popular with teenagers"?', o: ['Fast food is popular with young people.', 'Many teenagers enjoy eating fast food.', 'Teenagers like eating fast food.'], a: 0, why: 'Changing only one word is not enough; it copies the sentence.' },
          { q: '"Because of the storm, the flight was delayed."', o: ['The storm caused the flight to be late.', 'The flight left early before the storm.', 'The storm stopped after the flight.'], a: 0, why: 'Because of → caused; delayed → late.' }
        ] },
        { type: 'maze', id: 'm1', title: 'Paraphrase MAZE', maze: { title: 'Choose the words that keep the same meaning',
          text: 'Original: "Students who sleep well get better marks." → Paraphrase: Students who get {1} sleep {2} better in exams. Original: "The city built a new park." → Paraphrase: A new park {3} by the city. Original: "It was raining, so we stayed inside." → Paraphrase: We stayed inside {4} the rain. Original: "This app is very useful." → Paraphrase: This app is very {5}.',
          gaps: [
            { o: ['enough', 'little', 'late'], a: 0, why: 'sleep well = get enough sleep' },
            { o: ['do', 'make', 'feel'], a: 0, why: 'get better marks = do better in exams' },
            { o: ['was built', 'built', 'is building'], a: 0, why: 'Passive: was built by the city.' },
            { o: ['because of', 'although', 'in spite'], a: 0, why: 'Reason: because of + noun.' },
            { o: ['helpful', 'harmful', 'expensive'], a: 0, why: 'useful = helpful' }
          ] } }
      ]
    },
    {
      id: 'summary-steps', icon: '📝', title: 'Writing a summary in 5 steps',
      intro: 'A step-by-step method for writing a summary: main ideas, your own words, no opinion.',
      blocks: [
        { type: 'lesson', title: 'The 5 steps', html:
          '<ol><li><b>Read</b> the whole text once for general meaning.</li><li><b>Underline</b> the main idea of each paragraph.</li><li><b>Cross out</b> examples, numbers, quotes and repeated ideas.</li><li><b>Paraphrase</b> each main idea in one sentence.</li><li><b>Connect</b> your sentences with linkers and check the length the task asks for. No opinion.</li></ol>' +
          '<p><b>Useful starters:</b> The text explains/discusses/describes… · According to the writer, … · The writer also points out that… · However, … · Finally, …</p>' +
          '<p><b>For/against texts:</b> Supporters argue that… · On the other hand, critics believe that…</p>' },
        { type: 'phrases', title: 'Summary language', groups: [
          { title: 'Opening sentence', items: ['The text explains how…', 'The article discusses whether…', 'The writer describes…'] },
          { title: 'Adding and contrasting', items: ['The writer also points out that…', 'In addition, …', 'However, …', 'On the other hand, …'] },
          { title: 'Ending', items: ['Finally, the writer suggests that…', 'Overall, the text shows that…'] }
        ] },
        { type: 'quiz', id: 'q3', title: 'Is it a good summary sentence?', qs: [
          { q: 'Which sentence should NOT go in a summary?', o: ['I think this is a great idea for every school.', 'The writer says the idea helps students.', 'The text describes a new school project for students.'], a: 0, why: 'A summary never includes your own opinion.' },
          { q: 'Which sentence is the best FIRST sentence of a summary?', o: ['The text discusses the effects of social media on teenagers.', 'For example, a 15-year-old girl spends six hours online.', 'In my opinion, phones should be banned in all schools in the country.'], a: 0, why: 'Start with the topic of the whole text.' },
          { q: 'What should you do with a quotation in the text?', o: ['leave it out or report the idea briefly', 'copy the quotation exactly', 'add another quotation of your own to support it'], a: 0, why: 'Quotes are details; report the idea in your own words if it is important.' },
          { q: 'How long should a summary be?', o: ['as long as the task asks', 'longer than the original text', 'one word only'], a: 0, why: 'Always follow the length in the task. Summaries are much shorter than the original.' },
          { q: 'Which is better in a summary?', o: ['The writer gives two reasons for this.', 'In 2019, 2,345 students answered the survey.', 'One student, Ali, said, "I love it!"'], a: 0, why: 'Numbers, names and quotes are details.' }
        ] }
      ]
    },
    {
      id: 'practice', icon: '✍️', title: 'Summary practice',
      intro: 'Write your own summaries, then compare them with three model answers.',
      blocks: [
        { type: 'write', id: 'w1', title: 'Summary 1: School gardens', min: 40, max: 80,
          source: ['Many schools in the UAE now have their own gardens. Students plant vegetables, herbs and flowers, and they look after them every week.', 'Teachers say that school gardens teach students about science and healthy food. Students learn how plants grow and why fresh vegetables are good for them. For example, one class in Al Ain grew tomatoes and used them in a healthy cooking lesson.', 'However, gardens need a lot of water, and the hot summer makes them difficult to keep. Some schools solve this problem by using drip irrigation and planting desert plants.'],
          task: 'Summarise the main ideas of the text in 4–5 sentences, using your own words.',
          checklist: ['I wrote 4–5 sentences.', 'I started with the topic of the whole text.', 'I included the benefits, the problem and the solution.', 'I left out the example about Al Ain.', 'I didn\'t give my opinion.'],
          models: [
            { label: 'Level 1 · Good', text: 'The text is about school gardens in the UAE. Students grow plants in them. They learn about science and healthy food. But gardens need a lot of water. Some schools use less water.', note: 'Correct ideas and 5 sentences, but very simple and with few linkers.' },
            { label: 'Level 2 · Very good', text: 'The text explains that many UAE schools now have gardens where students grow plants. Teachers believe these gardens teach students about science and healthy eating. However, gardens are hard to keep because they need a lot of water in the hot weather. Some schools solve this by using drip irrigation and desert plants.', note: 'All main ideas, good linkers and own words.' },
            { label: 'Level 3 · Excellent', text: 'The text describes the growing number of school gardens in the UAE, where students care for their own plants. According to teachers, these gardens help students understand both science and the value of healthy food. However, the hot climate makes gardens difficult to maintain because they require large amounts of water. As a result, some schools have started using drip irrigation and planting desert species.', note: 'Precise vocabulary, clear cause and effect, and no details or opinion.' }
          ] },
        { type: 'write', id: 'w2', title: 'Summary 2: Online or in-person lessons? (for and against)', min: 40, max: 80,
          source: ['Since 2020, many students have taken lessons online. Supporters of online learning say it saves travel time and lets students study at their own speed. They also point out that students can watch recorded lessons again before exams.', 'On the other hand, many teachers prefer in-person lessons. They say students concentrate better in a classroom and can ask questions more easily. Parents also worry that students spend too much time in front of screens and feel lonely without their friends.'],
          task: 'Summarise the arguments for and against online lessons in 4–5 sentences. Don\'t give your opinion.',
          checklist: ['I wrote 4–5 sentences.', 'I explained the topic first.', 'I included arguments FOR and AGAINST.', 'I used However / On the other hand.', 'I didn\'t give my opinion.'],
          models: [
            { label: 'Level 1 · Good', text: 'The text is about online lessons. Online lessons save time. Students can watch lessons again. But teachers like classrooms. Parents think screens are bad.', note: 'Both sides are there, but the sentences are short and simple.' },
            { label: 'Level 2 · Very good', text: 'The text discusses whether online or in-person lessons are better. Supporters say online lessons save time and let students learn at their own pace, and recorded lessons help with revision. However, many teachers believe that students focus better and ask more questions in class. Parents are also worried about screen time and loneliness.', note: 'Clear for/against structure with good linkers.' },
            { label: 'Level 3 · Excellent', text: 'The text compares online lessons with traditional classroom learning. Supporters argue that studying online saves travel time, allows students to work at their own pace and makes revision easier through recorded lessons. On the other hand, teachers claim that students concentrate better and participate more in a real classroom. In addition, parents are concerned about too much screen time and the lack of contact with friends.', note: 'Rich reporting verbs (argue, claim) and well-balanced sides.' }
          ] }
      ]
    }
  ]
};

/* ===== Interactive tools (added) ===== */
window.LIB.sections.splice(2, 0,
  {
    id: 'paraphrase-gym', icon: '🏋️', title: 'Paraphrase Gym (live checker)',
    intro: 'Type your own paraphrase. The checker highlights words copied in a row from the original and shows how much you copied.',
    blocks: [
      { type: 'paraphrase', id: 'pg1', title: 'Level 1 · Everyday sentences', items: [
        { o: 'Many teenagers skip breakfast because they wake up late.', hint: 'Lots of young people… / miss / get up', models: ['Lots of young people miss their morning meal because they get up late.', 'Because they get up late, a lot of teens don\'t eat breakfast.'] },
        { o: 'Volunteering helps young people develop new skills.', hint: 'Young people can learn… / by volunteering', models: ['Young people can learn new abilities by doing volunteer work.', 'Doing unpaid work for others allows teenagers to build new skills.'] },
        { o: 'The city opened a new library last year.', hint: 'Use the passive: A new library was…', models: ['A new library was opened by the city last year.', 'Last year, a new library opened in the city.'] }
      ] },
      { type: 'paraphrase', id: 'pg2', title: 'Level 2 · Exam-style sentences', items: [
        { o: 'Although online communities offer support, they can also expose users to serious risks.', hint: 'Online groups can help people, but…', models: ['Online groups can help people, but they may also put them in danger.', 'Virtual communities are supportive; however, they also carry real risks for their members.'] },
        { o: 'The consumption of ultra-processed food has increased dramatically over the past decade.', hint: 'People have been eating much more… in the last ten years', models: ['People have been eating much more factory-made food in the last ten years.', 'Over the last ten years, there has been a sharp rise in how much processed food people eat.'] },
        { o: 'Cooperation between countries is essential to protect endangered species.', hint: 'Countries must work together to…', models: ['Countries must work together to save animals that are at risk of dying out.', 'Protecting endangered animals is impossible unless nations cooperate.'] }
      ] }
    ]
  },
  {
    id: 'main-idea-finder', icon: '🔎', title: 'Main Idea Finder',
    intro: 'Click the sentence that carries the main idea. This is the first step of every summary.',
    blocks: [
      { type: 'mainidea', id: 'mi1', title: 'Find the main idea', paras: [
        { title: 'Healthy habits', s: ['Doctors recommend about 60 minutes of activity a day for teenagers.', 'Regular exercise has many benefits for young people.', 'It improves sleep, mood and concentration.', 'It also helps build strong bones.'], main: 1, why: 'Sentence 2 is general; the others are details (a number and examples).' },
        { title: 'Online learning', s: ['Students can watch recorded lessons again before exams.', 'They also save time because they don\'t need to travel.', 'Some can study at their own speed.', 'In short, online learning offers students more flexibility.'], main: 3, why: 'Here the main idea comes at the END as a summary sentence ("In short…").' },
        { title: 'Desert wildlife', s: ['The Arabian oryx almost disappeared in the 1970s.', 'Thanks to breeding programmes, it was saved.', 'Today, over a thousand oryx live in the wild.', 'This shows that conservation projects can rescue endangered animals.'], main: 3, why: 'The last sentence states the lesson; the oryx story is an example of it.' },
        { title: 'Family meals', s: ['Eating together as a family brings many benefits.', 'Children who share meals with their parents often eat more vegetables.', 'They also talk more about their day.', 'One study found they did better at school.'], main: 0, why: 'A classic topic sentence at the start, followed by supporting details.' }
      ] }
    ]
  },
  {
    id: 'summary-checker', icon: '✅', title: 'Summary Checker',
    intro: 'Write a 4–5 sentence summary. The checker tells you live whether you have the right length, no opinion, no numbers or examples, and your own words.',
    blocks: [
      { type: 'summarycheck', id: 'sc1', title: 'Text 1: Screens before bed',
        source: ['Many teenagers use their phones in bed until late at night. Scientists say that the blue light from screens tells the brain that it is still daytime, so it becomes harder to fall asleep.', 'As a result, teenagers who use screens late often sleep less than eight hours. This can affect their memory, mood and marks at school. For example, one study of 2,000 students found that heavy night-time phone users had lower test scores.', 'Experts suggest switching off screens one hour before bed, keeping phones outside the bedroom and reading a paper book instead.'],
        task: 'Summarise the main ideas in 4–5 sentences, in your own words.',
        models: [
          { label: 'Model · Very good', text: 'The text explains that using phones late at night can harm teenagers\' sleep. According to scientists, light from screens makes it difficult for the brain to fall asleep. Consequently, teenagers sleep less, which can affect their memory, mood and school results. Experts advise turning off devices an hour before bed and keeping phones out of the bedroom.', note: 'Starts with the topic, keeps only main ideas, drops the study and its numbers.' }
        ] },
      { type: 'summarycheck', id: 'sc2', title: 'Text 2: Should students have part-time jobs? (for and against)',
        source: ['In many countries, teenagers work part-time after school. Supporters say that a job teaches responsibility and time management. Students also learn the value of money and gain experience for their future careers.', 'However, critics argue that working can leave students too tired to study. They point out that school results may fall and that teenagers have less time for family, friends and sport. "School should come first," says one head teacher.'],
        task: 'Summarise the arguments for and against in 4–5 sentences. Don\'t give your opinion.',
        models: [
          { label: 'Model · Very good', text: 'The text discusses whether teenagers should have part-time jobs. Supporters believe that working teaches responsibility, time management and the value of money, and it provides useful experience. On the other hand, critics claim that jobs make students too tired to study. They also say that working reduces the time teenagers spend with family and friends.', note: 'Balanced: both sides, reporting verbs, and the quotation is left out.' }
        ] },
      { type: 'summarycheck', id: 'sc3', title: 'Text 3: Competition or cooperation? (Grade 11–12)', minS: 4, maxS: 5, minW: 50, maxW: 100,
        source: ['For decades, people believed that nature was driven mainly by competition: the strongest survive and the weakest disappear. However, scientists now recognise that cooperation is just as important.', 'Trees in a forest, for instance, share nutrients through underground networks of fungi, and many animals hunt or raise their young in groups. In the business world, too, companies increasingly form partnerships to share research and reduce costs.', 'Researchers conclude that success, whether in nature or in human society, often depends on the ability to work together rather than simply to win.'],
        task: 'Summarise the main argument of the text in 4–5 sentences.',
        models: [
          { label: 'Model · Excellent', text: 'The text challenges the traditional idea that nature is based only on competition. According to scientists, cooperation plays an equally important role in the natural world. Similar cooperation can be seen in business, where companies work together to share knowledge and save money. The writer concludes that working together is often the key to success for both living things and people.', note: 'Uses precise reporting language and generalises the examples instead of listing them.' }
        ] }
    ]
  }
);
