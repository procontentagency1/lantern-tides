/* What is published: node site/build.js <folder>. Copies the game, and writes the service worker with the fingerprint of every file, so that a player's
   device fetches only what changed. No build step for the game itself: index.html in the repository plays as it is. */
'use strict';
const fs = require('fs'),
  path = require('path'),
  crypto = require('crypto');
const ROOT = path.join(__dirname, '..'),
  OUT = path.resolve(process.argv[2] || '_site');
const GAME = ['index.html', 'style.css', 'manifest.webmanifest', 'js', 'img'],
  ALSO = ['lab']; // published, but not kept on the device

fs.mkdirSync(OUT, { recursive: true });
for (const n of [...GAME, ...ALSO]) fs.cpSync(path.join(ROOT, n), path.join(OUT, n), { recursive: true });
/* the sign by which js/install.js knows that there is a service worker */
const page = path.join(OUT, 'index.html'),
  html = fs.readFileSync(page, 'utf8');
if (!html.includes('<head>')) throw new Error('index.html has no <head>');
fs.writeFileSync(page, html.replace('<head>', '<head>\n    <meta name="published" content="yes" />'));

const files = {};
const walk = p => {
  const f = path.join(OUT, p);
  if (fs.statSync(f).isDirectory())
    fs.readdirSync(f)
      .sort()
      .forEach(n => walk(p + '/' + n));
  else files[p] = crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 12);
};
GAME.forEach(walk);
const version = crypto.createHash('sha1').update(JSON.stringify(files)).digest('hex').slice(0, 10);
fs.writeFileSync(
  path.join(OUT, 'sw.js'),
  fs
    .readFileSync(path.join(__dirname, 'sw.js'), 'utf8')
    .replace('const FILES = {};', () => `const VERSION = '${version}';\nconst FILES = ${JSON.stringify(files)};`),
);
console.log(`${Object.keys(files).length} files, version ${version}`);
