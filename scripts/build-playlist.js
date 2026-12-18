#!/usr/bin/env node
/**
 * Scan music/<folder>/*.mp3 and write playlist.json for the static player.
 * GitHub Pages cannot list directories, so this file is the catalog.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const musicDir = path.join(root, 'music');

const NAMES = {
  classical: 'Classical',
  'ru-con': 'Ru con',
  'thieu-nhi': 'Nhạc thiếu nhi',
  english: 'Nhạc tiếng Anh',
};
const ORDER = ['classical', 'ru-con', 'thieu-nhi', 'english'];

function titleFromFile(filename) {
  return path.basename(filename, path.extname(filename))
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function listMp3(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((name) => name.toLowerCase().endsWith('.mp3') && !name.startsWith('.'))
    .sort((a, b) => a.localeCompare(b, 'vi'));
}

if (!fs.existsSync(musicDir)) fs.mkdirSync(musicDir, { recursive: true });

const extra = fs.readdirSync(musicDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && !ORDER.includes(entry.name))
  .map((entry) => entry.name)
  .sort((a, b) => a.localeCompare(b, 'vi'));

const folders = ORDER.concat(extra);

const playlists = folders.map((dir) => {
  const files = listMp3(path.join(musicDir, dir));
  return {
    name: NAMES[dir] || dir.replace(/[-_]+/g, ' '),
    tracks: files.map((file) => ({
      title: titleFromFile(file),
      src: `music/${dir}/${file}`,
    })),
  };
});

const out = path.join(root, 'playlist.json');
fs.writeFileSync(out, JSON.stringify(playlists, null, 2) + '\n');

const total = playlists.reduce((n, pl) => n + pl.tracks.length, 0);
console.log(`Wrote ${playlists.length} playlists, ${total} tracks → playlist.json`);
playlists.forEach((pl) => {
  console.log(`  ${pl.name}: ${pl.tracks.length}`);
});
