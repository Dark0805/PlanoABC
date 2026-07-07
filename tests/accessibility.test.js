const fs = require('fs');
const path = require('path');
const { loadHTML, getAllHTMLFiles } = require('./helpers');

describe('Accessibility and Asset References', () => {
  const htmlFiles = getAllHTMLFiles();

  describe('Language attributes', () => {
    test.each(htmlFiles)('%s has lang="pt-br" on html element', (filename) => {
      const doc = loadHTML(filename);
      const html = doc.querySelector('html');
      expect(html.getAttribute('lang')).toBe('pt-br');
    });
  });

  describe('Page titles are descriptive', () => {
    test('Principal.html has title "Principal"', () => {
      const doc = loadHTML('Principal.html');
      expect(doc.title).toBe('Principal');
    });

    test('Niveis.html has title "Niveis"', () => {
      const doc = loadHTML('Niveis.html');
      expect(doc.title).toBe('Niveis');
    });

    test('Venceu.html has title "Venceu"', () => {
      const doc = loadHTML('Venceu.html');
      expect(doc.title).toBe('Venceu');
    });

    test('Perdeu.html has title "Perdeu"', () => {
      const doc = loadHTML('Perdeu.html');
      expect(doc.title).toBe('Perdeu');
    });

    test.each('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''))(
      'letra%s.html has a non-empty title',
      (letter) => {
        const doc = loadHTML(`letra${letter}.html`);
        expect(doc.title.trim().length).toBeGreaterThan(0);
        expect(doc.title.toLowerCase()).toContain('letra');
      }
    );
  });

  describe('Asset file references', () => {
    test('estilo.css file exists', () => {
      const cssPath = path.join(__dirname, '..', 'estilo.css');
      expect(fs.existsSync(cssPath)).toBe(true);
    });

    test('foto directory exists', () => {
      const fotoPath = path.join(__dirname, '..', 'foto');
      expect(fs.existsSync(fotoPath)).toBe(true);
      expect(fs.statSync(fotoPath).isDirectory()).toBe(true);
    });

    test('paisagem.jpg exists in foto directory', () => {
      const imgPath = path.join(__dirname, '..', 'foto', 'paisagem.jpg');
      expect(fs.existsSync(imgPath)).toBe(true);
    });
  });

  describe('Link integrity', () => {
    test.each(htmlFiles)('%s has no broken internal links', (filename) => {
      const doc = loadHTML(filename);
      const links = doc.querySelectorAll('a[href]');
      const allFiles = getAllHTMLFiles();

      for (const link of links) {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html')) {
          expect(allFiles).toContain(href);
        }
      }
    });

    test('no letter page links to itself', () => {
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (const letter of alphabet) {
        const filename = `letra${letter}.html`;
        const doc = loadHTML(filename);
        const links = doc.querySelectorAll('.box a');
        for (const link of links) {
          expect(link.getAttribute('href')).not.toBe(filename);
        }
      }
    });
  });

  describe('Content structure', () => {
    test.each(htmlFiles)('%s has exactly one h1 element', (filename) => {
      const doc = loadHTML(filename);
      const headings = doc.querySelectorAll('h1');
      expect(headings.length).toBe(1);
    });

    test('letter pages use .box class for answer container', () => {
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (const letter of alphabet) {
        const doc = loadHTML(`letra${letter}.html`);
        const box = doc.querySelector('.box');
        expect(box).not.toBeNull();
      }
    });

    test('Principal.html uses .box class for button container', () => {
      const doc = loadHTML('Principal.html');
      const box = doc.querySelector('.box');
      expect(box).not.toBeNull();
    });

    test('Niveis.html uses .box class for level links', () => {
      const doc = loadHTML('Niveis.html');
      const box = doc.querySelector('.box');
      expect(box).not.toBeNull();
    });
  });
});
