# OxyGrp — Sito Link-in-Bio Ufficiale

Sito statico mobile-first (zero dipendenze esterne, font `Plus Jakarta Sans` offline, doppio tema **OLED Scuro `#09090B`** / **Grigio Nebbia `#EDEFF2`**) pensato come **Link in bio** per la pagina Instagram `@oxygrp`.

## Come pubblicarlo online gratis in 60 secondi

### Opzione 1 — Netlify Drop *(più veloce, zero comandi)*
1. Apri [app.netlify.com/drop](https://app.netlify.com/drop) (accedi con il tuo account Netlify già usato per `swipepress.netlify.app`).
2. Trascina l'intera cartella `oxygrp-site` nella pagina.
3. Vai su **Site configuration → Change site name** e impostalo su **`oxygrp`** → avrai subito **`https://oxygrp.netlify.app`** da incollare nella bio di Instagram!

### Opzione 2 — GitHub Pages (`https://oxygrp.github.io`)
1. Crea su GitHub (nell'organizzazione/account `OxyGrp`) un repository pubblico chiamato esattamente **`oxygrp.github.io`**.
2. Carica i file di questa cartella nel branch `main` e attiva **Settings → Pages → Branch `main` / root**.
3. Il sito sarà live su **`https://oxygrp.github.io`** con HTTPS automatico.

## Come aggiungere nuove app in futuro
Duplica il blocco `<section class="card app-spotlight">...</section>` in `index.html` per ogni nuova app firmata **OxyGrp** (mantenendo sempre il profilo studio al centro).
