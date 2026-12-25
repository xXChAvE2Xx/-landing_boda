const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};

// Las mismas paletas de la app (theme.service.ts), con sus tonos ya calculados.
// «pro» debe coincidir con FREE_PALETTES del back (lib/plan.ts).
const PALETTES = {
  'Eucalipto':     { fill: '#2f5d50', 'on-fill': '#ffffff', hover: '#274e43', primary: '#2f5d50', ink: '#1a332c', soft: '#93aba4', accent: '#8a3b5c', surface: '#dfe9e2', bg: '#fbfcfa', text: '#142621', muted: '#5d6864', line: '#cdd1cf' },
  'Rosa mexicano': { fill: '#e0006e', 'on-fill': '#ffffff', hover: '#bc005c', primary: '#ce0065', ink: '#ce0065', soft: '#ffffff', accent: '#6b1fb3', surface: '#ffe1ee', bg: '#ffffff', text: '#510029', muted: '#88556f', line: '#dcccd4' },
  'Azul cobalto':  { fill: '#1238e8', 'on-fill': '#ffffff', hover: '#0f2fc3', primary: '#1238e8', ink: '#1238e8', soft: '#d9dffb', accent: '#bf3f00', surface: '#ffe9d6', bg: '#ffffff', text: '#081760', muted: '#5a6492', line: '#ced1df' },
  'Jacaranda':     { pro: true, fill: '#5a4a9c', 'on-fill': '#ffffff', hover: '#4c3e83', primary: '#5a4a9c', ink: '#322956', soft: '#b0a8cf', accent: '#2e6b4f', surface: '#e8e5f4', bg: '#fcfbfe', text: '#261f41', muted: '#686379', line: '#d1cfd8' },
  'Bugambilia':    { pro: true, fill: '#a61e5b', 'on-fill': '#ffffff', hover: '#8b194c', primary: '#a61e5b', ink: '#5b1132', soft: '#d89cb7', accent: '#1f5a5e', surface: '#fbe3ec', bg: '#fffbfc', text: '#440d26', muted: '#805c6c', line: '#dacbd1' },
  'Talavera':      { pro: true, fill: '#1f4e9e', 'on-fill': '#ffffff', hover: '#1a4285', primary: '#1f4e9e', ink: '#112b57', soft: '#93aad0', accent: '#a84300', surface: '#dfe9f7', bg: '#fbfdff', text: '#0d2041', muted: '#586479', line: '#cbd1d9' },
  'Violeta fiesta': { pro: true, fill: '#7a14f0', 'on-fill': '#ffffff', hover: '#6611ca', primary: '#7a14f0', ink: '#7a14f0', soft: '#f4ecfe', accent: '#d6006c', surface: '#fff0b3', bg: '#ffffff', text: '#320863', muted: '#7a5e9a', line: '#d6cee0' },
  'Grafito':       { pro: true, fill: '#2b2e33', 'on-fill': '#ffffff', hover: '#24272b', primary: '#2b2e33', ink: '#18191c', soft: '#919295', accent: '#8f2d2d', surface: '#ecedee', bg: '#ffffff', text: '#121315', muted: '#656667', line: '#d0d0d0' },
  'Dorado clásico': { pro: true, fill: '#c9a84c', 'on-fill': '#3b3017', hover: '#d2b669', primary: '#79652e', ink: '#43371a', soft: '#cfb261', accent: '#856513', surface: '#f5edd8', bg: '#fdfaf6', text: '#322914', muted: '#6f695b', line: '#d4d0c9' },
};
function paint(name) {
  const { pro, ...tones } = PALETTES[name];
  for (const [k, v] of Object.entries(tones)) document.documentElement.style.setProperty('--' + k, v);
  document.querySelector('meta[name="theme-color"]').content = tones.ink;
  $('color-name').textContent = name;
  $('color-pro').hidden = !pro;
}
Object.entries(PALETTES).forEach(([name, p], i) => {
  const input = el('input', { type: 'radio', name: 'color', checked: i === 0, onchange: () => paint(name) });
  const dot = el('span', { className: 'dot' });
  dot.style.background = `linear-gradient(135deg, ${p.fill} 50%, ${p.accent} 50% 68%, ${p.surface} 68%)`;
  $(p.pro ? 'swatches-pro' : 'swatches').append(el('label', { title: name }, input, dot, el('span', { className: 'sr', textContent: p.pro ? `${name}, con Pro` : name })));
});
paint(Object.keys(PALETTES)[0]);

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

// ── Demostración: a quién se invita ──
const DISHES = ['Short rib en mole', 'Salmón a la talla', 'Nuggets con papas'];
const INVITES = [
  { label: 'Familia', of: 'la familia Ramírez', pro: true, members: [
    { name: 'Laura', going: true, dish: 0 },
    { name: 'Andrés', going: true, dish: 1, allergy: 'mariscos' },
    { name: 'Paula', child: true, going: true, dish: 2, allergy: 'nuez' },
    { name: 'Emilio', child: true, going: false, dish: 2 },
  ] },
  { label: 'Con acompañante', of: 'Mariana', members: [
    { name: 'Mariana', going: true },
    { name: 'Luis', plusOne: true, going: true },
  ] },
  { label: 'Una persona', of: 'Don Ernesto', members: [{ name: 'Don Ernesto', going: true }] },
];
let invite = INVITES[0];

