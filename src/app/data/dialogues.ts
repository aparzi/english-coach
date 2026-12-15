import { Dialogue } from '../core/models';

export const DIALOGUES: Dialogue[] = [
  {
    id: 'coffee',
    title: 'Al bar',
    emoji: '☕',
    level: 'A1',
    partner: 'Emma, barista',
    setting: 'Sei in un caffè a Londra e vuoi ordinare.',
    steps: [
      {
        bot: 'Hi there! What can I get you?',
        botIt: 'Ciao! Cosa ti porto?',
        options: [
          { en: "Hi! Can I have a cappuccino, please?", it: 'Ciao! Posso avere un cappuccino, per favore?', quality: 'best' },
          { en: 'I just want some coffee, nothing fancy.', it: 'Voglio caffè.', quality: 'ok', feedback: 'Comprensibile ma un po’ brusco. "Can I have…, please?" è più cortese.' },
          { en: "I am a coffee, extra hot, if that's possible.", it: 'Io sono un caffè.', quality: 'wrong', feedback: '"I am a coffee" significa "io sono un caffè" 😄. Usa "Can I have a coffee?".' },
        ],
      },
      {
        bot: 'Sure! Small, medium or large?',
        botIt: 'Certo! Piccolo, medio o grande?',
        options: [
          { en: 'Medium, please.', it: 'Medio, per favore.', quality: 'best' },
          { en: 'Medium is good for me today.', it: 'Medio.', quality: 'ok', feedback: 'Va bene! Aggiungere "please" suona più gentile.' },
          { en: 'Yes, please, that one sounds great.', it: 'Sì, per favore.', quality: 'wrong', feedback: 'Ti ha chiesto una scelta tra tre misure, non una domanda sì/no.' },
        ],
      },
      {
        bot: 'Is that for here or to take away?',
        botIt: 'È da consumare qui o da portare via?',
        options: [
          { en: "For here, please.", it: 'Qui, per favore.', quality: 'best' },
          { en: 'To take away, thanks.', it: 'Da portare via, grazie.', quality: 'best' },
          { en: 'I take here, is that okay for you?', it: 'Io prendo qui.', quality: 'wrong', feedback: 'Si dice "for here" (qui) oppure "to take away / to go" (da asporto).' },
        ],
      },
      {
        bot: 'Would you like anything to eat with that?',
        botIt: 'Vuoi qualcosa da mangiare insieme?',
        options: [
          { en: "Yes, I'd like a croissant, please.", it: 'Sì, vorrei un croissant, per favore.', quality: 'best' },
          { en: "No, thank you. That's all.", it: 'No grazie, è tutto.', quality: 'best' },
          { en: 'Yes, I would like eat something, maybe.', it: 'Sì, vorrei mangiare.', quality: 'wrong', feedback: 'Dopo "would like" serve "to": "I would like to eat…", e poi devi dire cosa.' },
        ],
      },
      {
        bot: "Great. That's four pounds fifty, please.",
        botIt: 'Perfetto. Sono quattro sterline e cinquanta, per favore.',
        options: [
          { en: 'Can I pay by card?', it: 'Posso pagare con la carta?', quality: 'best' },
          { en: 'Here you are.', it: 'Ecco a lei.', quality: 'best' },
          { en: "How much it costs, exactly, if you don't mind?", it: 'Quanto costa?', quality: 'wrong', feedback: 'Te l’ha appena detto 😉. E comunque la domanda corretta è "How much does it cost?".' },
        ],
      },
    ],
    closing: "Perfect, here's your receipt. Have a lovely day!",
    closingIt: 'Perfetto, ecco lo scontrino. Buona giornata!',
  },
  {
    id: 'new-friend',
    title: 'Nuova conoscenza',
    emoji: '🤝',
    level: 'A1',
    partner: 'Jake, a una festa',
    setting: 'Sei a una festa e un ragazzo inizia a parlarti.',
    steps: [
      {
        bot: "Hey! I don't think we've met. I'm Jake.",
        botIt: 'Ehi! Non credo ci conosciamo. Sono Jake.',
        options: [
          { en: "Hi Jake, nice to meet you! I'm Luca.", it: 'Ciao Jake, piacere! Sono Luca.', quality: 'best' },
          { en: 'Hello there, my name Luca, how are you?', it: 'Ciao. Mio nome Luca.', quality: 'ok', feedback: 'Manca il verbo: "My name is Luca".' },
          { en: 'I am fine, thanks very much indeed, really.', it: 'Sto bene, grazie.', quality: 'wrong', feedback: 'Non ti ha chiesto come stai: si stava presentando.' },
        ],
      },
      {
        bot: 'Nice to meet you too! So, where are you from?',
        botIt: 'Piacere mio! Allora, di dove sei?',
        options: [
          { en: "I'm from Italy, from Bologna.", it: 'Sono italiano, di Bologna.', quality: 'best' },
          { en: 'I come from Italy.', it: 'Vengo dall’Italia.', quality: 'best' },
          { en: 'I am of Italy, from the north part.', it: 'Sono di Italia.', quality: 'wrong', feedback: 'In inglese si usa "from": "I\'m from Italy".' },
        ],
      },
      {
        bot: 'Oh, cool! And what do you do?',
        botIt: 'Che bello! E che lavoro fai?',
        options: [
          { en: "I'm a software developer.", it: 'Sono uno sviluppatore software.', quality: 'best' },
          { en: 'I work in an office.', it: 'Lavoro in un ufficio.', quality: 'ok', feedback: 'Va bene, ma puoi essere più specifico: "I\'m a…" + professione.' },
          { en: 'I do many things now, every day, actually.', it: 'Faccio molte cose adesso.', quality: 'wrong', feedback: '"What do you do?" chiede il tuo lavoro, non cosa stai facendo.' },
        ],
      },
      {
        bot: 'That sounds interesting! How long have you been here in London?',
        botIt: 'Interessante! Da quanto tempo sei qui a Londra?',
        options: [
          { en: "I've been here for two months.", it: 'Sono qui da due mesi.', quality: 'best' },
          { en: 'I am here since two months, more or less.', it: 'Sono qui da due mesi.', quality: 'wrong', feedback: 'Errore tipico degli italiani! Usa il present perfect: "I\'ve been here for two months".' },
          { en: 'Two months.', it: 'Due mesi.', quality: 'ok', feedback: 'Corretto e naturale, ma prova la frase completa: "I\'ve been here for two months".' },
        ],
      },
      {
        bot: 'Nice! Do you want to grab a drink with us later?',
        botIt: 'Bello! Vuoi bere qualcosa con noi più tardi?',
        options: [
          { en: "Sure, I'd love to!", it: 'Certo, mi farebbe piacere!', quality: 'best' },
          { en: "Thanks, but I can't tonight. Maybe next time?", it: 'Grazie, ma stasera non posso. Magari la prossima volta?', quality: 'best' },
          { en: 'Yes, I love, very much, thank you so much!', it: 'Sì, amo.', quality: 'wrong', feedback: 'Si dice "I\'d love to!" (mi piacerebbe molto).' },
        ],
      },
    ],
    closing: 'Awesome. Let me introduce you to my friends!',
    closingIt: 'Fantastico. Ti presento i miei amici!',
  },
  {
    id: 'hotel',
    title: 'Check-in in hotel',
    emoji: '🏨',
    level: 'A2',
    partner: 'Receptionist',
    setting: 'Arrivi in hotel a New York con una prenotazione.',
    steps: [
      {
        bot: 'Good evening, welcome to the Grand Hotel. How can I help you?',
        botIt: 'Buonasera, benvenuto al Grand Hotel. Come posso aiutarla?',
        options: [
          { en: "Good evening. I have a reservation under the name Rossi.", it: 'Buonasera. Ho una prenotazione a nome Rossi.', quality: 'best' },
          { en: "Hi, I'd like to check in, please.", it: 'Salve, vorrei fare il check-in.', quality: 'best' },
          { en: 'I want a room now, please, right away.', it: 'Voglio una stanza ora.', quality: 'ok', feedback: 'Un po’ diretto. "I have a reservation" o "I\'d like to check in" sono più adatti.' },
        ],
      },
      {
        bot: 'Let me check… Yes, a double room for three nights. Could I see your passport, please?',
        botIt: 'Controllo… Sì, una doppia per tre notti. Posso vedere il suo passaporto?',
        options: [
          { en: 'Of course, here you are.', it: 'Certo, ecco a lei.', quality: 'best' },
          { en: 'Yes, take it, please.', it: 'Sì, prendi.', quality: 'ok', feedback: 'Si capisce, ma "Here you are" è la formula naturale.' },
          { en: "I don't have a reservation.", it: 'Non ho una prenotazione.', quality: 'wrong', feedback: 'Ha appena trovato la tua prenotazione!' },
        ],
      },
      {
        bot: 'Thank you. Breakfast is served from seven to ten. Would you like a wake-up call?',
        botIt: 'Grazie. La colazione è dalle 7 alle 10. Desidera la sveglia telefonica?',
        options: [
          { en: 'Yes, please. At seven thirty, if possible.', it: 'Sì, alle 7:30 se possibile.', quality: 'best' },
          { en: "No, thanks. I'll use my phone.", it: 'No grazie, uso il telefono.', quality: 'best' },
          { en: 'I wake up me alone, every single morning.', it: 'Mi sveglio da solo.', quality: 'wrong', feedback: 'Il riflessivo non si traduce così. Meglio: "No thanks, I\'ll set an alarm".' },
        ],
      },
      {
        bot: 'Certainly. Is there anything else I can do for you?',
        botIt: 'Certamente. Posso fare altro per lei?',
        options: [
          { en: "What's the Wi-Fi password, please?", it: 'Qual è la password del Wi-Fi?', quality: 'best' },
          { en: 'Could you recommend a good restaurant nearby?', it: 'Mi consiglia un buon ristorante qui vicino?', quality: 'best' },
          { en: 'Can you suggest me a restaurant?', it: 'Mi suggerisce un ristorante?', quality: 'ok', feedback: '"Suggest" non regge il "me" diretto: "Can you suggest a restaurant?" o "recommend".' },
        ],
      },
      {
        bot: "Here's your key card. Your room is five one two, on the fifth floor. The lift is on your right.",
        botIt: 'Ecco la tessera. La stanza è la 512, al quinto piano. L’ascensore è alla sua destra.',
        options: [
          { en: 'Thank you very much. Have a good night!', it: 'Grazie mille. Buona serata!', quality: 'best' },
          { en: 'Thanks a lot!', it: 'Grazie mille!', quality: 'best' },
          { en: 'Where is the lift, exactly, from here?', it: 'Dov’è l’ascensore?', quality: 'wrong', feedback: 'Ascolta bene: ha detto "on your right", alla tua destra.' },
        ],
      },
    ],
    closing: 'Enjoy your stay with us!',
    closingIt: 'Buon soggiorno!',
  },
  {
    id: 'doctor',
    title: 'Dal medico',
    emoji: '🩺',
    level: 'A2',
    partner: 'Dr. Patel',
    setting: 'Non ti senti bene e vai dal medico.',
    steps: [
      {
        bot: 'Hello, please take a seat. What seems to be the problem?',
        botIt: 'Salve, si sieda. Qual è il problema?',
        options: [
          { en: "I've had a bad headache and a sore throat since Monday.", it: 'Ho un forte mal di testa e mal di gola da lunedì.', quality: 'best' },
          { en: 'I feel sick, really sick, since this morning.', it: 'Mi sento male.', quality: 'ok', feedback: 'Ok, ma attenzione: "sick" spesso significa "ho la nausea". Prova a descrivere i sintomi.' },
          { en: 'I have pain of head, it is very bad today.', it: 'Ho dolore di testa.', quality: 'wrong', feedback: 'Si dice "I have a headache".' },
        ],
      },
      {
        bot: 'I see. Do you have a temperature?',
        botIt: 'Capisco. Ha la febbre?',
        options: [
          { en: 'Yes, about thirty-eight degrees last night.', it: 'Sì, circa 38 ieri sera.', quality: 'best' },
          { en: "No, I don't think so.", it: 'No, non credo.', quality: 'best' },
          { en: 'The temperature outside is cold, especially tonight.', it: 'Fuori fa freddo.', quality: 'wrong', feedback: '"Temperature" qui significa febbre, non il meteo.' },
        ],
      },
      {
        bot: 'Are you taking any medication at the moment?',
        botIt: 'Sta prendendo dei farmaci al momento?',
        options: [
          { en: "Just some paracetamol, but it doesn't help much.", it: 'Solo un po’ di paracetamolo, ma non aiuta molto.', quality: 'best' },
          { en: 'No, nothing.', it: 'No, niente.', quality: 'best' },
          { en: 'I am taking a coffee, actually, every morning.', it: 'Sto prendendo un caffè.', quality: 'wrong', feedback: 'Haha, "medication" significa farmaci.' },
        ],
      },
      {
        bot: "It looks like a throat infection. I'll prescribe you some antibiotics. Are you allergic to anything?",
        botIt: 'Sembra un’infezione alla gola. Le prescrivo degli antibiotici. È allergico a qualcosa?',
        options: [
          { en: "Not that I know of.", it: 'Non che io sappia.', quality: 'best' },
          { en: "Yes, I'm allergic to penicillin.", it: 'Sì, sono allergico alla penicillina.', quality: 'best' },
          { en: 'I am allergic of nothing, not at all, really.', it: 'Sono allergico di niente.', quality: 'wrong', feedback: 'La preposizione è "to": "allergic to". Per dire di no: "I\'m not allergic to anything".' },
        ],
      },
      {
        bot: 'Take one tablet twice a day for a week, and get plenty of rest.',
        botIt: 'Prenda una compressa due volte al giorno per una settimana e si riposi molto.',
        options: [
          { en: "Okay, thank you, doctor. Should I come back if it doesn't get better?", it: 'Ok, grazie dottore. Devo tornare se non migliora?', quality: 'best' },
          { en: 'Thank you, doctor.', it: 'Grazie, dottore.', quality: 'best' },
          { en: 'Two tablets one time, is that really correct?', it: 'Due compresse una volta?', quality: 'wrong', feedback: 'Attento: "one tablet twice a day" = una compressa due volte al giorno.' },
        ],
      },
    ],
    closing: 'Yes, come back if you still feel unwell in a few days. Get well soon!',
    closingIt: 'Sì, torni se fra qualche giorno sta ancora male. Guarisca presto!',
  },
  {
    id: 'directions',
    title: 'Chiedere indicazioni',
    emoji: '🗺️',
    level: 'A2',
    partner: 'Passante',
    setting: 'Ti sei perso a Dublino e cerchi la stazione.',
    steps: [
      {
        bot: 'You look a bit lost. Can I help you?',
        botIt: 'Sembri un po’ perso. Posso aiutarti?',
        options: [
          { en: "Yes, please! Could you tell me how to get to the train station?", it: 'Sì, grazie! Mi sa dire come arrivare alla stazione?', quality: 'best' },
          { en: 'Where is the station, exactly, from here?', it: 'Dov’è la stazione?', quality: 'ok', feedback: 'Corretto, ma "Could you tell me how to get to…?" è più cortese.' },
          { en: "No, I'm not lost at all, I'm actually Italian.", it: 'No, non sono perso. Sono italiano.', quality: 'wrong', feedback: 'Simpatico, ma hai bisogno di aiuto! 😄' },
        ],
      },
      {
        bot: "Sure. Go straight on until the traffic lights, then turn left.",
        botIt: 'Certo. Vai dritto fino al semaforo, poi gira a sinistra.',
        options: [
          { en: 'Straight on, then left at the lights. Got it.', it: 'Dritto, poi a sinistra al semaforo. Capito.', quality: 'best' },
          { en: 'Sorry, could you say that again more slowly?', it: 'Scusi, può ripetere più lentamente?', quality: 'best' },
          { en: 'Turn right at the lights, did you really say?', it: 'Giro a destra al semaforo?', quality: 'wrong', feedback: 'Ha detto "left" = sinistra.' },
        ],
      },
      {
        bot: "Then walk for about five minutes. It's opposite the big shopping centre.",
        botIt: 'Poi cammina per cinque minuti. È di fronte al grande centro commerciale.',
        options: [
          { en: 'Is it far from here?', it: 'È lontano da qui?', quality: 'ok', feedback: 'Ha già detto circa cinque minuti a piedi 😉' },
          { en: 'Opposite the shopping centre. Thank you so much!', it: 'Di fronte al centro commerciale. Grazie mille!', quality: 'best' },
          { en: 'Is it inside the shopping centre, or near it?', it: 'È dentro il centro commerciale?', quality: 'wrong', feedback: '"Opposite" significa "di fronte", non "dentro".' },
        ],
      },
    ],
    closing: "No problem. Have a safe trip!",
    closingIt: 'Figurati. Buon viaggio!',
  },
  {
    id: 'interview',
    title: 'Colloquio di lavoro',
    emoji: '💼',
    level: 'B1',
    partner: 'Sarah, HR manager',
    setting: 'Hai un colloquio online per un lavoro in un’azienda inglese.',
    steps: [
      {
        bot: 'Thanks for joining us today. Could you start by telling me a little about yourself?',
        botIt: 'Grazie per essere qui oggi. Può iniziare parlandomi un po’ di sé?',
        options: [
          { en: "Sure. I'm a project manager with five years of experience in the tech industry.", it: 'Certo. Sono un project manager con cinque anni di esperienza nel settore tech.', quality: 'best' },
          { en: 'I was born in nineteen ninety in Milan and I have two cats.', it: 'Sono nato nel 1990 a Milano e ho due gatti.', quality: 'ok', feedback: 'Grammaticalmente giusto, ma in un colloquio parla della tua carriera.' },
          { en: 'I have experience of five years, more or less.', it: 'Ho esperienza di cinque anni.', quality: 'wrong', feedback: 'Struttura italiana. Meglio: "I have five years of experience".' },
        ],
      },
      {
        bot: 'Great. Why are you interested in this position?',
        botIt: 'Ottimo. Perché è interessato a questa posizione?',
        options: [
          { en: "I'm looking for new challenges, and I really admire your company's products.", it: 'Cerco nuove sfide e ammiro molto i prodotti della vostra azienda.', quality: 'best' },
          { en: 'Because the salary is higher than my last job.', it: 'Perché lo stipendio è più alto.', quality: 'ok', feedback: 'Sincero, ma poco strategico 😅. Parla di crescita e interesse per l’azienda.' },
          { en: 'I am interesting in this job, very much indeed.', it: 'Sono interessante in questo lavoro.', quality: 'wrong', feedback: '"Interesting" = interessante; "interested" = interessato. E la preposizione è "in".' },
        ],
      },
      {
        bot: 'What would you say is your greatest strength?',
        botIt: 'Quale direbbe che è il suo punto di forza principale?',
        options: [
          { en: "I'm very organised and I'm good at handling tight deadlines.", it: 'Sono molto organizzato e bravo a gestire scadenze strette.', quality: 'best' },
          { en: 'I am a person very precise, about most things.', it: 'Sono una persona molto precisa.', quality: 'wrong', feedback: 'L’aggettivo va prima del nome: "a very precise person".' },
          { en: "I'm a hard worker, always have been, really.", it: 'Sono un gran lavoratore.', quality: 'ok', feedback: 'Bene, ma aggiungi un esempio concreto per renderlo convincente.' },
        ],
      },
      {
        bot: 'And what about a weakness?',
        botIt: 'E un punto debole?',
        options: [
          { en: "Sometimes I find it hard to delegate, but I'm working on it.", it: 'A volte faccio fatica a delegare, ma ci sto lavorando.', quality: 'best' },
          { en: "I don't have any weaknesses, not even one.", it: 'Non ho punti deboli.', quality: 'ok', feedback: 'Grammatica corretta, ma suona arrogante in un colloquio.' },
          { en: 'My weakness is that I am too much perfectionist.', it: 'Il mio difetto è che sono troppo perfezionista.', quality: 'wrong', feedback: 'Si dice "I\'m too much of a perfectionist" (ed è una risposta un po’ cliché!).' },
        ],
      },
      {
        bot: 'Thank you. Do you have any questions for us?',
        botIt: 'Grazie. Ha domande per noi?',
        options: [
          { en: 'Yes. What does a typical day look like for this role?', it: 'Sì. Com’è una giornata tipo in questo ruolo?', quality: 'best' },
          { en: 'What are the next steps in the process?', it: 'Quali sono i prossimi passi?', quality: 'best' },
          { en: 'No.', it: 'No.', quality: 'ok', feedback: 'Fare almeno una domanda mostra interesse.' },
        ],
      },
    ],
    closing: "Thank you, it was a pleasure talking to you. We'll be in touch by the end of the week.",
    closingIt: 'Grazie, è stato un piacere. Ci faremo sentire entro fine settimana.',
  },
  {
    id: 'restaurant-complaint',
    title: 'Un reclamo al ristorante',
    emoji: '🍽️',
    level: 'B1',
    partner: 'Cameriere',
    setting: 'Il tuo piatto è arrivato freddo e sbagliato.',
    steps: [
      {
        bot: 'Is everything alright with your meal?',
        botIt: 'Va tutto bene con il pasto?',
        options: [
          { en: "Actually, I'm afraid there's a problem. I ordered the salmon, but this is chicken.", it: 'In realtà temo ci sia un problema. Ho ordinato il salmone, ma questo è pollo.', quality: 'best' },
          { en: "This is wrong, this isn't what I ordered.", it: 'Questo è sbagliato.', quality: 'ok', feedback: 'Troppo secco. "I\'m afraid there\'s a problem" ammorbidisce molto.' },
          { en: 'Yes, everything is perfect, thank you so much.', it: 'Sì, tutto perfetto.', quality: 'wrong', feedback: 'Ma il piatto è sbagliato! Devi farlo notare.' },
        ],
      },
      {
        bot: "Oh, I'm so sorry about that. I'll bring you the salmon right away.",
        botIt: 'Oh, mi scusi tanto. Le porto subito il salmone.',
        options: [
          { en: 'Thank you. Also, could you make sure it’s hot this time?', it: 'Grazie. Può assicurarsi anche che sia caldo stavolta?', quality: 'best' },
          { en: "That's okay, thanks.", it: 'Va bene, grazie.', quality: 'best' },
          { en: 'You must to bring it fast, right now, please.', it: 'Lo deve portare veloce.', quality: 'wrong', feedback: 'Dopo "must" niente "to". E suona molto scortese.' },
        ],
      },
      {
        bot: "Of course. And please, let me offer you a free dessert for the inconvenience.",
        botIt: 'Certo. E mi permetta di offrirle un dolce per il disturbo.',
        options: [
          { en: "That's very kind of you, thank you!", it: 'Molto gentile, grazie!', quality: 'best' },
          { en: "Oh, that's not necessary, but thank you.", it: 'Oh, non è necessario, ma grazie.', quality: 'best' },
          { en: 'I am very kind, thank you, really, very much.', it: 'Sono molto gentile, grazie.', quality: 'wrong', feedback: 'Stai dicendo che TU sei gentile! Si dice "That\'s very kind of you".' },
        ],
      },
    ],
    closing: 'My pleasure. Again, sorry for the mix-up.',
    closingIt: 'Si figuri. Ancora scuse per il disguido.',
  },
  {
    id: 'meeting',
    title: 'Riunione di lavoro',
    emoji: '📊',
    level: 'B2',
    partner: 'Tom, team lead',
    setting: 'Riunione su un progetto in ritardo. Devi spiegare e proporre soluzioni.',
    steps: [
      {
        bot: "Right, let's get started. Where are we with the new release? I heard we're behind schedule.",
        botIt: 'Bene, iniziamo. A che punto siamo con il nuovo rilascio? Ho sentito che siamo in ritardo.',
        options: [
          { en: "Yes, unfortunately we're about a week behind. Testing has turned out to be the main bottleneck.", it: 'Sì, purtroppo siamo indietro di circa una settimana. Il testing si è rivelato il collo di bottiglia.', quality: 'best' },
          { en: 'We are in late of one week, approximately.', it: 'Siamo in ritardo di una settimana.', quality: 'wrong', feedback: 'Calco dall’italiano. Si dice "We\'re a week behind (schedule)".' },
          { en: "Yes, we're late, by about a week I think.", it: 'Sì, siamo in ritardo.', quality: 'ok', feedback: 'Corretto, ma in una riunione serve spiegare il perché.' },
        ],
      },
      {
        bot: 'I see. What do you suggest we do to catch up?',
        botIt: 'Capisco. Cosa suggerisci di fare per recuperare?',
        options: [
          { en: 'I suggest we bring in two more testers and postpone the less critical features.', it: 'Suggerisco di aggiungere due tester e posticipare le funzionalità meno critiche.', quality: 'best' },
          { en: 'I suggest to work on Saturday, and maybe Sunday too.', it: 'Suggerisco di lavorare sabato.', quality: 'wrong', feedback: '"Suggest" non vuole "to": "I suggest working…" o "I suggest (that) we work…".' },
          { en: 'Maybe we could work harder, somehow, this week?', it: 'Forse potremmo lavorare di più?', quality: 'ok', feedback: 'Grammaticalmente ok, ma troppo vago per una proposta.' },
        ],
      },
      {
        bot: "Postponing features might upset the client, though. How would you handle that?",
        botIt: 'Però posticipare le funzioni potrebbe scontentare il cliente. Come lo gestiresti?',
        options: [
          { en: "I'd be upfront with them and explain that it's better to deliver fewer features with higher quality.", it: 'Sarei trasparente e spiegherei che è meglio consegnare meno funzioni ma di qualità più alta.', quality: 'best' },
          { en: "I think we shouldn't tell them anything at all.", it: 'Penso che non dovremmo dirgli niente.', quality: 'ok', feedback: 'Grammatica giusta, ma strategia discutibile 😬.' },
          { en: 'I would explain them the situation, in full detail.', it: 'Gli spiegherei la situazione.', quality: 'wrong', feedback: '"Explain" non regge l\'oggetto diretto della persona: "explain the situation to them".' },
        ],
      },
      {
        bot: "Fair enough. Can you put together a revised plan by Thursday?",
        botIt: 'Giusto. Riesci a preparare un piano rivisto entro giovedì?',
        options: [
          { en: "Sure, I'll have it on your desk by Thursday morning.", it: 'Certo, l’avrai sulla scrivania entro giovedì mattina.', quality: 'best' },
          { en: "That might be tight, but I'll do my best. Could we say Thursday afternoon?", it: 'È un po’ stretto, ma farò del mio meglio. Possiamo dire giovedì pomeriggio?', quality: 'best' },
          { en: 'Yes, until Thursday, that should be fine, I hope.', it: 'Sì, fino a giovedì.', quality: 'wrong', feedback: '"Until" = fino a (durata). Per una scadenza si usa "by Thursday".' },
        ],
      },
    ],
    closing: "Great, thanks. Let's call it a day then.",
    closingIt: 'Perfetto, grazie. Chiudiamo qui per oggi.',
  },
];
