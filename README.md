# Casa Riposo Diffusa

Long Life Hack 2026 · Challenge 1 · Welfare & Comunità

Il quartiere come rete viva di prevenzione, aiuto reciproco e sicurezza quotidiana.

## Avvio in locale

```bash
npm install
npm run dev
```

- App per l'ospite: `http://localhost:5173/#anziano`
- Dashboard coordinamento: `http://localhost:5173/#coordinatore`

Apri le due pagine in due finestre affiancate: si aggiornano a vicenda in tempo reale.

## Struttura

| File | Cosa contiene |
| --- | --- |
| `src/elder/` | App per l'ospite: Almanacco (check-in), Campanello, Attività, Impostazioni, Segnala truffa |
| `src/coordinator/` | Dashboard: stato check-in, richieste, segnalazioni, procedura di escalation |
| `src/lib/store.js` | Dati condivisi. Oggi usa localStorage; da sostituire con Supabase |
| `src/lib/content.js` | Contenuti dell'Almanacco e attività (in futuro da WordPress via REST/RSS) |
| `src/lib/speech.js` | Lettura ad alta voce e comandi vocali (Web Speech API del browser) |

## Accessibilità

- Testo in tre grandezze, alto contrasto, lettura ad alta voce in ogni pagina
- Font Atkinson Hyperlegible, pensato per chi vede poco
- Pulsanti grandi con etichetta testuale, nessun gesto nascosto

## Regole

Nessuna diagnosi, nessuna valutazione del rischio individuale, nessun consiglio su farmaci.
Solo dati sintetici. Per la salute: medico, farmacista o SSN. Emergenze: 112.

## Pubblicazione

Il workflow `.github/workflows/deploy.yml` pubblica su GitHub Pages a ogni push su `main`
(Settings → Pages → Source: GitHub Actions).
