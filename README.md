# Esercizio
Mostra l'orario corrente aggiornandolo ogni secondo.

## Codifica
```js
const time = document.querySelector("h1");

setInterval(() => {
    time.textContent = new Date().toLocaleTimeString();

}, 100);

```