// === RIFERIMENTI ELEMENTI HTML ===
const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");
const resetBtn = document.getElementById("resetBtn");

// === FUNZIONE PER AGGIUNGERE MESSAGGI IN CHAT ===
function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

// === MESSAGGIO INIZIALE ===
addMessage(
  "Ciao 🌿 sono CalmaMente. Sono qui per aiutarti a gestire stress e studio, un passo alla volta. Come ti senti oggi?",
  "bot"
);

// === FUNZIONE PRINCIPALE DI RISPOSTA (DEMO) ===
function send(text) {
  // messaggio utente
  addMessage(text, "user");

  // placeholder risposta
  addMessage("…", "bot");
  const lastBot = chat.lastChild;

  // simulazione tempo di risposta
  setTimeout(() => {
    const t = text.toLowerCase();

    // RISPOSTE SIMULATE (LOGICA SEMPLICE)
    if (t.includes("ansia") || t.includes("paura") || t.includes("panico")) {
      lastBot.textContent =
        "Capisco che ti senti in ansia. È una sensazione comune in questo periodo. Possiamo fermarci un attimo e scegliere un piccolo passo: preferisci una breve pausa o organizzare lo studio?";
    } else if (t.includes("non riesco") || t.includes("blocc")) {
      lastBot.textContent =
        "Quando ci si sente bloccati, iniziare è la parte più difficile. Possiamo provare con un micro-obiettivo di 10 minuti, senza pressioni. Ti va?";
    } else if (t.includes("pausa") || t.includes("stanca") || t.includes("stanco")) {
      lastBot.textContent =
        "Facciamo una pausa breve. Prova a fare tre respiri lenti: inspira contando fino a 4, espira contando fino a 6. Poi dimmi come ti senti.";
    } else if (t.includes("piano") || t.includes("studiare")) {
      lastBot.textContent =
        "Proviamo a creare un piano leggero per oggi:\n• 10 min ripasso\n• 5 min pausa\n• 20 min studio mirato\n• 5 min pausa\n• 10 min riepilogo\nRicorda: puoi fermarti quando vuoi.";
    } else {
      lastBot.textContent =
        "Sono qui con te. Vuoi raccontarmi cosa ti pesa di più oggi, oppure preferisci partire da qualcosa di pratico?";
    }
  }, 900);
}

// === INVIO DA INPUT ===
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  send(text);
});

// === BOTTONI RAPIDI (CHIPS) ===
document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    send(btn.dataset.text);
  });
});

// === RESET CHAT ===
resetBtn.addEventListener("click", () => {
  chat.innerHTML = "";
  addMessage(
    "Ciao 🌿 sono CalmaMente. Come ti senti adesso?",
    "bot"
  );
});