/** El acompañante solo cuenta si va quien lo lleva. */
const isGoing = (m) => m.going && (!m.plusOne || invite.members[0].going);

function memberFields(m, i) {
  let extra = [];
  if (invite.pro) {
    const select = el('select', { onchange: (e) => { m.dish = +e.target.value; order(); } },
      ...DISHES.map((d, k) => el('option', { value: k, textContent: d, selected: k === m.dish })));
    select.setAttribute('aria-label', `Platillo de ${m.name}`);
    extra = [select];
  } else if (m.plusOne) {
    extra = [el('label', { className: 'plus-name' }, 'Nombre de tu acompañante',
      el('input', { type: 'text', value: m.name, maxLength: 30, autocomplete: 'off', oninput: (e) => { m.name = e.target.value; order(); } }))];
  }
  const show = () => extra.forEach((n) => { n.hidden = !m.going; });
  show();
  const radio = (going, text) => el('label', { className: 'yn' },
    el('input', { type: 'radio', name: `m${i}`, checked: m.going === going, onchange: () => { m.going = going; show(); order(); } }),
    el('span', { textContent: text }));
  return el('fieldset', { id: m.plusOne ? 'plus-one' : '' },
    el('legend', {}, m.plusOne ? '¿Vendrás con acompañante?' : m.name, ...(m.child ? [el('small', { textContent: 'niño/a' })] : [])),
    el('div', { className: 'yns' }, radio(true, m.plusOne ? 'Sí' : 'Sí va'), radio(false, m.plusOne ? 'No' : 'No va')),
    ...extra,
    ...(m.allergy ? [el('p', { className: 'allergy', textContent: `Alergia: ${m.allergy}` })] : []));
}

function choose(next) {
  invite = next;
  $('reply').setAttribute('aria-label', `Ejemplo de respuesta de ${invite.of}`);
  $('reply').replaceChildren(...invite.members.map(memberFields));
  $('order-title').textContent = invite.pro ? 'Pedido para el restaurante' : 'Así lo ves en tu lista';
  $('kitchen').hidden = !invite.pro;
  $('people').hidden = !!invite.pro;
  $('plan-note').textContent = invite.pro
    ? 'Las familias, el menú y este reporte son parte de Pro.'
    : 'Incluido en el plan Gratis.';
  order();
}

function order() {
  const { members } = invite;
  const going = members.filter(isGoing);
  const kids = going.filter((m) => m.child).length;
  $('going').textContent = going.length;
  $('going-label').textContent = going.length === 1 ? 'persona' : 'personas';
  if (kids) $('going-label').textContent += `, ${kids} ${kids === 1 ? 'es niño o niña' : 'son niños'}`;
  if (invite.pro) {
    $('dishes').replaceChildren(...DISHES.map((d, k) =>
      el('tr', {}, el('th', { scope: 'row', textContent: d }), el('td', { textContent: going.filter((m) => m.dish === k).length }))));
    const all = going.filter((m) => m.allergy);
    $('allergies').replaceChildren(...(all.length ? all.map((m) => el('li', {}, el('b', { textContent: m.name }), `: ${m.allergy}`)) : [el('li', { textContent: 'Ninguna' })]));
    return;
  }
  if ($('plus-one')) $('plus-one').hidden = !members[0].going;
  $('replies').replaceChildren(...members.filter((m) => !m.plusOne || isGoing(m)).map((m) =>
    el('tr', {},
      el('th', { scope: 'row' }, m.name.trim() || 'Acompañante', ...(m.plusOne ? [el('small', { textContent: `Con ${members[0].name}` })] : [])),
      el('td', { textContent: m.going ? 'Sí va' : 'No va' }))));
}

INVITES.forEach((v, i) => $('who').append(el('label', { className: 'yn' },
  el('input', { type: 'radio', name: 'who', checked: i === 0, onchange: () => choose(v) }),
  el('span', {}, v.label, el('small', { textContent: v.pro ? 'Pro' : 'Gratis' })))));
$('reply').addEventListener('submit', (e) => e.preventDefault());
choose(invite);

// ── Comparativa de planes: fuente única de lo que incluye cada uno (ver PLANES.md) ──
const PLANS = [
  ['Invitados', [
    ['Personas por evento', `Hasta ${window.LANDING.personasGratis}`, 'Sin límite'],
    ['Invitación individual, con o sin acompañante', true, true],
    ['Una invitación para toda la familia', false, true],
    ['Envío por WhatsApp', true, true],
  ]],
  ['Invitación', [
    ['Fecha, lugar, mapa y cuenta regresiva', true, true],
    ['Colores', '3 paletas', 'Las 9 y los tuyos'],
    ['Fotos', 'Portada', 'Portada, historia y galería'],
    ['Línea de tiempo de su historia', false, true],
    ['Firma «Hecha con Chamar Invitaciones» al pie', 'Aparece', 'Sin firma'],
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
