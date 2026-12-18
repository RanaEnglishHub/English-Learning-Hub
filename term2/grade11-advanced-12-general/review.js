/* Term 2 · Grammar from earlier (review) · Grade 11 Advanced & Grade 12 General. Original practice. */
window.T2_REVIEW = [
  {
    id: "conditionals", title: "Second and third conditionals", ref: "Review",
    rule: "Second conditional (unreal present or future): If + past simple, would + base verb (If I had more time, I would volunteer). Third conditional (unreal past, regret): If + past perfect, would have + past participle (If I had trained harder, I would have won). Use ‘were’ for all persons in formal English: If I were you…",
    ex: ["If I were the manager, I would introduce flextime.", "If she had listened, she wouldn't have made that mistake.", "What would you do if you lost your job?"],
    levels: [
      [
        { q: "Second conditional: If + ___, would + verb.", o: ["past simple", "present simple", "past perfect"], a: 0, why: "If I had…, I would…" },
        { q: "Third conditional talks about…", o: ["an unreal past situation", "a real future plan", "a general truth"], a: 0, why: "Past regret / imagination." },
        { q: "Third conditional result clause: would + ___", o: ["have + past participle", "base verb", "-ing"], a: 0, why: "would have won." },
        { q: "Formal second conditional: If I ___ you, I would apologise.", o: ["were", "am", "had been"], a: 0, why: "If I were you." },
        { q: "Which is a second conditional?", o: ["If I won, I would travel.", "If I win, I will travel.", "If I had won, I would have travelled."], a: 0, why: "past simple + would." }
      ],
      [
        { q: "If I ___ more money, I would start my own business.", o: ["had", "have", "had had"], a: 0, why: "Second conditional." },
        { q: "If they had left earlier, they ___ the flight.", o: ["wouldn't have missed", "wouldn't miss", "won't miss"], a: 0, why: "Third conditional." },
        { q: "She would be healthier if she ___ more exercise.", o: ["did", "does", "had done"], a: 0, why: "Second conditional." },
        { q: "If he ___ the rules, he would have passed.", o: ["had followed", "followed", "follows"], a: 0, why: "Third conditional." },
        { q: "What ___ you do if you were the principal?", o: ["would", "will", "did"], a: 0, why: "Second conditional question." }
      ],
      [
        { q: "Find the mistake: ‘If I would have time, I would help.’", o: ["would have → had", "help → helped", "No mistake"], a: 0, why: "No ‘would’ in the if-clause." },
        { q: "Find the mistake: ‘If she had studied, she would pass.’", o: ["would pass → would have passed", "had studied → studied", "No mistake"], a: 0, why: "Past regret: third conditional." },
        { q: "Choose the correct sentence.", o: ["If I had known about the event, I would have preregistered.", "If I knew about the event, I would have preregistered yesterday.", "If I had known, I will preregister."], a: 0, why: "Correct third conditional." },
        { q: "Which sentence expresses regret?", o: ["If I had accepted the criticism, I would have improved faster.", "If I accept criticism, I improve.", "If I accepted criticism, I would improve."], a: 0, why: "Third conditional = past regret." },
        { q: "Find the mistake: ‘If I was you, I would compromise.’ (formal writing)", o: ["was → were", "would → will", "No mistake"], a: 0, why: "Formal: If I were you." }
      ]
    ]
  },
  {
    id: "passive", title: "The passive in different tenses", ref: "Review",
    rule: "Form the passive with the correct form of ‘be’ + past participle. Present simple: is made. Past simple: was made. Present perfect: has been made. Future: will be made. Modal: can / must be made. Use it when the action matters more than the doer, especially in formal and academic writing.",
    ex: ["The new policy has been introduced in 20 companies.", "Applications must be turned in by Friday.", "The furniture is assembled by the customer."],
    levels: [
      [
        { q: "Present perfect passive: has / have + ___", o: ["been + past participle", "being + past participle", "be + -ing"], a: 0, why: "has been made." },
        { q: "Future passive: will + ___", o: ["be + past participle", "been + past participle", "being"], a: 0, why: "will be made." },
        { q: "Modal passive: must + ___", o: ["be + past participle", "been + past participle", "to be"], a: 0, why: "must be done." },
        { q: "Why is the passive common in academic writing?", o: ["It focuses on actions and results.", "It is shorter.", "It is informal."], a: 0, why: "Formal, objective style." },
        { q: "Which sentence is passive?", o: ["The report has been published.", "They have published the report.", "They publish reports."], a: 0, why: "has been + V3." }
      ],
      [
        { q: "The new store ___ next month.", o: ["will be opened", "will open by", "will been opened"], a: 0, why: "Future passive." },
        { q: "More than 450 outlets ___ since 1965.", o: ["have been opened", "were opened since", "has been opened"], a: 0, why: "Present perfect passive, plural." },
        { q: "All forms must ___ before the deadline.", o: ["be submitted", "submitted", "been submitted"], a: 0, why: "Modal passive." },
        { q: "The penguins ___ by scientists for ten years.", o: ["have been studied", "have studied", "has been studied"], a: 0, why: "Present perfect passive." },
        { q: "The results ___ yesterday.", o: ["were announced", "have been announced yesterday", "are announced yesterday"], a: 0, why: "Past simple passive with ‘yesterday’." }
      ],
      [
        { q: "Find the mistake: ‘The decision has made by the board.’", o: ["has made → has been made", "board → boards", "No mistake"], a: 0, why: "Passive needs ‘been’." },
        { q: "Find the mistake: ‘Renewable energy will used in all stores.’", o: ["will used → will be used", "stores → store", "No mistake"], a: 0, why: "will be + V3." },
        { q: "Change to passive: ‘The company has reduced its waste.’", o: ["Waste has been reduced by the company.", "Waste has reduced by the company.", "Waste was been reduced."], a: 0, why: "has been + reduced." },
        { q: "Change to passive: ‘You must comply with the rules.’", o: ["The rules must be complied with.", "The rules must comply.", "The rules must been complied."], a: 0, why: "Modal passive (keep ‘with’)." },
        { q: "Which sentence is most suitable for a formal report?", o: ["It has been shown that flexible working reduces absenteeism.", "People showed flexible working is good.", "We think flexible working is good."], a: 0, why: "Impersonal passive." }
      ]
    ]
  },
  {
    id: "reported", title: "Reported speech", ref: "Review",
    rule: "When we report what someone said, the tense usually moves back: am → was, will → would, past simple → past perfect, can → could. Pronouns and time words change: today → that day, tomorrow → the next day. Reported questions use statement word order: She asked where I lived. Reporting verbs: say, tell (someone), explain, claim, admit, suggest.",
    ex: ["He said that he was tired.", "She told me that she had lost the boot.", "The coach asked us why we had stopped training."],
    levels: [
      [
        { q: "Direct: ‘I am busy.’ Reported: He said he ___ busy.", o: ["was", "is", "be"], a: 0, why: "am → was." },
        { q: "‘will’ becomes…", o: ["would", "will", "shall"], a: 0, why: "will → would." },
        { q: "‘tomorrow’ usually becomes…", o: ["the next day", "yesterday", "today"], a: 0, why: "Time word changes." },
        { q: "‘tell’ is followed by…", o: ["a person (tell me)", "nothing", "to"], a: 0, why: "tell someone." },
        { q: "Reported questions use…", o: ["statement word order", "question word order", "do / does"], a: 0, why: "She asked where I lived." }
      ],
      [
        { q: "‘I can help,’ she said. → She said she ___ help.", o: ["could", "can", "would can"], a: 0, why: "can → could." },
        { q: "‘We lost the match.’ → They said they ___ the match.", o: ["had lost", "lost already", "have lost"], a: 0, why: "Past simple → past perfect." },
        { q: "He ___ me that he would be late.", o: ["told", "said", "asked"], a: 0, why: "told + person." },
        { q: "‘Where do you work?’ → She asked me where I ___.", o: ["worked", "do work", "did I work"], a: 0, why: "Statement order, tense back." },
        { q: "‘Are you coming?’ → He asked ___ I was coming.", o: ["if", "that", "what"], a: 0, why: "Yes/no → if." }
      ],
      [
        { q: "Find the mistake: ‘She said me that she was tired.’", o: ["said me → told me", "was → is", "No mistake"], a: 0, why: "tell someone / say something." },
        { q: "Find the mistake: ‘He asked where was the office.’", o: ["where was the office → where the office was", "asked → told", "No mistake"], a: 0, why: "Statement order." },
        { q: "Report: ‘I will call you tomorrow,’ Dad said.", o: ["Dad said he would call me the next day.", "Dad said he will call me tomorrow.", "Dad told he would call the next day."], a: 0, why: "will → would; tomorrow → the next day." },
        { q: "Choose the best reporting verb: ‘Yes, I broke it,’ Zayed said.", o: ["Zayed admitted that he had broken it.", "Zayed suggested that he had broken it.", "Zayed denied that he had broken it."], a: 0, why: "admit = confess." },
        { q: "Report: ‘Why did you resign?’ the interviewer asked her.", o: ["The interviewer asked her why she had resigned.", "The interviewer asked her why did she resign.", "The interviewer asked why had she resigned."], a: 0, why: "Statement order + past perfect." }
      ]
    ]
  },
  {
    id: "relative", title: "Defining and non-defining relative clauses", ref: "Review",
    rule: "Defining clauses give essential information (no commas): The student who won is my cousin. Non-defining clauses add extra information (with commas): My cousin, who lives in Ajman, won the prize. In non-defining clauses, use who / which / whose / where, never ‘that’. Use whose for possession.",
    ex: ["Employers who offer flextime have lower absenteeism.", "Homeline, which was founded in 1965, now has 450 stores.", "The writer, whose father was a coach, describes his childhood dream."],
    levels: [
      [
        { q: "Which type of clause uses commas?", o: ["non-defining", "defining", "both"], a: 0, why: "Extra information = commas." },
        { q: "Can we use ‘that’ in a non-defining clause?", o: ["No", "Yes", "Only for people"], a: 0, why: "Never ‘that’ after a comma." },
        { q: "‘whose’ shows…", o: ["possession", "place", "time"], a: 0, why: "whose = belonging to." },
        { q: "‘where’ is used for…", o: ["places", "people", "possession"], a: 0, why: "Places." },
        { q: "A defining clause gives ___ information.", o: ["essential", "extra", "no"], a: 0, why: "Identifies which one." }
      ],
      [
        { q: "My grandfather, ___ is 80, still runs every morning.", o: ["who", "that", "which"], a: 0, why: "Non-defining, person." },
        { q: "The company, ___ profits fell last year, invested in solar power.", o: ["whose", "which", "who"], a: 0, why: "Possession." },
        { q: "This is the village ___ my mother grew up.", o: ["where", "which", "whose"], a: 0, why: "Place." },
        { q: "Students ___ preregister receive a discount.", o: ["who", "whose", "where"], a: 0, why: "Defining, people." },
        { q: "Dubai, ___ is a global business centre, attracts many retailers.", o: ["which", "that", "where"], a: 0, why: "Non-defining, thing." }
      ],
      [
        { q: "Find the mistake: ‘My brother, that is a doctor, lives in Al Ain.’", o: ["that → who", "lives → live", "No mistake"], a: 0, why: "No ‘that’ in non-defining clauses." },
        { q: "Find the mistake: ‘The girl who's father is a pilot sits next to me.’", o: ["who's → whose", "sits → sit", "No mistake"], a: 0, why: "Possession: whose." },
        { q: "Choose the correctly punctuated sentence.", o: ["Penguins, which live in Antarctica, huddle for warmth.", "Penguins which live in Antarctica, huddle for warmth.", "Penguins, that live in Antarctica, huddle."], a: 0, why: "Commas on both sides; which." },
        { q: "Join: ‘The founder opened the first store. He was a carpenter.’", o: ["The founder, who was a carpenter, opened the first store.", "The founder, that was a carpenter, opened the first store.", "The founder who was a carpenter, opened the first store."], a: 0, why: "Non-defining clause with commas." },
        { q: "Which sentence suggests there is more than one brother?", o: ["My brother who lives in London is a teacher.", "My brother, who lives in London, is a teacher.", "Both mean the same."], a: 0, why: "Defining clause identifies which brother." }
      ]
    ]
  },
  {
    id: "presperf", title: "Present perfect simple vs continuous", ref: "Review",
    rule: "Present perfect simple (have / has + past participle) focuses on a result or completed amount: I have written three essays. Present perfect continuous (have / has been + -ing) focuses on duration or an activity in progress: I have been writing for two hours. State verbs (know, believe, own) are not used in the continuous.",
    ex: ["She has volunteered at the shelter many times.", "They have been arguing all morning.", "I have known my best friend since Grade 1."],
    levels: [
      [
        { q: "Present perfect continuous: have / has + ___", o: ["been + -ing", "being + V3", "been + V3"], a: 0, why: "have been working." },
        { q: "Which form focuses on how long?", o: ["present perfect continuous", "present perfect simple", "past simple"], a: 0, why: "Duration." },
        { q: "Which form focuses on a result or number?", o: ["present perfect simple", "present perfect continuous", "past continuous"], a: 0, why: "Result." },
        { q: "Which verb is NOT usually continuous?", o: ["know", "work", "study"], a: 0, why: "State verb." },
        { q: "‘for’ is followed by…", o: ["a period", "a point in time", "a name"], a: 0, why: "for two hours." }
      ],
      [
        { q: "I ___ three applications this week.", o: ["have sent", "have been sending three", "sent been"], a: 0, why: "Result/number." },
        { q: "She's tired because she ___ all day.", o: ["has been studying", "has studied", "studies"], a: 0, why: "Activity explaining a present state." },
        { q: "We ___ each other for ten years.", o: ["have known", "have been knowing", "know since"], a: 0, why: "State verb." },
        { q: "How long ___ you been learning Japanese?", o: ["have", "has", "did"], a: 0, why: "have you been." },
        { q: "The company ___ 50 new stores since 2020.", o: ["has opened", "has been opening 50", "opened since"], a: 0, why: "Completed number." }
      ],
      [
        { q: "Find the mistake: ‘I have been knowing her since school.’", o: ["have been knowing → have known", "since → for", "No mistake"], a: 0, why: "State verb." },
        { q: "Find the mistake: ‘She has been writing four essays today.’", o: ["has been writing → has written", "today → yesterday", "No mistake"], a: 0, why: "A number of completed items: simple." },
        { q: "Choose the best sentence.", o: ["Your eyes are red. Have you been crying?", "Your eyes are red. Have you cried three times?", "Your eyes are red. Did you cry tomorrow?"], a: 0, why: "Present evidence of a recent activity." },
        { q: "Choose the correct sentence.", o: ["The ice has been retreating for decades.", "The ice has retreating for decades.", "The ice is retreated for decades."], a: 0, why: "Continuous duration." },
        { q: "Which sentence emphasises duration?", o: ["They have been negotiating for six months.", "They have negotiated a deal.", "They negotiated last year."], a: 0, why: "for six months + continuous." }
      ]
    ]
  },
  {
    id: "gerinf", title: "Gerunds and infinitives", ref: "Review",
    rule: "Some verbs are followed by the -ing form (enjoy, avoid, consider, suggest, admit, finish, keep). Others are followed by to + infinitive (want, decide, hope, plan, agree, refuse, manage, afford). After prepositions, always use -ing (interested in joining, good at solving). A few verbs change meaning: stop doing (quit) / stop to do (pause in order to do).",
    ex: ["She enjoys coaching young players.", "They decided to diversify into furniture.", "He is interested in becoming a nutritionist."],
    levels: [
      [
        { q: "enjoy + ___", o: ["-ing", "to + verb", "base verb"], a: 0, why: "enjoy doing." },
        { q: "decide + ___", o: ["to + verb", "-ing", "base verb"], a: 0, why: "decide to do." },
        { q: "After a preposition we use…", o: ["-ing", "to + verb", "past participle"], a: 0, why: "interested in joining." },
        { q: "‘avoid’ is followed by…", o: ["-ing", "to + verb", "that"], a: 0, why: "avoid making." },
        { q: "‘can't afford’ is followed by…", o: ["to + verb", "-ing", "base verb"], a: 0, why: "can't afford to buy." }
      ],
      [
        { q: "The brothers agreed ___ their argument.", o: ["to end", "ending", "end"], a: 0, why: "agree to." },
        { q: "He admitted ___ the boot.", o: ["losing", "to lose", "lose"], a: 0, why: "admit + -ing." },
        { q: "She is good at ___ conflicts.", o: ["resolving", "to resolve", "resolve"], a: 0, why: "Preposition + -ing." },
        { q: "The company refused ___ the environmental rules.", o: ["to ignore", "ignoring", "ignore"], a: 0, why: "refuse to." },
        { q: "I suggest ___ a family meeting.", o: ["having", "to have", "have"], a: 0, why: "suggest + -ing." }
      ],
      [
        { q: "Find the mistake: ‘They managed finishing on time.’", o: ["finishing → to finish", "managed → manage", "No mistake"], a: 0, why: "manage to." },
        { q: "Find the mistake: ‘I'm looking forward to meet you.’", o: ["meet → meeting", "looking → look", "No mistake"], a: 0, why: "‘to’ here is a preposition." },
        { q: "Which sentence means he quit smoking?", o: ["He stopped smoking.", "He stopped to smoke.", "He stopped smoke."], a: 0, why: "stop + -ing = quit." },
        { q: "Choose the correct sentence.", o: ["She considered applying for the scholarship.", "She considered to apply for the scholarship.", "She considered apply."], a: 0, why: "consider + -ing." },
        { q: "Choose the correct sentence.", o: ["Despite losing the final, they kept training.", "Despite to lose the final, they kept to train.", "Despite lose, they kept train."], a: 0, why: "Preposition + -ing; keep + -ing." }
      ]
    ]
  }
];
