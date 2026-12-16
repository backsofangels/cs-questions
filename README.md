# Simulatore domande tecniche

Webapp React + TypeScript (Vite) per allenarsi a domande tecniche da colloquio. Scegli argomento e livello, ricevi una domanda random a quattro opzioni, e se sbagli vedi la spiegazione e le fonti per approfondire.

Nessun backend, nessuna auth: le domande stanno in `src/data/<argomento>.json`, un file per argomento.

## Avvio locale

```powershell
npm install
npm run dev
```

## Test e build

```powershell
npm test
npm run build
```

## Deploy su Vercel

Importa la repo su Vercel: framework preset Vite, build command `npm run build`, output `dist`. Nessuna variabile d'ambiente.

## Aggiungere domande

Ogni voce nel file dell'argomento (`src/data/<argomento>.json`):

```json
{
  "id": "db-2-3",
  "topic": "database",
  "level": 2,
  "question": "...",
  "options": ["...", "...", "...", "..."],
  "answer": 1,
  "explanation": "...",
  "sources": ["https://..."]
}
```

- `answer` è l'indice 0-based dell'opzione corretta.
- `topic`: `algoritmi`, `database`, `networking`, `sistemi-operativi`, `sicurezza`, `system-design`.
- `level`: `1` Junior, `2` Intermedio, `3` Senior.
- Le fonti devono essere URL primari e stabili (MDN, docs ufficiali, RFC, OWASP).
