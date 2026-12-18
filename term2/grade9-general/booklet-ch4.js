/* Term 2 Activity Booklet · Grade 9 General · Chapter 4: Get Well Soon!
   Original activities that follow the CCG lesson order. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 4: Get Well Soon!',
  weeks: [
    { week: 5, lessons: [
      { n: '17–18', title: 'Where Does It Hurt?', focus: 'Listening', goal: 'understand a conversation at a health clinic.',
        vocab: ['health clinic', 'awful', 'fever', 'cough', 'symptoms', 'flu', 'appointment', 'insurance'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['health clinic', 'awful', 'fever', 'cough', 'symptoms', 'flu', 'appointment', 'insurance'],
            right: ['a place where you see a doctor or nurse', 'very bad', 'a high body temperature', 'pushing air out of your throat with a noise', 'signs that you are ill', 'an illness like a bad cold with fever', 'a fixed time to see someone, e.g. a doctor', 'a plan that pays for your medical costs'] },
          { t: 'gap', title: 'Use the words', box: ['health clinic', 'awful', 'fever', 'cough', 'symptoms', 'flu', 'appointment', 'insurance'],
            items: [['I have a doctor\'s ___ at 4 o\'clock.', 'appointment'], ['My temperature is 39°C. I have a ___.', 'fever'], ['Headache and a sore throat are ___ of a cold.', 'symptoms'], ['I feel ___ today. I can\'t get out of bed.', 'awful'], ['Show your ___ card at reception.', 'insurance'], ['My dry ___ keeps me awake at night.', 'cough'], ['Many students are absent because of the ___.', 'flu'], ['The ___ is next to the pharmacy.', 'health clinic']] },
          { t: 'gap', title: 'Functional language: at the clinic', box: ['What\'s the matter', 'Where does it hurt', 'How long', 'I\'ve got', 'I feel'],
            items: [['Doctor: ___? — Patient: I\'m not well.', 'What\'s the matter'], ['Patient: ___ a terrible headache.', 'I\'ve got'], ['Doctor: ___? — Patient: Here, in my back.', 'Where does it hurt'], ['Doctor: ___ have you had this cough? — Patient: Three days.', 'How long'], ['Patient: ___ tired and dizzy.', 'I feel']] },
          { t: 'listen', title: 'Listening: at the health clinic', intro: 'Listen to the conversation and answer.',
            script: 'Receptionist: Good morning. Do you have an appointment? Mother: Yes, at nine thirty, for my daughter, Alia. Receptionist: Can I see your insurance card, please? Thank you. Please wait. Doctor: Hello, Alia. What\'s the matter? Alia: I feel awful. I\'ve got a fever and a bad cough. Doctor: How long have you had these symptoms? Alia: Since Monday, so three days. Doctor: Let me check. I think it\'s the flu. You need to rest, drink lots of fluids and stay at home for two days.',
            qs: [
              { q: 'What time is the appointment?', o: ['9:30', '9:00 in the morning', '10'], a: 0 },
              { q: 'What does the receptionist ask for?', o: ['the insurance card', 'Alia\'s school report card', 'money'], a: 0 },
              { q: 'What symptoms does Alia have?', o: ['fever and cough', 'a backache and a sore arm', 'a toothache'], a: 0 },
              { q: 'How long should Alia stay at home?', o: ['two days', 'a whole week with her mother', 'a day'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Flu or cold?', correct: true,
            text: ['A cold and the flu have similar symptoms, but the flu is usually worse. With a cold, you may have a runny nose, a cough and a sore throat. With the flu, you often have a high fever, body aches and you feel very tired. Both are caused by viruses, so antibiotics don\'t help. Rest, fluids and time are the best medicine.'],
            items: [['The flu is usually worse than a cold.', true], ['A high fever is common with a cold.', false, 'it is common with the flu'], ['Antibiotics help with colds and flu.', false, 'they don\'t help']] },
          { t: 'write', title: 'Short writing', task: 'Write a short dialogue (5–6 lines) between a doctor and a patient.', lines: 6, bank: 'What\'s the matter? · I\'ve got… · How long…? · You should…' }
        ] },
      { n: '19–20', title: 'Health Habits', focus: 'Speaking', grammar: 'Modals (present): should, must, can', fl: 'FL.24 Asking for and giving advice', goal: 'ask for and give advice about health.',
        vocab: ['sore', 'sprained', 'cough', 'catch a cold', 'middle-aged', 'backache'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['sore', 'sprained', 'catch a cold', 'middle-aged', 'backache'],
            right: ['painful (throat, eyes, muscles)', 'hurt by twisting (ankle, wrist)', 'become ill with a cold', 'about 45 to 60 years old', 'pain in your back'] },
          { t: 'gap', title: 'Use the words', box: ['sore', 'sprained', 'cough', 'catch a cold', 'middle-aged', 'backache'],
            items: [['I ___ my ankle playing basketball.', 'sprained'], ['Wear a jacket or you\'ll ___.', 'catch a cold'], ['I have a ___ throat; it hurts when I eat.', 'sore'], ['Carrying a heavy bag can give you a ___.', 'backache'], ['My uncle is ___; he is fifty.', 'middle-aged'], ['Cover your mouth when you ___.', 'cough']] },
          { t: 'gap', title: 'Grammar: modals for advice', box: ['should', 'shouldn\'t', 'must', 'can'],
            items: [['You ___ drink more water.', 'should'], ['You ___ eat sweets every day.', 'shouldn\'t'], ['You ___ take this medicine three times a day.', 'must'], ['You ___ put ice on your sprained ankle.', 'can / should'], ['Students ___ wear a helmet when they ride a bike.', 'must']] },
          { t: 'speak', title: 'Role-play: asking for advice', cards: [['Student A', 'You have a backache from your school bag. Ask for advice.'], ['Student B', 'Give two pieces of advice.'], ['Student A', 'You can\'t sleep at night. Ask for advice.'], ['Student B', 'Give two pieces of advice using should / shouldn\'t.']],
            bank: 'What should I do? · Can you give me some advice? · You should… · You shouldn\'t… · Why don\'t you…?' },
          { t: 'mcq', title: 'Extra reading: Healthy habits poster',
            text: ['5 HEALTHY HABITS ★ Sleep 8–10 hours every night. ★ Eat breakfast every morning. ★ Drink 6–8 glasses of water a day. ★ Move for 60 minutes a day: walk, swim or play. ★ Wash your hands before you eat.'],
            qs: [
              { q: 'How much sleep does the poster recommend?', o: ['8–10 hours', '5–6 hours every night', '12 hours'], a: 0 },
              { q: 'How long should you move every day?', o: ['60 minutes', 'ten minutes after school', '3 hours'], a: 0 },
              { q: 'When should you wash your hands?', o: ['before you eat', 'only after sport', 'at night'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing', task: 'Write 4 pieces of advice for a friend who feels tired all the time. Use should, shouldn\'t and must.', lines: 4 }
        ] }
    ] },
    { week: 6, lessons: [
      { n: '21–22', title: 'Healthy Body, Healthy Mind', focus: 'Reading & Viewing', goal: 'find main ideas and details in an article about health.',
        vocab: ['balanced diet', 'blood pressure', 'couch potato', 'junk food'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['balanced diet', 'blood pressure', 'couch potato', 'junk food', 'stress'],
            right: ['healthy food from all the food groups', 'the force of blood moving in your body', 'a person who watches TV a lot and doesn\'t exercise', 'unhealthy food like chips and burgers', 'a feeling of worry and pressure'] },
          { t: 'gap', title: 'Use the words', box: ['balanced diet', 'blood pressure', 'couch potato', 'junk food', 'stress'],
            items: [['Too much salt can raise your ___.', 'blood pressure'], ['My brother is a ___; he plays video games all day.', 'couch potato'], ['Exams can cause ___.', 'stress'], ['Fruit, vegetables and protein are part of a ___.', 'balanced diet'], ['Try not to eat ___ every day.', 'junk food']] },
          { t: 'gap', title: 'Grammar review: modals', intro: 'Choose should, shouldn\'t or can.', items: [
            ['If you feel stressed, you ___ talk to someone.', 'should'], ['You ___ stay up late before an exam.', 'shouldn\'t'], ['Walking ___ help you feel calmer.', 'can'], ['Couch potatoes ___ move more.', 'should']] },
          { t: 'mcq', title: 'Reading: Your Body and Your Mind', text: [
            'Did you know that a healthy body helps your mind too? When you exercise, your brain releases chemicals that make you feel happy. Exercise also helps you sleep better and reduces stress.',
            'Food matters too. A balanced diet with fruit, vegetables, fish and nuts gives your brain energy. On the other hand, too much junk food can make you feel tired and sad. Being a couch potato can also raise your blood pressure.',
            'So, if you want a happy mind, look after your body!'],
            qs: [
              { q: 'What is the main idea of the text?', o: ['A healthy body helps a healthy mind.', 'Junk food is only bad for your teeth.', 'Fish is the best food in the world.'], a: 0 },
              { q: 'What happens when you exercise?', o: ['You feel happier.', 'Your blood pressure goes up a lot.', 'You feel tired.'], a: 0 },
              { q: 'What can too much junk food do?', o: ['make you tired and sad', 'help you sleep much better at night', 'give energy'], a: 0 },
              { q: 'Who is the text written for?', o: ['young readers', 'doctors working in hospitals', 'chefs'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Hessa\'s new routine', correct: true,
            text: ['Hessa used to be a couch potato. She watched TV for four hours every evening and ate chips. She always felt tired. Last month, she started walking with her mother after dinner. She also eats fruit instead of chips. Now she sleeps better and feels happier at school.'],
            items: [['Hessa watched TV for four hours every evening.', true], ['She walks with her friends before school.', false, 'with her mother after dinner'], ['She feels happier now.', true]] },
          { t: 'write', title: 'Short writing', task: 'Write 4–5 sentences about how you look after your body and your mind.', lines: 5 }
        ] },
      { n: '23–24', title: 'Are You Healthy?', focus: 'Writing & Representing', grammar: 'Modals (present)', fl: 'FL.24 Asking for and giving advice', goal: 'write a short health advice text.',
        vocab: ['balanced diet', 'blood pressure', 'couch potato', 'junk food'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: healthy or unhealthy?', intro: 'Match each habit with a healthier one.', left: ['drinking fizzy drinks', 'eating chips', 'sleeping at 1 a.m.', 'sitting all day', 'skipping breakfast'],
            right: ['drinking water', 'eating nuts or fruit', 'sleeping at 9 or 10 p.m.', 'walking for 30 minutes', 'eating oats or eggs in the morning'] },
          { t: 'gap', title: 'Use the words', box: ['balanced diet', 'couch potato', 'junk food', 'blood pressure'],
            items: [['Don\'t be a ___! Go outside and play.', 'couch potato'], ['The nurse checked my ___.', 'blood pressure'], ['___ is tasty, but it isn\'t healthy.', 'Junk food'], ['A ___ gives you energy for the whole day.', 'balanced diet']] },
          { t: 'transform', title: 'Grammar: give advice', intro: 'Rewrite the sentences using the modal in brackets.', items: [
            ['It\'s a good idea to sleep early. (should)', 'You should sleep early.'], ['It\'s not a good idea to eat junk food. (shouldn\'t)', 'You shouldn\'t eat junk food.'], ['It is necessary to wear a seatbelt. (must)', 'You must wear a seatbelt.'], ['It is possible to walk to school. (can)', 'You can walk to school.']] },
          { t: 'mcq', title: 'Extra reading: a health quiz', intro: 'Read the quiz answers of Fatima.',
            text: ['1. How many hours do you sleep? — 6 hours. 2. Do you eat breakfast? — No, never. 3. How much water do you drink? — 2 glasses a day. 4. How often do you exercise? — Twice a week.'],
            qs: [
              { q: 'What advice should Fatima get first about breakfast?', o: ['She should eat breakfast every day.', 'She should eat a big dinner at night.', 'She should skip lunch too.'], a: 0 },
              { q: 'What about her water?', o: ['She should drink more.', 'She drinks too much water every day.', 'It is perfect.'], a: 0 },
              { q: 'What about her sleep?', o: ['She needs more sleep.', 'She sleeps more than enough every night.', 'It is fine.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: advice for Fatima', task: 'Write a short paragraph (60–80 words) giving Fatima advice. Use should, shouldn\'t, must and can.', lines: 7,
            check: ['4 pieces of advice', 'modals', 'linkers: First, Also, Finally'] }
        ] }
    ] },
    { week: 7, lessons: [
      { n: '25–26', title: 'Doctor\'s Orders', focus: 'Listening', goal: 'understand a doctor\'s instructions.',
        vocab: ['pharmacy', 'fever', 'flu', 'fluids', 'medicine', 'prescription', 'ache', 'cough', 'sneeze'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['pharmacy', 'fluids', 'medicine', 'prescription', 'ache', 'sneeze'],
            right: ['a shop where you buy medicine', 'water, juice and other drinks', 'something you take to get better', 'a doctor\'s note for medicine', 'a pain that continues', 'air coming suddenly out of your nose: "Achoo!"'] },
          { t: 'gap', title: 'Use the words', box: ['pharmacy', 'fever', 'flu', 'fluids', 'medicine', 'prescription', 'ache', 'sneeze'],
            items: [['Take this ___ to the ___ to get your ___.', 'prescription / pharmacy / medicine'], ['Drink lots of ___ when you have a ___.', 'fluids / fever'], ['Dust makes me ___.', 'sneeze'], ['I have an ___ in my legs after running.', 'ache'], ['The ___ is common in winter.', 'flu']] },
          { t: 'gap', title: 'Functional language: instructions', box: ['Take', 'Don\'t', 'Drink', 'Come back', 'Stay'],
            items: [['___ one tablet after breakfast.', 'Take'], ['___ plenty of water.', 'Drink'], ['___ at home for two days.', 'Stay'], ['___ go to school with a fever.', 'Don\'t'], ['___ if you don\'t feel better.', 'Come back']] },
          { t: 'listen', title: 'Listening: the doctor\'s instructions', intro: 'Listen and answer.',
            script: 'OK, Rashid, you have the flu. Here is your prescription. Take it to the pharmacy downstairs. Take one tablet three times a day, after meals. Don\'t take it on an empty stomach. Drink lots of fluids, like water and soup, and stay in bed for two days. If you sneeze or cough, use a tissue and wash your hands. If your fever doesn\'t go down in three days, come back and see me.',
            qs: [
              { q: 'What illness does Rashid have?', o: ['the flu', 'a sprained ankle from sport', 'a cold'], a: 0 },
              { q: 'How many times a day should he take the tablet?', o: ['three times', 'once, before he goes to bed', 'four times'], a: 0 },
              { q: 'When should he take it?', o: ['after meals', 'before breakfast on an empty stomach', 'at night'], a: 0 },
              { q: 'When should he come back?', o: ['if the fever stays', 'next week for a quick check-up', 'tomorrow'], a: 0 }
            ] },
          { t: 'order', title: 'Extra reading: order the visit', intro: 'Put the events in order.', items: ['Rashid felt awful and had a fever.', 'His father made an appointment at the clinic.', 'The doctor checked him and wrote a prescription.', 'They bought the medicine at the pharmacy.', 'Rashid rested at home for two days.'] },
          { t: 'write', title: 'Short writing', task: 'Write the doctor\'s instructions for a patient with a cold (4–5 imperatives).', lines: 5 }
        ] },
      { n: '27–28', title: 'Complaints, Emergencies and First Aid', focus: 'Speaking', grammar: 'Past simple (including "to be")', fl: 'FL.31 Describing past experiences', goal: 'describe an accident or illness in the past.',
        vocab: ['cheek', 'chin', 'neck', 'shoulder', 'chest', 'elbow', 'wrist', 'thigh', 'shin', 'sore', 'sprain', 'stiff', 'dizzy', 'sunburn', 'mosquito'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: the body', left: ['cheek', 'chin', 'elbow', 'wrist', 'thigh', 'shin'],
            right: ['the side of your face below the eye', 'the bottom part of your face', 'the middle of your arm where it bends', 'between your hand and your arm', 'the top part of your leg', 'the front of your leg below the knee'] },
          { t: 'gap', title: 'Use the words', box: ['neck', 'shoulder', 'chest', 'sprain', 'stiff', 'dizzy', 'sunburn', 'mosquito'],
            items: [['I stayed at the beach too long and got ___.', 'sunburn'], ['A ___ bit me on the arm.', 'mosquito'], ['I felt ___ and almost fell down.', 'dizzy'], ['My ___ is ___ after sleeping on the sofa.', 'neck / stiff'], ['He hurt his ___ playing volleyball.', 'shoulder'], ['Be careful or you\'ll ___ your ankle.', 'sprain'], ['He felt a pain in his ___ and called 999.', 'chest']] },
          { t: 'gap', title: 'Grammar: past simple', intro: 'Write the past simple.', items: [
            ['Yesterday I ___ (fall) off my bike.', 'fell'], ['My knee ___ (be) very sore.', 'was'], ['My mother ___ (put) ice on it.', 'put'], ['We ___ (go) to the clinic.', 'went'], ['The doctor ___ (not / give) me medicine.', 'didn\'t give'], ['___ you ___ (feel) dizzy?', 'Did … feel']] },
          { t: 'speak', title: 'Speaking: tell the story', intro: 'Choose a picture story and tell it in the past simple to a partner.',
            cards: [['Story 1', 'A girl played football, fell and sprained her wrist.'], ['Story 2', 'A boy stayed in the sun too long and got sunburn.'], ['Story 3', 'A family went camping and mosquitoes bit them.']],
            bank: 'Last week… · First… · Then… · Suddenly… · In the end… · I felt…' },
          { t: 'mcq', title: 'Extra reading: My worst day',
            text: ['Last Friday was my worst day. I played basketball with my cousins in the afternoon. It was very hot, and I didn\'t drink enough water. Suddenly, I felt dizzy and sat down. My uncle gave me cold water and told me to rest in the shade. After twenty minutes, I felt better. I learned an important lesson: always drink water when you play sport!'],
            qs: [
              { q: 'Why did the writer feel dizzy?', o: ['He didn\'t drink enough water.', 'He fell and hurt his head badly.', 'He ate too much.'], a: 0 },
              { q: 'What did the uncle do?', o: ['gave him cold water', 'took him straight to the hospital', 'called 999'], a: 0 },
              { q: 'What lesson did he learn?', o: ['Drink water during sport.', 'Never play basketball in the afternoon.', 'Stay at home.'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing', task: 'Write about a time you were ill or hurt (5–6 sentences). Use the past simple.', lines: 6, bank: 'Last… · I was… · I felt… · Then… · In the end…' }
        ] }
    ] },
    { week: 8, lessons: [
      { n: '29–30', title: 'The Danger of Home Remedies', focus: 'Reading & Viewing', fl: 'FL.16 Expressing opinion', goal: 'read an article and understand the writer\'s opinion.',
        vocab: ['remedy', 'humidity', 'stuffy nose', 'sunburn', 'treatment', 'soothe', 'harsh'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['remedy', 'humidity', 'stuffy nose', 'treatment', 'soothe', 'harsh'],
            right: ['something that makes an illness better', 'how wet the air is', 'a blocked nose', 'medical care for an illness or injury', 'make pain less', 'too strong; can hurt you'] },
          { t: 'gap', title: 'Use the words', box: ['remedy', 'humidity', 'stuffy nose', 'sunburn', 'treatment', 'soothe', 'harsh'],
            items: [['Honey can ___ a sore throat.', 'soothe'], ['My grandmother has a ___ for every illness!', 'remedy'], ['The ___ in Dubai is very high in summer.', 'humidity'], ['This soap is too ___ for your skin.', 'harsh'], ['I can\'t breathe well; I have a ___.', 'stuffy nose'], ['Aloe vera helps with ___.', 'sunburn'], ['The doctor started the ___ immediately.', 'treatment']] },
          { t: 'gap', title: 'Functional language: expressing opinion', box: ['In my opinion', 'I think', 'I don\'t think', 'I agree', 'I disagree'],
            items: [['___, home remedies are useful for small problems.', 'In my opinion'], ['___ that toothpaste helps burns. It\'s harsh!', 'I don\'t think'], ['___ with you. Honey is good for coughs.', 'I agree'], ['___ that we should see a doctor for a high fever.', 'I think'], ['___. Some remedies are dangerous.', 'I disagree']] },
          { t: 'mcq', title: 'Reading: Be Careful With Home Remedies', text: [
            'Many families use home remedies. Some are helpful: warm water with honey can soothe a sore throat, and steam helps a stuffy nose. However, doctors warn that some remedies are dangerous.',
            'For example, some people put toothpaste or butter on a burn. In fact, these can make the burn worse. The right treatment is cool running water. Others put harsh oils on sunburn, which can damage the skin.',
            'In my opinion, home remedies are fine for small problems, but if you have a high fever or a bad injury, you must see a doctor.'],
            qs: [
              { q: 'What is the writer\'s opinion?', o: ['Remedies are OK for small problems only.', 'All home remedies are always dangerous.', 'Doctors are not necessary for any illness.'], a: 0 },
              { q: 'Which remedy is helpful?', o: ['honey for a sore throat', 'toothpaste on a burn', 'oil on a very bad sunburn'], a: 0 },
              { q: 'What is the right treatment for a burn?', o: ['cool running water', 'a little butter and a bandage', 'toothpaste'], a: 0 },
              { q: 'When must you see a doctor?', o: ['with a high fever', 'with a small cut on your finger', 'with a cold'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: Grandma\'s Tips', correct: true,
            text: ['My grandmother has many remedies. For a cough, she makes ginger tea with honey. For a stuffy nose, she puts a bowl of hot water and mint in front of you and tells you to breathe. But she always says: "If the fever is high, we go to the doctor. Remedies help, but they are not magic."'],
            items: [['Grandma makes ginger tea for a cough.', true], ['She uses cold water for a stuffy nose.', false, 'hot water with mint'], ['Grandma thinks remedies can cure everything.', false, 'they are not magic']] },
          { t: 'write', title: 'Short writing', task: 'Do you use home remedies in your family? Write 4–5 sentences with your opinion.', lines: 5 }
        ] },
      { n: '31–32', title: 'Are Home Remedies Safe?', focus: 'Writing & Representing', grammar: 'Subordinating conjunctions', fl: 'FL.16 Expressing opinion', goal: 'write an opinion essay with reasons.',
        vocab: ['remedy', 'treatment', 'soothe', 'harsh', 'humidity', 'stuffy nose'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: collocations', left: ['soothe a', 'a stuffy', 'harsh', 'medical', 'high'],
            right: ['sore throat', 'nose', 'chemicals', 'treatment', 'humidity'] },
          { t: 'gap', title: 'Use the words', box: ['remedy', 'treatment', 'soothe', 'harsh', 'stuffy nose'],
            items: [['Steam is a good ___ for a ___.', 'remedy / stuffy nose'], ['A burn needs the right ___.', 'treatment'], ['Cold water can ___ the pain.', 'soothe'], ['Never use ___ products on babies.', 'harsh']] },
          { t: 'gap', title: 'Grammar: subordinating conjunctions', box: ['because', 'although', 'if', 'when', 'so that'],
            items: [['I drink ginger tea ___ it helps my cough.', 'because'], ['___ honey is natural, it is not good for babies.', 'Although'], ['See a doctor ___ the fever doesn\'t go down.', 'if'], ['___ I had a cold, my mum made soup.', 'When'], ['Wash the cut ___ it doesn\'t get infected.', 'so that']] },
          { t: 'mcq', title: 'Extra reading: a model paragraph',
            text: ['In my opinion, some home remedies are safe, but we must be careful. Firstly, honey and warm water can soothe a sore throat because honey is natural. Secondly, steam helps a stuffy nose. However, some remedies, like toothpaste on burns, are dangerous. Therefore, if a problem is serious, we should always see a doctor.'],
            qs: [
              { q: 'What is the writer\'s opinion?', o: ['Some remedies are safe.', 'Home remedies are never safe for anyone.', 'Never use them.'], a: 0 },
              { q: 'Which linker introduces a contrast?', o: ['However', 'Firstly', 'Therefore'], a: 0 },
              { q: 'Which word introduces a reason?', o: ['because', 'Secondly', 'Therefore'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your essay', task: 'Plan and write an essay (5 paragraphs, 150–200 words): "Are home remedies safe?"', lines: 6,
            plan: ['Introduction + opinion', 'Body 1: a safe remedy', 'Body 2: a dangerous remedy', 'Body 3: when to see a doctor', 'Conclusion'],
            check: ['5 paragraphs', 'opinion', 'because / although / if', 'linkers', 'spelling'] }
        ] }
    ] },
    { week: 9, lessons: [
      { n: '33–34', title: 'Complaints', focus: 'Listening', goal: 'take notes about health complaints.',
        vocab: ['ache', 'sore', 'sprain', 'stiff', 'dizzy', 'sunburn', 'mosquito', 'cough'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: complaints', intro: 'Match the complaint to its cause.', left: ['sunburn', 'a stiff neck', 'a sprained ankle', 'itchy bites', 'a toothache'],
            right: ['too much time in the sun', 'sleeping in a bad position', 'twisting your foot', 'mosquitoes', 'eating too many sweets'] },
          { t: 'gap', title: 'Use the words', box: ['ache', 'sore', 'stiff', 'dizzy', 'cough'],
            items: [['After running, my legs ___.', 'ache'], ['I stood up quickly and felt ___.', 'dizzy'], ['My eyes are ___ from the screen.', 'sore'], ['My back is ___ in the morning.', 'stiff'], ['He has a bad ___ because of the dust.', 'cough']] },
          { t: 'gap', title: 'Functional language: describing a complaint', box: ['hurts', 'I\'ve got', 'since', 'feel', 'started'],
            items: [['My wrist ___ when I write.', 'hurts'], ['___ a pain in my shoulder.', 'I\'ve got'], ['It ___ two days ago.', 'started'], ['I\'ve had this cough ___ Monday.', 'since'], ['I ___ dizzy in the mornings.', 'feel']] },
          { t: 'listen', title: 'Listening: three patients', intro: 'Listen to three patients and answer.',
            script: 'Patient 1: Hello, doctor. I\'ve got terrible sunburn on my shoulders and my neck. I was at the beach all day yesterday. Patient 2: Good afternoon. My ankle hurts a lot. I think I sprained it when I was playing football this morning. Patient 3: Hi. I feel dizzy and I have a headache. It started two days ago, and I can\'t sleep well.',
            qs: [
              { q: 'Where was Patient 1 yesterday?', o: ['at the beach', 'at a football match', 'at school'], a: 0 },
              { q: 'What happened to Patient 2?', o: ['sprained an ankle', 'got sunburn at the beach', 'caught a cold'], a: 0 },
              { q: 'When did Patient 3\'s problem start?', o: ['two days ago', 'this morning after football', 'last week'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: First aid for sunburn',
            text: ['If you get sunburn: 1. Go inside or into the shade. 2. Cool your skin with a cold, wet towel. 3. Drink lots of water. 4. Use aloe vera gel. Don\'t use harsh soap or oil. To prevent sunburn next time, wear a hat and use sun cream.'],
            qs: [
              { q: 'What is the first step?', o: ['Go into the shade.', 'Put oil on your skin.', 'Take a hot shower.'], a: 0 },
              { q: 'What should you NOT use?', o: ['harsh soap', 'aloe vera gel on the skin', 'water'], a: 0 },
              { q: 'How can you prevent sunburn?', o: ['wear a hat', 'stay in the sun longer', 'use oil'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing', task: 'Write a short note to your teacher explaining why you were absent (4–5 sentences).', lines: 5, bank: 'Dear Ms…, · I was absent because… · I had… · The doctor said… · Thank you.' }
        ] },
      { n: '35–36', title: 'Research and Present', focus: 'Speaking', grammar: 'Present modals + infinitive', fl: 'FL.25 Giving presentations', goal: 'research and present health advice.',
        vocab: ['cheek', 'chin', 'neck', 'shoulder', 'chest', 'elbow', 'wrist', 'thigh', 'shin', 'ache', 'sore', 'sprain', 'stiff', 'dizzy'],
        acts: [
          { t: 'match', title: 'Vocabulary review: body parts', left: ['neck', 'shoulder', 'chest', 'wrist', 'shin'],
            right: ['between your head and your body', 'where your arm joins your body', 'the front of your body, above the stomach', 'where you wear a watch', 'the front of the lower leg'] },
          { t: 'gap', title: 'Use the words', box: ['elbow', 'thigh', 'chin', 'cheek', 'stiff', 'sprain'],
            items: [['Don\'t lean on your ___ on the table.', 'elbow'], ['He rested his ___ on his hand.', 'chin'], ['She kissed her grandmother on the ___.', 'cheek'], ['Football players often hurt their ___ muscles.', 'thigh'], ['Stretch before running or you might ___ something.', 'sprain'], ['My fingers are ___ because it\'s cold.', 'stiff']] },
          { t: 'gap', title: 'Grammar: modal + infinitive', intro: 'Correct the mistakes.', items: [
            ['You should to rest. →', 'You should rest.'], ['You must drinking water. →', 'You must drink water.'], ['She can goes to school tomorrow. →', 'She can go to school tomorrow.'], ['You shouldn\'t to play with a sprained ankle. →', 'You shouldn\'t play with a sprained ankle.']] },
          { t: 'order', title: 'Extra reading: order the presentation', items: ['Good morning, everyone. Today I\'m going to talk about how to prevent sports injuries.', 'First, you should always warm up for ten minutes.', 'Next, you must drink water before, during and after sport.', 'Then, you should wear the right shoes.', 'To sum up, a few simple steps can keep you safe.', 'Thank you for listening. Do you have any questions?'] },
          { t: 'speak', title: 'Plan your presentation', intro: 'Choose a topic: sunburn, sports injuries, colds and flu, or sleep. Research and prepare a 1–2 minute presentation.',
            cards: [['Introduction', 'Greet the audience and say your topic.'], ['Point 1', 'What is the problem?'], ['Point 2', 'Two pieces of advice (should / must).'], ['Conclusion', 'Sum up and ask for questions.']],
            bank: 'Today I\'m going to talk about… · First, … · Next, … · To sum up, … · Thank you for listening.', notes: 4 },
          { t: 'write', title: 'Short writing', task: 'Write the script for your presentation (6–8 sentences).', lines: 7 }
        ] }
    ] }
  ]
});
