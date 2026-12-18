/* Term 2 Activity Booklet · Grade 9 General · Chapter 3: Nearest and Dearest
   Original activities that follow the CCG lesson order. Each lesson: key words → matching → gap fill → grammar → skill activity → extra reading → short writing. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 3: Nearest and Dearest',
  weeks: [
    { week: 1, lessons: [
      { n: '1–2', title: 'Keep in touch!', focus: 'Listening', grammar: 'Present simple (including "to be")', goal: 'take organised notes when I listen to a conversation.',
        vocab: ['home', 'updates', 'keep in touch', 'stay in touch', 'grow up', 'for free'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['home', 'updates', 'keep in touch', 'grow up', 'for free'],
            right: ['the place where you live with your family', 'the newest news about something or someone', 'continue to talk or write to someone', 'become an adult', 'without paying any money'] },
          { t: 'gap', title: 'Use the words', box: ['home', 'updates', 'keep in touch', 'grow up', 'for free'],
            items: [['I use video calls to ___ with my cousins in Jordan.', 'keep in touch'], ['My sister sends me ___ about her new school every week.', 'updates'], ['You can download this app ___.', 'for free'], ['Children ___ very fast!', 'grow up'], ['After school, I go straight ___.', 'home']] },
          { t: 'gap', title: 'Grammar: present simple', intro: 'Write the correct form of the verb in brackets.', items: [
            ['My grandmother ___ (live) in Al Ain.', 'lives'], ['We ___ (call) her every Friday.', 'call'], ['She ___ (not / like) long messages.', 'doesn\'t like'], ['My cousins ___ (be) very funny.', 'are'], ['___ your brother ___ (use) social media?', 'Does … use'], ['I ___ (be) happy when my aunt visits us.', 'am']] },
          { t: 'listen', title: 'Listening: take notes', intro: 'Listen to two friends. Choose the correct answer for each note.',
            script: 'Hana: Hi Dana! I haven\'t seen you for ages. How are you? Dana: I\'m fine, thanks! We live in Fujairah now, so I don\'t come to Dubai often. Hana: Do you like it there? Dana: Yes, I love it. Our house is near the beach, and I walk there every evening. Hana: How do you keep in touch with your old friends? Dana: We have a group chat, and we talk on video calls every Saturday. It\'s free and easy. Hana: Great! Send me updates, OK? Dana: Of course!',
            qs: [
              { q: 'Where does Dana live now?', o: ['in Fujairah', 'in Dubai near the mall', 'in Al Ain'], a: 0 },
              { q: 'What does Dana do every evening?', o: ['walks to the beach', 'calls friends', 'goes to Dubai with her family'], a: 0 },
              { q: 'When do the friends have video calls?', o: ['on Saturdays', 'every evening after school', 'on Fridays'], a: 0 },
              { q: 'How does Dana describe video calls?', o: ['free and easy', 'expensive and slow', 'hard to use'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: My Family Group Chat', correct: true,
            text: ['My family has a group chat called "Al Hammadi Family". There are 25 people in it! My grandfather sends a photo of his garden every morning. My aunts share recipes, and my cousins send funny videos. When someone has good news, everyone sends congratulations. I love our group because I feel close to my family, even when we are far away.'],
            items: [['There are 25 people in the group.', true], ['The grandfather sends funny videos.', false, 'he sends photos of his garden'], ['The aunts share recipes.', true], ['The writer doesn\'t like the group.', false, 'she loves it']] },
          { t: 'write', title: 'Short writing', task: 'How do you keep in touch with your family or friends? Write 4–5 sentences in the present simple.', lines: 5,
            bank: 'I usually… · every day / week · My cousin sends… · We call… · I feel…' }
        ] },
      { n: '3–4', title: 'Keep in touch!', focus: 'Speaking', grammar: 'Present continuous', goal: 'role-play a conversation with natural rhythm and intonation.',
        vocab: ['home', 'updates', 'stay in touch', 'grow up', 'for free'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: phrases', intro: 'Match the beginnings and endings.', left: ['Let\'s stay', 'Send me', 'You can call', 'When I grow', 'I\'m going'],
            right: ['in touch after the holidays.', 'some updates about your new class.', 'me for free on this app.', 'up, I want to be a doctor.', 'home now. See you tomorrow!'] },
          { t: 'gap', title: 'Use the words', box: ['home', 'updates', 'stay in touch', 'grew up', 'for free'],
            items: [['My father ___ in a small village.', 'grew up'], ['The museum is open ___ on Fridays.', 'for free'], ['Our teacher posts ___ on the class page.', 'updates'], ['Let\'s ___ when you move to Abu Dhabi.', 'stay in touch'], ['Is your brother at ___ right now?', 'home']] },
          { t: 'gap', title: 'Grammar: present continuous', intro: 'Complete with the present continuous.', items: [
            ['Look! My cousin ___ (wave) at us.', 'is waving'], ['I ___ (watch) a film with my sister right now.', 'am watching'], ['They ___ (not / study) now; they\'re playing.', 'aren\'t studying'], ['What ___ you ___ (do) at the moment?', 'are … doing'], ['My parents ___ (visit) my uncle this week.', 'are visiting']] },
          { t: 'mcq', title: 'Present simple or present continuous?', qs: [
            { q: 'I usually ___ my grandmother on Fridays.', o: ['visit', 'am visiting', 'visiting'], a: 0 },
            { q: 'Shh! The baby ___.', o: ['is sleeping', 'sleeps every day', 'sleep'], a: 0 },
            { q: 'My friend ___ in Sharjah.', o: ['lives', 'is live', 'living'], a: 0 },
            { q: 'Right now, we ___ lunch.', o: ['are having', 'have every day', 'has'], a: 0 }
          ] },
          { t: 'speak', title: 'Role-play: a phone call', intro: 'Work in pairs. Use the present continuous to say what you are doing now.',
            cards: [['Student A', 'Call your friend. Ask: "What are you doing?" Tell her your news.'], ['Student B', 'Answer the phone. Say what you are doing now and ask about her family.'], ['Both', 'Make a plan to meet or to video call at the weekend.']],
            bank: 'Hi! How are you? · What are you doing? · I\'m… · Guess what! · Let\'s stay in touch! · Talk soon!' },
          { t: 'mcq', title: 'Extra reading: A message from Canada',
            text: ['Hi Shamma! I\'m writing from Toronto. It\'s very cold here; it\'s snowing right now! I\'m staying with my uncle for two months. Every morning, I go to an English course, and in the afternoon my cousins show me the city. I miss you and our school. Please send me updates! Love, Moza'],
            qs: [
              { q: 'Where is Moza now?', o: ['in Toronto', 'at school', 'in her own house'], a: 0 },
              { q: 'What is the weather like right now?', o: ['It is snowing.', 'It is sunny and very hot.', 'It is raining.'], a: 0 },
              { q: 'What does Moza do every morning?', o: ['goes to a course', 'visits the city with her friends', 'sleeps late'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: reply to Moza', task: 'Write a short reply (4–5 sentences). Tell Moza what you are doing these days.', lines: 5, bank: 'Hi Moza! · I\'m… these days · At the moment… · I miss you too!' }
        ] }
    ] },
    { week: 2, lessons: [
      { n: '5–6', title: 'Staying Connected', focus: 'Reading & Viewing', goal: 'find main ideas and details in an article.',
        vocab: ['pros', 'cons', 'texting', 'social networking', 'connect', 'socialize', 'shy', 'experts', 'stare', 'face-to-face', 'identity theft'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['pros', 'cons', 'texting', 'socialize', 'shy', 'experts', 'stare', 'identity theft'],
            right: ['good points', 'bad points', 'sending short written messages', 'spend time with other people', 'nervous about talking to people', 'people who know a lot about a subject', 'look at something for a long time', 'when someone uses your personal information illegally'] },
          { t: 'gap', title: 'Use the words', box: ['texting', 'social networking', 'connect', 'shy', 'experts', 'face-to-face', 'identity theft'],
            items: [['Never share your password; it can lead to ___.', 'identity theft'], ['My brother is ___, so he doesn\'t talk much at parties.', 'shy'], ['I prefer meeting friends ___ to chatting online.', 'face-to-face'], ['___ is faster than writing an email.', 'Texting'], ['___ say teenagers need eight hours of sleep.', 'Experts'], ['___ apps help people ___ with old friends.', 'Social networking / connect']] },
          { t: 'gap', title: 'Functional language: pros and cons', box: ['One advantage', 'Another', 'On the other hand', 'disadvantage', 'However'],
            items: [['___ of texting is that it is fast.', 'One advantage'], ['___ advantage is that it is cheap.', 'Another'], ['___, people can misunderstand short messages.', 'On the other hand'], ['A big ___ is that people spend too long on phones.', 'disadvantage'], ['Social media is fun. ___, it can be dangerous.', 'However']] },
          { t: 'mcq', title: 'Reading: Phones and Friends', text: [
            'Today, most teenagers have a smartphone. They use texting and social networking to connect with friends every day. Experts say this has some pros. Shy students can socialize more easily online, and friends who live far away can stay in touch.',
            'However, there are also cons. Some people stare at their phones all the time, even at family dinners. Others share too much personal information, and this can lead to identity theft. Experts advise teenagers to put their phones away sometimes and enjoy face-to-face conversations.'],
            qs: [
              { q: 'What is the main idea of the text?', o: ['Phones have good and bad sides.', 'Teenagers never talk face-to-face now.', 'Shy students don\'t use phones at all.'], a: 0 },
              { q: 'Who can socialize more easily online?', o: ['shy students', 'parents', 'experts on technology'], a: 0 },
              { q: 'What can sharing too much information lead to?', o: ['identity theft', 'more friends at school', 'cheaper phones'], a: 0 },
              { q: 'What do experts advise?', o: ['to put phones away sometimes', 'to stop using phones completely', 'to buy a new smartphone'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: A No-Phone Weekend', correct: true,
            text: ['Last weekend, my family tried a "no-phone weekend". We put all our phones in a box on Friday afternoon. At first, it was hard; I wanted to check my messages! But then we played board games, cooked together and went for a walk on the Corniche. On Sunday morning, I got my phone back, but I didn\'t miss it as much as I expected.'],
            items: [['The family put their phones in a box.', true], ['The writer found it easy at first.', false, 'it was hard at first'], ['They went for a walk on the Corniche.', true], ['The writer missed her phone a lot.', false, 'less than she expected']] },
          { t: 'write', title: 'Short writing', task: 'Write one pro and one con of social networking (3–4 sentences).', lines: 4, bank: 'One advantage is that… · On the other hand, …' }
        ] },
      { n: '7–8', title: 'Pros and Cons Essay', focus: 'Writing & Representing', grammar: 'Adverbs of sequence', fl: 'FL.26 Comparing and contrasting', goal: 'plan and write a pros and cons essay.',
        vocab: ['pros', 'cons', 'texting', 'social networking', 'connect', 'socialize', 'face-to-face'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: opposites', left: ['pros', 'shy', 'online', 'connect', 'face-to-face'],
            right: ['cons', 'confident', 'offline', 'disconnect', 'by phone or computer'] },
          { t: 'gap', title: 'Use the words', box: ['pros', 'cons', 'socialize', 'connect', 'texting'],
            items: [['There are many ___ and ___ of using smartphones.', 'pros / cons'], ['We ___ with friends at the weekend.', 'socialize'], ['The app helps students ___ with classmates.', 'connect'], ['Don\'t use ___ while you are crossing the road.', 'texting']] },
          { t: 'gap', title: 'Grammar: adverbs of sequence', box: ['First', 'Then', 'Next', 'After that', 'Finally'],
            items: [['___, write a plan with pros and cons.', 'First'], ['___, write your introduction.', 'Then'], ['___, write one paragraph about the pros.', 'Next'], ['___, write one paragraph about the cons.', 'After that'], ['___, write your conclusion and check your spelling.', 'Finally']] },
          { t: 'gap', title: 'Functional language: comparing and contrasting', box: ['both', 'but', 'whereas', 'similar', 'different'],
            items: [['Texting is fast, ___ a phone call is more personal.', 'whereas'], ['___ texting and calling are useful.', 'Both'], ['Online friends are ___ from real-life friends.', 'different'], ['My sister and I have ___ phones.', 'similar'], ['I like social media, ___ I don\'t use it at night.', 'but']] },
          { t: 'order', title: 'Extra reading: order the essay', intro: 'Put the parts of this short essay in the correct order.',
            items: ['Many teenagers use social networking every day. It has both pros and cons.', 'First, social networking helps us connect with friends and family who live far away.', 'Then, it helps shy students socialize and share their ideas.', 'However, it also has cons. People can spend too much time online and talk less face-to-face.', 'Finally, in my opinion, social networking is useful if we use it carefully.'] },
          { t: 'write', title: 'Short writing: your essay plan', task: 'Plan a pros and cons essay: "Texting". Then write your introduction (2–3 sentences).', lines: 4,
            plan: ['Introduction', 'Pros (2 ideas)', 'Cons (2 ideas)', 'Conclusion (your opinion)'], check: ['sequence words', 'pros and cons', 'my opinion'] }
        ] }
    ] },
    { week: 3, lessons: [
      { n: '9–10', title: 'Describing People', focus: 'Listening', fl: 'FL.5 Describing people', goal: 'listen for details about people\'s appearance and personality.',
        vocab: ['casual', 'typical', 'confident', 'relaxed', 'short', 'tall', 'curly', 'medium-sized', 'height', 'average'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['casual', 'typical', 'confident', 'relaxed', 'curly', 'medium-sized', 'height', 'average'],
            right: ['comfortable and informal (clothes)', 'normal; what usually happens', 'sure of yourself', 'calm and not worried', 'with lots of curls (hair)', 'not big and not small', 'how tall someone is', 'normal or usual in amount'] },
          { t: 'gap', title: 'Use the words', box: ['casual', 'typical', 'confident', 'relaxed', 'curly', 'height', 'average'],
            items: [['My sister has long ___ hair.', 'curly'], ['He is of ___ ___, not tall and not short.', 'average / height'], ['On Fridays, I wear ___ clothes.', 'casual'], ['A ___ day for me starts at 6 a.m.', 'typical'], ['She speaks in front of the class because she is ___.', 'confident'], ['My uncle is always calm and ___.', 'relaxed']] },
          { t: 'gap', title: 'Functional language: describing people', box: ['has got', 'is', 'looks', 'wears', 'is like'],
            items: [['My best friend ___ short and slim.', 'is'], ['She ___ long black hair.', 'has got'], ['He usually ___ casual clothes.', 'wears'], ['She ___ very happy today.', 'looks'], ['What ___ your teacher ___? She\'s kind.', 'is … like']] },
          { t: 'listen', title: 'Listening: who is who?', intro: 'Listen to Sara describing her family photo.',
            script: 'This is a photo of my family at my brother\'s graduation. The tall man in the middle is my father. He has short black hair and a beard. Next to him is my mother. She is of average height and she has a kind smile. My brother is wearing the graduation gown; he is very confident and loves talking. The girl with curly hair is my little sister, Mira. She is shy, but she is very funny at home. And I\'m the one in the casual blue dress!',
            qs: [
              { q: 'Why is the family together in the photo?', o: ['for a graduation', 'for a party', 'for a wedding in Dubai'], a: 0 },
              { q: 'What does the father look like?', o: ['tall with a beard', 'short and heavy', 'average height with glasses'], a: 0 },
              { q: 'How does Sara describe her brother?', o: ['confident', 'shy and very quiet', 'relaxed'], a: 0 },
              { q: 'What is Mira like?', o: ['shy but funny', 'confident and very talkative', 'serious'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: My Hero',
            text: ['My grandfather is 78 years old. He is short and thin, with white hair and a grey moustache. He always wears a white kandura and he walks with a stick. He is calm, patient and very wise. When I have a problem, I talk to him first. He listens carefully and gives me the best advice. He is my hero.'],
            qs: [
              { q: 'What does the grandfather look like?', o: ['short and thin', 'tall and heavy with black hair', 'young'], a: 0 },
              { q: 'Which word describes his personality?', o: ['patient', 'shy and nervous', 'lazy'], a: 0 },
              { q: 'Why is he the writer\'s hero?', o: ['He gives good advice.', 'He is famous in the whole country.', 'He buys her gifts.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing', task: 'Describe a family member: appearance and personality (4–5 sentences).', lines: 5, bank: 'He/She is… · He/She has got… · He/She usually wears… · He/She is very…' }
        ] },
      { n: '11–12', title: 'Describing People', focus: 'Speaking', grammar: 'Comparative adjectives', fl: 'FL.5 Describing people · FL.26 Comparing', goal: 'describe and compare people.',
        vocab: ['heavy', 'thin', 'slender', 'moustache', 'beard', 'frowning', 'oval', 'perfect', 'typical'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['heavy', 'slender', 'moustache', 'beard', 'frowning', 'oval'],
            right: ['weighing a lot', 'thin in an attractive way', 'hair above the top lip', 'hair on the chin and cheeks', 'looking unhappy or angry with lines on the forehead', 'shaped like an egg'] },
          { t: 'gap', title: 'Use the words', box: ['thin', 'slender', 'moustache', 'beard', 'frowning', 'oval', 'perfect'],
            items: [['My father has a long ___ and a small ___.', 'beard / moustache'], ['She has an ___ face and big eyes.', 'oval'], ['Why are you ___? Are you angry?', 'frowning'], ['The model is tall and ___.', 'slender'], ['Nobody is ___; everyone makes mistakes.', 'perfect'], ['After his illness, he was very ___.', 'thin']] },
          { t: 'gap', title: 'Grammar: comparative adjectives', intro: 'Write the comparative form.', items: [
            ['My brother is ___ (tall) than me.', 'taller'], ['My sister is ___ (thin) than my cousin.', 'thinner'], ['Mira is ___ (shy) than her brother.', 'shier / shyer'], ['My mother is ___ (patient) than my father.', 'more patient'], ['This photo is ___ (good) than that one.', 'better'], ['His hair is ___ (curly) than mine.', 'curlier']] },
          { t: 'mcq', title: 'Extra reading: Twins',
            text: ['Latifa and Lamya are twins, but they are very different. Latifa is taller than Lamya, and her hair is curlier. Lamya is more confident and talks a lot, while Latifa is quieter and more relaxed. They both love drawing, but Latifa\'s pictures are more colourful.'],
            qs: [
              { q: 'Who is taller?', o: ['Latifa', 'Lamya', 'They are the same height.'], a: 0 },
              { q: 'Who is more confident?', o: ['Lamya', 'Latifa', 'neither of them'], a: 0 },
              { q: 'What do the twins have in common?', o: ['They love drawing.', 'They have the same curly hair.', 'Both are quiet.'], a: 0 }
            ] },
          { t: 'speak', title: 'Speaking: compare two people', intro: 'Bring or imagine a photo of two people. Describe and compare them to a partner for one minute.',
            cards: [['Appearance', 'height, hair, face, clothes'], ['Personality', 'confident, shy, relaxed, funny'], ['Compare', 'Use 3 comparatives.'], ['Same', 'Say one thing they have in common.']],
            bank: 'He is taller than… · She looks more… · Both of them… · whereas…' },
          { t: 'write', title: 'Short writing', task: 'Compare yourself with a friend or sibling in 4–5 sentences. Use at least 3 comparatives.', lines: 5 }
        ] }
    ] },
    { week: 4, lessons: [
      { n: '13–14', title: 'Technology to the Rescue', focus: 'Reading & Viewing', grammar: 'First conditional', fl: 'FL.16 Expressing opinion', goal: 'read a news story and give my opinion.',
        vocab: ['avalanche', 'disease', 'emergency', 'flashlight', 'remote', 'rescued', 'warn', 'injured'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['avalanche', 'disease', 'emergency', 'flashlight', 'remote', 'rescued', 'warn', 'injured'],
            right: ['a lot of snow falling down a mountain', 'an illness', 'a dangerous situation that needs fast action', 'a small electric light you carry', 'far from towns and people', 'saved from danger', 'tell someone about a danger', 'hurt'] },
          { t: 'gap', title: 'Use the words', box: ['avalanche', 'disease', 'emergency', 'flashlight', 'remote', 'rescued', 'warn', 'injured'],
            items: [['In an ___, call 999.', 'emergency'], ['The climber was ___ by a helicopter.', 'rescued'], ['Take a ___ when you go camping.', 'flashlight'], ['The village is in a ___ area in the mountains.', 'remote'], ['Apps can ___ people about bad weather.', 'warn'], ['Two people were ___ in the accident.', 'injured'], ['The ___ covered the road with snow.', 'avalanche'], ['Doctors are fighting the ___.', 'disease']] },
          { t: 'gap', title: 'Grammar: first conditional', intro: 'Complete the sentences.', items: [
            ['If you ___ (get) lost, your phone ___ (show) your location.', 'get / will show'], ['If it ___ (rain) tomorrow, we ___ (stay) at home.', 'rains / will stay'], ['You ___ (not / see) in the dark if you don\'t take a flashlight.', 'won\'t see'], ['If the app ___ (warn) us, we ___ (leave) early.', 'warns / will leave']] },
          { t: 'mcq', title: 'Reading: The Smartwatch That Saved a Life', text: [
            'Last month, a 16-year-old boy went hiking alone in a remote area of the Hajar Mountains. He fell and was injured. He couldn\'t walk, and there was no phone signal.',
            'Luckily, he was wearing a smartwatch. When it noticed his fall, it sent an emergency message with his location by satellite. Two hours later, a rescue team found him and took him to hospital. "My watch saved my life," he said. Now he tells his friends: "If you go hiking, you\'ll be safer with a smartwatch and a friend!"'],
            qs: [
              { q: 'Where was the boy?', o: ['in a remote mountain area', 'in a busy shopping mall', 'at the beach with his family'], a: 0 },
              { q: 'Why couldn\'t he call for help?', o: ['There was no signal.', 'His phone was broken in the fall.', 'He forgot his phone.'], a: 0 },
              { q: 'How did the smartwatch help?', o: ['It sent his location.', 'It called his father and his friends.', 'It called 999.'], a: 0 },
              { q: 'What is the boy\'s advice?', o: ['Don\'t hike alone.', 'Never go hiking in the mountains.', 'Buy a phone.'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Apps That Save Lives', correct: true,
            text: ['Many apps can help in an emergency. Some apps warn people about storms or floods. First aid apps show you what to do if someone is injured. Other apps let you share your location with your family. Experts say everyone should have at least one emergency app on their phone.'],
            items: [['Some apps warn people about bad weather.', true], ['First aid apps can show you how to help an injured person.', true], ['Experts say emergency apps are not useful.', false, 'they say everyone should have one']] },
          { t: 'write', title: 'Short writing: your opinion', task: 'Is technology good for our safety? Write 4–5 sentences with your opinion and one first conditional sentence.', lines: 5, bank: 'In my opinion, … · I think… · If you…, you will…' }
        ] },
      { n: '15–16', title: 'Blogs and Comments', focus: 'Writing & Representing', fl: 'Summarising', goal: 'write a blog post and a comment, and summarise ideas.',
        vocab: ['avalanche', 'emergency', 'remote', 'rescued', 'warn', 'injured'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: blog words', left: ['blog', 'post', 'comment', 'follower', 'share'],
            right: ['a website where someone writes about their life or ideas', 'one piece of writing on a blog', 'a short reply under a post', 'a person who reads your posts regularly', 'show something to other people online'] },
          { t: 'gap', title: 'Use the words', box: ['emergency', 'remote', 'rescued', 'warn', 'injured'],
            items: [['The blog post was about a cat ___ from a tree.', 'rescued'], ['My comment: "Always ___ your family before you go hiking!"', 'warn'], ['She wrote about her trip to a ___ island.', 'remote'], ['Nobody was ___ in the storm, thank God.', 'injured'], ['Save this ___ number on your phone.', 'emergency']] },
          { t: 'mcq', title: 'Summarising: choose the best summary', text: ['Blog post: "Yesterday my little brother cut his hand. I remembered my first aid lesson. I washed the cut with clean water, put a bandage on it and told my mother. She took him to the clinic. The nurse said I did the right thing!"'],
            qs: [
              { q: 'Which is the best one-sentence summary?', o: ['The writer gave her brother first aid.', 'The writer\'s brother likes the nurse at the clinic.', 'The writer had a first aid lesson last year.'], a: 0 },
              { q: 'Which detail is NOT needed in a summary?', o: ['the nurse\'s words', 'the brother was hurt', 'the writer helped'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: blog comments', text: ['Comment 1 (Huda): Well done! You were very brave. 👏', 'Comment 2 (Omar): Great post. I think every student should learn first aid at school.', 'Comment 3 (Aisha): I agree with Omar. If we learn first aid, we will help our families.'],
            qs: [
              { q: 'Who gives an opinion about schools?', o: ['Omar', 'Huda', 'nobody'], a: 0 },
              { q: 'Which comment uses the first conditional?', o: ['Comment 3', 'Comment 1', 'Comment 2 only'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: blog post and comment', task: 'Write a short blog post (5–6 sentences) about a time technology helped you or your family. Then write a comment on a classmate\'s post.', lines: 8,
            check: ['title', 'what happened', 'how technology helped', 'my opinion', 'a polite comment'] }
        ] }
    ] }
  ]
});
