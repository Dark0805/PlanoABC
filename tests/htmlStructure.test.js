const { loadHTML, getAllHTMLFiles } = require('./helpers');

describe('HTML Structure Validation', () => {
  const htmlFiles = getAllHTMLFiles();

  test('all expected HTML files exist', () => {
    const expectedFiles = [
      'Principal.html',
      'Niveis.html',
      'Venceu.html',
      'Perdeu.html',
    ];
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (const letter of alphabet) {
      expectedFiles.push(`letra${letter}.html`);
    }
    for (const file of expectedFiles) {
      expect(htmlFiles).toContain(file);
    }
  });

  describe.each(htmlFiles)('%s', (filename) => {
    let doc;

    beforeAll(() => {
      doc = loadHTML(filename);
    });

    test('contains DOCTYPE html declaration', () => {
      const raw = require('fs').readFileSync(
        require('path').join(__dirname, '..', filename),
        'utf-8'
      );
      expect(raw.toLowerCase()).toContain('doctype html');
    });

    test('has html element with lang="pt-br"', () => {
      const html = doc.querySelector('html');
      expect(html).not.toBeNull();
      expect(html.getAttribute('lang')).toBe('pt-br');
    });

    test('has head element with charset meta tag', () => {
      const meta = doc.querySelector('meta[charset]');
      expect(meta).not.toBeNull();
      expect(meta.getAttribute('charset')).toBe('UTF-8');
    });

    test('has viewport meta tag', () => {
      const viewport = doc.querySelector('meta[name="viewport"]');
      expect(viewport).not.toBeNull();
      expect(viewport.getAttribute('content')).toContain('width=device-width');
    });

    test('has a title element', () => {
      const title = doc.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent.trim().length).toBeGreaterThan(0);
    });

    test('references estilo.css stylesheet', () => {
      const link = doc.querySelector('link[rel="stylesheet"][href="estilo.css"]');
      expect(link).not.toBeNull();
    });

    test('has a body element', () => {
      const body = doc.querySelector('body');
      expect(body).not.toBeNull();
    });
  });
});
