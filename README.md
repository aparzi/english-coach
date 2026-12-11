# English Coach 🇬🇧

La tua app personale per imparare l'inglese. È un'app web in Angular 22, pensata prima di tutto per il telefono e installabile come app (PWA). Funziona anche offline.

## Cosa c'è dentro

| Modalità | Cosa fa |
|---|---|
| 🌱 **Parole nuove** | 5 parole alla volta, scelte per livello (A1–B2) e argomento, con pronuncia ed esempio. Alla fine c'è un mini-test. |
| 🃏 **Flashcard / Ripasso** | Ripasso distanziato (sistema Leitner): ogni parola torna dopo 1, 2, 4, 7, 15 e 30 giorni. Se la sbagli, riparte da capo. |
| 🎯 **Quiz** | 10 domande da 5 tipi diversi: significato, traduzione, ascolto, scrittura e completamento di frasi. |
| 💬 **Dialoghi** | Conversazioni simulate (bar, hotel, medico, colloquio, riunione…). Puoi rispondere in 3 modi: scegliendo, scrivendo liberamente o **parlando al microfono**. Un "coach" corregge gli errori tipici degli italiani. |
| 📚 **Parole** | Dizionario con ricerca e filtri per livello e per stato (nuova, in studio, padroneggiata). |

In più trovi XP, la serie di giorni consecutivi 🔥, un obiettivo giornaliero, la parola del giorno, la modalità scura automatica e l'export/import dei progressi.

Contenuti: circa 240 parole (con phrasal verbs, falsi amici e modi di dire) e 8 dialoghi.

## Avviarla sul computer

```bash
npm install
npm start          # http://localhost:4200
```

Nota: la modalità offline (service worker) si attiva solo nella build di produzione:

```bash
npm run build
npx http-server dist/english-coach/browser -p 8080
```

## Installarla sul telefono

Una PWA deve essere servita in **HTTPS**. Il modo più rapido è un hosting statico gratuito.

**Opzione A, Netlify Drop (senza account tecnico, 2 minuti)**
1. `npm run build`
2. Vai su https://app.netlify.com/drop e trascina la cartella `dist/english-coach/browser`.
3. Apri il link che ti dà dal telefono.

**Opzione B, Vercel o Netlify collegati a GitHub**
Carica il progetto su un repository GitHub e importalo su Vercel o Netlify. I file `vercel.json` e `netlify.toml` sono già configurati. Da lì in poi, ogni push aggiorna l'app.

**Opzione C, GitHub Pages (gratis, aggiornamento automatico)**
1. Crea un repository su GitHub, ad esempio `english-coach`, e caricaci il contenuto del progetto (anche la cartella nascosta `.github`).
2. Nel repository vai su *Settings → Pages → Build and deployment → Source* e scegli **GitHub Actions**.
3. Ogni push su `main` compila e pubblica l'app su `https://tuonome.github.io/english-coach/`. Puoi seguire l'avanzamento nella scheda *Actions*.

Il workflow `.github/workflows/deploy.yml` imposta da solo la sottocartella giusta e crea il `404.html` che serve ai link interni.

**Poi, dal telefono:**
- **Android (Chrome):** menu ⋮ → *Installa app* / *Aggiungi a schermata Home*
- **iPhone (Safari):** tasto Condividi → *Aggiungi alla schermata Home*

## Dove modificare i contenuti

- `src/app/data/words.ts`: il vocabolario. Aggiungi righe `['word', 'traduzione', 'Example sentence.']` dentro un gruppo.
- `src/app/data/dialogues.ts`: i dialoghi. Ogni battuta ha 2–3 risposte marcate `best`, `ok` o `wrong`, con un feedback in italiano.

## Note tecniche

- Angular 22 con componenti standalone, signals e senza zone.js. Le pagine sono caricate in modo lazy.
- I progressi sono salvati in `localStorage`, solo sul dispositivo. Usa *Impostazioni → Esporta* per fare un backup.
- La voce usa la sintesi vocale del sistema (Web Speech API). Su Android e iPhone puoi scegliere la voce inglese nelle impostazioni.
- Il riconoscimento vocale funziona su Chrome (Android/desktop) e su Safari recente. Dove non è disponibile, il pulsante *Parla* non compare.
