// Shared renderer for the "De qual Letra e esse som?" quiz pages.
// Each letra*.html calls renderQuiz("X"); the options come from QUIZ_DATA.
(function () {
  function renderQuiz(letter) {
    var options = (window.QUIZ_DATA || {})[letter];
    if (!options) {
      console.error("No quiz data for letter: " + letter);
      return;
    }

    document.title = "Letra " + letter;

    var heading = document.createElement("h1");
    heading.textContent = "De qual Letra \u00e9 esse som?";

    var box = document.createElement("div");
    box.className = "box";
    options.forEach(function (option) {
      var link = document.createElement("a");
      link.href = option.href;
      link.textContent = option.label;
      box.appendChild(link);
    });

    var voltar = document.createElement("a");
    voltar.href = "Principal.html";
    voltar.textContent = "Voltar";

    document.body.append(heading, box, voltar);
  }

  window.renderQuiz = renderQuiz;
})();
