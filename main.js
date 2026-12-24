const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};

// ── Paletas: las mismas de la app, con sus tonos ya calculados para leerse bien ──
const PALETTES = {
  'Rosa mexicano':  { primary: '#ce0065', hover: '#9d004d', ink: '#ce0065', soft: '#ffffff', accent: '#6b1fb3', surface: '#ffe1ee', bg: '#ffffff', text: '#510029', muted: '#88556f', line: '#dcccd4' },
  'Azul cobalto':   { primary: '#1238e8', hover: '#0e2bb0', ink: '#1238e8', soft: '#d9dffb', accent: '#bf3f00', surface: '#ffe9d6', bg: '#ffffff', text: '#081760', muted: '#5a6492', line: '#ced1df' },
  'Violeta fiesta': { primary: '#7a14f0', hover: '#5d0fb6', ink: '#7a14f0', soft: '#f4ecfe', accent: '#d6006c', surface: '#fff0b3', bg: '#ffffff', text: '#320863', muted: '#7a5e9a', line: '#d6cee0' },
  'Eucalipto':      { primary: '#2f5d50', hover: '#274e43', ink: '#1a332c', soft: '#93aba4', accent: '#8a3b5c', surface: '#dfe9e2', bg: '#fbfcfa', text: '#142621', muted: '#5d6864', line: '#cdd1cf' },
  'Talavera':       { primary: '#1f4e9e', hover: '#1a4285', ink: '#112b57', soft: '#93aad0', accent: '#a84300', surface: '#dfe9f7', bg: '#fbfdff', text: '#0d2041', muted: '#586479', line: '#cbd1d9' },
};
function paint(name) {
  for (const [k, v] of Object.entries(PALETTES[name])) document.documentElement.style.setProperty('--' + k, v);
  document.querySelector('meta[name="theme-color"]').content = PALETTES[name].ink;
}
Object.entries(PALETTES).forEach(([name, p], i) => {
  const input = el('input', { type: 'radio', name: 'color', checked: i === 0, onchange: () => paint(name) });
  const dot = el('span', { className: 'dot' });
  dot.style.background = `linear-gradient(135deg, ${p.ink} 50%, ${p.surface} 50%)`;
  $('swatches').append(el('label', { title: name }, input, dot, el('span', { className: 'sr', textContent: name })));
});

// ── Invitación en vivo ──
const day = new Date();
day.setMonth(day.getMonth() + 6);
day.setDate(day.getDate() + ((6 - day.getDay() + 7) % 7)); // un sábado dentro de unos seis meses
$('date').textContent = day.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function draw() {
  const a = $('n1').value.trim() || 'Sofía';
  const b = $('n2').value.trim() || 'Mateo';
  $('p1').textContent = a;
  $('p2').textContent = b;
  $('kind').textContent = $('tipo').value;
  $('end-names').textContent = `${a} y ${b}`;
  // El renglón más largo define el tamaño, para que ningún nombre se corte
  $('names').style.setProperty('--len', Math.max(a.length, b.length + 2, 6));
  $('invite').setAttribute('aria-label', `Vista previa: ${$('tipo').value} de ${a} y ${b}`);
}
$('maker').addEventListener('input', draw);
$('maker').addEventListener('submit', (e) => e.preventDefault());
draw();

// ── Demostración de familia ──
const DISHES = ['Short rib en mole', 'Salmón a la talla', 'Nuggets con papas'];
const family = [
  { name: 'Laura', going: true, dish: 0 },
  { name: 'Andrés', going: true, dish: 1, allergy: 'mariscos' },
  { name: 'Paula', child: true, going: true, dish: 2, allergy: 'nuez' },
  { name: 'Emilio', child: true, going: false, dish: 2 },
];
family.forEach((m, i) => {
  const select = el('select', { onchange: (e) => { m.dish = +e.target.value; order(); } },
    ...DISHES.map((d, k) => el('option', { value: k, textContent: d, selected: k === m.dish })));
  select.setAttribute('aria-label', `Platillo de ${m.name}`);
  const radio = (going, text) => el('label', { className: 'yn' },
    el('input', { type: 'radio', name: `m${i}`, checked: m.going === going, onchange: () => { m.going = going; select.hidden = !going; order(); } }),
    el('span', { textContent: text }));
  select.hidden = !m.going;
  $('reply').append(el('fieldset', {},
    el('legend', {}, m.name, ...(m.child ? [el('small', { textContent: 'niño/a' })] : [])),
    el('div', { className: 'yns' }, radio(true, 'Sí va'), radio(false, 'No va')),
    select,
    ...(m.allergy ? [el('p', { className: 'allergy', textContent: `Alergia: ${m.allergy}` })] : [])));
});
$('reply').addEventListener('submit', (e) => e.preventDefault());

function order() {
  const going = family.filter((m) => m.going);
  const kids = going.filter((m) => m.child).length;
  $('going').textContent = going.length;
  $('going-label').textContent = going.length === 1 ? 'persona' : 'personas';
  if (kids) $('going-label').textContent += `, ${kids} ${kids === 1 ? 'es niño o niña' : 'son niños'}`;
  $('dishes').replaceChildren(...DISHES.map((d, k) =>
    el('tr', {}, el('th', { scope: 'row', textContent: d }), el('td', { textContent: going.filter((m) => m.dish === k).length }))));
  const all = going.filter((m) => m.allergy);
  $('allergies').replaceChildren(...(all.length ? all.map((m) => el('li', {}, el('b', { textContent: m.name }), `: ${m.allergy}`)) : [el('li', { textContent: 'Ninguna' })]));
}
order();

// ── Comparativa de planes: fuente única de lo que incluye cada uno (ver PLANES.md) ──
const PLANS = [
  ['Invitados', [
    ['Personas por evento', `Hasta ${window.LANDING.personasGratis}`, 'Sin límite'],
    ['Acompañante (+1)', true, true],
    ['Una invitación para toda la familia', false, true],
    ['Envío por WhatsApp', true, true],
  ]],
  ['Invitación', [
    ['Fecha, lugar, mapa y cuenta regresiva', true, true],
    ['Colores', '3 paletas', 'Todas y los tuyos'],
    ['Fotos', 'Portada', 'Portada, historia y galería'],
    ['Línea de tiempo de su historia', false, true],
    ['Firma «Hecha con Invitaciones de Boda» al pie', 'Aparece', 'Sin firma'],
  ]],
  ['Respuestas', [
    ['Ver quién va y quién no', true, true],
    ['Fecha límite para confirmar', true, true],
    ['Elegir platillo y avisar alergias', false, true],
  ]],
  ['Reportes en PDF', [
    ['Lista de invitados con sus contactos', false, true],
    ['Pedido para el restaurante', false, true],
  ]],
];
const cell = (v, cls = '') => {
  const td = el('td', { className: cls });
  if (typeof v === 'string') td.textContent = v;
  else td.append(el('span', { className: v ? 'yes' : 'no', textContent: v ? 'Sí' : 'No' }));
  return td;
};
for (const [group, rows] of PLANS) {
  $('compare').append(el('tr', { className: 'group' }, el('th', { colSpan: 2, scope: 'colgroup', textContent: group }), el('td', { className: 'pro' })));
  rows.forEach(([name, free, pro]) =>
    $('compare').append(el('tr', {}, el('th', { scope: 'row', textContent: name }), cell(free), cell(pro, 'pro'))));
}
