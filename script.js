let state = {
  options: ["Opción A", "Opción B", "Opción C"],
  factors: [
    { name: "Prestigio / Título", weight: 7, scores: [8, 6, 5] },
    { name: "Beca / Costo", weight: 9, scores: [9, 4, 6] },
    { name: "Contenido de estudio", weight: 8, scores: [7, 8, 9] },
    { name: "Duración", weight: 5, scores: [6, 8, 7] }
  ]
};

function renderTable() {
  const container = document.getElementById('tableContainer');
  const numOpts = state.options.length;

  let html = '<table class="mdpp-table">';
  html += '<thead><tr>';
  html += '<th>Factor (Peso 1-10)</th>';
  for (let i = 0; i < numOpts; i++) {
    html += `<th class=""><input type="text" class="w-full border-none font-medium" value="${escapeHtml(state.options[i])}" onchange="updateOption(${i}, this.value)" style="max-width:110px"></th>`;
  }
  html += '<th style="width:40px"></th>';
  html += '</tr></thead><tbody>';

  for (let i = 0; i < state.factors.length; i++) {
    const f = state.factors[i];
    html += '<tr>';
    html += `<td style="min-width:180px flex gap-3 flex-wrap">
                    <input type="text" class="factor-name-input" value="${escapeHtml(f.name)}" onchange="updateFactorName(${i}, this.value)">
                    <div><input type="number" min="1" max="10" value="${f.weight}" class="weight-input" onchange="updateFactorWeight(${i}, this.value)"></div>
                </td>`;
    for (let j = 0; j < numOpts; j++) {
      let score = f.scores[j] !== undefined ? f.scores[j] : 5;
      html += `<td><input type="number" min="0" max="10" value="${score}" class="score-input" onchange="updateScore(${i}, ${j}, this.value)"></td>`;
    }
    html += `<td><button onclick="removeFactor(${i})" class="text-[#f0f0fa]/40 hover:text-[#f0f0fa]/80 text-base sm:text-lg"><i class="fas fa-trash-alt"></i></button></td>`;
    html += '</tr>';
  }

  html += '<tr>';
  html += `<td colspan="${numOpts + 1}" class="pt-3"><button onclick="addFactor()" class="ghost-btn-sm text-xs sm:text-sm"><i class="fas fa-plus mr-1"></i> Agregar factor</button></td>`;
  html += '</tr>';
  html += '</tbody></table>';

  container.innerHTML = html;
}

function updateOption(idx, value) {
  if (value.trim() === "") value = `Opción ${String.fromCharCode(65 + idx)}`;
  state.options[idx] = value.trim();
  renderTable();
}

function updateFactorName(idx, value) {
  if (value.trim() === "") value = "Factor";
  state.factors[idx].name = value.trim();
}

function updateFactorWeight(idx, value) {
  let w = parseInt(value);
  if (isNaN(w)) w = 5;
  w = Math.min(10, Math.max(1, w));
  state.factors[idx].weight = w;
}

function updateScore(factorIdx, optIdx, value) {
  let score = parseInt(value);
  if (isNaN(score)) score = 0;
  score = Math.min(10, Math.max(0, score));
  state.factors[factorIdx].scores[optIdx] = score;
}

function addFactor() {
  const numOpts = state.options.length;
  const newScores = new Array(numOpts).fill(5);
  state.factors.push({
    name: "Nuevo factor",
    weight: 5,
    scores: newScores
  });
  renderTable();
}

function removeFactor(idx) {
  state.factors.splice(idx, 1);
  renderTable();
}

function resizeTable() {
  let newNum = parseInt(document.getElementById('numOptions').value);
  if (isNaN(newNum)) newNum = 3;
  newNum = Math.min(10, Math.max(2, newNum));
  document.getElementById('numOptions').value = newNum;

  const oldNum = state.options.length;
  if (newNum > oldNum) {
    for (let i = oldNum; i < newNum; i++) {
      state.options.push(`Opción ${String.fromCharCode(65 + i)}`);
    }
    for (let f of state.factors) {
      for (let i = oldNum; i < newNum; i++) {
        f.scores.push(5);
      }
    }
  } else if (newNum < oldNum) {
    state.options = state.options.slice(0, newNum);
    for (let f of state.factors) {
      f.scores = f.scores.slice(0, newNum);
    }
  }
  renderTable();
  document.getElementById('results').classList.add('hidden');
}

function calculateMDPP() {
  const numOpts = state.options.length;
  const totals = new Array(numOpts).fill(0);

  for (let f of state.factors) {
    const weight = f.weight;
    for (let i = 0; i < numOpts; i++) {
      const score = f.scores[i] || 0;
      totals[i] += weight * score;
    }
  }

  const maxTotal = Math.max(...totals);
  const resultsDiv = document.getElementById('results');
  const resultsContent = document.getElementById('resultsContent');

  let html = '';
  for (let i = 0; i < numOpts; i++) {
    const isHighest = totals[i] === maxTotal;
    html += `
            <div class="result-card ${isHighest ? 'highest' : ''}">
                <div class="text-xs sm:text-sm font-medium">${escapeHtml(state.options[i])}</div>
                <div class="result-value">${Math.round(totals[i])}</div>
                ${isHighest ? '<div class="text-[10px] sm:text-xs uppercase tracking-wide mt-1 text-[#f0f0fa]/60">✓ Recomendada</div>' : ''}
            </div>
        `;
  }

  resultsContent.innerHTML = html;
  resultsDiv.classList.remove('hidden');
  if (window.innerWidth < 640) {
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function resetTable() {
  state.options = ["Opción A", "Opción B", "Opción C"];
  state.factors = [
    { name: "Factor 1", weight: 5, scores: [5, 5, 5] },
    { name: "Factor 2", weight: 5, scores: [5, 5, 5] },
    { name: "Factor 3", weight: 5, scores: [5, 5, 5] }
  ];
  document.getElementById('numOptions').value = 3;
  renderTable();
  document.getElementById('results').classList.add('hidden');
}

function loadGenericExample() {
  state.options = ["Opción A", "Opción B", "Opción C"];
  state.factors = [
    { name: "Costo / Beca", weight: 9, scores: [9, 5, 6] },
    { name: "Calidad académica", weight: 8, scores: [7, 9, 8] },
    { name: "Ubicación / distancia", weight: 6, scores: [8, 4, 7] },
    { name: "Prestigio del título", weight: 7, scores: [6, 8, 9] },
    { name: "Contenido interesante", weight: 10, scores: [8, 7, 9] },
    { name: "Carga horaria", weight: 5, scores: [7, 6, 5] }
  ];
  document.getElementById('numOptions').value = 3;
  renderTable();
  document.getElementById('results').classList.add('hidden');
}

function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTable();

  const helpBtn = document.getElementById('helpBtn');
  const helpModal = document.getElementById('helpModal');
  const closeBtns = document.querySelectorAll('#closeHelpBtn, #closeHelpBtn2');

  helpBtn.onclick = () => helpModal.classList.remove('hidden');
  closeBtns.forEach(btn => btn.onclick = () => helpModal.classList.add('hidden'));
  helpModal.onclick = (e) => { if (e.target === helpModal) helpModal.classList.add('hidden'); };
});
