# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript (Vite), static build, deploy su Vercel. Scelta dell'utente: "React/TypeScript".

## Users

Candidati che si preparano a colloqui tecnici di informatica, a livello junior, intermedio o senior. Usano il simulatore per ripassare concetti in pochi minuti, di solito prima di un colloquio, da browser (desktop e mobile).

## Product Purpose

Simulatore di domande tecniche da colloquio: l'utente sceglie argomento e livello, riceve una domanda a quattro opzioni scelta a caso, e se sbaglia vede la spiegazione e le fonti per approfondire. Il successo è che l'utente riesca a ripassare un argomento in pochi minuti e capisca dove è debole.

## Positioning

Nessun account, nessun dato: il simulatore gira interamente nel browser, senza login né tracciamento.

## Operating Context

Uso breve e ripetuto, da browser, sia su desktop sia su smartphone. Nessun ambiente di lavoro o strumento richiesto. Deploy statico su Vercel.

## Capabilities and Constraints

- Argomenti: algoritmi, database, networking, sistemi operativi, sicurezza, system design.
- Livelli: Junior (1), Intermedio (2), Senior (3).
- Domanda random tra quelle di argomento e livello, con esclusione dell'ultima vista quando possibile.
- Nessun backend, nessuna auth, nessun database: le domande stanno in `src/data/<argomento>.json`.
- Lingua: italiano. Traduzione in inglese prevista in futuro, non ancora decisa.
- Undecided: modalità simulazione con tempo limite o sequenza di domande, non scelta.

## Evidence on Hand

- 1680 domande in `src/data/<argomento>.json` (7 argomenti × 3 livelli × 80).
- Ogni domanda ha fonti (MDN, RFC, PostgreSQL docs, OWASP, Wikipedia). Le fonti non sono ancora state verificate una per una: va fatto prima di pubblicare.

## Product Principles

- Il simulatore deve restare veloce da usare: una domanda alla volta, risposta immediata.
- Ogni risposta, giusta o sbagliata, porta a una spiegazione e a fonti primarie per approfondire.
- Le quattro opzioni hanno lunghezza simile e distrattori plausibili: la forma non deve rivelare la risposta.
- Nessuna raccolta di dati personali, nessun account.
- Le domande devono essere corrette e verificabili: il contenuto viene prima della presentazione.
