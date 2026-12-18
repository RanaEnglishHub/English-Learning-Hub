/* Term 2 Activity Booklet · Grade 9 Advanced & 10 General · Chapter 4
   Original activities that follow the CCG lesson order. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 4: A Connected World',
  weeks: [
    /* ---------------- WEEK 6 ---------------- */
    { week: 6, lessons: [
      { n: '21–22', title: 'Getting Involved', focus: 'Listening', fl: 'FL: Asking for and giving advice', goal: 'identify the main points in a conversation about community involvement.',
        vocab: ['volunteer', 'volunteering', 'community', 'community service', 'shelter', 'fundraiser', 'support'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['volunteer', 'community', 'community service', 'shelter', 'fundraiser', 'support'],
            right: ['a person who works without being paid to help others', 'the people who live in one area', 'unpaid work that helps people in your area', 'a safe place for people or animals who need help', 'an event to collect money for a good cause', 'help or encourage someone'] },
          { t: 'gap', title: 'Use the words', box: ['volunteer', 'volunteering', 'community', 'community service', 'shelter', 'fundraiser', 'support'],
            items: [['My sister is a ___ at the animal ___.', 'volunteer / shelter'], ['Our school held a ___ to buy books for the library.', 'fundraiser'], ['___ teaches young people to care for others.', 'Volunteering'], ['Everyone in our ___ helped after the storm.', 'community'], ['Students must do 20 hours of ___.', 'community service'], ['Friends ___ each other in difficult times.', 'support']] },
          { t: 'gap', title: 'Functional language: advice', intro: 'Complete the dialogue.', box: ['Do you think', 'You could', 'should', 'It\'s a good idea to', 'Have you thought about'],
            items: [['Hamda: I want to help my community. ___ I\'m too young?', 'Do you think'], ['Shaikha: Not at all! ___ volunteer at the library.', 'You could'], ['Shaikha: ___ start with just one hour a week.', 'It\'s a good idea to'], ['Shaikha: ___ joining the school\'s green team?', 'Have you thought about'], ['Shaikha: You ___ ask your teacher for ideas too.', 'should']] },
          { t: 'listen', title: 'Listening: the volunteering fair', intro: 'Listen to the conversation and choose the correct answer.',
            script: 'Mariam: Hi Noura, are you going to the volunteering fair on Saturday? Noura: I\'m not sure. I\'ve never volunteered before. What can you do there? Mariam: Lots of things. There\'s a stand for the animal shelter, where you can walk dogs and clean cages. The Red Crescent is collecting food boxes for families, and the beach team is organising a clean-up next month. Noura: The beach clean-up sounds fun. Do I need any experience? Mariam: No, they give you gloves and bags, and you work in groups. I did it last year and met lots of new people. Honestly, it made me feel part of the community. Noura: OK, I\'ll come. What time does it start? Mariam: Ten o\'clock, at the community centre near the park.',
            qs: [
              { q: 'What is the main topic of the conversation?', o: ['ways to volunteer in the community', 'a school trip to the beach', 'adopting a dog from the local animal shelter'], a: 0 },
              { q: 'Why is Noura unsure at first?', o: ['She has never volunteered.', 'She is busy on Saturday.', 'She doesn\'t like animals very much.'], a: 0 },
              { q: 'What does the Red Crescent collect?', o: ['food boxes for families', 'old clothes and shoes', 'money for the animal shelter'], a: 0 },
              { q: 'How did Mariam feel after last year\'s clean-up?', o: ['part of the community', 'tired and bored', 'nervous about meeting people'], a: 0 },
              { q: 'Where is the fair?', o: ['at the community centre', 'at the big school library', 'at the beach'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Young Volunteers in the UAE', correct: true,
            text: ['Every year, thousands of young Emiratis and residents give their time to help others. Through platforms like "Volunteers.ae", teenagers can find opportunities such as reading to children, helping at sports events or planting trees. Many students say that volunteering gave them confidence and new friends. Some universities also look at volunteering experience when students apply.'],
            items: [['Only adults can volunteer in the UAE.', false, 'teenagers can too'], ['Planting trees is one volunteering opportunity.', true], ['Students say volunteering helped them make friends.', true], ['Universities never consider volunteering.', false, 'some universities look at it']] },
          { t: 'write', title: 'Short writing', task: 'Which volunteering activity would you like to do, and why? Write 4–5 sentences.', lines: 5,
            bank: 'I would like to… because… · It would help… · I could also… · This experience would…' }
        ] },
      { n: '23–24', title: 'Describing Locations', focus: 'Speaking', grammar: 'Prepositions of place', fl: 'FL: Describing places', goal: 'describe a community location using descriptive language and prepositions.',
        vocab: ['route', 'corner', 'block', 'area', 'landmark', 'location', 'nearby', 'intersection'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['route', 'corner', 'block', 'landmark', 'location', 'nearby', 'intersection'],
            right: ['the way you go from one place to another', 'the point where two streets meet at an angle', 'a group of buildings between streets', 'a famous building or place that helps you know where you are', 'the place where something is', 'not far away', 'a place where roads cross'] },
          { t: 'gap', title: 'Use the words', box: ['route', 'corner', 'block', 'area', 'landmark', 'location', 'nearby', 'intersection'],
            items: [['The mosque is a well-known ___ in our town.', 'landmark'], ['There\'s a pharmacy ___, just two minutes away.', 'nearby'], ['Turn left at the next ___.', 'intersection'], ['The café is on the ___ of Al Wahda Street.', 'corner'], ['This is the fastest ___ to school.', 'route'], ['The new park is in a quiet residential ___.', 'area'], ['Walk one ___ and you\'ll see the bank.', 'block'], ['Send me the ___ of the restaurant on the map.', 'location']] },
          { t: 'gap', title: 'Grammar: prepositions of place', box: ['next to', 'opposite', 'between', 'behind', 'in front of', 'on the corner of'],
            items: [['The library is ___ the school and the park.', 'between'], ['The bus stop is ___ the mall, so you can see it from the entrance.', 'in front of'], ['The clinic is ___ the pharmacy; they share a wall.', 'next to'], ['The car park is ___ the building, at the back.', 'behind'], ['The bakery is ___ the bank, across the street.', 'opposite'], ['The shop is ___ Main Street and Park Road.', 'on the corner of']] },
          { t: 'mcq', title: 'Extra reading: My Favourite Place',
            text: ['My favourite place in my community is the Corniche. It is a long path next to the sea, between the beach and the city towers. In the evening, families walk there, children ride bikes, and there are small cafés on the corners. Opposite the main beach there is a big park with palm trees. It is my favourite because it is calm, beautiful and full of life at the same time.'],
            qs: [
              { q: 'Where is the Corniche?', o: ['next to the sea', 'behind the towers', 'inside the park'], a: 0 },
              { q: 'What is opposite the main beach?', o: ['a big park', 'a small café', 'a bike shop'], a: 0 },
              { q: 'Which words does the writer use to describe the place?', o: ['calm, beautiful and full of life', 'busy, noisy and crowded', 'modern, expensive and very new to visit'], a: 0 }
            ] },
          { t: 'speak', title: 'Speaking: describe a place in your community', intro: 'Prepare notes, then describe the place to a partner for 1 minute. Your partner guesses or draws it.',
            cards: [['Where is it?', 'Use 2–3 prepositions of place.'], ['What does it look like?', 'Use 3 adjectives.'], ['What do people do there?', 'Give 2 examples.'], ['Why do you like it?', 'Give one reason.']],
            bank: 'It\'s located… · It\'s next to / opposite… · You can see… · It\'s a great place to…' },
          { t: 'write', title: 'Short writing', task: 'Write 5 sentences describing a place in your community. Use at least 3 prepositions of place.', lines: 5 }
        ] }
    ] },
    /* ---------------- WEEK 7 ---------------- */
    { week: 7, lessons: [
      { n: '25–26', title: 'Virtual Communities', focus: 'Reading & Viewing', goal: 'identify the overall meaning and main ideas of an informational article.',
        vocab: ['virtual community', 'real-life', 'connect', 'interact', 'resources', 'responsibilities', 'geographical', 'risk'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['virtual community', 'real-life', 'connect', 'interact', 'resources', 'responsibilities', 'geographical', 'risk'],
            right: ['a group of people who meet and share online', 'happening in the physical world, not online', 'join or link people together', 'talk and do things with others', 'useful things like information, tools or money', 'things you must do because it is your duty', 'related to places and distances on Earth', 'the chance that something bad may happen'] },
          { t: 'gap', title: 'Use the words', box: ['virtual community', 'real-life', 'connect', 'interact', 'resources', 'responsibilities', 'geographical', 'risk'],
            items: [['Online games let players ___ with people around the world.', 'interact'], ['Our class has a ___ for sharing study tips.', 'virtual community'], ['Sharing your address online is a big ___.', 'risk'], ['Social media helps us ___ with old friends.', 'connect'], ['Members of a group have ___, like being respectful.', 'responsibilities'], ['The website has free ___ for learning English.', 'resources'], ['Online friends are not limited by ___ distance.', 'geographical'], ['Nothing replaces ___ friendships.', 'real-life']] },
          { t: 'mcq', title: 'Reading: what is a virtual community?', text: [
            'A virtual community is a group of people who share an interest and communicate online. Members may never meet in real life, but they can still support each other, exchange ideas and share resources.',
            'There are many types. Students join study groups to prepare for exams, gamers form teams, and people with rare illnesses find others who understand them. Because there are no geographical limits, a girl in Fujairah can learn calligraphy from an artist in Cairo.',
            'However, virtual communities also bring risks. Not everyone online is honest, and arguments can spread quickly. Members have responsibilities: they should be respectful, protect their personal information and report harmful behaviour.'],
            qs: [
              { q: 'What is the overall meaning of the article?', o: ['Online communities have benefits and risks.', 'Online communities are better than real ones.', 'Teenagers should avoid all online groups.'], a: 0 },
              { q: 'Why does the writer mention Fujairah and Cairo?', o: ['to show there are no distance limits', 'to compare two calligraphy schools', 'to describe popular tourist places in the region'], a: 0 },
              { q: 'What is the main idea of paragraph 3?', o: ['Members must act responsibly online.', 'Arguments online are always very serious ones.', 'Personal information is never safe.'], a: 0 },
              { q: 'Which is NOT mentioned as a type of virtual community?', o: ['a cooking club', 'a study group for exams', 'a gaming team'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: The Calligraphy Group',
            text: ['Latifa, 15, started learning Arabic calligraphy online during the summer. "I joined a group with 300 members from twelve countries," she says. "Every week our teacher posts a video, and we upload photos of our work. The other members give kind feedback." Latifa says the group has rules: no personal photos, no rude comments, and always credit other people\'s work. Now she wants to start a club at her school.'],
            qs: [
              { q: 'What does Latifa do in the group?', o: ['shares photos of her calligraphy', 'teaches calligraphy to adults', 'sells her own artwork online to buyers'], a: 0 },
              { q: 'Which rule does the group have?', o: ['Always credit other people\'s work.', 'Post a personal photo every week.', 'Only members from the UAE can join.'], a: 0 },
              { q: 'What can we infer about Latifa?', o: ['The online group motivated her.', 'She prefers learning alone at home now.', 'She will leave the group soon.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing', task: 'Describe a virtual community you know or would like to join. Write 4–5 sentences: what it is, what members do, and one rule it should have.', lines: 5 }
        ] },
      { n: '27–28', title: 'Virtual Communities', focus: 'Writing & Representing', grammar: 'Modals (present)', fl: 'FL: Expressing opinion · summarising', goal: 'write an opinion paragraph with reasons and examples.',
        vocab: ['virtual community', 'online community', 'connect', 'interact', 'communication', 'support', 'respect', 'responsibility'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: word families', left: ['communicate', 'respect', 'responsible', 'support', 'interact', 'connect'],
            right: ['communication', 'respectful', 'responsibility', 'supportive', 'interaction', 'connection'] },
          { t: 'gap', title: 'Use the words', intro: 'Complete with the correct form of the word in brackets.', items: [
            ['Good ___ (communicate) is important in any group.', 'communication'], ['Be ___ (respect) to other members.', 'respectful'], ['Online safety is everyone\'s ___ (responsible).', 'responsibility'], ['My online study group is very ___ (support).', 'supportive'], ['Face-to-face ___ (interact) builds trust.', 'interaction'], ['A slow internet ___ (connect) can be frustrating.', 'connection']] },
          { t: 'gap', title: 'Grammar: modals (present)', box: ['can', 'can\'t', 'should', 'must', 'might', 'could'],
            items: [['Online groups ___ help students learn from each other.', 'can'], ['You ___ share your password with anyone. It\'s not allowed.', 'mustn\'t / can\'t'], ['Members ___ always be respectful.', 'should / must'], ['Some people online ___ not be who they say they are.', 'might'], ['If you see bullying, you ___ report it.', 'should'], ['You ___ join a reading group to improve your English.', 'could']] },
          { t: 'mcq', title: 'Extra reading: a model opinion paragraph',
            text: ['In my opinion, virtual communities can be very helpful for teenagers. Firstly, they allow students to connect with people who share their interests, even if they live far away. For example, my cousin improved her English by joining an online book club. Secondly, they can offer support when someone feels alone. However, members should protect their personal information and must always be respectful. Overall, I believe that online communities are positive if we use them responsibly.'],
            qs: [
              { q: 'What is the writer\'s opinion?', o: ['Virtual communities can help teenagers.', 'Teenagers should leave all their online groups.', 'Online groups are only for adults.'], a: 0 },
              { q: 'What example supports the first reason?', o: ['a cousin in an online book club', 'a friend who was bullied online', 'a teacher who uses social media in class'], a: 0 },
              { q: 'Why does the writer use "However"?', o: ['to add a warning', 'to give an example', 'to end the paragraph'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your opinion paragraph', task: 'Write a paragraph (80–100 words): "Are virtual communities good for teenagers?" Give two reasons and an example. Use at least two modals.', lines: 8,
            plan: ['Opinion', 'Reason 1 + example', 'Reason 2', 'Warning (However…)', 'Concluding sentence'],
            check: ['clear opinion', 'two reasons', 'one example', 'two modals', 'linkers'] }
        ] }
    ] },
    /* ---------------- WEEK 8 ---------------- */
    { week: 8, lessons: [
      { n: '29–30', title: 'Asking for and Giving Directions', focus: 'Listening', fl: 'FL: Asking for and giving directions', goal: 'identify routes, destinations and location details when I listen.',
        tip: 'Word stress: in directions, the important words are stressed: "Turn LEFT at the BANK."',
        vocab: ['across', 'corner', 'turn', 'block', 'route', 'destination', 'intersection', 'building'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['across', 'turn', 'destination', 'go straight', 'take the second right', 'building'],
            right: ['on the other side of', 'change direction', 'the place you are going to', 'continue without turning', 'turn right at the second street', 'a structure with walls and a roof'] },
          { t: 'gap', title: 'Use the words', box: ['across', 'corner', 'turn', 'block', 'route', 'destination', 'intersection', 'building'],
            items: [['Walk two ___ and you\'ll see the hospital.', 'blocks'], ['The museum is ___ from the park.', 'across'], ['___ right at the traffic lights.', 'Turn'], ['Our ___ is the tall glass ___ on the left.', 'destination / building'], ['Stop at the ___ and wait for the green light.', 'intersection'], ['The shop is on the ___ of the street.', 'corner'], ['The map shows the quickest ___.', 'route']] },
          { t: 'order', title: 'Functional language: order the conversation', items: ['Excuse me, could you tell me how to get to the library?', 'Sure. Go straight along this street for two blocks.', 'Two blocks, OK. And then?', 'Turn left at the intersection. The library is on your right, opposite the bank.', 'Is it far?', 'No, it\'s only a five-minute walk.', 'Thank you so much!'] },
          { t: 'listen', title: 'Listening: finding the way', intro: 'Listen and choose the correct answer.',
            script: 'Excuse me, how do I get to the science museum? Of course. You\'re on King Street now. Go straight until you reach the intersection with the traffic lights. Turn right there, onto Garden Road. Walk one block, past the post office. The museum is the big white building on the corner, across from the hotel. It takes about ten minutes on foot. If you get lost, look for the tall clock tower; the museum is right next to it.',
            qs: [
              { q: 'Where does the person want to go?', o: ['the science museum', 'the post office', 'the hotel opposite the museum'], a: 0 },
              { q: 'What should they do at the traffic lights?', o: ['turn right', 'turn left', 'go straight'], a: 0 },
              { q: 'What is across from the museum?', o: ['a hotel', 'a big bank', 'a park'], a: 0 },
              { q: 'How long is the walk?', o: ['about ten minutes', 'about five minutes', 'about half an hour'], a: 0 },
              { q: 'Which landmark is next to the museum?', o: ['a clock tower', 'a large fountain', 'a mosque'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: an invitation with directions',
            text: ['Hi Reem! The party is at my new house on Saturday at 5. From the school, take the second left onto Al Nahda Street. Go straight past the supermarket until you reach the roundabout. Take the first exit. My house is the third one on the right, with a green door, opposite the small park. Call me if you get lost! – Fatma'],
            qs: [
              { q: 'Where does the route start?', o: ['at the school', 'at the supermarket', 'at the park'], a: 0 },
              { q: 'What should Reem do at the roundabout?', o: ['take the first exit', 'take the second exit', 'turn back'], a: 0 },
              { q: 'How can Reem recognise the house?', o: ['green door, opposite a park', 'blue door, next to a shop', 'a big gate near the school building'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: give directions', task: 'Write directions (5–6 sentences) from your school to a place nearby. Use direction phrases and one landmark.', lines: 6,
            bank: 'Go straight… · Turn left/right at… · Take the second… · It\'s on your left… · opposite / next to…' }
        ] },
      { n: '31–32', title: 'Who Can Help?', focus: 'Speaking', grammar: 'Modals (present)', fl: 'FL: Asking for and giving advice', goal: 'present and compare who to ask for help in different situations.',
        vocab: ['best friend', 'parent', 'classmate', 'neighbour', 'doctor', 'police officer', 'social worker', 'counsellor'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: who helps?', intro: 'Match each person with how they can help.', left: ['doctor', 'police officer', 'social worker', 'counsellor', 'neighbour', 'classmate'],
            right: ['checks your health and gives medicine', 'keeps people safe and enforces the law', 'helps families with difficult situations', 'listens and helps you deal with worries', 'someone who lives next to you', 'someone in your class who can help with homework'] },
          { t: 'gap', title: 'Use the words', box: ['best friend', 'parent', 'classmate', 'neighbour', 'doctor', 'police officer', 'social worker', 'counsellor'],
            items: [['If you feel stressed about exams, you can talk to the school ___.', 'counsellor'], ['If you have a high fever, see a ___.', 'doctor'], ['If you find a lost child, tell a ___.', 'police officer'], ['My ___ always listens when I have a problem.', 'best friend'], ['A ___ can explain the homework if you missed a lesson.', 'classmate'], ['Our ___ watered our plants while we travelled.', 'neighbour'], ['A ___ is usually the first person a child asks for help.', 'parent'], ['A ___ can help a family find support.', 'social worker']] },
          { t: 'gap', title: 'Grammar: modals for advice and possibility', box: ['should', 'could', 'can', 'must', 'might'],
            items: [['If you feel sick at school, you ___ go to the nurse.', 'should'], ['You ___ ask your neighbour to help you carry the boxes.', 'could'], ['In an emergency, you ___ call 999.', 'must'], ['A classmate ___ know the answer to the homework.', 'might'], ['The counsellor ___ help you organise your study time.', 'can']] },
          { t: 'mcq', title: 'Extra reading: survey results',
            text: ['Class 9A asked 25 students: "Who do you ask for help first?" For a school problem, 12 students said a classmate and 8 said a teacher. For a personal worry, 15 chose a parent, 6 a best friend and 4 the school counsellor. For a health problem, almost everyone (22) said a parent or a doctor.'],
            qs: [
              { q: 'Who do most students ask first about a school problem?', o: ['a classmate', 'a teacher', 'a parent at home'], a: 0 },
              { q: 'How many students would ask the counsellor about a worry?', o: ['four', 'six', 'fifteen'], a: 0 },
              { q: 'Which conclusion is correct?', o: ['Parents are trusted with personal and health problems.', 'Students never ask teachers for help with school.', 'Best friends are the first choice for every single type of problem.'], a: 0 }
            ] },
          { t: 'speak', title: 'Speaking: who can help?', intro: 'Ask 5 classmates. Note their answers, then present and compare the results.',
            cards: [['Situation 1', 'You don\'t understand your maths homework.'], ['Situation 2', 'You feel worried and can\'t sleep.'], ['Situation 3', 'You see a car accident.'], ['Situation 4', 'An elderly neighbour needs shopping.']],
            bank: 'Most of my classmates would ask… · Only a few… · Compared to…, … · You should… because…', notes: 4 },
          { t: 'write', title: 'Short writing', task: 'Choose two situations from the cards. Write 4–5 sentences saying who should help and why.', lines: 5 }
        ] }
    ] },
    /* ---------------- WEEK 9 ---------------- */
    { week: 9, lessons: [
      { n: '33–34', title: 'Do Real-life and Virtual Communities Connect?', focus: 'Reading & Viewing', fl: 'FL: Comparing and contrasting', goal: 'identify main points, make predictions and draw inferences.',
        vocab: ['community', 'connection', 'interact', 'participate', 'network', 'opportunity', 'compare', 'experience'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['connection', 'participate', 'network', 'opportunity', 'compare', 'experience'],
            right: ['a relationship or link between people', 'take part in an activity', 'a group of connected people or computers', 'a chance to do something', 'look at how things are similar or different', 'knowledge you get from doing something'] },
          { t: 'gap', title: 'Use the words', box: ['community', 'connection', 'interact', 'participate', 'network', 'opportunity', 'compare', 'experience'],
            items: [['Volunteering is a great ___ to meet people.', 'opportunity'], ['I ___ in the school debate every year.', 'participate'], ['Let\'s ___ online and real-life friendships.', 'compare'], ['My grandmother has a strong ___ with her neighbours.', 'connection'], ['Camping was an amazing ___.', 'experience'], ['LinkedIn is a professional ___.', 'network'], ['Our ___ organised a cleaning day.', 'community'], ['Students ___ more in small groups.', 'interact']] },
          { t: 'gap', title: 'Functional language: comparing and contrasting', box: ['Both', 'whereas', 'In contrast', 'Similarly', 'unlike'],
            items: [['___ online and real-life communities offer support.', 'Both'], ['Online friends can be far away, ___ neighbours live nearby.', 'whereas'], ['Real-life groups meet face to face. ___, online groups meet through screens.', 'In contrast'], ['Online groups share resources. ___, local clubs share tools and skills.', 'Similarly'], ['___ online chats, real meetings include body language.', 'Unlike']] },
          { t: 'mcq', title: 'Reading: a blog post', text: [
            'Can online friends become real friends? I used to think the answer was no. Then, last year, I joined an online group for young photographers in the UAE. We shared photos, gave each other tips and slowly started chatting about other things.',
            'In March, the group organised a photo walk in Dubai\'s old town. I was nervous, but when I met everyone, it felt like seeing old friends. Now we meet every month, and we have even started volunteering together to take photos for a charity.',
            'I still believe real-life friendships are special, but my experience showed me that virtual and real communities can connect. The secret is to stay safe: meet in public places and always tell your parents.'],
            qs: [
              { q: 'What did the writer think at first?', o: ['Online friends couldn\'t be real friends.', 'Online friends were better than real ones.', 'Photography was a boring hobby.'], a: 0 },
              { q: 'How did the writer feel at the photo walk?', o: ['nervous at first, then comfortable', 'excited at first, then disappointed', 'calm and bored the whole time'], a: 0 },
              { q: 'What can we infer from "we have even started volunteering together"?', o: ['The friendship has grown stronger.', 'The group has stopped taking photos.', 'The writer joined the group for money.'], a: 0 },
              { q: 'What is the writer\'s main point?', o: ['Online and real communities can connect.', 'Teenagers should only meet friends online.', 'Charities need more young photographers.'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: The Community Garden', correct: true,
            text: ['In one neighbourhood in Sharjah, residents created a WhatsApp group to share news. Soon, someone suggested building a small garden on an empty piece of land. Through the group, they organised weekend meetings, shared tools and divided tasks. Today, the garden grows tomatoes, mint and flowers, and neighbours who never spoke before now meet every Friday.'],
            items: [['The garden started as an idea in an online group.', true], ['The land was already a garden before.', false, 'it was empty land'], ['Neighbours shared tools.', true], ['The neighbours still don\'t talk to each other.', false, 'they meet every Friday']] },
          { t: 'write', title: 'Short writing: compare', task: 'Compare online and real-life communities in 5–6 sentences. Use both, whereas and in contrast.', lines: 6 }
        ] },
      { n: '35–36', title: 'Do Real-life and Virtual Communities Connect?', focus: 'Writing & Representing', grammar: 'Past continuous', fl: 'FL: Describing past experiences and events', goal: 'summarise key ideas and recount a past experience.',
        vocab: ['community', 'experience', 'participate', 'interact', 'connection', 'support', 'belong', 'respect'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['belong', 'respect', 'support', 'participate', 'experience', 'connection'],
            right: ['feel that you are part of a group', 'show that you value someone', 'help someone, especially when it\'s hard', 'join in an activity', 'something that happens to you', 'a link between people'] },
          { t: 'gap', title: 'Use the words', box: ['belong', 'respect', 'support', 'participate', 'experience', 'connection', 'interact', 'community'],
            items: [['After joining the club, I finally felt that I ___.', 'belonged'], ['We should ___ people from all cultures.', 'respect'], ['My teammates gave me a lot of ___.', 'support'], ['Everyone can ___ in the National Day celebration.', 'participate'], ['Helping at the shelter was an unforgettable ___.', 'experience'], ['There is a strong ___ between the two schools.', 'connection'], ['Children ___ more when they play outside.', 'interact'], ['The whole ___ came to the event.', 'community']] },
          { t: 'gap', title: 'Grammar: past continuous (when / while)', intro: 'Write the verb in the past simple or past continuous.', items: [
            ['I ___ (walk) to school when I saw an accident.', 'was walking'], ['While we ___ (clean) the beach, a reporter arrived.', 'were cleaning'], ['She ___ (call) me while I was having dinner.', 'called'], ['They ___ (play) football when it started to rain.', 'were playing'], ['What ___ you ___ (do) at 8 pm yesterday?', 'were … doing'], ['While my mum was cooking, my brother ___ (set) the table.', 'was setting']] },
          { t: 'mcq', title: 'Extra reading: a recount',
            text: ['Last winter, our school organised a visit to an elderly care home. While we were preparing gifts in the morning, I felt shy and worried. When we arrived, an old woman was sitting alone by the window. I sat next to her, and she started telling me stories about her childhood in Ras Al Khaimah. While she was talking, she held my hand and smiled. When it was time to leave, she said, "Come back soon." That day, I learned that a small visit can make someone feel they belong.'],
            qs: [
              { q: 'How did the writer feel in the morning?', o: ['shy and worried', 'excited and proud', 'tired and bored'], a: 0 },
              { q: 'What was the old woman doing when they arrived?', o: ['sitting alone by the window', 'cooking lunch with her old friends', 'watching TV in her room'], a: 0 },
              { q: 'What lesson did the writer learn?', o: ['Small visits can help people feel they belong.', 'Elderly people prefer to stay alone.', 'Care homes need many more volunteers to cook meals.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: summarise', task: 'Summarise the recount above in 3–4 sentences.', lines: 4,
            model: 'The writer visited an elderly care home with her school. She felt shy at first, but she sat with an old woman who told her stories about her childhood. The woman was happy and asked her to come back. The writer learned that small visits help people feel they belong.' },
          { t: 'write', title: 'Short writing: your experience', task: 'Write about a time you helped someone or took part in a community event (80–100 words). Use the past continuous at least twice.', lines: 8,
            plan: ['When and where?', 'What were you doing?', 'What happened?', 'How did you feel? What did you learn?'],
            check: ['past simple', 'past continuous ×2', 'when / while', 'feelings', 'lesson learned'] }
        ] }
    ] }
  ]
});
