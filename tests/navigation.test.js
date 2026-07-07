const { loadHTML } = require('./helpers');

describe('Navigation Flow', () => {
  describe('Principal.html (Main Page)', () => {
    let doc;

    beforeAll(() => {
      doc = loadHTML('Principal.html');
    });

    test('has the game title "Plano ABC"', () => {
      const h1 = doc.querySelector('h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toContain('Plano ABC');
    });

    test('has a start button linking to Niveis.html', () => {
      const link = doc.querySelector('a[href="Niveis.html"]');
      expect(link).not.toBeNull();
    });

    test('start button has "Inicio" text', () => {
      const button = doc.querySelector('button');
      expect(button).not.toBeNull();
      expect(button.textContent.trim()).toBe('Inicio');
    });
  });

  describe('Niveis.html (Levels Page)', () => {
    let doc;

    beforeAll(() => {
      doc = loadHTML('Niveis.html');
    });

    test('has "Niveis" heading', () => {
      const h1 = doc.querySelector('h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toBe('Niveis');
    });

    test('has link to alphabet level (letraA.html)', () => {
      const link = doc.querySelector('a[href="letraA.html"]');
      expect(link).not.toBeNull();
      expect(link.textContent).toBe('Alfabetos');
    });

    test('has a "Voltar" (back) link to Principal.html', () => {
      const link = doc.querySelector('a[href="Principal.html"]');
      expect(link).not.toBeNull();
      expect(link.textContent).toBe('Voltar');
    });

    test('displays all four game modes', () => {
      const links = doc.querySelectorAll('.box a');
      const modes = Array.from(links).map((a) => a.textContent.trim());
      expect(modes).toContain('Alfabetos');
      expect(modes).toContain('Silabas');
      expect(modes).toContain('Rimas');
      expect(modes).toContain('Ordem');
    });
  });

  describe('Venceu.html (Win Page)', () => {
    let doc;

    beforeAll(() => {
      doc = loadHTML('Venceu.html');
    });

    test('has "Venceu" heading', () => {
      const h1 = doc.querySelector('h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toBe('Venceu');
    });

    test('has a "Voltar" link to Principal.html', () => {
      const link = doc.querySelector('a[href="Principal.html"]');
      expect(link).not.toBeNull();
      expect(link.textContent).toBe('Voltar');
    });
  });

  describe('Perdeu.html (Lose Page)', () => {
    let doc;

    beforeAll(() => {
      doc = loadHTML('Perdeu.html');
    });

    test('has "Perdeu!!" heading', () => {
      const h1 = doc.querySelector('h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toBe('Perdeu!!');
    });

    test('has a "Voltar" link to Principal.html', () => {
      const link = doc.querySelector('a[href="Principal.html"]');
      expect(link).not.toBeNull();
      expect(link.textContent).toBe('Voltar');
    });
  });
});
