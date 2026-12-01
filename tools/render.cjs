// Render compiled widget modules to standalone, editable SVG files.
// Usage: node render.cjs <compiledDir> <outDir> <NN-widgetid> [...]
//   reads  <compiledDir>/<NN-widgetid>.cjs   (esbuild output of figs-src/<NN-widgetid>.jsx)
//   writes <outDir>/fig-<NN>.svg
const fs = require('fs');
const path = require('path');

// Light-theme values of the Claude Docs colour tokens.
const TOKENS = {
  'text-primary': '#1c1d1f',
  'text-secondary': '#5d6066',
  'chart-axis': '#b9b6ad',
  'chart-grid': '#e1dfd9',
  'chart-reference-tint': '#eeeeeb',
  'chart-categorical-1': '#2b7bd6',
  'chart-categorical-2': '#e96a35',
  'chart-categorical-3': '#1db07f',
  'chart-categorical-4': '#0f3a6b',
  'chart-categorical-5': '#d6538a',
  'chart-categorical-6': '#0a8a0a',
  'chart-categorical-7': '#4b39a8',
  'chart-categorical-8': '#e66a6a',
  'chart-status-good': '#13a313',
  'chart-status-warning': '#f2ad18',
  'chart-status-critical': '#d03c3c',
};
const FONT = "PingFang SC, 'Noto Sans SC', 'Microsoft YaHei', sans-serif";

const KEEP_CAMEL = new Set(['viewBox', 'refX', 'refY', 'markerWidth', 'markerHeight', 'gradientUnits', 'patternUnits', 'preserveAspectRatio', 'gradientTransform', 'patternTransform', 'markerUnits', 'patternContentUnits', 'clipPathUnits', 'spreadMethod', 'startOffset', 'textLength', 'lengthAdjust', 'pathLength', 'baseFrequency', 'stdDeviation']);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => esc(s).replace(/"/g, '&quot;');
const attrName = k => {
  if (k === 'className') return 'class';
  if (k === 'htmlFor') return 'for';
  if (k === 'xlinkHref') return 'xlink:href';
  if (KEEP_CAMEL.has(k)) return k;
  return k.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
};
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
const flat = (c, out) => {
  if (c === null || c === undefined || c === false || c === true) return out;
  if (Array.isArray(c)) { c.forEach(x => flat(x, out)); return out; }
  if (c instanceof Raw) { out.push(c.s); return out; }
  if (typeof c === 'number' && !Number.isFinite(c)) throw new Error('non-finite child ' + c);
  out.push(esc(c));
  return out;
};
const Frag = Symbol('Frag');
function h(tag, props, ...children) {
  props = props || {};
  if (props.children !== undefined && children.length === 0) children = [props.children];
  if (typeof tag === 'function') return tag({ ...props, children: children.length === 1 ? children[0] : children });
  const inner = flat(children, []).join('');
  if (tag === Frag) return new Raw(inner);
  let a = '';
  for (const [k, v] of Object.entries(props)) {
    if (k === 'key' || k === 'children' || k === 'ref' || k.startsWith('data-claude-')) continue;
    if (v === null || v === undefined || v === false) continue;
    if (typeof v === 'function') continue;
    if (typeof v === 'number' && !Number.isFinite(v)) throw new Error(`non-finite attr ${k}=${v}`);
    if (typeof v === 'object') throw new Error(`object attr ${k}`);
    a += ` ${attrName(k)}="${escAttr(v === true ? '' : v)}"`;
  }
  if (tag === 'svg' && !('xmlns' in props)) a = ' xmlns="http://www.w3.org/2000/svg"' + a;
  return new Raw(inner ? `<${tag}${a}>${inner}</${tag}>` : `<${tag}${a}/>`);
}
globalThis.__jsxH = h;
globalThis.__jsxFrag = Frag;
// Widgets that use claude.Visualize get their render-prop child called with the given rows.
const Visualize = props => {
  const rows = props.rows || props.data || [];
  const kid = Array.isArray(props.children) ? props.children[0] : props.children;
  return typeof kid === 'function' ? kid(rows, () => ({})) : kid;
};
globalThis.claude = new Proxy({ Visualize }, {
  get: (t, k) => { if (k in t) return t[k]; throw new Error('claude.' + String(k) + ' is not supported by render.cjs'); },
});

const tokenHex = name => {
  const v = TOKENS[name];
  if (!v) throw new Error('unknown colour token --cds-' + name);
  return v;
};

// Make the SVG standalone: no CSS variables, explicit font, white background, fixed size.
function standalone(svg) {
  svg = svg.replace(/var\(--cds-([a-z0-9-]+)(?:\s*,[^)]*)?\)/g, (_, n) => tokenHex(n));
  if (/var\(--/.test(svg)) throw new Error('unresolved CSS variable left: ' + svg.match(/var\(--[^)]*\)/)[0]);
  const m = svg.match(/^<svg\b([^>]*)>/);
  let attrs = m[1];
  const vb = attrs.match(/viewBox="([^"]+)"/);
  if (!vb) throw new Error('root svg has no viewBox');
  const [x, y, w, hgt] = vb[1].trim().split(/[\s,]+/).map(Number);
  attrs = attrs.replace(/\s(width|height|font-family)="[^"]*"/g, '');
  attrs += ` width="${w}" height="${hgt}" font-family="${escAttr(FONT)}"`;
  const bg = `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" fill="#ffffff"/>`;
  return `<svg${attrs}>${bg}` + svg.slice(m[0].length);
}

// One element per line (outside <text>, where whitespace would change the rendering).
function pretty(svg) {
  const parts = svg.split(/(<[^>]+>)/).filter(s => s !== '');
  let out = '', depth = 0, inText = 0;
  for (const p of parts) {
    const isTag = p.startsWith('<');
    const closing = isTag && p.startsWith('</');
    const selfClose = isTag && p.endsWith('/>');
    const tagName = isTag ? (p.match(/^<\/?([a-zA-Z:]+)/) || [])[1] : null;
    if (inText) {
      out += p;
      if (tagName === 'text' && closing) { inText--; depth--; }
      else if (tagName === 'text' && !selfClose) inText++;
      continue;
    }
    if (!isTag) { out += p; continue; }
    if (closing) depth--;
    out += (out ? '\n' : '') + '  '.repeat(Math.max(depth, 0)) + p;
    if (!closing && !selfClose) {
      depth++;
      if (tagName === 'text') inText = 1;
    }
  }
  return out + '\n';
}

const [, , compiledDir, outDir, ...names] = process.argv;
let fails = 0;
for (const name of names) {
  try {
    const nn = name.match(/^(\d+)-/);
    if (!nn) throw new Error('source name must start with NN-: ' + name);
    const file = path.resolve(compiledDir, name + '.cjs');
    delete require.cache[file];
    const mod = require(file);
    const C = mod.default || mod;
    const out = typeof C === 'function' ? C({}) : C;
    const s = String(out);
    if (!s.startsWith('<svg')) throw new Error('output does not start with <svg');
    const dest = path.join(outDir, `fig-${nn[1]}.svg`);
    fs.writeFileSync(dest, pretty(standalone(s)));
    console.log('ok  ', name, '->', path.relative(process.cwd(), dest));
  } catch (e) {
    fails++;
    console.log('FAIL', name, e.message);
  }
}
process.exit(fails ? 1 : 0);
