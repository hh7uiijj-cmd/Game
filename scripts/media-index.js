// สร้างรายการไฟล์ใน public/media → public/media/index.json (รันอัตโนมัติก่อน firebase deploy)
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'public', 'media');
fs.mkdirSync(dir, { recursive: true });
const KIND = { mp4: 'video', webm: 'video', mov: 'video', m4v: 'video', mp3: 'audio', wav: 'audio', ogg: 'audio', m4a: 'audio', aac: 'audio', png: 'image', jpg: 'image', jpeg: 'image', webp: 'image', gif: 'image' };
const out = [];
(function walk(d, rel) {
  for (const f of fs.readdirSync(d)) {
    const fp = path.join(d, f), r = rel ? rel + '/' + f : f;
    const st = fs.statSync(fp);
    if (st.isDirectory()) { walk(fp, r); continue; }
    const k = KIND[f.split('.').pop().toLowerCase()];
    if (k) out.push({ p: '/media/' + r.split('/').map(encodeURIComponent).join('/'), n: r, k, mb: +(st.size / 1048576).toFixed(1) });
  }
})(dir, '');
fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(out));
console.log('media/index.json: ' + out.length + ' files');
