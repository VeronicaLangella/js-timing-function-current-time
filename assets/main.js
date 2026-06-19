console.log("script caricato");

const time = document.querySelector("h1");

setInterval(() => {
    time.textContent = new Date().toLocaleTimeString();

}, 100);