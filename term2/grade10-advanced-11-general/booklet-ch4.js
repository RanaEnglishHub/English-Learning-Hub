/* Term 2 Activity Booklet · Grade 10 Advanced & 11 General · Chapter 4: Get Up, Go Out, Get Moving!
   Original activities that follow the CCG lesson order. */
window.BOOKLET = window.BOOKLET || { chapters: [] };
window.BOOKLET.chapters.push({
  title: 'Chapter 4: Get Up, Go Out, Get Moving!',
  weeks: [
    { week: 6, lessons: [
      { n: '21–22', title: 'Sports News', focus: 'Listening', goal: 'listen to a sports news show and complete a table.',
        vocab: ['tournament', 'championship', 'defeat', 'draw', 'score', 'opponent', 'spectators', 'referee', 'commentator'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['tournament', 'defeat', 'draw', 'opponent', 'spectators', 'referee', 'commentator'],
            right: ['a competition with many teams or players', 'win against someone; or a loss', 'a game where both teams have the same score', 'the person or team you play against', 'people who watch a sports event', 'the official who makes sure the rules are followed', 'a person who describes a game on TV or radio'] },
          { t: 'gap', title: 'Use the words', box: ['tournament', 'championship', 'defeat', 'draw', 'score', 'opponent', 'spectators', 'referee'],
            items: [['The match ended in a 1–1 ___.', 'draw'], ['Over 40,000 ___ filled the stadium.', 'spectators'], ['The ___ showed the player a red card.', 'referee'], ['Our team won the ___ after five matches.', 'tournament'], ['What was the final ___?', 'score'], ['Her ___ was the world number one.', 'opponent'], ['They suffered a heavy ___ last night.', 'defeat'], ['Al Ain won the league ___ in May.', 'championship']] },
          { t: 'gap', title: 'Sports reporting language', box: ['beat', 'lost to', 'drew with', 'scored', 'won'],
            items: [['Sharjah ___ Dubai 3–0.', 'beat'], ['Ajman ___ Fujairah 2–2.', 'drew with'], ['Our team ___ the final 4–1.', 'won'], ['Hamdan ___ two goals in the second half.', 'scored'], ['Unfortunately, we ___ the champions.', 'lost to']] },
          { t: 'listen', title: 'Listening: weekend sports round-up', intro: 'Listen and choose the correct answers for the table.',
            script: 'Good evening and welcome to Weekend Sports. In football, Al Wasl beat Shabab Al Ahli two-one in an exciting match watched by thirty thousand spectators. The winning goal came in the ninetieth minute. In basketball, Sharjah and Al Jazira drew eighty-five all after extra time. In tennis, the young Emirati player Hind defeated her Spanish opponent in straight sets to reach the final of the Dubai junior tournament, which takes place on Saturday. Finally, the referee of the football match has been praised by our commentator for excellent decisions.',
            qs: [
              { q: 'Football result:', o: ['Al Wasl won 2–1', 'Shabab Al Ahli won 2–1', 'a 1–1 draw'], a: 0 },
              { q: 'How many spectators watched the football match?', o: ['30,000', 'about 13,000', '90,000'], a: 0 },
              { q: 'Basketball result:', o: ['a draw after extra time', 'a win for Sharjah by two points', 'a win for Al Jazira'], a: 0 },
              { q: 'When is the tennis final?', o: ['on Saturday', 'next month in Dubai', 'tonight'], a: 0 },
              { q: 'Who praised the referee?', o: ['the commentator', 'the players', 'the spectators in the stadium'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: a match report', correct: true,
            text: ['UAE U-17s held strong opponents Japan to a 0–0 draw on Tuesday night. Although Japan had more possession, the UAE goalkeeper made seven impressive saves. "It feels like a win," said the coach. The team now needs a victory in their final group match to reach the knockout stage of the tournament.'],
            items: [['The match ended without goals.', true], ['The UAE had more possession.', false, 'Japan had more possession'], ['The coach was disappointed.', false, 'it felt like a win'], ['The UAE must win the next match.', true]] },
          { t: 'write', title: 'Short writing: a short sports report', task: 'Write a 4–5 sentence report about a match you watched or played.', lines: 5, bank: 'beat · drew with · scored · spectators · in the … minute' }
        ] },
      { n: '23–24', title: 'Sports News', focus: 'Speaking', grammar: 'Non-defining relative clauses', fl: 'FL.45 Managing interactions', goal: 'role-play a sports news radio show using notes.',
        vocab: ['tournament', 'championship', 'opponent', 'commentator', 'spectators', 'referee'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: who does what?', left: ['commentator', 'referee', 'coach', 'goalkeeper', 'captain'],
            right: ['describes the game live', 'controls the game', 'trains the team', 'stops the ball going into the goal', 'leads the team on the field'] },
          { t: 'gap', title: 'Use the words', box: ['tournament', 'championship', 'opponent', 'commentator', 'spectators'],
            items: [['The ___ shouted, "What a goal!"', 'commentator'], ['Her next ___ is much taller.', 'opponent'], ['The ___ starts in March.', 'tournament'], ['___ cheered for the home team.', 'Spectators'], ['They have won the ___ three times.', 'championship']] },
          { t: 'transform', title: 'Grammar: non-defining relative clauses', intro: 'Join the sentences with who, which or where and commas.', items: [
            ['Mohammed Salah plays for Liverpool. He is from Egypt.', 'Mohammed Salah, who is from Egypt, plays for Liverpool.'], ['The final was in Zayed Sports City. It holds 43,000 people.', 'The final was in Zayed Sports City, which holds 43,000 people.'], ['Our coach is very strict. She played for the national team.', 'Our coach, who played for the national team, is very strict.'], ['We visited Abu Dhabi. The Formula 1 race takes place there.', 'We visited Abu Dhabi, where the Formula 1 race takes place.']] },
          { t: 'gap', title: 'Functional language: managing interactions (radio show)', box: ['Over to you', 'Thanks', 'Let\'s move on', 'Back to you', 'Welcome'],
            items: [['___ to Sports Tonight!', 'Welcome'], ['___ to tennis now.', 'Let\'s move on'], ['Reem, ___ with the football news.', 'Over to you'], ['___, Reem. Now the weather.', 'Thanks'], ['That\'s all from the stadium. ___ in the studio.', 'Back to you']] },
          { t: 'speak', title: 'Role-play: sports radio show', intro: 'Groups of three: a presenter and two reporters. Use your notes from Lessons 21–22.',
            cards: [['Presenter', 'Welcome listeners and hand over to each reporter.'], ['Reporter 1', 'Report on football with one non-defining relative clause.'], ['Reporter 2', 'Report on basketball or tennis.'], ['Presenter', 'Thank the reporters and close the show.']],
            bank: 'Welcome to… · Over to you, … · Thanks, … · …, who… , · Back to you!' },
          { t: 'write', title: 'Short writing', task: 'Write 4 sentences about sports stars or places in the UAE. Use a non-defining relative clause in each.', lines: 4 }
        ] }
    ] },
    { week: 7, lessons: [
      { n: '25–26', title: 'Virtual Sports', focus: 'Reading & Viewing', goal: 'complete a chart with information from an article.',
        vocab: ['esports', 'virtual', 'professional', 'sponsorship', 'viewers', 'infographic', 'sedentary'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['esports', 'virtual', 'professional', 'sponsorship', 'viewers', 'infographic', 'sedentary'],
            right: ['competitive video gaming', 'existing on a computer, not in the real world', 'doing something as a paid job', 'money a company gives to support a team or event', 'people who watch something', 'a picture that shows information with charts and icons', 'involving a lot of sitting and little exercise'] },
          { t: 'gap', title: 'Use the words', box: ['esports', 'virtual', 'professional', 'sponsorship', 'viewers', 'infographic', 'sedentary'],
            items: [['The tournament attracted 2 million online ___.', 'viewers'], ['A ___ lifestyle can harm your health.', 'sedentary'], ['The team gets ___ from a phone company.', 'sponsorship'], ['He became a ___ gamer at 19.', 'professional'], ['The ___ shows the growth of ___ in five years.', 'infographic / esports'], ['In ___ reality, you can play tennis in your living room.', 'virtual']] },
          { t: 'mcq', title: 'Reading: Is Gaming a Sport?', text: [
            'Esports, or competitive video gaming, has grown from a hobby into a global industry. In 2025, international tournaments attracted more viewers than some traditional sports finals, and top professional players earned millions through prize money and sponsorship.',
            'Supporters argue that esports require quick reactions, teamwork and long hours of training, just like football or basketball. Some universities even offer esports scholarships.',
            'Critics, however, point out that gaming is a sedentary activity. Doctors warn that long hours in front of screens can lead to back pain and poor sleep. For this reason, many professional teams now include fitness training in their daily schedules.'],
            qs: [
              { q: 'How do top players earn money?', o: ['prize money and sponsorship', 'selling their own video games', 'teaching at universities'], a: 0 },
              { q: 'Which skill do supporters say esports require?', o: ['quick reactions', 'strength', 'running long distances'], a: 0 },
              { q: 'What health problem do doctors mention?', o: ['back pain', 'broken bones and injuries', 'colds'], a: 0 },
              { q: 'Why do teams include fitness training?', o: ['to balance sedentary gaming', 'to prepare for football matches', 'because sponsors pay for it'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: an infographic', intro: 'ESPORTS IN NUMBERS: 🌍 Global viewers 2020: 435 million → 2025: 640 million · 💰 Biggest prize pool: $40 million · 🎮 Average pro player age: 22 · 🏋️ Teams with fitness coaches: 7 out of 10',
            qs: [
              { q: 'What happened to global viewers?', o: ['They increased by about 200 million.', 'They doubled in just five years, to 870 million.', 'They decreased slightly.'], a: 0 },
              { q: 'What is the average age of a professional player?', o: ['22', '17', 'over 40'], a: 0 },
              { q: 'What does "7 out of 10" refer to?', o: ['teams with fitness coaches', 'players who earn millions every year', 'viewers under 22'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: complete the chart', task: 'Make a chart: Esports · Pros · Cons · Facts and figures. Fill it with information from both texts.', lines: 5, plan: ['Pros', 'Cons', 'Facts and figures'] }
        ] },
      { n: '27–28', title: 'Virtual Sports', focus: 'Writing & Representing', grammar: 'Adverbs of degree', fl: 'Summarising and retelling', goal: 'write an article about esports using an infographic.',
        vocab: ['esports', 'viewers', 'professional', 'sponsorship', 'infographic', 'virtual'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: describing numbers', left: ['rose sharply', 'fell slightly', 'doubled', 'remained stable', 'reached a peak'],
            right: ['went up quickly and a lot', 'went down a little', 'became two times bigger', 'stayed the same', 'got to the highest point'] },
          { t: 'gap', title: 'Use the words', box: ['viewers', 'professional', 'sponsorship', 'infographic', 'virtual'],
            items: [['The ___ uses icons to show the data.', 'infographic'], ['The number of ___ rose sharply.', 'viewers'], ['___ deals bring teams a lot of money.', 'Sponsorship'], ['Some ___ players train eight hours a day.', 'professional'], ['___ races let you compete from home.', 'Virtual']] },
          { t: 'gap', title: 'Grammar: adverbs of degree', box: ['extremely', 'quite', 'fairly', 'incredibly', 'too', 'enough'],
            items: [['Esports have become ___ popular in recent years.', 'extremely / incredibly'], ['The game was ___ difficult, but I finished it.', 'quite / fairly'], ['He is ___ young to compete professionally.', 'too'], ['She isn\'t fit ___ to run the marathon yet.', 'enough'], ['The prize money is ___ high: $40 million!', 'incredibly']] },
          { t: 'mcq', title: 'Summarising: choose the best summary', text: ['Infographic: Esports viewers 435m → 640m (2020–2025) · Prize pools up to $40m · 7 in 10 teams have fitness coaches.'],
            qs: [
              { q: 'Which sentence best summarises the infographic?', o: ['Esports are growing fast, and teams care about fitness.', 'Most esports players are under 22 years old.', 'Esports will soon replace football and basketball in schools.'], a: 0 },
              { q: 'Which detail would you NOT need in a summary?', o: ['the exact prize of one event', 'the general rise in viewers since 2020', 'the focus on fitness'], a: 0 }
            ] },
          { t: 'mcq', title: 'Extra reading: an article opening',
            text: ['Gaming Goes Pro: Ten years ago, few people imagined that video games could fill stadiums. Today, esports tournaments attract millions of viewers worldwide, and the industry is growing incredibly fast. But what does this mean for young people who dream of becoming professional gamers?'],
            qs: [
              { q: 'What is the purpose of the last sentence?', o: ['to make readers want to continue', 'to give the main conclusion of the article', 'to list facts about gaming'], a: 0 },
              { q: 'Which adverb of degree is used?', o: ['incredibly', 'today', 'worldwide, fast'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your article', task: 'Write an article (120–150 words) about esports using the infographic. Include a title, an engaging opening, the main facts and your conclusion.', lines: 10,
            check: ['title', 'hook', 'facts from infographic', 'adverbs of degree', 'conclusion'] }
        ] }
    ] },
    { week: 8, lessons: [
      { n: '29–30', title: 'Giving and Understanding Instructions', focus: 'Listening', fl: 'FL.42 Checking understanding · FL.43 Describing a process', goal: 'identify phrases for clarifying, sequencing and checking understanding.',
        vocab: ['warm up', 'equipment', 'athlete', 'endurance', 'injury'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['warm up', 'equipment', 'athlete', 'endurance', 'injury'],
            right: ['do gentle exercise before sport', 'the things you need for an activity', 'a person who is good at sports', 'the ability to keep going for a long time', 'harm to your body'] },
          { t: 'gap', title: 'Use the words', box: ['warm up', 'equipment', 'athlete', 'endurance', 'injury'],
            items: [['Always ___ for ten minutes before running.', 'warm up'], ['Marathons need great ___.', 'endurance'], ['Check your ___ before you start climbing.', 'equipment'], ['He missed the season because of a knee ___.', 'injury'], ['She is the best ___ in our school.', 'athlete']] },
          { t: 'gap', title: 'Functional language: checking and clarifying', box: ['Sorry, could you repeat', 'Do you mean', 'Is that clear', 'So, first I', 'What happens after'],
            items: [['Coach: ___? Player: Yes, thanks.', 'Is that clear'], ['Player: ___ the last step?', 'Sorry, could you repeat'], ['Player: ___ hold the racket like this?', 'So, first I'], ['Player: ___ I hit the ball?', 'What happens after'], ['Player: ___ the left foot or the right?', 'Do you mean']] },
          { t: 'listen', title: 'Listening: learning to serve in volleyball', intro: 'Listen and answer.',
            script: 'Coach: OK, Maryam, let\'s practise the underarm serve. First, stand with your left foot in front. Then, hold the ball in your left hand, at waist height. Next, swing your right arm back and hit the ball with the heel of your hand. Is that clear? Maryam: Sorry, could you repeat the part about the hand? Coach: Sure. Hit the ball with the heel of your hand, here, not your fingers. Maryam: So, I don\'t throw the ball up? Coach: Exactly, you don\'t throw it. Finally, follow through towards the net. Let\'s try!',
            qs: [
              { q: 'What is Maryam learning?', o: ['the underarm serve', 'blocking', 'the rules of volleyball'], a: 0 },
              { q: 'Which foot goes in front?', o: ['the left foot', 'the right', 'both feet together'], a: 0 },
              { q: 'What does Maryam ask the coach to repeat?', o: ['the part about the hand', 'the part about the feet', 'the whole set of instructions'], a: 0 },
              { q: 'Does she throw the ball up?', o: ['No, she doesn\'t.', 'Yes, very high above her head.', 'Only a little.'], a: 0 }
            ] },
          { t: 'order', title: 'Extra reading: order the instructions', intro: 'How to do a proper warm-up.', items: ['Start with five minutes of light jogging.', 'Then do arm circles and leg swings.', 'Next, stretch your main muscles for 15 seconds each.', 'After that, do a few short sprints.', 'Finally, drink some water and you\'re ready to play.'] },
          { t: 'write', title: 'Short writing', task: 'Write a short dialogue (6 lines) where a student checks understanding of instructions.', lines: 6 }
        ] },
      { n: '31–32', title: 'Giving and Understanding Instructions', focus: 'Speaking', grammar: 'Sequencing adverbs (instructions)', fl: 'FL.42 · FL.43', goal: 'give instructions on how to play a sport or game and answer questions.',
        vocab: ['equipment', 'opponent', 'score', 'warm up', 'referee'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: game words', left: ['serve', 'pass', 'foul', 'penalty', 'round'],
            right: ['hit the ball to start play', 'give the ball to a teammate', 'an action against the rules', 'a punishment, often a free shot', 'one stage of a game or competition'] },
          { t: 'gap', title: 'Use the words', box: ['equipment', 'opponent', 'score', 'warm up', 'referee'],
            items: [['To ___ a point, the ball must land in.', 'score'], ['The only ___ you need is a ball and a net.', 'equipment'], ['If you push your ___, it\'s a foul.', 'opponent'], ['The ___ decides if the ball is in or out.', 'referee'], ['Don\'t forget to ___ first!', 'warm up']] },
          { t: 'gap', title: 'Grammar: sequencing instructions', box: ['First of all', 'Once', 'After that', 'Meanwhile', 'Finally'],
            items: [['___, divide the players into two teams.', 'First of all'], ['___ everyone is ready, the referee blows the whistle.', 'Once'], ['___, the first team tries to score.', 'After that'], ['___, the other team defends.', 'Meanwhile'], ['___, the team with the most points wins.', 'Finally']] },
          { t: 'mcq', title: 'Extra reading: How to play "Hit the Can"',
            text: ['You need: 5 empty cans, a soft ball and two teams. First, stack the cans in a pyramid. Then, each player stands three metres away and throws the ball. Each can you knock down scores one point. Once all players have thrown, rebuild the pyramid. The team with the most points after three rounds wins.'],
            qs: [
              { q: 'How far away do players stand?', o: ['three metres', 'about five metres', 'one metre'], a: 0 },
              { q: 'How do you score?', o: ['knock down cans', 'catch the ball', 'build the pyramid'], a: 0 },
              { q: 'When do you rebuild the pyramid?', o: ['after all players throw', 'after each single throw by a player', 'at the very end'], a: 0 }
            ] },
          { t: 'speak', title: 'Teach a game', intro: 'Prepare instructions for a sport or game you know. Teach it to your group and answer their questions.',
            cards: [['Equipment', 'What do you need?'], ['Aim', 'How do you win?'], ['Steps', 'Give 4–5 steps with sequencing words.'], ['Rules', 'Two rules (you must / you can\'t).'], ['Check', 'Ask: Is that clear? Any questions?']],
            bank: 'First of all… · Once… · After that… · You must… · Is that clear? · Does that make sense?', notes: 4 },
          { t: 'write', title: 'Short writing', task: 'Write the instructions for your game (6–8 sentences).', lines: 7 }
        ] }
    ] },
    { week: 9, lessons: [
      { n: '33–34', title: 'Sports Athletes', focus: 'Reading & Viewing', grammar: 'Superlative adjectives', fl: 'FL.16 Expressing opinion', goal: 'identify facts and opinions in athletes\' blogs.',
        vocab: ['extreme sport', 'adrenaline', 'endurance', 'determination', 'record', 'athlete'],
        acts: [
          { t: 'match', title: 'Vocabulary matching', left: ['extreme sport', 'adrenaline', 'endurance', 'determination', 'record'],
            right: ['a dangerous and exciting sport', 'a chemical that makes you excited and ready to act', 'the ability to continue for a long time', 'not giving up', 'the best result ever achieved'] },
          { t: 'gap', title: 'Use the words', box: ['extreme sport', 'adrenaline', 'endurance', 'determination', 'record', 'athlete'],
            items: [['Skydiving is an ___.', 'extreme sport'], ['She broke the national ___ for the 100 metres.', 'record'], ['I felt the ___ as the plane door opened.', 'adrenaline'], ['Her ___ helped her finish despite the pain.', 'determination'], ['Cycling across the desert needs ___.', 'endurance'], ['Every ___ needs good sleep.', 'athlete']] },
          { t: 'gap', title: 'Grammar: superlative adjectives', intro: 'Write the superlative form.', items: [
            ['It was the ___ (hard) race of my life.', 'hardest'], ['Jebel Jais has the ___ (long) zipline in the world.', 'longest'], ['Skydiving is the ___ (exciting) thing I\'ve done.', 'most exciting'], ['That was the ___ (bad) fall I\'ve ever had.', 'worst'], ['She is the ___ (determined) athlete in our club.', 'most determined']] },
          { t: 'mcq', title: 'Reading: an athlete\'s blog — fact or opinion?', text: [
            'Day 3 of the Desert Ultra Challenge. Today we ran 42 kilometres in temperatures of 38°C. I think it was the toughest day of the race so far. My feet hurt, but the sunset over the dunes was the most beautiful thing I\'ve ever seen.',
            'Only 61 of the 80 starters are still in the race. Honestly, I believe determination matters more than fitness in a race like this. Tomorrow is the longest stage: 70 kilometres.'],
            qs: [
              { q: 'Which is a FACT?', o: ['Only 61 runners are still racing.', 'It was the toughest day of the race.', 'The sunset was beautiful.'], a: 0 },
              { q: 'Which is an OPINION?', o: ['Determination matters more than fitness.', 'They ran 42 kilometres in the desert today.', 'Tomorrow\'s stage is 70 km.'], a: 0 },
              { q: 'Which words often signal an opinion?', o: ['I think / I believe', 'kilometres / degrees', 'Day 3 / tomorrow'], a: 0 },
              { q: 'How many runners have left the race?', o: ['19', '61', 'all 80'], a: 0 }
            ] },
          { t: 'tf', title: 'Extra reading: The Youngest Climber', correct: true,
            text: ['In 2024, a 17-year-old Emirati became one of the youngest Arabs to climb Mount Kilimanjaro, the highest mountain in Africa. She trained for a year, climbing Jebel Jais every weekend. "It was the hardest and the most rewarding week of my life," she said. She now visits schools to encourage girls to try outdoor sports.'],
            items: [['Kilimanjaro is the highest mountain in Africa.', true], ['She trained for a month.', false, 'for a year'], ['She found the climb easy.', false, 'the hardest week of her life'], ['She encourages girls to try outdoor sports.', true]] },
          { t: 'write', title: 'Short writing', task: 'Write 2 facts and 2 opinions about a sport you know. Use one superlative.', lines: 4 }
        ] },
      { n: '35–36', title: 'Sports Athletes', focus: 'Writing & Representing', grammar: 'Superlative adjectives', fl: 'FL.16 Expressing opinion', goal: 'write a blog post about an extreme sport using facts and opinions.',
        vocab: ['extreme sport', 'adrenaline', 'equipment', 'injury', 'determination', 'endurance'],
        acts: [
          { t: 'match', title: 'Vocabulary matching: extreme sports', left: ['skydiving', 'rock climbing', 'surfing', 'sandboarding', 'free diving'],
            right: ['jumping from a plane with a parachute', 'going up rocks with ropes', 'riding waves on a board', 'sliding down dunes on a board', 'swimming deep underwater without air tanks'] },
          { t: 'gap', title: 'Use the words', box: ['adrenaline', 'equipment', 'injury', 'determination', 'endurance'],
            items: [['Safety ___ includes a helmet and ropes.', 'equipment'], ['The ___ rush made me shout!', 'adrenaline'], ['Without ___, I would have given up.', 'determination'], ['Free diving requires great ___.', 'endurance'], ['Warm up properly to avoid ___.', 'injury']] },
          { t: 'gap', title: 'Functional language: opinion', box: ['In my view', 'I\'m convinced that', 'It seems to me', 'Personally', 'I\'d say'],
            items: [['___, sandboarding is the most fun sport in the UAE.', 'In my view'], ['___ extreme sports build confidence.', 'I\'m convinced that'], ['___, I prefer surfing to climbing.', 'Personally'], ['___ that safety is more important than speed.', 'It seems to me'], ['___ it\'s the best experience for teenagers.', 'I\'d say']] },
          { t: 'mcq', title: 'Extra reading: a model blog post',
            text: ['My First Sandboarding Adventure! Last Friday, I tried sandboarding in Liwa, where the dunes are some of the highest in the world. Our guide gave us all the equipment and showed us how to balance. At first, I fell every few metres, but by the end of the day I could slide all the way down! In my view, it is the most exciting sport you can try in the UAE. My advice: wear sunscreen and drink lots of water!'],
            qs: [
              { q: 'Which sentence is a fact?', o: ['Liwa has some of the highest dunes.', 'It is the most exciting sport in the country.', 'Everyone should try it.'], a: 0 },
              { q: 'How did the writer improve?', o: ['From falling to sliding down.', 'From standing to running fast.', 'She did not improve.'], a: 0 },
              { q: 'Which part is advice?', o: ['wear sunscreen and drink water', 'Last Friday, I tried sandboarding', 'the guide gave us equipment'], a: 0 }
            ] },
          { t: 'write', title: 'Short writing: your blog post', task: 'Write a blog post (120–150 words) about an extreme sport you tried or would like to try. Include facts, your opinion, two superlatives and advice.', lines: 10,
            plan: ['Catchy title', 'What and where', 'Facts', 'Your experience / opinion', 'Advice'], check: ['title', 'facts and opinions', '2 superlatives', 'advice', 'paragraphs'] }
        ] }
    ] }
  ]
});
