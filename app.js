let DATA = null;
let CURRENT_BEARING = null;
let SAVED = JSON.parse(localStorage.getItem('saved_bearings') || '[]');

const PRESETS = {
light: {
'gradient-1': '#6366f1', 'gradient-2': '#8b5cf6', 'gradient-3': '#ec4899',
'accent': '#6366f1', 'text': '#1e293b', 'text-muted': '#64748b',
'bg-card': '#fffffff2', 'border': '#cbd5e199',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#6366f126',
'bg-gradient': 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 50%, #fce7f3 100%)',
},
dark: {
'gradient-1': '#6366f1', 'gradient-2': '#8b5cf6', 'gradient-3': '#ec4899',
'accent': '#818cf8', 'text': '#f1f5f9', 'text-muted': '#94a3b8',
'bg-card': '#1e293bb3', 'border': '#47556980',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#0000004d',
'bg-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #4c1d95 100%)',
},
blue: {
'gradient-1': '#3b82f6', 'gradient-2': '#6366f1', 'gradient-3': '#8b5cf6',
'accent': '#3b82f6', 'text': '#1e3a8a', 'text-muted': '#3b82f6',
'bg-card': '#fffffff2', 'border': '#93c5fd99',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#3b82f626',
'bg-gradient': 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #c7d2fe 100%)',
},
purple: {
'gradient-1': '#a855f7', 'gradient-2': '#d946ef', 'gradient-3': '#ec4899',
'accent': '#a855f7', 'text': '#581c87', 'text-muted': '#9333ea',
'bg-card': '#fffffff2', 'border': '#d8b4fe99',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#a855f726',
'bg-gradient': 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 50%, #f5d0fe 100%)',
},
green: {
'gradient-1': '#22c55e', 'gradient-2': '#10b981', 'gradient-3': '#14b8a6',
'accent': '#22c55e', 'text': '#14532d', 'text-muted': '#16a34a',
'bg-card': '#fffffff2', 'border': '#86efac99',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#22c55e26',
'bg-gradient': 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 50%, #a7f3d0 100%)',
},
orange: {
'gradient-1': '#f97316', 'gradient-2': '#ea580c', 'gradient-3': '#dc2626',
'accent': '#f97316', 'text': '#7c2d12', 'text-muted': '#ea580c',
'bg-card': '#fffffff2', 'border': '#fdba7499',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#f9731626',
'bg-gradient': 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 50%, #fecaca 100%)',
},
pink: {
'gradient-1': '#ec4899', 'gradient-2': '#f472b6', 'gradient-3': '#a855f7',
'accent': '#ec4899', 'text': '#831843', 'text-muted': '#db2777',
'bg-card': '#fffffff2', 'border': '#f9a8d499',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#ec489926',
'bg-gradient': 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 50%, #f9a8d4 100%)',
},
red: {
'gradient-1': '#ef4444', 'gradient-2': '#dc2626', 'gradient-3': '#f97316',
'accent': '#ef4444', 'text': '#7f1d1d', 'text-muted': '#dc2626',
'bg-card': '#fffffff2', 'border': '#fca5a599',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#ef444426',
'bg-gradient': 'linear-gradient(135deg, #fee2e2 0%, #fecaca 50%, #fca5a5 100%)',
},
gold: {
'gradient-1': '#f59e0b', 'gradient-2': '#d97706', 'gradient-3': '#b45309',
'accent': '#f59e0b', 'text': '#78350f', 'text-muted': '#b45309',
'bg-card': '#fffffff2', 'border': '#fcd34d99',
'success': '#10b981', 'warning': '#f59e0b', 'danger': '#ef4444',
'shadow': '#f59e0b26',
'bg-gradient': 'linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fcd34d 100%)',
},
};

