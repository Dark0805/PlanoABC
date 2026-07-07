const { loadHTML, getLetterFiles } = require('./helpers');

describe('Game Logic - Alphabet Quiz', () => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letterFiles = getLetterFiles();

  test('all 26 letter pages exist', () => {
    expect(letterFiles.length).toBe(26);
    for (const letter of alphabet) {
      expect(letterFiles).toContain(`letra${letter}.html`);
    }
  });

  describe('Correct answer progression (A→B→C→...→Z→Venceu)', () => {
    for (let i = 0; i < alphabet.length; i++) {
      const letter = alphabet[i];
      const filename = `letra${letter}.html`;
      const expectedNext =
        i < alphabet.length - 1
          ? `letra${alphabet[i + 1]}.html`
          : 'Venceu.html';

      test(`letra${letter}.html correct answer leads to ${expectedNext}`, () => {
        const doc = loadHTML(filename);
        const links = doc.querySelectorAll('.box a');
        const correctLink = Array.from(links).find(
          (a) => a.getAttribute('href') === expectedNext
        );
        expect(correctLink).not.toBeNull();
      });
    }
  });

  describe('Correct answer matches the page letter', () => {
    for (const letter of alphabet) {
      const filename = `letra${letter}.html`;

      test(`letra${letter}.html correct answer displays letter "${letter}"`, () => {
        const doc = loadHTML(filename);
        const links = doc.querySelectorAll('.box a');
        const nextFile =
          letter === 'Z'
            ? 'Venceu.html'
            : `letra${alphabet[alphabet.indexOf(letter) + 1]}.html`;
        const correctLink = Array.from(links).find(
          (a) => a.getAttribute('href') === nextFile
        );
        expect(correctLink).not.toBeNull();
        expect(correctLink.textContent.trim()).toBe(letter);
      });
    }
  });

  describe('Each letter page has exactly 5 answer choices', () => {
    for (const letter of alphabet) {
      const filename = `letra${letter}.html`;

      test(`letra${letter}.html has 5 choices`, () => {
        const doc = loadHTML(filename);
        const links = doc.querySelectorAll('.box a');
        expect(links.length).toBe(5);
      });
    }
  });

  describe('Each letter page has the question heading', () => {
    for (const letter of alphabet) {
      const filename = `letra${letter}.html`;

      test(`letra${letter}.html asks "De qual Letra é esse som?"`, () => {
        const doc = loadHTML(filename);
        const h1 = doc.querySelector('h1');
        expect(h1).not.toBeNull();
        expect(h1.textContent).toBe('De qual Letra é esse som?');
      });
    }
  });

  describe('Wrong answers lead to Perdeu.html', () => {
    for (const letter of alphabet) {
      const filename = `letra${letter}.html`;

      test(`letra${letter}.html wrong answers link to Perdeu.html`, () => {
        const doc = loadHTML(filename);
        const links = doc.querySelectorAll('.box a');
        const nextFile =
          letter === 'Z'
            ? 'Venceu.html'
            : `letra${alphabet[alphabet.indexOf(letter) + 1]}.html`;
        const wrongLinks = Array.from(links).filter(
          (a) => a.getAttribute('href') !== nextFile
        );
        expect(wrongLinks.length).toBe(4);
        for (const link of wrongLinks) {
          expect(link.getAttribute('href')).toBe('Perdeu.html');
        }
      });
    }
  });

  describe('Each letter page has a "Voltar" back link', () => {
    for (const letter of alphabet) {
      const filename = `letra${letter}.html`;

      test(`letra${letter}.html has "Voltar" link to Principal.html`, () => {
        const doc = loadHTML(filename);
        const backLink = doc.querySelector('a[href="Principal.html"]');
        expect(backLink).not.toBeNull();
        expect(backLink.textContent).toBe('Voltar');
      });
    }
  });

  describe('Answer choices are all unique uppercase letters', () => {
    for (const letter of alphabet) {
      const filename = `letra${letter}.html`;

      test(`letra${letter}.html has unique single-letter choices`, () => {
        const doc = loadHTML(filename);
        const links = doc.querySelectorAll('.box a');
        const choices = Array.from(links).map((a) => a.textContent.trim());
        for (const choice of choices) {
          expect(choice).toMatch(/^[A-Z]$/);
        }
        const uniqueChoices = new Set(choices);
        expect(uniqueChoices.size).toBe(5);
      });
    }
  });

  describe('Full game walkthrough (all correct)', () => {
    test('completing all letters A-Z leads to Venceu.html', () => {
      let currentPage = 'letraA.html';
      const visited = [];

      while (currentPage !== 'Venceu.html') {
        visited.push(currentPage);
        const doc = loadHTML(currentPage);
        const links = doc.querySelectorAll('.box a');
        const correctLink = Array.from(links).find(
          (a) => a.getAttribute('href') !== 'Perdeu.html'
        );
        expect(correctLink).not.toBeNull();
        currentPage = correctLink.getAttribute('href');

        if (visited.length > 30) {
          throw new Error('Infinite loop detected in game progression');
        }
      }

      expect(visited.length).toBe(26);
      expect(currentPage).toBe('Venceu.html');
    });
  });
});
