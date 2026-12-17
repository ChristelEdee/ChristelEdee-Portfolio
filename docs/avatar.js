(() => {
  const widget = document.querySelector(".avatar-widget");
  const button = widget.querySelector(".avatar-trigger");
  const bubble = widget.querySelector(".avatar-bubble");
  const french = document.documentElement.lang.startsWith("fr");
  const qualities = french ? [
    "Je suis ponctuelle. Je tiens à arriver à l’heure.",
    "Je reste organisée pour savoir ce qui mérite mon attention en premier.",
    "Je reste patiente quand il faut plusieurs essais pour résoudre un problème.",
    "Je suis fiable. Quand je m’engage à faire quelque chose, je le fais.",
    "Sous pression, je garde mon calme et je me concentre sur la prochaine étape.",
    "Je gère mon temps en découpant les grosses tâches en petites étapes.",
    "Je prends mon travail au sérieux et je traite mes collègues avec respect.",
    "J’ai envie d’apprendre, surtout quand je peux essayer quelque chose de nouveau.",
    "J’aime trouver des idées créatives qui donnent leur propre personnalité à mes projets.",
  ] : [
    "I’m punctual. I make it a point to show up on time.",
    "I stay organized so I know what needs my attention next.",
    "I’m patient when a problem takes a few tries to solve.",
    "I’m reliable. When I commit to something, I follow through.",
    "Under pressure, I stay calm and focus on what I can do next.",
    "I manage my time by breaking big tasks into smaller steps.",
    "I take my work seriously and treat the people I work with respectfully.",
    "I’m willing to learn, especially when I get to try something new.",
    "I like finding creative ways to give a project its own personality.",
  ];
  let index = 0;
  let resetTimer;

  button.addEventListener("click", () => {
    window.clearTimeout(resetTimer);
    bubble.hidden = false;
    bubble.textContent = qualities[index];
    index = (index + 1) % qualities.length;
    widget.classList.add("is-talking");

    resetTimer = window.setTimeout(() => {
      bubble.hidden = true;
      bubble.textContent = "";
      widget.classList.remove("is-talking");
    }, 5000);
  });

  widget.hidden = false;
})();
