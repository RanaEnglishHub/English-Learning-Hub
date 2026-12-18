/* Term 2 Activity Booklet · Grade 11 Advanced & 12 General · Chapter 3: The Way We Live
   Original activities that follow the CCG lesson order. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 3: The Way We Live',
  weeks: [
    { week: 1, lessons: [
      { n: '1–2', title: 'The Measure of Happiness', focus: 'Reading & Viewing', goal: 'take precise notes on the main ideas of an article about happiness.',
        vocab: ['well-being', 'component', 'life expectancy', 'concept', 'trend', 'solidarity', 'safety net', 'proposal', 'finding', 'essence'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['well-being', 'component', 'life expectancy', 'solidarity', 'safety net', 'finding', 'essence'],
            right: ['the state of being healthy and happy', 'one part of a larger whole', 'how long people are expected to live', 'support and unity between people in a group', 'help that protects people in difficult times', 'a result discovered by research', 'the most important quality of something'] },
          { t: 'gap', title: 'Use the words', box: ['well-being', 'component', 'concept', 'trend', 'solidarity', 'proposal', 'finding', 'essence'],
            items: [['Sleep is a key ___ of good health.', 'component'], ['The government accepted the ___ to build more parks.', 'proposal'], ['One surprising ___ was that money doesn\'t guarantee happiness.', 'finding'], ['Kindness is the ___ of friendship.', 'essence'], ['There is a growing ___ towards working from home.', 'trend'], ['Happiness is a difficult ___ to measure.', 'concept'], ['The community showed great ___ after the floods.', 'solidarity'], ['Employers are investing in staff ___.', 'well-being']] },
          { t: 'mcq', title: 'Reading: Can Happiness Be Measured?', text: [
            'For decades, countries measured success mainly through economic growth. However, a growing number of governments now believe that wealth alone does not capture the essence of a good life. The World Happiness Report, published every year, ranks countries using several components: income, life expectancy, social support, freedom, generosity and trust.',
            'One of the report\'s most consistent findings is that social connections matter as much as money. Countries with strong solidarity and reliable safety nets tend to score highly, even when they are not the richest. In contrast, people in some wealthy nations report feeling isolated and stressed.',
            'The UAE has embraced this concept. In 2016, it became one of the first countries to appoint a Minister of State for Happiness and Well-being, and its rankings have risen steadily since then.'],
            qs: [
              { q: 'What is the main idea of paragraph 1?', o: ['Countries now measure success beyond wealth.', 'Economic growth is no longer important to any government.', 'The report only measures income levels.'], a: 0 },
              { q: 'According to the report, what matters as much as money?', o: ['social connections', 'the size of the population', 'the number of tourists each year'], a: 0 },
              { q: 'What can we infer about some wealthy nations?', o: ['Wealth does not prevent unhappiness.', 'They have the best safety nets in the whole world.', 'They are always ranked first.'], a: 0 },
              { q: 'Why does the writer mention 2016?', o: ['to show the UAE took early action', 'to compare two different reports', 'to explain in detail how the rankings are calculated'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: The Five Ways to Well-being', correct: true,
            text: ['Researchers in the UK identified five simple actions that improve well-being: connect with people, be active, take notice of the world around you, keep learning and give to others. Their finding was that small, regular actions matter more than big changes. For example, a short daily walk with a friend combines two of the five ways.'],
            items: [['The research found five actions.', true], ['Big changes matter more than small actions.', false, 'small regular actions matter more'], ['A walk with a friend combines two actions.', true], ['Giving to others is not on the list.', false, 'it is one of the five']] },
          { t: 'write', title: 'Short writing: notes in your own words', task: 'Write notes on the article: main idea, three components of happiness, one key finding, one example. Use your own words.', lines: 6, plan: ['Main idea', 'Components', 'Key finding', 'Example'] }
        ] },
      { n: '3–4', title: 'The Measure of Happiness', focus: 'Writing & Representing', grammar: 'Adverbial linkers', fl: 'FL.15 Describing graphs, charts and tables', goal: 'describe data on happiness and well-being in a report.',
        vocab: ['well-being', 'life expectancy', 'trend', 'finding', 'proposal', 'concept'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: chart language', left: ['a steady rise', 'a sharp fall', 'fluctuate', 'level off', 'peak', 'remain stable'],
            right: ['a slow, regular increase', 'a sudden, large decrease', 'go up and down', 'stop changing after a rise or fall', 'reach the highest point', 'stay the same'] },
          { t: 'gap', title: 'Use the words', box: ['life expectancy', 'trend', 'finding', 'proposal', 'well-being'],
            items: [['___ in the UAE has risen to over 79 years.', 'Life expectancy'], ['The general ___ shows people working fewer hours.', 'trend'], ['The most important ___ was the link between sleep and mood.', 'finding'], ['The school\'s ___ for a four-day week was rejected.', 'proposal'], ['Green spaces improve mental ___.', 'well-being']] },
          { t: 'gap', title: 'Grammar: adverbial linkers', box: ['Furthermore', 'Nevertheless', 'Consequently', 'Similarly', 'Overall', 'In contrast'],
            items: [['Income rose by 10%. ___, happiness scores stayed the same.', 'Nevertheless'], ['Life expectancy increased. ___, health spending grew.', 'Similarly'], ['Working hours fell. ___, people had more free time.', 'Consequently'], ['Country A scored 7.2. ___, Country B scored only 5.1.', 'In contrast'], ['Social support is important. ___, trust in government matters.', 'Furthermore'], ['___, the data suggests that relationships matter most.', 'Overall']] },
          { t: 'mcq', title: 'Reading a table', intro: 'Happiness scores (out of 10): 2018 · 2020 · 2022 · 2024 — Country X: 6.8 · 6.9 · 7.1 · 7.3 — Country Y: 7.5 · 6.6 · 6.7 · 6.9',
            qs: [
              { q: 'Which describes Country X?', o: ['a steady rise', 'a sharp fall', 'a fluctuating score'], a: 0 },
              { q: 'What happened to Country Y in 2020?', o: ['It fell sharply.', 'It levelled off at a high level.', 'It reached a peak.'], a: 0 },
              { q: 'Which sentence is accurate?', o: ['By 2024, X had overtaken Y.', 'Y was higher than X in all years.', 'Both scores fell after 2022.'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: a model report paragraph',
            text: ['The table compares happiness scores in two countries between 2018 and 2024. Overall, Country X improved steadily, whereas Country Y experienced a sharp decline before recovering slightly. In 2018, Y was ahead by 0.7 points. However, by 2024, X had overtaken Y, reaching 7.3 compared to 6.9.'],
            qs: [
              { q: 'What does the overview sentence do?', o: ['gives the main trends', 'lists every number', 'states the writer\'s own opinion clearly'], a: 0 },
              { q: 'Which linker shows contrast?', o: ['whereas', 'Overall', 'by the year 2024'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: describe the table', task: 'Write a report (120–150 words) describing the table. Include an overview, key changes and a comparison. Use four adverbial linkers.', lines: 10 }
        ] }
    ] },
    { week: 2, lessons: [
      { n: '5–6', title: 'Changes in the Family', focus: 'Listening', fl: 'FL.46 Developing an evidence-based argument', goal: 'identify the main argument and evidence in a talk about family change.',
        vocab: ['average', 'benefit', 'dramatically', 'estimate', 'flexibility', 'policy', 'rare', 'review', 'transfer', 'volunteer'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['average', 'dramatically', 'estimate', 'flexibility', 'policy', 'rare', 'transfer'],
            right: ['the usual or typical amount', 'suddenly and by a large amount', 'a careful guess about a number', 'the ability to change easily', 'an official plan or set of rules', 'not common', 'move from one place or job to another'] },
          { t: 'gap', title: 'Use the words', box: ['average', 'benefit', 'dramatically', 'estimate', 'flexibility', 'policy', 'rare', 'review', 'volunteer'],
            items: [['Family size has changed ___ in fifty years.', 'dramatically'], ['Working parents value ___ in their hours.', 'flexibility'], ['Experts ___ that one in three households has three generations.', 'estimate'], ['The ___ family today has three children.', 'average'], ['Large families of ten are now ___.', 'rare'], ['The company has a new ___ on parental leave.', 'policy'], ['Grandparents ___ to help with childcare.', 'volunteer'], ['One ___ of living together is lower costs.', 'benefit'], ['The council will ___ the housing policy.', 'review']] },
          { t: 'gap', title: 'Functional language: evidence-based argument', box: ['According to', 'The data suggests', 'For instance', 'This is supported by', 'As a result'],
            items: [['___ a 2024 survey, families are getting smaller.', 'According to'], ['___ that more women are working.', 'The data suggests'], ['___, many couples now share childcare.', 'For instance'], ['___ figures from the census.', 'This is supported by'], ['___, families need flexible work policies.', 'As a result']] },
          { t: 'listen', title: 'Listening: a radio talk', intro: 'Listen and answer.',
            script: 'Families have changed dramatically over the past half-century. In 1970, the average family in many countries had four or five children; today, the estimate is closer to two. One reason is that more women have entered the workforce. According to recent data, around sixty percent of mothers now work outside the home. As a result, many companies have introduced flexible working policies. Interestingly, the role of grandparents has grown: in some countries, one in three grandparents regularly volunteers to look after grandchildren. Multi-generational homes, once rare in cities, are becoming common again, partly because they benefit everyone financially.',
            qs: [
              { q: 'What is the main argument?', o: ['Families have changed a lot.', 'Grandparents prefer living alone.', 'Women should stay at home.'], a: 0 },
              { q: 'What evidence is given about mothers?', o: ['About 60% work outside the home.', 'Most of them now have four or more children.', 'Few use flexible policies.'], a: 0 },
              { q: 'How have companies responded?', o: ['with flexible working policies', 'by reducing salaries for parents', 'by building family homes'], a: 0 },
              { q: 'Why are multi-generational homes returning?', o: ['partly for financial benefits', 'because families are getting bigger', 'because of new government laws'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: Three Generations, One Roof',
            text: ['In Al Ain, the Al Shamsi family lives in one large house: grandparents, parents and five grandchildren. "The children learn our traditions every day," says the grandmother. The parents both work, so the grandparents help after school. The family estimates they save almost a third on living costs. "Of course we sometimes disagree," laughs the father, "but the benefits are far greater."'],
            qs: [
              { q: 'Who helps the children after school?', o: ['the grandparents', 'a private tutor', 'their older cousins'], a: 0 },
              { q: 'How much do they save?', o: ['about a third of costs', 'almost all of their costs', 'very little money'], a: 0 },
              { q: 'What is the father\'s attitude?', o: ['positive despite some disagreements', 'negative about living together with grandparents', 'worried about the costs'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing', task: 'How has family life changed in your country? Write a paragraph (80–100 words) supported by at least two pieces of evidence.', lines: 7 }
        ] },
      { n: '7–8', title: 'Research and Present', focus: 'Speaking', grammar: 'Adverbial linkers', fl: 'FL.25 Giving presentations', goal: 'research and present information about quality of life.',
        vocab: ['climate', 'employment', 'cleanliness', 'education', 'health care', 'transportation'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['climate', 'employment', 'cleanliness', 'health care', 'transportation'],
            right: ['the usual weather in a place', 'having a paid job', 'how clean a place is', 'services that look after people\'s health', 'buses, trains and roads that move people'] },
          { t: 'gap', title: 'Use the words', box: ['climate', 'employment', 'cleanliness', 'education', 'health care', 'transportation'],
            items: [['Dubai is famous for the ___ of its streets.', 'cleanliness'], ['Free ___ is available for citizens.', 'health care'], ['The metro has improved public ___.', 'transportation'], ['The country has high levels of ___ among graduates.', 'employment'], ['A warm ___ attracts tourists in winter.', 'climate'], ['Quality ___ is the key to the future.', 'education']] },
          { t: 'order', title: 'Grammar: order the presentation using linkers', items: ['Good morning. Today I will compare the quality of life in two cities.', 'To begin with, let\'s look at health care and education.', 'In addition, transportation is an important factor.', 'On the other hand, the climate in one city is much harsher.', 'To conclude, both cities offer a high quality of life, but for different reasons.', 'Thank you. I\'m happy to answer any questions.'] },
          { t: 'mcq', title: 'Extra reading: Liveable Cities',
            text: ['Every year, global rankings compare cities on stability, health care, culture, environment, education and infrastructure. Vienna, Copenhagen and Melbourne often top the lists. In the Middle East, Abu Dhabi and Dubai have climbed steadily thanks to safety, cleanliness and modern transportation. Critics, however, point out that such rankings often ignore the cost of living.'],
            qs: [
              { q: 'Why have UAE cities climbed the rankings?', o: ['safety and modern transport', 'cheap housing and low prices', 'a mild climate all year'], a: 0 },
              { q: 'What criticism is mentioned?', o: ['Rankings ignore the cost of living.', 'Rankings only include European cities.', 'Rankings change every month.'], a: 0 }
            ] },
          { t: 'speak', title: 'Prepare your presentation', intro: 'Research one city or country and present its quality of life (2 minutes).',
            cards: [['Opening', 'Introduce the place and your aim.'], ['Factor 1', 'Health care or education + a statistic.'], ['Factor 2', 'Transportation or employment.'], ['Factor 3', 'Climate or cleanliness.'], ['Conclusion', 'Overall judgement + questions.']],
            bank: 'To begin with… · In addition… · On the other hand… · According to… · To conclude…', notes: 4 },
          { t: 'write', title: 'Short writing: presentation script', task: 'Write your introduction and conclusion (80–100 words).', lines: 6 }
        ] }
    ] },
    { week: 3, lessons: [
      { n: '9–10', title: 'Happiness and the Home', focus: 'Reading & Viewing', fl: 'FL.38 Asking about and describing feelings', goal: 'understand how homes affect our happiness and identity.',
        vocab: ['materials', 'design', 'hearth', 'fireplace', 'security', 'identity', 'portable', 'element', 'comfort', 'symbol', 'unique'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['hearth', 'security', 'identity', 'portable', 'element', 'symbol', 'unique'],
            right: ['the floor in front of a fireplace; the heart of a home', 'the feeling of being safe', 'who or what someone is', 'easy to carry', 'one basic part of something', 'something that represents an idea', 'the only one of its kind'] },
          { t: 'gap', title: 'Use the words', box: ['materials', 'design', 'fireplace', 'security', 'identity', 'portable', 'comfort', 'symbol', 'unique'],
            items: [['Traditional houses used local ___ like coral stone.', 'materials'], ['The tent is light and ___.', 'portable'], ['A home gives children a sense of ___.', 'security'], ['The family gathered around the ___.', 'fireplace'], ['The falcon is a ___ of Emirati heritage.', 'symbol'], ['Every home has a ___ character.', 'unique'], ['The house\'s modern ___ lets in natural light.', 'design'], ['Our home reflects our cultural ___.', 'identity'], ['After a long trip, nothing beats the ___ of home.', 'comfort']] },
          { t: 'gap', title: 'Functional language: describing feelings', box: ['makes me feel', 'I feel most', 'It gives me a sense of', 'reminds me of', 'How do you feel'],
            items: [['My grandmother\'s house ___ my childhood.', 'reminds me of'], ['___ relaxed in my bedroom.', 'I feel most'], ['The majlis ___ welcome.', 'makes me feel'], ['___ belonging.', 'It gives me a sense of'], ['___ when you come home after a trip?', 'How do you feel']] },
          { t: 'mcq', title: 'Reading: Home Is More Than a Building', text: [
            'For centuries, the hearth, the place where a fire burned, was the centre of family life. It provided warmth, cooked food and gave people a reason to gather. Today, few homes have fireplaces, yet psychologists say that every happy home still needs a "hearth": a place where people come together.',
            'In the Gulf, that role was traditionally played by the majlis. Bedouin families, whose homes were portable tents, carried this concept with them: wherever they travelled, the majlis offered comfort, security and a clear sense of identity.',
            'Modern designers are rediscovering these ideas. Instead of focusing only on materials and style, they ask: which elements of a home make people feel they belong?'],
            qs: [
              { q: 'What is the modern "hearth", according to psychologists?', o: ['a place where people gather', 'a real fireplace in every room', 'the kitchen and cooking area only'], a: 0 },
              { q: 'Why does the writer mention Bedouin tents?', o: ['to show the idea of home travelled with people', 'to describe traditional building materials', 'to compare the prices of old tents and new modern homes'], a: 0 },
              { q: 'What do modern designers now ask?', o: ['which elements create belonging', 'how to use cheaper and lighter building materials', 'how to build bigger houses'], a: 0 },
              { q: 'Which word best describes the writer\'s tone?', o: ['thoughtful', 'very critical', 'humorous'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Barjeel Houses', correct: true,
            text: ['Before air conditioning, houses in Dubai\'s Al Fahidi district used barjeel, or wind towers. These tall structures caught breezes and pushed cool air down into the rooms. Built from coral stone and gypsum, the houses stayed surprisingly comfortable in summer. Today, the barjeel is a symbol of Emirati identity, and modern architects use the same idea in sustainable buildings.'],
            items: [['Wind towers cooled houses before air conditioning.', true], ['The houses were built from steel and glass.', false, 'coral stone and gypsum'], ['The barjeel is now a symbol of identity.', true], ['Modern architects have abandoned the idea.', false, 'they use it in sustainable buildings']] },
          { t: 'write', title: 'Short writing', task: 'Describe the place in your home that makes you happiest and explain why (80–100 words).', lines: 7 }
        ] },
      { n: '11–12', title: 'Summarising Ideas and Feelings', focus: 'Writing & Representing', grammar: 'Dependent prepositions', fl: 'FL.38 Asking about and describing feelings', goal: 'summarise ideas and feelings from a text.',
        vocab: ['comfort', 'security', 'identity', 'symbol', 'tangible', 'element'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['tangible', 'intangible', 'comfort', 'security', 'element'],
            right: ['real and able to be touched', 'cannot be touched, like feelings or memories', 'a pleasant feeling of being relaxed', 'freedom from danger', 'a part of something'] },
          { t: 'gap', title: 'Use the words', box: ['tangible', 'identity', 'symbol', 'comfort', 'element'],
            items: [['The coffee pot is a ___ of hospitality.', 'symbol'], ['Memories are as important as ___ objects.', 'tangible'], ['Family photos are an important ___ of a home.', 'element'], ['Old furniture gave her ___.', 'comfort'], ['Language is part of our ___.', 'identity']] },
          { t: 'gap', title: 'Grammar: dependent prepositions', intro: 'Complete with the correct preposition.', items: [
            ['She is proud ___ her heritage.', 'of'], ['I\'m interested ___ traditional architecture.', 'in'], ['He depends ___ his family for support.', 'on'], ['We are responsible ___ our environment.', 'for'], ['She was worried ___ moving to a new city.', 'about'], ['This house is similar ___ my grandmother\'s.', 'to']] },
          { t: 'mcq', title: 'Extra reading: choose the best summary',
            text: ['When my family moved from our old house, I felt lost. The new apartment was modern and bright, but it didn\'t feel like home. Then my mother unpacked the old coffee pot and my grandfather\'s rug. Suddenly, the smell of cardamom filled the room, and I realised that home is not a building; it is the people and memories we carry with us.'],
            qs: [
              { q: 'Which is the best summary?', o: ['The writer learned that home comes from people and memories.', 'The writer prefers modern apartments to old houses.', 'The writer\'s mother bought a brand-new coffee pot and an expensive rug.'], a: 0 },
              { q: 'How did the writer feel at first?', o: ['lost', 'excited', 'proud'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: summary', task: 'Summarise "Home Is More Than a Building" (Lessons 9–10) in 4–5 sentences. Include the main ideas and the feelings it describes.', lines: 6,
            model: 'The text explains that the hearth used to be the centre of family life because it brought people together. Psychologists believe that happy homes still need a gathering place. In the Gulf, the majlis played this role and gave people comfort, security and identity, even in portable tents. Today, designers are focusing on the elements that make people feel they belong.' }
        ] }
    ] },
    { week: 4, lessons: [
      { n: '13–14', title: 'Numbers, Percentages and Graphs', focus: 'Listening', fl: 'FL.15 Describing graphs, charts and tables', goal: 'record detailed numerical information when I listen.',
        vocab: ['fall', 'increase', 'rise', 'decline', 'drop', 'jump', 'decrease'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: up or down?', intro: 'Match each word with its meaning.', left: ['jump', 'decline', 'rise', 'drop', 'level off', 'double'],
            right: ['increase suddenly and a lot', 'become gradually less', 'go up', 'fall suddenly', 'stop rising or falling', 'become twice as big'] },
          { t: 'gap', title: 'Use the words', box: ['fall', 'increase', 'rise', 'decline', 'drop', 'jump', 'decrease'],
            items: [['There was a sharp ___ in sales in December.', 'jump / rise / increase'], ['Smoking rates continued to ___ slowly.', 'decline / fall / decrease'], ['A sudden ___ in temperature surprised everyone.', 'drop / fall'], ['Prices are expected to ___ by 5%.', 'rise / increase'], ['The number of visitors saw a slight ___.', 'decrease / decline / fall']] },
          { t: 'mcq', title: 'Numbers and percentages', qs: [
            { q: '"Three quarters" is…', o: ['75%', '3.4%', '25%'], a: 0 },
            { q: '"One in five" is…', o: ['20%', '1.5%', '50%'], a: 0 },
            { q: 'From 40 to 80 is…', o: ['it doubled', 'it halved', 'it tripled in size'], a: 0 },
            { q: '"A significant minority" means…', o: ['less than half, but many', 'almost everyone in the group', 'nobody at all in the study'], a: 0 }
          ] },
          { t: 'listen', title: 'Listening: a news report on screen time', intro: 'Listen and record the numbers.',
            script: 'A new survey of two thousand teenagers shows some interesting trends. In 2019, the average daily screen time was four hours. By 2022, it had jumped to almost seven hours. However, the latest figures show a slight decline to six hours in 2025. Interestingly, the percentage of teenagers who read for pleasure rose from twenty-two percent to thirty-one percent over the same period. Experts believe that school reading programmes contributed to this increase.',
            qs: [
              { q: 'How many teenagers took part?', o: ['2,000', '200', '20,000'], a: 0 },
              { q: 'What was the screen time in 2022?', o: ['almost 7 hours', 'about 4 hours', 'about 6 hours a day'], a: 0 },
              { q: 'What happened by 2025?', o: ['a slight decline', 'a sharp and sudden increase', 'no change'], a: 0 },
              { q: 'Reading for pleasure rose from…', o: ['22% to 31%', '31% to 22%', 'from 12% to 31%'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: an infographic', intro: 'UAE RECYCLING · 2020: 20% of household waste recycled · 2023: 30% · 2026 target: 50% · Plastic bags used per person per year: 450 → 120',
            qs: [
              { q: 'What was the recycling rate in 2023?', o: ['30%', '20%', 'over 50%'], a: 0 },
              { q: 'What is the 2026 target?', o: ['half of household waste', 'a quarter of all the waste', 'all waste'], a: 0 },
              { q: 'Which describes plastic bag use?', o: ['a dramatic decrease', 'a slight but steady increase', 'no change'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing', task: 'Describe the screen time data from the listening in 4–5 sentences.', lines: 5 }
        ] },
      { n: '15–16', title: 'Comparing Lifestyles', focus: 'Speaking', grammar: 'Modals (present)', fl: 'FL.15 · FL.26 Comparing', goal: 'compare lifestyles using statistics.',
        vocab: ['life expectancy', 'population', 'statistic', 'trend', 'average'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['life expectancy', 'population', 'statistic', 'urban', 'rural'],
            right: ['how long people live on average', 'the number of people living in a place', 'a number that gives information about something', 'in a city', 'in the countryside'] },
          { t: 'gap', title: 'Use the words', box: ['life expectancy', 'population', 'statistic', 'urban', 'rural'],
            items: [['Over 85% of the UAE\'s ___ lives in cities.', 'population'], ['___ areas have more traffic and noise.', 'Urban'], ['One worrying ___ is the rise in obesity.', 'statistic'], ['___ in Japan is among the highest in the world.', 'Life expectancy'], ['Life in ___ villages is quieter.', 'rural']] },
          { t: 'gap', title: 'Grammar: modals for speculation and advice', box: ['might', 'must', 'could', 'should', 'can\'t'],
            items: [['People in Okinawa live very long lives; their diet ___ be a factor.', 'must / might / could'], ['City life ___ be stressful for some people.', 'can / might'], ['That ___ be true; the data shows the opposite.', 'can\'t'], ['Governments ___ invest in more parks.', 'should'], ['Rural areas ___ offer a cheaper lifestyle.', 'could / might']] },
          { t: 'mcq', title: 'Extra reading: City vs Countryside',
            text: ['Statistics show that people in cities earn more on average, but they also spend more on housing and transport. Rural residents report lower stress and stronger community ties, yet they may have less access to health care and education. Interestingly, many young professionals now choose to work remotely from smaller towns, combining city salaries with country living.'],
            qs: [
              { q: 'What advantage do rural residents report?', o: ['lower stress', 'higher salaries', 'better transport'], a: 0 },
              { q: 'What new trend is mentioned?', o: ['remote work from small towns', 'moving from towns to big cities', 'building new cities'], a: 0 }
            ] },
          { t: 'speak', title: 'Speaking: compare two lifestyles', intro: 'Compare life in a big city and a small town using at least two statistics and three modals.',
            cards: [['Cost of living', 'Which is cheaper?'], ['Health', 'Where might people be healthier?'], ['Opportunities', 'Jobs and education'], ['Your choice', 'Where should young people live?']],
            bank: 'According to… · …whereas… · It might be… · People must… · In my view, they should…' },
          { t: 'write', title: 'Short writing', task: 'Write a paragraph (80–100 words) comparing two lifestyles, using statistics and modals.', lines: 7 }
        ] }
    ] },
    { week: 5, lessons: [
      { n: '17–18', title: 'Write Your Own Ideas', focus: 'Reading & Viewing', fl: 'FL.38 Describing feelings', goal: 'identify the features of a narrative and how the writer shows feelings.',
        vocab: ['worried', 'amazing', 'huge', 'enormous', 'loud', 'unforgettable'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: stronger adjectives', intro: 'Match the ordinary word with a stronger one.', left: ['big', 'good', 'loud', 'tired', 'scared', 'surprised'],
            right: ['enormous', 'amazing', 'deafening', 'exhausted', 'terrified', 'astonished'] },
          { t: 'gap', title: 'Use the words', box: ['worried', 'amazing', 'huge', 'enormous', 'loud', 'unforgettable'],
            items: [['The view from the top was ___.', 'amazing'], ['We heard a ___ crash outside.', 'loud'], ['Meeting the President was an ___ experience.', 'unforgettable'], ['She was ___ about her results.', 'worried'], ['An ___ wave hit the boat.', 'enormous / huge']] },
          { t: 'mcq', title: 'Reading: The Night of the Storm', text: [
            'I had never seen the sky turn so dark so quickly. We had been driving through the mountains for an hour when the first drops fell. Within minutes, enormous hailstones were hammering the roof of the car. My little brother started crying, and I felt my heart beating faster.',
            'My father calmly pulled over under a rocky cliff. "We\'re safe here," he said, though I could see he was worried. For forty minutes, the noise was so loud that we couldn\'t hear each other speak.',
            'Then, as suddenly as it had started, the storm stopped. A huge rainbow appeared over the valley. It was the most unforgettable sight of my life.'],
            qs: [
              { q: 'How does the writer show fear in paragraph 1?', o: ['describing her heart beating faster', 'saying clearly that she was not afraid at all', 'describing the rainbow'], a: 0 },
              { q: 'What does "though I could see he was worried" suggest?', o: ['The father hid his fear.', 'The father was angry.', 'The father wasn\'t worried.'], a: 0 },
              { q: 'How does the mood change at the end?', o: ['from fear to wonder', 'from great joy to deep sadness', 'from calm to panic'], a: 0 },
              { q: 'Which tense shows events before the storm?', o: ['past perfect', 'present simple', 'future'], a: 0 }
            ] },
          { t: 'order', title: 'Extra reading: narrative structure', intro: 'Put the parts of a narrative in order.', items: ['Setting: introduce when, where and who', 'Problem: something unexpected happens', 'Climax: the most exciting or difficult moment', 'Resolution: the problem is solved', 'Ending: feelings and what the writer learned'] },
          { t: 'tf', title: 'Narrative features', correct: false, items: [['Good narratives use strong adjectives and verbs.', true], ['A narrative should never describe feelings.', false, 'feelings make it engaging'], ['Dialogue can make a story more vivid.', true]] },
          { t: 'write', title: 'Short writing', task: 'Rewrite this sentence to make it more vivid: "It was a big storm and I was scared." Write 3 versions.', lines: 3 }
        ] },
      { n: '19–20', title: 'Write Your Own Ideas', focus: 'Writing & Representing', grammar: 'Past perfect continuous', fl: 'FL.38 Describing feelings', goal: 'write a narrative about a past experience.',
        vocab: ['worried', 'amazing', 'enormous', 'unforgettable', 'huge', 'loud'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: feelings', left: ['relieved', 'anxious', 'thrilled', 'disappointed', 'grateful'],
            right: ['happy because a worry has ended', 'very worried', 'extremely excited', 'sad because something wasn\'t as good as hoped', 'thankful'] },
          { t: 'gap', title: 'Use the words', box: ['worried', 'amazing', 'enormous', 'unforgettable', 'loud'],
            items: [['The stadium was ___; it held 60,000 people.', 'enormous'], ['Our trip to Petra was ___.', 'unforgettable'], ['The fireworks were so ___ that the baby woke up.', 'loud'], ['I was ___ because I couldn\'t find my passport.', 'worried'], ['The performance was absolutely ___.', 'amazing']] },
          { t: 'gap', title: 'Grammar: past perfect continuous', intro: 'Complete with the past perfect continuous.', items: [
            ['We ___ (drive) for an hour when the storm started.', 'had been driving'], ['She was tired because she ___ (study) all night.', 'had been studying'], ['They ___ (wait) for two hours before the plane arrived.', 'had been waiting'], ['His eyes were red; he ___ (cry).', 'had been crying'], ['How long ___ you ___ (live) there before you moved?', 'had … been living']] },
          { t: 'mcq', title: 'Extra reading: a model narrative opening',
            text: ['The sun had been shining all morning, so nobody expected what happened next. We had been walking along the beach for an hour when my sister suddenly shouted, "Look!" A baby turtle was struggling towards the sea, and a seagull was circling above it.'],
            qs: [
              { q: 'Why does the writer use the past perfect continuous?', o: ['to show actions before the main event', 'to describe the family\'s future plans and hopes', 'to give general facts'], a: 0 },
              { q: 'What makes the opening engaging?', o: ['a sudden event and dialogue', 'a long list of facts and numbers', 'the writer\'s opinion'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your narrative', task: 'Write a narrative (150–180 words) about an unforgettable experience. Use the past perfect continuous at least twice and describe your feelings.', lines: 12,
            plan: ['Setting', 'Problem', 'Climax', 'Resolution', 'Feelings / lesson'], check: ['5 parts', 'past tenses', 'past perfect continuous ×2', 'strong adjectives', 'feelings'] }
        ] }
    ] }
  ]
});
