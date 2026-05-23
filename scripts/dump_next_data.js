const fs = require('fs');
const path = 'out.html';
if (!fs.existsSync(path)) {
  console.error('out.html not found');
  process.exit(1);
}
const t = fs.readFileSync(path, 'utf8');
const marker = '<script id="__NEXT_DATA__"';
const s = t.indexOf(marker);
if (s === -1) {
  console.log('NO_NEXTDATA');
  process.exit(0);
}
const open = t.indexOf('>', s) + 1;
const close = t.indexOf('</script>', open);
const json = t.slice(open, close);
try {
  const jd = JSON.parse(json);
  if (jd.err) {
    console.log('ERR:', JSON.stringify(jd.err, null, 2));
  } else if (jd.props) {
    console.log('PROPS:', JSON.stringify(jd.props, null, 2));
  } else {
    console.log('DATA:', JSON.stringify(jd, null, 2));
  }
} catch (e) {
  console.error('JSON_PARSE_ERROR', e.message);
  console.log('RAW:', json.slice(0,2000));
}