function loadData() {
try {
if (typeof APP_DATA === 'undefined') throw new Error('داده‌ها بارگذاری نشد');
DATA = APP_DATA;
document.getElementById('stat').innerHTML =
📊 &lt;strong&gt;${DATA.workbench.length.toLocaleString()}</strong> بیرینگ |
<strong>${DATA.brands.length}&lt;/strong&gt; برند | &lt;strong&gt;${DATA.code_index.length.toLocaleString()}</strong> کد`;
populateFilters();
loadSaved();
applySettings();
loadPresetActive();
} catch (e) {
document.getElementById('stat').innerHTML = '❌ خطا: ' + e.message;
}
}

function populateFilters() {
const brandSelect = document.getElementById('search-brand');
const brands = [...new Set(DATA.workbench.map(b => b.b).filter(Boolean))].sort();
brands.forEach(b => {
const opt = document.createElement('option');
opt.value = b;
opt.textContent = b;
brandSelect.appendChild(opt);
});
const familySelect = document.getElementById('search-family');
const families = [...new Set(DATA.workbench.map(b => b.f).filter(Boolean))].sort();
families.forEach(f => {
const opt = document.createElement('option');
opt.value = f;
opt.textContent = f;
familySelect.appendChild(opt);
});
}

document.querySelectorAll('.tab').forEach(tab => {
tab.addEventListener('click', () => {
document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
tab.classList.add('active');
document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
if (tab.dataset.tab === 'info') showInfo();
if (tab.dataset.tab === 'saved') loadSaved();
});
});

function doSearch() {
const code = document.getElementById('search-code').value.trim().toLowerCase();
const brand = document.getElementById('search-brand').value;
const family = document.getElementById('search-family').value;
const dMin = parseFloat(document.getElementById('search-d-min').value);
const DMax = parseFloat(document.getElementById('search-D-max').value);
let results = DATA.workbench.filter(b => {
if (code && !(b.c || '').toLowerCase().includes(code)) return false;
if (brand && b.b !== brand) return false;
if (family && b.f !== family) return false;
if (!isNaN(dMin) && (!b.d || b.d < dMin)) return false;
if (!isNaN(DMax) && (!b.D || b.D > DMax)) return false;
return true;
});
results = results.slice(0, 200);
displayResults(results, 'search-results');
}

function clearSearch() {
['search-code', 'search-brand', 'search-family', 'search-d-min', 'search-D-max']
.forEach(id => document.getElementById(id).value = '');
document.getElementById('search-results').innerHTML = '';
}

function displayResults(results, containerId) {
const container = document.getElementById(containerId);
if (results.length === 0) {
container.innerHTML = '<div class="empty">❌ نتیجه‌ای پیدا نشد</div>';
return;
}
container.innerHTML = results.map((b, i) => &lt;div class="result-item" onclick="showDetail(${i})">
<div class="result-header">
<span class="result-code">{b.b || '?'}</span>
</div>
<div class="result-dims">📐 d={b.D || '?'} | B={b.C || '?'} kN | C0=${b.C0 || '?'} kN&lt;/div&gt; &lt;/div&gt;).join('');
window._currentResults = results;
}

function showDetail(index) {
const b = window._currentResults[index];
if (!b) return;
CURRENT_BEARING = b;
openDetailModal(b);
}

function openDetailModal(b) {
document.getElementById('modal-title').textContent = b.c || 'جزئیات';
document.getElementById('modal-body').innerHTML = &lt;div class="detail-item"&gt;&lt;span class="detail-label"&gt;برند&lt;/span&gt;&lt;span class="detail-value"&gt;${b.b || '-'}</span></div>
<div class="detail-item"><span class="detail-label">خانواده</span><span class="detail-value">{b.d || '-'} mm</span></div>
<div class="detail-item"><span class="detail-label">قطر خارجی (D)</span><span class="detail-value">{b.B || '-'} mm</span></div>
<div class="detail-item"><span class="detail-label">بار دینامیک (C)</span><span class="detail-value">{b.C0 || '-'} kN</span></div>
<div class="detail-item"><span class="detail-label">بار خستگی (Pu)</span><span class="detail-value">{b.m || '-'} kg</span></div>
<div class="detail-item"><span class="detail-label">سرعت مرجع</span><span class="detail-value">{b.n_lim || '-'} rpm</span></div>
<div class="detail-item"><span class="detail-label">سرعت گریس</span><span class="detail-value">{b.n_oil || '-'} rpm</span></div>
`;
document.getElementById('detail-modal').classList.add('open');
}

function closeModal() {
document.getElementById('detail-modal').classList.remove('open');
}

function doSmartSelect() {
const d = parseFloat(document.getElementById('sel-d').value);
const D = parseFloat(document.getElementById('sel-D').value);
const B = parseFloat(document.getElementById('sel-B').value);
const C = parseFloat(document.getElementById('sel-C').value);
const rpm = parseFloat(document.getElementById('sel-rpm').value);
const loadType = document.getElementById('sel-load-type').value;
const env = document.getElementById('sel-env').value;
let results = DATA.workbench.filter(b => {
if (!isNaN(d) && b.d && Math.abs(b.d - d) > 1) return false;
if (!isNaN(D) && b.D && Math.abs(b.D - D) > 1) return false;
if (!isNaN(B) && b.B && Math.abs(b.B - B) > 1) return false;
if (!isNaN(C) && b.C && b.C < C) return false;
if (!isNaN(rpm) && b.n_lim && b.n_lim < rpm) return false;
return true;
});
results = results.map(b => {
let score = 0;
if (!isNaN(d) && b.d === d) score += 30;
if (!isNaN(D) && b.D === D) score += 30;
if (!isNaN(B) && b.B === B) score += 20;
if (!isNaN(C) && b.C >= C) score += 20;
if (!isNaN(rpm) && b.n_lim >= rpm) score += 10;
if (env === 'dusty' && b.f && b.f.includes('sealed')) score += 10;
if (env === 'wet' && b.f && b.f.includes('sealed')) score += 10;
if (loadType === 'axial' && b.f && b.f.includes('Thrust')) score += 20;
if (loadType === 'radial' && b.f && b.f.includes('Deep groove')) score += 10;
return { ...b, _score: score };
});
results.sort((a, b) => b._score - a._score);
results = results.slice(0, 50);
if (results.length === 0) {
document.getElementById('select-results').innerHTML = '<div class="empty">❌ بیرینگ مناسبی پیدا نشد</div>';
return;
}
document.getElementById('select-results').innerHTML = results.map((b, i) => &lt;div class="result-item" onclick="showDetailFromSelect(${i})">
<div class="result-header">
<span class="result-code">${b.c}&lt;/span&gt; &lt;span class="result-brand"&gt;${b.b}</span>
</div>
<div class="result-dims">📐 d=${b.d} | D=${b.D} | B=${b.B} mm&lt;/div&gt; &lt;div class="result-extra"&gt;⚡ C=${b.C} kN | C0=${b.C0} kN&lt;/div&gt; &lt;div style="margin-top:8px;"&gt;&lt;span class="result-brand"&gt;امتیاز: ${b._score}</span></div>
</div>
`).join('');
window._currentSelectResults = results;
}

function showDetailFromSelect(index) {
const b = window._currentSelectResults[index];
if (b) { CURRENT_BEARING = b; openDetailModal(b); }
}

function calcLife() {
const P = parseFloat(document.getElementById('calc-P').value);
const C = parseFloat(document.getElementById('calc-C').value);
const n = parseFloat(document.getElementById('calc-n').value);
if (isNaN(P) || isNaN(C) || isNaN(n) || P <= 0 || n <= 0) {
document.getElementById('calc-life-result').innerHTML = '❌ مقادیر را درست وارد کنید';
return;
}
const L10 = Math.pow(C / P, 3) * Math.pow(10, 6);
const L10h = L10 / (60 * n);
document.getElementById('calc-life-result').innerHTML = 🧮 &lt;strong&gt;عمر L10:&lt;/strong&gt;&lt;br&gt;🔄${L10.toLocaleString()} دور<br>⏱️ {(L10h / 24).toLocaleString()} روز
`;
}

function calcEquivalent() {
const Fr = parseFloat(document.getElementById('calc-Fr').value);
const Fa = parseFloat(document.getElementById('calc-Fa').value);
const type = document.getElementById('calc-type').value;
if (isNaN(Fr)) { document.getElementById('calc-equiv-result').innerHTML = '❌ بار شعاعی را وارد کنید'; return; }
let P = Fr;
if (!isNaN(Fa) && Fa > 0) { const Y = type === 'ball' ? 1.5 : 2.0; P = Fr + Y * Fa; }
document.getElementById('calc-equiv-result').innerHTML = 🧮 &lt;strong&gt;بار معادل (P):&lt;/strong&gt; ${P.toFixed(2)} kN<br>💡 تقریب: P = Fr + ${type === 'ball' ? '1.5' : '2.0'} × Fa;
}

function calcSpeed() {
const d = parseFloat(document.getElementById('calc-speed-d').value);
if (isNaN(d) || d <= 0) { document.getElementById('calc-speed-result').innerHTML = '❌ قطر داخلی را وارد کنید'; return; }
const n_lim = 100000 / d;
document.getElementById('calc-speed-result').innerHTML = 🧮 &lt;strong&gt;سرعت مجاز تقریبی:&lt;/strong&gt;&lt;br&gt;🔄 حد: ${n_lim.toFixed(0)} rpm<br>🛢️ گریس: ${(n_lim * 0.7).toFixed(0)} rpm&lt;br&gt;💡 برای ${d} mm
`;
}

function saveCurrent() {
if (!CURRENT_BEARING) return;
const exists = SAVED.find(s => s.c === CURRENT_BEARING.c && s.b === CURRENT_BEARING.b);
if (exists) { showToast('⚠️ قبلاً ذخیره شده'); return; }
SAVED.push(CURRENT_BEARING);
localStorage.setItem('saved_bearings', JSON.stringify(SAVED));
showToast('✅ ذخیره شد');
loadSaved();
}

function loadSaved() {
const container = document.getElementById('saved-list');
if (!container) return;
if (SAVED.length === 0) {
container.innerHTML = '<div class="empty">هنوز چیزی ذخیره نکردی</div>';
return;
}
container.innerHTML = SAVED.map((b, i) => &lt;div class="saved-item"&gt; &lt;div class="saved-info"&gt; &lt;div class="result-code"&gt;${b.c}</div>
<div class="result-dims">{b.d} D={b.B}</div>
</div>
<div class="saved-actions">
<button onclick="showDetailFromSaved({i})">🗑️</button>
</div>
</div>
`).join('');
}

function showDetailFromSaved(index) { CURRENT_BEARING = SAVED[index]; openDetailModal(CURRENT_BEARING); }

function removeSaved(index) {
SAVED.splice(index, 1);
localStorage.setItem('saved_bearings', JSON.stringify(SAVED));
loadSaved();
showToast('🗑️ حذف شد');
}

function clearSaved() {
if (SAVED.length === 0) return;
if (!confirm('همه ذخیره‌ها پاک شوند؟')) return;
SAVED = [];
localStorage.setItem('saved_bearings', '[]');
loadSaved();
showToast('🗑️ همه پاک شد');
}

function exportSaved() {
if (SAVED.length === 0) { showToast('⚠️ چیزی ذخیره نشده'); return; }
const json = JSON.stringify(SAVED, null, 2);
const blob = new Blob([json], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'saved-bearings.json';
a.click();
showToast('📤 خروجی ذخیره شد');
}

function shareCurrent() {
if (!CURRENT_BEARING) return;
const b = CURRENT_BEARING;
const text = 🔧 بیرینگ: ${b.c}\n🏷️ برند: ${b.b}\n📐 ابعاد: d=${b.d}, D=${b.D}, B=${b.B} mm\n⚡ بار: C=${b.C} kN, C0=${b.C0} kN\n📊 وزن: ${b.m} kg;
if (navigator.share) {
navigator.share({ title: 'بیرینگ ' + b.c, text: text }).catch(() => {});
} else {
navigator.clipboard.writeText(text).then(() => showToast('📋 کپی شد'));
}
}

function exportCurrentPDF() {
if (!CURRENT_BEARING) return;
const b = CURRENT_BEARING;
const html = &lt;html dir="rtl"&gt;&lt;head&gt;&lt;meta charset="utf-8"&gt; &lt;style&gt; body { font-family: Tahoma; padding: 20px; background: #f0f0f0; } h1 { color: #6366f1; text-align: center; } table { width: 100%; border-collapse: collapse; margin-top: 20px; background: white; border-radius: 12px; overflow: hidden; } td { padding: 12px; border-bottom: 1px solid #e0e0e0; } td:first-child { background: #6366f1; color: white; font-weight: bold; width: 40%; } &lt;/style&gt;&lt;/head&gt;&lt;body&gt; &lt;h1&gt;🔧 مشخصات بیرینگ&lt;/h1&gt; &lt;table&gt; &lt;tr&gt;&lt;td&gt;کد&lt;/td&gt;&lt;td&gt;${b.c}</td></tr>
<tr><td>برند</td><td>${b.b}&lt;/td&gt;&lt;/tr&gt; &lt;tr&gt;&lt;td&gt;خانواده&lt;/td&gt;&lt;td&gt;${b.f || '-'}</td></tr>
<tr><td>قطر داخلی (d)</td><td>${b.d} mm&lt;/td&gt;&lt;/tr&gt; &lt;tr&gt;&lt;td&gt;قطر خارجی (D)&lt;/td&gt;&lt;td&gt;${b.D} mm</td></tr>
<tr><td>عرض (B)</td><td>${b.B} mm&lt;/td&gt;&lt;/tr&gt; &lt;tr&gt;&lt;td&gt;بار دینامیک (C)&lt;/td&gt;&lt;td&gt;${b.C} kN</td></tr>
<tr><td>بار استاتیک (C0)</td><td>${b.C0} kN&lt;/td&gt;&lt;/tr&gt; &lt;tr&gt;&lt;td&gt;وزن&lt;/td&gt;&lt;td&gt;${b.m} kg</td></tr>
<tr><td>سرعت حد</td><td>${b.n_lim} rpm&lt;/td&gt;&lt;/tr&gt; &lt;/table&gt; &lt;/body&gt;&lt;/html&gt;;
const blob = new Blob([html], { type: 'text/html' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = bearing-${b.c}.html`;
a.click();
showToast('📄 خروجی ذخیره شد');
}

function applyPreset(presetName) {
const preset = PRESETS[presetName];
if (!preset) return;
Object.keys(preset).forEach(key => {
if (key === 'bg-gradient') {
document.documentElement.style.setProperty('--bg-gradient', preset[key]);
} else {
document.documentElement.style.setProperty('--' + key, preset[key]);
}
});
localStorage.setItem('preset', presetName);
localStorage.removeItem('custom-colors');
updateColorPickers(preset);
updatePresetButtons(presetName);
showToast('🎨 تم اعمال شد: ' + presetName);
}

function updatePresetButtons(activeName) {
document.querySelectorAll('.preset-btn').forEach(b => {
b.classList.toggle('active', b.dataset.preset === activeName);
});
}

function updateColorPickers(preset) {
const map = {
'cp-grad1': 'gradient-1', 'cp-grad2': 'gradient-2', 'cp-grad3': 'gradient-3',
'cp-accent': 'accent', 'cp-text': 'text', 'cp-text-muted': 'text-muted',
'cp-bg-card': 'bg-card', 'cp-border': 'border',
'cp-success': 'success', 'cp-warning': 'warning', 'cp-danger': 'danger',
'cp-shadow': 'shadow',
};
Object.entries(map).forEach(([id, key]) => {
const el = document.getElementById(id);
if (el && preset[key]) {
el.value = preset[key].length === 9 ? '#' + preset[key].substring(1, 7) : preset[key];
}
});
}

function applyCustomColor(cssVar, value) {
document.documentElement.style.setProperty('--' + cssVar, value);
const custom = JSON.parse(localStorage.getItem('custom-colors') || '{}');
custom[cssVar] = value;
localStorage.setItem('custom-colors', JSON.stringify(custom));
localStorage.removeItem('preset');
}

function resetColors() {
if (!confirm('همه رنگ‌ها به پیش‌فرض برگردن؟')) return;
localStorage.removeItem('custom-colors');
localStorage.removeItem('preset');
applyPreset('light');
showToast('🔄 رنگ‌ها بازنشانی شد');
}

function loadPresetActive() {
const current = localStorage.getItem('preset') || 'light';
updatePresetButtons(current);
}

function openSettings() {
document.getElementById('settings-modal').classList.add('open');
loadPresetActive();
}

function closeSettings() {
document.getElementById('settings-modal').classList.remove('open');
}

function applySettings() {
const preset = localStorage.getItem('preset') || 'light';
applyPreset(preset);
const custom = JSON.parse(localStorage.getItem('custom-colors') || '{}');
Object.entries(custom).forEach(([key, val]) => {
document.documentElement.style.setProperty('--' + key, val);
});
const fontSize = localStorage.getItem('font-size') || '14';
const fontFamily = localStorage.getItem('font-family') || 'Vazirmatn';
document.documentElement.style.setProperty('--font-size', fontSize + 'px');
document.documentElement.style.setProperty('--font-family', fontFamily);
const fs = document.getElementById('font-size');
if (fs) fs.value = fontSize;
const fv = document.getElementById('font-size-value');
if (fv) fv.textContent = fontSize + 'px';
const ff = document.getElementById('font-family');
if (ff) ff.value = fontFamily;
const anim = localStorage.getItem('anim') || 'on';
const at = document.getElementById('anim-toggle');
if (at) at.value = anim;
if (anim === 'off') document.body.classList.add('no-anim');
else document.body.classList.remove('no-anim');
}

function changeFontSize(size) {
document.documentElement.style.setProperty('--font-size', size + 'px');
document.getElementById('font-size-value').textContent = size + 'px';
localStorage.setItem('font-size', size);
}

function setFontSize(size) {
document.documentElement.style.setProperty('--font-size', size + 'px');
document.getElementById('font-size-value').textContent = size + 'px';
const fs = document.getElementById('font-size');
if (fs) fs.value = size;
localStorage.setItem('font-size', size);
}

function changeFontFamily(family) {
document.documentElement.style.setProperty('--font-family', family);
localStorage.setItem('font-family', family);
}

function toggleAnimations(value) {
if (value === 'off') document.body.classList.add('no-anim');
else document.body.classList.remove('no-anim');
localStorage.setItem('anim', value);
}

function showToast(message) {
const toast = document.getElementById('toast');
toast.textContent = message;
toast.classList.add('show');
setTimeout(() => toast.classList.remove('show'), 2500);
}

function showInfo() {
const brands = [...new Set(DATA.workbench.map(b => b.b).filter(Boolean))].sort();
document.getElementById('info-content').innerHTML = &lt;div class="card"&gt; &lt;h3 class="card-title"&gt;📊 آمار بانک&lt;/h3&gt; &lt;div class="grid-2" style="margin-top:12px;"&gt; &lt;div class="detail-item"&gt;&lt;span class="detail-label"&gt;بیرینگ‌ها&lt;/span&gt;&lt;span class="detail-value"&gt;${DATA.workbench.length.toLocaleString()}</span></div>
<div class="detail-item"><span class="detail-label">برندها</span><span class="detail-value">{DATA.code_index.length.toLocaleString()}</span></div>
<div class="detail-item"><span class="detail-label">نامگذاری</span><span class="detail-value">{brands.map(b => <span class="result-brand"&gt;${b}&lt;/span>).join('')}
</div>
</div>
`;
}

document.getElementById('btn-theme').addEventListener('click', () => {
const current = localStorage.getItem('preset') || 'light';
applyPreset(current === 'dark' ? 'light' : 'dark');
});

document.getElementById('btn-settings').addEventListener('click', openSettings);

document.querySelectorAll('.preset-btn').forEach(btn => {
btn.addEventListener('click', () => {
applyPreset(btn.dataset.preset);
closeSettings();
});
});

loadData();