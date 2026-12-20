# Rolled Legends — generatore di personaggi 5ª edizione

Sito statico (HTML, CSS, JavaScript) + una piccola funzione serverless per l'AI. Non serve nessuna compilazione.

```
index.html          la pagina
css/style.css       grafica
js/config.js        ⚙️ impostazioni: nome del sito, AI, AdSense
js/engine.js        regole: caratteristiche, PF, CA, abilità, attacchi, privilegi, incantesimi (livelli 1-20)
js/i18n.js          traduzioni (it, en, fr, es, de, pt) e background originali
js/ai.js            storia/traduzioni (Gemini o Pollinations) e ritratto (Pollinations)
js/app.js           interfaccia, scheda modificabile, salvataggio, link, stampa, pubblicità
data/rules*.json    dati delle regole SRD 5.1 (+ nomi in italiano e testi in francese)
api/story.js        funzione Vercel che chiama Google Gemini con la tua chiave
credits.html        attribuzioni obbligatorie (non toglierle)
privacy.html        informativa: completa i campi tra [PARENTESI]
```

## 1. Provarlo sul PC
Serve un piccolo server locale (aprire index.html con doppio clic non funziona):
`npx serve .` oppure `python -m http.server` nella cartella, poi apri http://localhost:3000 (o :8000).
In locale l'AI usa solo Pollinations (la funzione Gemini gira solo su Vercel).

## 2. Metterlo online gratis (Vercel)
1. Carica questa cartella in un nuovo repository GitHub.
2. Su vercel.com → Add New → Project → importa il repository → Deploy (nessuna impostazione di build).
3. Chiave AI gratuita: su https://aistudio.google.com crea una API key. In Vercel → Settings → Environment Variables aggiungi `GEMINI_API_KEY` con la chiave, poi rifai il deploy.
   Senza chiave il sito funziona lo stesso: l'AI passa a Pollinations (gratis, più lenta) e, se anche quello non risponde, usa testi casuali.

## 3. Nome e indirizzo
Il nome provvisorio è "Rolled Legends". Per cambiarlo modifica `SITE_NAME` in `js/config.js` e il titolo in `index.html`.
Quando hai l'indirizzo definitivo, sostituisci `rolled-legends.vercel.app` in `index.html`, `sitemap.xml` e `robots.txt`.

## 4. Farsi trovare
1. Google Search Console → aggiungi il sito → invia `sitemap.xml`.
2. Bing Webmaster Tools → importa da Search Console.
3. Porta i primi visitatori: video su TikTok mentre generi un personaggio, post su Reddit (r/DnD, r/dndnext, r/DungeonsAndDragons_ITA), gruppi Facebook e server Discord di giocatori.

## 5. Pubblicità (AdSense)
1. Richiedi AdSense: di solito serve un dominio tuo (circa 10 €/anno), non un indirizzo .vercel.app.
2. Dopo l'approvazione inserisci in `js/config.js` il tuo `ADSENSE_CLIENT` (ca-pub-...) e gli ID dei 4 spazi (top, side, middle, bottom).
3. Sostituisci il contenuto di `ads.txt` con la riga che ti dà AdSense.
4. Per i visitatori europei attiva il banner cookie di Google (AdSense → Privacy e messaggi).
5. Completa `privacy.html` con nome ed email.

## Note
- Regole: SRD 5.1 (licenza CC-BY 4.0). Il nome "Dungeons & Dragons" non va usato come nome del sito o nel logo.
- Nomi di incantesimi e privilegi: tradotti in italiano e francese; in spagnolo, tedesco e portoghese restano in inglese. Le descrizioni sono in inglese (in francese per il francese) con il pulsante "Traduci" che usa l'AI.
- Limite AI per visitatore: `AI_DAILY_LIMIT` in `js/config.js` (5 al giorno). La scheda si genera sempre senza limiti.
