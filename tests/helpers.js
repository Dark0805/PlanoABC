const fs = require('fs');
const path = require('path');

function loadHTML(filename) {
  const filePath = path.join(__dirname, '..', filename);
  const html = fs.readFileSync(filePath, 'utf-8');
  const parser = new DOMParser();
  return parser.parseFromString(html, 'text/html');
}

function getAllHTMLFiles() {
  const dir = path.join(__dirname, '..');
  return fs.readdirSync(dir).filter((f) => f.endsWith('.html'));
}

function getLetterFiles() {
  return getAllHTMLFiles().filter((f) => f.startsWith('letra'));
}

module.exports = { loadHTML, getAllHTMLFiles, getLetterFiles };
