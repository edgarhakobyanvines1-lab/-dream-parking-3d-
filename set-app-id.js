// Writes the bundle ID and app name from codemagic.yaml into capacitor.config.json before the iOS project is created.
const fs = require('fs'), path = require('path');
const [id, name] = process.argv.slice(2);
const file = path.join(__dirname, '..', 'capacitor.config.json');
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
if (id) cfg.appId = id;
if (name) cfg.appName = name;
fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n');
console.log('App ID:', cfg.appId, '| Name:', cfg.appName);
