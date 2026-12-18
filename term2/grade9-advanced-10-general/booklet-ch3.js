/* Term 2 Activity Booklet · Grade 9 Advanced & 10 General · Chapter 3
   Original activities that follow the CCG lesson order. Each lesson: key words → matching → gap fill → grammar → skill activity → extra reading → short writing. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 3: Diet? A Piece of Cake!',
  weeks: [
    /* ---------------- WEEK 1 ---------------- */
    { week: 1, lessons: [
      { n: '1–2', title: 'Global Diet Choices', focus: 'Reading & Viewing', fl: 'FL: Describing causes and consequences', goal: 'make predictions and inferences when I read.',
        vocab: ['diet', 'nutritious', 'carbohydrate', 'protein', 'additives', 'minerals', 'fast food', 'packaged food', 'balanced diet', 'well-rounded diet'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', intro: 'Match each word with its meaning.',
            left: ['nutritious', 'carbohydrate', 'protein', 'additives', 'minerals', 'packaged food'],
            right: ['full of things your body needs to be healthy', 'the main energy source in rice, bread and pasta', 'helps the body grow and repair muscles', 'chemicals put in food to make it last longer or taste better', 'natural substances like iron and calcium', 'food sold ready-made in boxes, bags or tins'] },
          { t: 'gap', title: 'Use the words', box: ['diet', 'nutritious', 'protein', 'additives', 'fast food', 'balanced diet'],
            items: [['Eggs, fish and beans are rich in ___.', 'protein'], ['Some sweets contain colours and other ___.', 'additives'], ['A ___ includes all the main food groups.', 'balanced diet'], ['Lentil soup is cheap and very ___.', 'nutritious'], ['Eating ___ every day can lead to weight gain.', 'fast food'], ['My grandmother\'s ___ is mostly fish, rice and vegetables.', 'diet']] },
          { t: 'gap', title: 'Functional language: causes and consequences', box: ['because of', 'so', 'as a result', 'leads to', 'due to'],
            items: [['Eating too much sugar ___ tooth decay.', 'leads to'], ['Many people skip breakfast, ___ they feel tired in class.', 'so'], ['___ busy schedules, families cook less at home.', 'Because of'], ['He stopped drinking fizzy drinks. ___, he lost weight.', 'As a result'], ['The rise in heart disease is partly ___ unhealthy diets.', 'due to']] },
          { t: 'mcq', title: 'Reading: predict and infer', intro: 'Look at the title and guess the topic. Then read and answer.',
            text: ['The Fifty-Year Change', 'In many countries, the way people eat has changed a lot in the last fifty years. In the past, most families cooked meals at home using fresh vegetables, grains and a little meat. Today, busy working hours and cheap fast food mean that many people eat packaged meals several times a week.',
              'Scientists say this change has consequences. Packaged food often contains a lot of salt, sugar and additives, so people who eat it regularly are more likely to gain weight. On the other hand, some countries, such as Japan, have kept many traditional eating habits, and their people live some of the longest lives in the world.'],
            qs: [
              { q: 'What is the main idea of the text?', o: ['Eating habits have changed, and this affects health.', 'Fast food is now cheaper than it was fifty years ago.', 'Japanese families never eat any packaged meals.'], a: 0 },
              { q: 'Why do many people eat packaged meals today?', o: ['They have less time to cook.', 'Fresh vegetables are hard to find.', 'Doctors recommend these meals.'], a: 0 },
              { q: 'What can we infer about traditional diets?', o: ['They may help people live longer.', 'They contain much more sugar and salt than fast food.', 'They are only eaten in Japan now.'], a: 0 },
              { q: '"On the other hand" introduces…', o: ['a contrasting example', 'a second consequence', 'the writer\'s conclusion'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: The Mediterranean Table', correct: true,
            text: ['People who live around the Mediterranean Sea, in countries like Greece and Lebanon, are famous for their healthy diet. They eat lots of vegetables, beans, olive oil and fish, and only a little red meat. Meals are often shared slowly with family. Doctors believe this diet protects the heart. However, as fast food becomes more popular in these countries, young people are eating fewer traditional meals.'],
            items: [['The Mediterranean diet includes a lot of red meat.', false, 'only a little red meat'], ['Olive oil is an important part of this diet.', true], ['Doctors think the diet is good for the heart.', true], ['Young people there are eating more traditional meals.', false, 'they are eating fewer']] },
          { t: 'write', title: 'Short writing', task: 'Write 3–4 sentences about one cause and one consequence of eating too much fast food.', lines: 4,
            bank: 'because of · so · as a result · leads to', model: 'Many teenagers eat fast food because it is quick and cheap. As a result, they eat a lot of salt and sugar. This can lead to weight gain and tooth decay.' }
        ] },
      { n: '3–4', title: 'Global Diet Choices', focus: 'Writing & Representing', grammar: 'Adverbial linkers', goal: 'summarise information from two texts in my own words.',
        vocab: ['diet', 'nutritious', 'carbohydrate', 'protein', 'additives', 'minerals', 'natural food', 'packaged food', 'fast food', 'well-rounded diet'],
        tip: 'A summary gives the main ideas only, in your own words: no examples, no numbers, no opinion.',
        acts: [
          { t: 'match', title: 'Vocabulary matching: opposites and pairs', intro: 'Match each word with its opposite or partner.',
            left: ['natural food', 'nutritious', 'well-rounded diet', 'carbohydrate', 'protein', 'fast food'],
            right: ['packaged food', 'unhealthy', 'a diet with only one kind of food', 'rice and bread', 'meat and beans', 'a home-cooked meal'] },
          { t: 'gap', title: 'Use the words', box: ['natural food', 'minerals', 'carbohydrates', 'well-rounded diet', 'packaged food'],
            items: [['Milk contains important ___ like calcium.', 'minerals'], ['Bread and pasta give us ___ for energy.', 'carbohydrates'], ['___ like fruit and nuts has no additives.', 'Natural food'], ['___ is easy to store, but it often has a lot of salt.', 'Packaged food'], ['Athletes need a ___ with every food group.', 'well-rounded diet']] },
          { t: 'gap', title: 'Grammar: adverbial linkers', intro: 'Choose the best linker. Use each one once.', box: ['However', 'Moreover', 'Therefore', 'For example', 'In contrast'],
            items: [['Vegetables are cheap. ___, they are full of vitamins.', 'Moreover'], ['Fast food is quick. ___, it is often unhealthy.', 'However'], ['Our bodies need protein. ___, we should eat eggs, fish or beans.', 'Therefore'], ['Some foods are high in fibre. ___, oats and lentils.', 'For example'], ['Japanese meals are small. ___, American portions are often very large.', 'In contrast']] },
          { t: 'mcq', title: 'Choose the best paraphrase', qs: [
            { q: '"A balanced diet includes food from all the main groups."', o: ['A healthy diet has a bit of every food group.', 'A balanced diet means eating very little food.', 'Food groups are more important than diet.'], a: 0 },
            { q: '"Packaged food often contains many additives."', o: ['Lots of chemicals are added to packaged food.', 'Packaged food is always bad for young children.', 'Additives are needed in all kinds of food.'], a: 0 },
            { q: '"People who skip breakfast find it harder to concentrate."', o: ['Missing breakfast makes it difficult to focus.', 'People skip breakfast because they are always too busy.', 'Breakfast is the biggest meal of the day.'], a: 0 }
          ] },
          { t: 'mcq', title: 'Extra reading: A Healthy Eating Guide',
            text: ['The Plate Guide: Fill half of your plate with vegetables and fruit. Fill a quarter with carbohydrates, such as brown rice or whole-grain bread. Fill the last quarter with protein, like fish, chicken, eggs or beans. Drink water instead of sugary drinks, and use a little oil when you cook. Finally, try to eat together with your family and avoid screens during meals.'],
            qs: [
              { q: 'How much of the plate should be vegetables and fruit?', o: ['half', 'a quarter', 'all of it'], a: 0 },
              { q: 'Which is an example of protein in the guide?', o: ['beans', 'brown rice', 'whole-grain bread'], a: 0 },
              { q: 'What does the guide say about meals and screens?', o: ['Avoid screens while eating.', 'Watch only something short while you eat.', 'Use screens to plan meals.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: summary', task: 'Summarise "The Fifty-Year Change" (Lessons 1–2) in 4–5 sentences. Use at least two linkers.', lines: 6,
            bank: 'The text explains that… · According to the writer… · However, … · As a result, …',
            check: ['4–5 sentences', 'main ideas only', 'my own words', 'two linkers', 'no opinion'],
            model: 'The text explains that eating habits have changed in many countries over the last fifty years. Because people are busy and fast food is cheap, they eat more packaged meals and cook less. However, this food is often high in salt, sugar and additives, so it can cause weight gain. In contrast, countries that keep traditional diets, like Japan, have very long life expectancy.' }
        ] }
    ] },
    /* ---------------- WEEK 2 ---------------- */
    { week: 2, lessons: [
      { n: '5–6', title: 'Healthy Eating', focus: 'Listening', fl: 'FL: Asking for and giving advice', goal: 'identify the main message and key details when I listen.',
        vocab: ['good source of', 'vitamins and minerals', 'gain weight', 'skip', 'tooth decay', 'cut down on', 'calories', 'fibre'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['good source of', 'gain weight', 'skip', 'tooth decay', 'cut down on', 'calories', 'fibre'],
            right: ['contains a lot of something useful', 'become heavier', 'not do or not have something, e.g. a meal', 'damage to teeth, often from sugar', 'eat or use less of something', 'units that measure the energy in food', 'part of plants that helps digestion'] },
          { t: 'gap', title: 'Use the words', box: ['good source of', 'gain weight', 'skip', 'tooth decay', 'cut down on', 'calories', 'fibre'],
            items: [['Don\'t ___ breakfast; your body needs energy.', 'skip'], ['Oranges are a ___ vitamin C.', 'good source of'], ['Brushing twice a day helps prevent ___.', 'tooth decay'], ['If you eat more ___ than you burn, you may ___.', 'calories / gain weight'], ['Lentils and oats are high in ___.', 'fibre'], ['Try to ___ fried food.', 'cut down on']] },
          { t: 'gap', title: 'Functional language: advice', intro: 'Complete the dialogue.', box: ['should', 'What do you', 'If I were you', 'Why don\'t you', 'advise'],
            items: [['Sara: I always feel tired. ___ think I should do?', 'What do you'], ['Mona: ___, I would sleep earlier.', 'If I were you'], ['Mona: You ___ also eat breakfast every day.', 'should'], ['Mona: ___ try oats with milk?', 'Why don\'t you'], ['Mona: I\'d ___ you to drink more water too.', 'advise']] },
          { t: 'listen', title: 'Listening: a nutritionist\'s advice', intro: 'Listen to the radio interview and choose the correct answer.',
            script: 'Presenter: Welcome back. Today I\'m talking to Dr Amna, a nutritionist. Dr Amna, what is the biggest mistake teenagers make? Dr Amna: Honestly, skipping breakfast. Many students go to school with an empty stomach, so they feel tired by the second lesson. Presenter: What should they eat? Dr Amna: Something with fibre and protein, like oats with milk, or eggs and brown bread. Fruit is a good source of vitamins and minerals too. Presenter: And what about snacks? Dr Amna: I would advise them to cut down on crisps and fizzy drinks. One can of soda has about seven teaspoons of sugar, and that can lead to tooth decay and weight gain. Try nuts or yoghurt instead. Presenter: Thank you, Dr Amna.',
            qs: [
              { q: 'What is the main message of the interview?', o: ['Small changes in eating habits can help teenagers.', 'Teenagers should never eat any kind of snack at school.', 'Doctors want all students to eat larger lunches.'], a: 0 },
              { q: 'According to Dr Amna, what is the biggest mistake?', o: ['skipping breakfast', 'eating too much fruit', 'drinking milk at night'], a: 0 },
              { q: 'Which breakfast does she suggest?', o: ['eggs and brown bread', 'white bread with lots of jam', 'crisps and juice'], a: 0 },
              { q: 'How much sugar is in one can of soda?', o: ['about seven teaspoons', 'about two small teaspoons', 'about ten teaspoons'], a: 0 },
              { q: 'What does she suggest instead of crisps?', o: ['nuts or yoghurt', 'a second breakfast', 'sweet biscuits'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: Ask the Expert',
            text: ['Question: "I\'m 15 and I love sweets. I eat them every day after school. Is that a problem?" – Hessa', 'Answer: Dear Hessa, it\'s normal to enjoy sweets, but eating them every day can lead to tooth decay and may make you gain weight. You don\'t have to stop completely. Why don\'t you keep sweets for the weekend? After school, try fruit, yoghurt or a handful of nuts. They are a good source of energy and keep you full for longer.'],
            qs: [
              { q: 'What is Hessa\'s problem?', o: ['She eats sweets every day.', 'She never eats after school.', 'She has a toothache now.'], a: 0 },
              { q: 'What does the expert suggest?', o: ['Keep sweets for the weekend.', 'Stop eating sweets for a year.', 'Eat sweets only at breakfast.'], a: 0 },
              { q: 'Why are nuts a good snack, according to the expert?', o: ['They give energy and keep you full.', 'They have no calories at all.', 'They are always much cheaper than sweets.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: reply with advice', task: 'A friend writes: "I drink three cans of soda a day." Write a 4–5 sentence reply giving advice.', lines: 5,
            bank: 'You should… · Why don\'t you…? · If I were you, … · I\'d advise you to…' }
        ] },
      { n: '7–8', title: 'Compare Eating Habits', focus: 'Speaking', grammar: 'Quantifiers and proportions', fl: 'FL: Comparing and contrasting', goal: 'report and compare survey results using quantifiers.',
        vocab: ['eating habits', 'breakfast', 'snacks', 'meal', 'portion', 'frequency', 'restaurant', 'balanced diet'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['eating habits', 'snack', 'meal', 'portion', 'frequency', 'restaurant'],
            right: ['the usual way someone eats', 'a small amount of food between meals', 'breakfast, lunch or dinner', 'the amount of food served to one person', 'how often something happens', 'a place where you pay to eat a meal'] },
          { t: 'gap', title: 'Use the words', box: ['eating habits', 'snacks', 'meal', 'portion', 'frequency', 'restaurant'],
            items: [['Dinner is my favourite ___ of the day.', 'meal'], ['The survey asked about the ___ of fast-food visits.', 'frequency'], ['Healthy ___ include fruit and nuts.', 'snacks'], ['This ___ of rice is too big for one person.', 'portion'], ['Our class has good ___; most of us eat breakfast.', 'eating habits'], ['We ate at a new seafood ___ last weekend.', 'restaurant']] },
          { t: 'mcq', title: 'Grammar: quantifiers and proportions', intro: 'A class of 20 students answered a survey. Choose the correct sentence.',
            text: ['Eats breakfast every day: 14 · Drinks fizzy drinks daily: 5 · Eats fast food more than twice a week: 2 · Eats fruit every day: 10 · Skips lunch: 0'],
            qs: [
              { q: 'Breakfast (14 out of 20)', o: ['Most students eat breakfast every day.', 'A few students eat breakfast every day.', 'None of the students eat breakfast.'], a: 0 },
              { q: 'Fizzy drinks (5 out of 20)', o: ['A quarter of the students drink them daily.', 'Exactly half of the students drink them daily.', 'Almost all of them drink them daily.'], a: 0 },
              { q: 'Fruit (10 out of 20)', o: ['Half of the class eats fruit every day.', 'Most of the class eats fruit every day.', 'Hardly anyone in the class eats fruit every day.'], a: 0 },
              { q: 'Skipping lunch (0 out of 20)', o: ['None of the students skip lunch.', 'Few students skip lunch at school.', 'Some students skip lunch.'], a: 0 },
              { q: 'Fast food (2 out of 20)', o: ['Only 10 percent eat it often.', 'Seven out of ten eat it often.', 'The majority eat it often.'], a: 0 }
            ] },
          { t: 'gap', title: 'Functional language: comparing', box: ['whereas', 'both', 'similar to', 'more than', 'unlike'],
            items: [['Our class eats fruit ___ Class 9B.', 'more than'], ['___ classes drink a lot of water.', 'Both'], ['Most of us eat breakfast, ___ in Class 9B only half do.', 'whereas'], ['___ our class, Class 9B prefers fast food.', 'Unlike'], ['Their snack habits are ___ ours.', 'similar to']] },
          { t: 'mcq', title: 'Extra reading: Two Families',
            text: ['The Saeed family eats three meals a day at home. Most of their meals include rice, vegetables and fish, and they rarely eat at restaurants. The Khalid family is busier. Both parents work late, so they eat at restaurants three or four times a week. Their portions are usually bigger, and they often have dessert. However, at the weekend, both families enjoy a big traditional lunch with their grandparents.'],
            qs: [
              { q: 'Which family eats at restaurants more often?', o: ['the Khalid family', 'the Saeed family', 'both families equally'], a: 0 },
              { q: 'Why does the Khalid family eat out?', o: ['The parents work late.', 'They don\'t like rice.', 'Their grandparents ask them to.'], a: 0 },
              { q: 'What do both families have in common?', o: ['a weekend lunch with grandparents', 'three meals a day at home', 'big portions and desserts after every meal'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: report your survey', task: 'Ask 5–10 classmates two questions about their eating habits. Write 4–5 sentences reporting the results with quantifiers.', lines: 5,
            bank: 'Most of us… · Seven out of ten… · Only a few… · None of… · Compared to…' }
        ] }
    ] },
    /* ---------------- WEEK 3 ---------------- */
    { week: 3, lessons: [
      { n: '9–10', title: 'Less Processing, Please!', focus: 'Reading & Viewing', fl: 'FL: Expressing opinion', goal: 'identify the features of an argumentative article.',
        vocab: ['ultra-processed food (UPFs)', 'convenience food', 'processed food', 'balanced diet', 'nutritionist', 'physical fitness', 'raise awareness', 'consumption'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['ultra-processed food', 'convenience food', 'nutritionist', 'physical fitness', 'raise awareness', 'consumption'],
            right: ['factory-made food with many ingredients you wouldn\'t use at home', 'food that is quick and easy to prepare', 'an expert in food and healthy eating', 'how strong and healthy your body is', 'help people know more about a problem', 'the amount of something that people eat or use'] },
          { t: 'gap', title: 'Use the words', box: ['processed food', 'convenience food', 'nutritionist', 'physical fitness', 'raise awareness', 'consumption'],
            items: [['The ___ told me to eat more vegetables.', 'nutritionist'], ['Instant noodles are a popular ___.', 'convenience food'], ['Our poster campaign aims to ___ about sugar.', 'raise awareness'], ['Sugar ___ among teenagers is rising.', 'consumption'], ['Sausages and nuggets are types of ___.', 'processed food'], ['Daily exercise improves ___.', 'physical fitness']] },
          { t: 'transform', title: 'Functional language: express your opinion', intro: 'Rewrite each sentence using the words in brackets.', items: [
            ['Fast food is bad for teenagers. (In my opinion)', 'In my opinion, fast food is bad for teenagers.'],
            ['Schools should teach cooking. (I strongly believe that)', 'I strongly believe that schools should teach cooking.'],
            ['Convenience food saves time. (Some people argue that)', 'Some people argue that convenience food saves time.'],
            ['Food labels should be clearer. (From my point of view)', 'From my point of view, food labels should be clearer.']] },
          { t: 'mcq', title: 'Reading: an argumentative article', text: [
            'Should schools ban ultra-processed food? I believe they should. Ultra-processed foods (UPFs), such as crisps, sweets and instant noodles, are made in factories and contain ingredients you would never use at home.',
            'Firstly, research shows that people who eat a lot of UPFs have more health problems. Secondly, students who eat sugary snacks often lose energy quickly and find it hard to concentrate. Some people argue that banning these foods takes away students\' freedom. However, schools already decide what is healthy in many areas, from PE lessons to safety rules.',
            'In conclusion, removing UPFs from school canteens would raise awareness of healthy eating and help students do better in class.'],
            qs: [
              { q: 'What is the writer\'s opinion?', o: ['Schools should remove UPFs.', 'Students should choose any food.', 'UPFs are fine in small amounts.'], a: 0 },
              { q: 'What is the purpose of paragraph 2?', o: ['to give reasons and answer an objection', 'to describe how UPFs are made in factories', 'to tell a story about one student'], a: 0 },
              { q: 'Which phrase introduces the opposing view?', o: ['Some people argue that…', 'Firstly, research shows…', 'In conclusion, removing…'], a: 0 },
              { q: 'Why does the writer mention PE lessons and safety rules?', o: ['to show that schools already make health decisions', 'to suggest that PE should replace canteen food', 'to complain that schools already have far too many rules'], a: 0 }
            ] },
          { t: 'order', title: 'Text features: order the parts', intro: 'Put the parts of an argumentative article in order.',
            items: ['Introduction with the writer\'s opinion', 'First reason with evidence', 'Second reason with an example', 'The opposing view and a reply to it', 'Conclusion that repeats the opinion'] },
          { t: 'mcq', title: 'Extra reading: The Other Side',
            text: ['Not everyone agrees with banning processed food. Some parents say that convenience food helps busy families, and that not all processed food is unhealthy: frozen vegetables and tinned beans are processed but nutritious. They believe schools should teach students to read food labels instead of banning products. "If students understand what they eat," says one father, "they will make better choices for life."'],
            qs: [
              { q: 'What do these parents prefer?', o: ['teaching students to read labels', 'banning all kinds of processed food', 'closing school canteens'], a: 0 },
              { q: 'Which example of healthy processed food is given?', o: ['frozen vegetables', 'instant noodles and crisps', 'sugary snacks'], a: 0 },
              { q: 'The father\'s quote suggests that education…', o: ['has long-term benefits', 'is too difficult for students', 'is less useful than rules'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your opinion', task: 'Should schools ban processed food or teach students to read labels? Write 5 sentences with your opinion and two reasons.', lines: 6,
            bank: 'I strongly believe… · Firstly, … · Secondly, … · Some people argue that…, but… · In conclusion, …' }
        ] },
      { n: '11–12', title: 'Less Processing, Please!', focus: 'Writing & Representing', grammar: 'Comparatives · adverbial linkers', fl: 'FL: Describing graphs and charts', goal: 'describe trends and key information in a bar chart.',
        vocab: ['balanced diet', 'healthy lifestyle', 'processed food', 'convenience food', 'nutrition', 'consumption', 'percentage', 'increase', 'decrease', 'physical fitness'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: chart language', left: ['increase', 'decrease', 'percentage', 'peak', 'trend', 'steady'],
            right: ['go up', 'go down', 'a number out of 100', 'the highest point', 'the general direction of change', 'changing slowly and regularly'] },
          { t: 'gap', title: 'Use the words', box: ['nutrition', 'percentage', 'increase', 'decrease', 'healthy lifestyle', 'consumption'],
            items: [['The ___ of students who walk to school is 20%.', 'percentage'], ['There was a sharp ___ in sugar ___ in 2020.', 'increase / consumption'], ['Prices of fresh fruit may ___ in summer.', 'decrease'], ['Good ___ helps children grow.', 'nutrition'], ['Sleep and exercise are part of a ___.', 'healthy lifestyle']] },
          { t: 'gap', title: 'Grammar: comparatives', intro: 'Write the correct comparative form.', items: [
            ['Fresh food is ___ (healthy) than processed food.', 'healthier'], ['The increase in 2020 was ___ (big) than in 2018.', 'bigger'], ['Home cooking is ___ (cheap) than eating out.', 'cheaper'], ['Convenience food is ___ (popular) now than ten years ago.', 'more popular'], ['The 2024 figure was ___ (low) than the 2020 figure.', 'lower'], ['Sugar is ___ (bad) for your teeth than fruit.', 'worse']] },
          { t: 'mcq', title: 'Reading a bar chart', intro: 'Bar chart: teenagers who eat processed food every day — 2016: 30% · 2018: 38% · 2020: 52% · 2022: 49% · 2024: 45%',
            qs: [
              { q: 'What was the trend from 2016 to 2020?', o: ['a sharp increase', 'a slight decrease', 'no clear change'], a: 0 },
              { q: 'When was consumption highest?', o: ['in 2020', 'in 2024', 'at the start, in 2016'], a: 0 },
              { q: 'What happened after 2020?', o: ['It fell gradually.', 'It rose steadily.', 'It doubled quickly.'], a: 0 },
              { q: 'Which sentence is correct?', o: ['In 2024 the figure was higher than in 2018.', 'In 2024 the figure was lower than in 2016.', 'In 2022 the figure was the highest one of all.'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: a chart description',
            text: ['The chart shows how many hours a week students in one school spent exercising in 2023 and 2024. Overall, exercise time increased. Boys exercised slightly more than girls in both years. However, the biggest change was among girls: their weekly exercise rose from 2 hours to 3.5 hours after the school opened a new fitness club.'],
            qs: [
              { q: 'What is the overall trend?', o: ['Exercise time went up.', 'Exercise time went down.', 'Exercise time stayed the same.'], a: 0 },
              { q: 'Which group changed the most?', o: ['girls', 'boys', 'teachers'], a: 0 },
              { q: 'What probably caused the change?', o: ['a new fitness club', 'much longer school days', 'a new canteen menu'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: describe the chart', task: 'Describe the bar chart in Activity 4 in 6–8 sentences: overview, main trend, highest point, and one comparison.', lines: 8,
            bank: 'The chart shows… · rose sharply · reached a peak of · fell slightly · compared to · Overall, …',
            model: 'The bar chart shows the percentage of teenagers who ate processed food every day between 2016 and 2024. Overall, consumption rose and then fell slightly. From 2016 to 2020, the figure increased sharply from 30% to a peak of 52%. After that, it decreased gradually to 45% in 2024. However, the 2024 figure was still much higher than in 2016.' }
        ] }
    ] },
    /* ---------------- WEEK 4 ---------------- */
    { week: 4, lessons: [
      { n: '13–14', title: 'Recipes and Regional Foods', focus: 'Listening', grammar: 'Imperatives', fl: 'FL: Describing processes', goal: 'identify ingredients, methods and details in a cooking programme.',
        vocab: ['ingredients', 'recipe', 'beat', 'dip', 'melt', 'fry', 'serve', 'mixture'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['ingredients', 'recipe', 'beat', 'dip', 'melt', 'fry', 'serve', 'mixture'],
            right: ['the foods you need to make a dish', 'instructions for cooking a dish', 'mix quickly with a fork or whisk', 'put food quickly into a liquid', 'make something solid become liquid with heat', 'cook in hot oil', 'give food to people to eat', 'two or more things mixed together'] },
          { t: 'gap', title: 'Use the words', box: ['ingredients', 'recipe', 'beat', 'dip', 'melt', 'fry', 'serve', 'mixture'],
            items: [['___ the eggs with a fork.', 'Beat'], ['___ the butter in a small pan.', 'Melt'], ['Pour the ___ into a dish.', 'mixture'], ['My grandmother\'s ___ for harees is a family secret.', 'recipe'], ['___ the chicken in oil for ten minutes.', 'Fry'], ['___ the bread in the soup.', 'Dip'], ['___ the dish hot with salad.', 'Serve'], ['Check you have all the ___ before you start.', 'ingredients']] },
          { t: 'transform', title: 'Grammar: imperatives', intro: 'Rewrite the sentences as instructions (imperatives).', items: [
            ['You need to wash your hands.', 'Wash your hands.'], ['You should not touch the hot pan.', 'Don\'t touch the hot pan.'], ['You have to cut the onions into small pieces.', 'Cut the onions into small pieces.'], ['It\'s important to add the salt slowly.', 'Add the salt slowly.']] },
          { t: 'listen', title: 'Listening: cooking show', intro: 'Listen and answer.',
            script: 'Hello and welcome to Kitchen Corner. Today we are making luqaimat, sweet dumplings from the Gulf. First, mix two cups of flour with one spoon of yeast and a little sugar. Then add warm water slowly and beat the mixture until it is smooth. Cover the bowl and leave it for one hour. Next, heat the oil. Using a spoon, drop small balls of the mixture into the hot oil and fry them until they are golden. Finally, dip the luqaimat in date syrup and serve them warm. Be careful with hot oil, and always ask an adult to help.',
            qs: [
              { q: 'Where does the dish come from?', o: ['the Gulf', 'India', 'southern Italy'], a: 0 },
              { q: 'How long do you leave the mixture?', o: ['one hour', 'ten minutes', 'two hours'], a: 0 },
              { q: 'How do you cook the dumplings?', o: ['fry them in hot oil', 'bake them in the oven', 'boil them in water'], a: 0 },
              { q: 'What do you dip them in?', o: ['date syrup', 'warm milk', 'chocolate sauce'], a: 0 },
              { q: 'What safety advice does the chef give?', o: ['Ask an adult to help.', 'Only use cold oil for frying.', 'Cook them very fast.'], a: 0 }
            ] },
          { t: 'order', title: 'Extra reading: put the recipe in order', intro: 'Mango smoothie: order the steps.',
            items: ['Wash and peel one ripe mango.', 'Cut the mango into small pieces.', 'Put the mango, a cup of milk and some ice in a blender.', 'Blend the mixture until it is smooth.', 'Pour it into a glass and serve it cold.'] },
          { t: 'write', title: 'Short writing: your recipe', task: 'Write the steps for a simple dish from your country in 5–6 imperative sentences.', lines: 6,
            bank: 'First, … · Then … · Next, … · After that, … · Finally, …', check: ['ingredients', '5+ steps', 'imperatives', 'sequencing words'] }
        ] },
      { n: '15–16', title: 'Research and Present', focus: 'Speaking', grammar: 'Adverbs of sequence', fl: 'FL: Giving presentations', goal: 'research and present eating habits in different countries.',
        vocab: ['eating habits', 'typical dishes', 'ingredients', 'preparation', 'nutritional value', 'waste management', 'recycling', 'environment'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['typical dishes', 'preparation', 'nutritional value', 'waste management', 'recycling', 'environment'],
            right: ['food that is common in a place', 'the work of getting food ready', 'how healthy a food is', 'how we deal with rubbish', 'using old materials again', 'the natural world around us'] },
          { t: 'gap', title: 'Use the words', box: ['typical dishes', 'preparation', 'nutritional value', 'waste management', 'recycling', 'environment'],
            items: [['Machboos and harees are ___ in the UAE.', 'typical dishes'], ['Good ___ means less food goes in the bin.', 'waste management'], ['___ of this meal takes two hours.', 'Preparation'], ['Fresh vegetables have high ___.', 'nutritional value'], ['___ plastic bottles helps the ___.', 'Recycling / environment']] },
          { t: 'order', title: 'Grammar: sequencing a presentation', intro: 'Put the sentences in order.', items: ['Good morning, everyone. Today I\'m going to talk about eating habits around the world.', 'First, let\'s look at Japan, where meals are small and balanced.', 'Next, I\'ll talk about Italy and its long family lunches.', 'After that, we\'ll compare these with the UAE.', 'Finally, to sum up, traditional diets are healthy, but they are changing.', 'Thank you for listening. Are there any questions?'] },
          { t: 'mcq', title: 'Extra reading: food around the world', text: [
            'In Japan, meals are usually small and include rice, fish, vegetables and soup. People often eat slowly and stop before they are full.',
            'In Italy, families traditionally share long lunches with pasta, olive oil and fresh vegetables. Fast food is less common in small towns.',
            'In the UAE, traditional dishes like harees and machboos are shared at family gatherings. However, busy lifestyles mean that many young people now eat more fast food.'],
            qs: [
              { q: 'What do the three countries have in common?', o: ['Food is linked to family or tradition.', 'All of them avoid fast food completely.', 'People eat only rice and vegetables.'], a: 0 },
              { q: 'Which country has a habit of stopping before feeling full?', o: ['Japan', 'Italy', 'the UAE'], a: 0 },
              { q: 'What challenge is mentioned about the UAE?', o: ['Young people eat more fast food.', 'Traditional dishes are disappearing.', 'Families no longer eat together.'], a: 0 }
            ] },
          { t: 'speak', title: 'Plan your 2-minute presentation', intro: 'Choose one country, research it and complete your notes.',
            cards: [['Opening', 'Greet the audience and say your topic.'], ['Point 1', 'Typical dishes and ingredients.'], ['Point 2', 'When and how people eat.'], ['Point 3', 'One healthy habit we can learn.'], ['Closing', 'Sum up and invite questions.']],
            bank: 'Firstly, … · Then … · After that, … · Finally, … · To sum up, …', notes: 4 },
          { t: 'write', title: 'Short writing: presentation script', task: 'Write the opening and closing of your presentation (4–5 sentences).', lines: 5 }
        ] }
    ] },
    /* ---------------- WEEK 5 ---------------- */
    { week: 5, lessons: [
      { n: '17–18', title: 'All About Food', focus: 'Reading & Viewing', fl: 'FL: Expressing opinion', goal: 'identify main ideas and details in a longer text.',
        vocab: ['ultra-processed food', 'convenience food', 'processed food', 'balanced diet', 'nutritionist', 'physical fitness', 'raise awareness', 'consumption'],
        acts: [
          { t: 'match', title: 'Vocabulary review: word families', intro: 'Match the words from the same family.', left: ['nutrition', 'consume', 'process', 'aware', 'fit', 'balance'],
            right: ['nutritionist', 'consumption', 'processed', 'awareness', 'fitness', 'balanced'] },
          { t: 'gap', title: 'Use the words', intro: 'Complete with the correct form of the word in brackets.', items: [
            ['A ___ (nutrition) can help you plan meals.', 'nutritionist'], ['We need to reduce our ___ (consume) of sugar.', 'consumption'], ['The campaign raised ___ (aware) about healthy food.', 'awareness'], ['Physical ___ (fit) is important for teenagers.', 'fitness'], ['Try to eat a ___ (balance) diet.', 'balanced']] },
          { t: 'tf', title: 'Reading: no perfect diet', correct: true,
            text: ['Nutritionists agree that there is no single "perfect" diet. Instead, a healthy lifestyle depends on balance. A balanced diet includes carbohydrates for energy, protein for growth, healthy fats, and plenty of fruit and vegetables.',
              'Physical fitness matters too. Even a 30-minute walk each day can improve mood and sleep. The problem today is not only what we eat, but how much we move. Many teenagers spend more than six hours a day sitting in front of screens.',
              'Nutritionists say that small, realistic changes, like drinking water instead of juice, are more effective than strict diets that people give up after a week.'],
            items: [['Nutritionists believe there is one perfect diet for everyone.', false, 'no single perfect diet'], ['A balanced diet includes healthy fats.', true], ['A daily 30-minute walk can help you sleep better.', true], ['The text says teenagers eat too much protein.', false, 'they sit too much'], ['Strict diets are usually more effective than small changes.', false, 'small changes work better']] },
          { t: 'mcq', title: 'Extra reading: The Sugar Tax',
            text: ['In 2017, the UAE introduced a tax on fizzy drinks and energy drinks. The aim was to reduce sugar consumption and raise awareness of its health risks. Since then, many companies have made drinks with less sugar, and more people choose water. Some shop owners complained at first, but most people now see the tax as a positive step for public health.'],
            qs: [
              { q: 'Why was the tax introduced?', o: ['to reduce sugar consumption', 'to help companies sell more', 'to make water more expensive'], a: 0 },
              { q: 'What did many companies do?', o: ['made drinks with less sugar', 'stopped selling all of their drinks', 'moved to other countries'], a: 0 },
              { q: 'How do most people feel about the tax now?', o: ['They see it as positive.', 'They want to cancel it.', 'They have never heard of it.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your opinion', task: 'Do you agree that small changes are better than strict diets? Write 5–6 sentences with your opinion and two reasons.', lines: 6,
            bank: 'I strongly believe that… · In my view, … · Firstly, … · Moreover, … · For example, …' }
        ] },
      { n: '19–20', title: 'All About Food', focus: 'Writing & Representing', grammar: 'Modals (should, must, have to)', fl: 'FL: Expressing opinion', goal: 'plan, write and edit a 5-paragraph essay.',
        vocab: ['balanced diet', 'healthy lifestyle', 'processed food', 'convenience food', 'nutrition', 'consumption', 'physical fitness', 'healthy habits'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: collocations', intro: 'Match to make phrases.', left: ['follow a', 'lead a', 'reduce your', 'improve your', 'form healthy', 'read food'],
            right: ['balanced diet', 'healthy lifestyle', 'sugar consumption', 'physical fitness', 'habits', 'labels'] },
          { t: 'gap', title: 'Use the phrases', box: ['healthy habits', 'healthy lifestyle', 'convenience food', 'nutrition', 'physical fitness'],
            items: [['Sleeping early is one of my ___.', 'healthy habits'], ['A ___ includes good food, sleep and exercise.', 'healthy lifestyle'], ['Swimming is excellent for ___.', 'physical fitness'], ['___ is useful when you are very busy.', 'Convenience food'], ['Schools should teach students about ___.', 'nutrition']] },
          { t: 'gap', title: 'Grammar: modals for advice and obligation', box: ['should', 'shouldn\'t', 'must', 'mustn\'t', 'have to', 'don\'t have to'],
            items: [['You ___ eat more vegetables; they are good for you.', 'should'], ['Students ___ bring fizzy drinks to school. It\'s a rule.', 'mustn\'t'], ['You ___ eat a big dinner if you\'re not hungry.', 'don\'t have to'], ['You ___ eat too many sweets.', 'shouldn\'t'], ['Food sellers ___ show ingredients on labels. It\'s the law.', 'must / have to'], ['We ___ wash our hands before cooking.', 'must / have to']] },
          { t: 'mcq', title: 'Essay skills: thesis and topic sentences', qs: [
            { q: 'Topic: Should schools teach healthy cooking? Choose the best thesis.', o: ['I believe schools should teach cooking because it builds skills, health and confidence.', 'Cooking is something that a lot of people around the world do every single day at home.', 'In this essay I am going to write about cooking at schools.'], a: 0 },
            { q: 'Which is the best topic sentence for body paragraph 1?', o: ['Firstly, cooking lessons teach a useful life skill.', 'My mother makes very delicious harees on Fridays.', 'Some people do not like cooking at all, so they eat out.'], a: 0 },
            { q: 'Which is the best concluding sentence?', o: ['In conclusion, cooking lessons help students live healthier lives.', 'Also, I personally like pizza much more than any other food in the world.', 'Firstly, there are many types of food in different countries.'], a: 0 }
          ] },
          { t: 'mcq', title: 'Extra reading: a model introduction',
            text: ['Many teenagers today eat snacks full of sugar and salt during the school day. Some people think schools should ban these snacks, while others believe students should be free to choose. In my opinion, schools should ban unhealthy snacks because they harm students\' health, reduce concentration and create bad habits for the future.'],
            qs: [
              { q: 'Which sentence is the thesis?', o: ['the last sentence', 'the first sentence', 'the second sentence'], a: 0 },
              { q: 'How many points does the thesis give?', o: ['three', 'two', 'four or more'], a: 0 },
              { q: 'What does the second sentence do?', o: ['shows both sides of the debate', 'gives the writer\'s first reason', 'gives an example of a snack'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your introduction', task: 'Write an introduction (3–4 sentences, with a thesis) for the essay "Should schools ban unhealthy snacks?". Then plan your 3 body paragraphs.', lines: 5,
            plan: ['Body 1: point + example', 'Body 2: point + example', 'Body 3: point + example'],
            check: ['hook sentence', 'both sides', 'thesis with 3 points'] }
        ] }
    ] }
  ]
});
