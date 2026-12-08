// Copies the 3D engine, fonts and native plugin files into www/vendor so the game works offline.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), vendor = path.join(root, 'www', 'vendor');
fs.mkdirSync(path.join(vendor, 'fonts'), { recursive: true });
function copy(from, to, required) {
  const src = path.join(root, 'node_modules', from);
  if (fs.existsSync(src)) { fs.copyFileSync(src, path.join(vendor, to)); console.log('copied', from); }
  else if (required) { console.error('MISSING required file:', from); process.exit(1); }
  else console.warn('optional file not found (fine):', from);
}
copy('three/build/three.min.js', 'three.min.js', true);
copy('@capacitor/core/dist/capacitor.js', 'capacitor.js');
copy('@capacitor/haptics/dist/plugin.js', 'haptics.js');
copy('@capacitor/preferences/dist/plugin.js', 'preferences.js');
const fdir = path.join(root, 'node_modules', '@fontsource', 'fredoka', 'files');
let css = '';
if (fs.existsSync(fdir)) {
  const files = fs.readdirSync(fdir);
  for (const w of [500, 600, 700]) {
    const f = files.find(n => n.includes('latin-' + w + '-normal') && n.endsWith('.woff2'));
    if (f) {
      fs.copyFileSync(path.join(fdir, f), path.join(vendor, 'fonts', f));
      css += `@font-face{font-family:Fredoka;font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${f}) format('woff2')}\n`;
    }
  }
}
fs.writeFileSync(path.join(vendor, 'fonts.css'), css || '/* Fredoka not found: the system rounded font is used */\n');
console.log(css ? 'fonts ready' : 'fonts missing, using system font');
