// #region agent log
fetch('http://127.0.0.1:7879/ingest/f4821966-8c8b-4250-80c8-6cd1bd3ce370', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Debug-Session-Id': '8114d0'
  },
  body: JSON.stringify({
    sessionId: '8114d0',
    location: 'script.js:1',
    message: 'script.js carregado para verificar hipótese de JS não executando',
    data: { hypothesisId: 'H3', hasDOM: typeof document !== 'undefined' },
    runId: 'initial',
    timestamp: Date.now()
  })
}).catch(() => {});
// #endregion

// #region agent log
fetch('http://127.0.0.1:7879/ingest/f4821966-8c8b-4250-80c8-6cd1bd3ce370', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Debug-Session-Id': '8114d0'
  },
  body: JSON.stringify({
    sessionId: '8114d0',
    location: 'script.js:25',
    message: 'iniciando app (captura de elementos principais)',
    data: {
      hypothesisId: 'H1',
      ids: ['formCadastro','corpoTabela','mensagem','limparTudo','busca','filtroStatus','ordem','btnTema','btnExportar','importFile','btnCancelarEdicao','modoEdicao'],
      present: Object.fromEntries(
        ['formCadastro','corpoTabela','mensagem','limparTudo','busca','filtroStatus','ordem','btnTema','btnExportar','importFile','btnCancelarEdicao','modoEdicao'].map(id => [id, !!document.getElementById(id)])
      )
    },
    runId: 'initial',
    timestamp: Date.now()
  })
}).catch(() => {});
// #endregion

const $ = (id) => document.getElementById(id);

const els = {
  form: $('formCadastro'),
  userId: $('userId'),
  nome: $('nome'),
  email: $('email'),
  senha: $('senha'),
  cargo: $('cargo'),
  status: $('status'),
  telefone: $('telefone'),
  mensagem: $('mensagem'),
  corpo: $('corpoTabela'),
  semUsuarios: $('semUsuarios'),
  limparTudo: $('limparTudo'),
  busca: $('busca'),
  filtroStatus: $('filtroStatus'),
  ordem: $('ordem'),
  statTotal: $('statTotal'),
  statAtivos: $('statAtivos'),
  btnTema: $('btnTema'),
  btnExportar: $('btnExportar'),
  importFile: $('importFile'),
  btnCancelarEdicao: $('btnCancelarEdicao'),
  modoEdicao: $('modoEdicao'),
  btnSalvar: $('btnSalvar')
};

// Mostrar/esconder senha (ótimo para mobile)
const eyeIcon = document.createElement('span');
eyeIcon.className = 'eye-icon';
eyeIcon.innerHTML = '👁️';
eyeIcon.title = 'Mostrar senha';
const wrapper = document.createElement('div');
wrapper.className = 'password-wrapper';
els.senha.parentNode.insertBefore(wrapper, els.senha);
wrapper.appendChild(els.senha);
wrapper.appendChild(eyeIcon);
eyeIcon.addEventListener('click', () => {
  const type = els.senha.type === 'password' ? 'text' : 'password';
  els.senha.type = type;
  eyeIcon.textContent = type === 'password' ? '👁️' : '🙈';
});

const STORAGE_KEY = 'usuarios.v2';

function nowISO() {
  return new Date().toISOString();
}

function uid() {
  return Math.random().toString(16).slice(2) + '-' + Date.now().toString(16);
}

function readUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function setMsg(text, type) {
  els.mensagem.textContent = text || '';
  els.mensagem.className = 'mensagem' + (type ? ` ${type}` : '');
}

function normalize(s) {
  return String(s || '').trim().toLowerCase();
}

function applyFilters(users) {
  const q = normalize(els.busca.value);
  const status = els.filtroStatus.value;
  let out = users;
  if (status !== 'Todos') out = out.filter(u => u.status === status);
  if (q) out = out.filter(u => normalize(u.nome).includes(q) || normalize(u.email).includes(q));

  const order = els.ordem.value;
  const sorted = [...out];
  if (order === 'nome') sorted.sort((a, b) => a.nome.localeCompare(b.nome));
  if (order === 'email') sorted.sort((a, b) => a.email.localeCompare(b.email));
  if (order === 'recentes') sorted.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  return sorted;
}

function render() {
  const all = readUsers();
  const activeCount = all.filter(u => u.status === 'Ativo').length;
  els.statTotal.textContent = String(all.length);
  els.statAtivos.textContent = String(activeCount);

  const users = applyFilters(all);
  els.corpo.innerHTML = '';

  els.semUsuarios.style.display = all.length ? 'none' : 'block';

  for (const u of users) {
    const tr = document.createElement('tr');

    const tdNome = document.createElement('td');
    tdNome.textContent = u.nome;
    const tdEmail = document.createElement('td');
    tdEmail.textContent = u.email;
    const tdCargo = document.createElement('td');
    tdCargo.textContent = u.cargo || '—';
    const tdStatus = document.createElement('td');
    tdStatus.textContent = u.status || '—';
    const tdCriado = document.createElement('td');
    tdCriado.textContent = u.createdAt ? new Date(u.createdAt).toLocaleString() : '—';
    const tdAcoes = document.createElement('td');
    tdAcoes.className = 'row-actions';

    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.className = 'btn btn-mini';
    btnEditar.textContent = 'Editar';
    btnEditar.addEventListener('click', () => startEdit(u.id));

    const btnRemover = document.createElement('button');
    btnRemover.type = 'button';
    btnRemover.className = 'btn btn-mini btn-danger';
    btnRemover.textContent = 'Remover';
    btnRemover.addEventListener('click', () => removeUser(u.id));

    tdAcoes.appendChild(btnEditar);
    tdAcoes.appendChild(btnRemover);

    tr.appendChild(tdNome);
    tr.appendChild(tdEmail);
    tr.appendChild(tdCargo);
    tr.appendChild(tdStatus);
    tr.appendChild(tdCriado);

    const tdAcoesWrap = document.createElement('td');
    tdAcoesWrap.appendChild(tdAcoes);
    tr.appendChild(tdAcoesWrap);

    els.corpo.appendChild(tr);
  }

  // #region agent log
  fetch('http://127.0.0.1:7879/ingest/f4821966-8c8b-4250-80c8-6cd1bd3ce370', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '8114d0' },
    body: JSON.stringify({
      sessionId: '8114d0',
      location: 'script.js:160',
      message: 'render concluído',
      data: { hypothesisId: 'H2', total: all.length, shown: users.length },
      runId: 'initial',
      timestamp: Date.now()
    })
  }).catch(() => {});
  // #endregion
}

function startEdit(id) {
  const users = readUsers();
  const u = users.find(x => x.id === id);
  if (!u) return;
  els.userId.value = u.id;
  els.nome.value = u.nome || '';
  els.email.value = u.email || '';
  els.senha.value = u.senha || '';
  els.cargo.value = u.cargo || 'Usuário';
  els.status.value = u.status || 'Ativo';
  els.telefone.value = u.telefone || '';
  els.btnCancelarEdicao.hidden = false;
  els.modoEdicao.hidden = false;
  setMsg('Editando usuário. Ajuste os campos e Salvar.', 'aviso');
}

function clearForm() {
  els.userId.value = '';
  els.form.reset();
  els.btnCancelarEdicao.hidden = true;
  els.modoEdicao.hidden = true;
}

function removeUser(id) {
  const users = readUsers();
  const next = users.filter(u => u.id !== id);
  writeUsers(next);
  setMsg('Usuário removido.', 'sucesso');
  render();
}

function upsertUser(payload) {
  const users = readUsers();
  const idx = users.findIndex(u => u.id === payload.id);
  if (idx >= 0) users[idx] = { ...users[idx], ...payload };
  else users.unshift(payload);
  writeUsers(users);
}

function exportJson() {
  const users = readUsers();
  const blob = new Blob([JSON.stringify(users, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'usuarios.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  setMsg('Exportação gerada (usuarios.json).', 'sucesso');
}

function importJsonFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '[]'));
      if (!Array.isArray(parsed)) throw new Error('JSON inválido');
      const normalized = parsed.map((u) => ({
        id: u.id || uid(),
        nome: u.nome || 'Sem nome',
        email: u.email || '',
        senha: u.senha || '',
        cargo: u.cargo || 'Usuário',
        status: u.status || 'Ativo',
        telefone: u.telefone || '',
        createdAt: u.createdAt || nowISO()
      }));
      writeUsers(normalized);
      setMsg(`Importados ${normalized.length} usuários.`, 'sucesso');
      render();
    } catch {
      setMsg('Falha ao importar: JSON inválido.', 'erro');
    }
  };
  reader.readAsText(file);
}

function toggleTheme() {
  const THEMES = ['dark', 'violet', 'emerald', 'sunset', 'light'];
  const cur = document.documentElement.dataset.theme || 'dark';
  const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length] || 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  els.btnTema.setAttribute('aria-pressed', String(next !== 'light'));
  els.btnTema.textContent = `Tema: ${next}`;
  setMsg(`Tema: ${next}`, 'aviso');

  // #region agent log
  fetch('http://127.0.0.1:7879/ingest/f4821966-8c8b-4250-80c8-6cd1bd3ce370', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '8114d0' },
    body: JSON.stringify({
      sessionId: '8114d0',
      location: 'script.js:toggleTheme',
      message: 'tema alternado',
      data: { hypothesisId: 'H5', from: cur, to: next },
      runId: 'initial',
      timestamp: Date.now()
    })
  }).catch(() => {});
  // #endregion
}

// Inicializa tema salvo (se houver)
(() => {
  const saved = localStorage.getItem('theme');
  const theme = saved || document.documentElement.dataset.theme || 'dark';
  document.documentElement.dataset.theme = theme;
  els.btnTema.textContent = `Tema: ${theme}`;
})();

els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = els.userId.value || uid();
  const nome = els.nome.value.trim();
  const email = els.email.value.trim();
  const senha = els.senha.value;
  const cargo = els.cargo.value;
  const status = els.status.value;
  const telefone = els.telefone.value.trim();

  if (nome.length < 3) return setMsg('Nome muito curto.', 'erro');
  if (!email.includes('@')) return setMsg('E-mail inválido.', 'erro');
  if (String(senha).length < 6) return setMsg('Senha muito curta.', 'erro');

  const payload = { id, nome, email, senha, cargo, status, telefone, createdAt: els.userId.value ? undefined : nowISO() };
  upsertUser(payload);
  setMsg(els.userId.value ? 'Usuário atualizado.' : 'Usuário cadastrado.', 'sucesso');
  clearForm();
  render();
});

els.btnCancelarEdicao.addEventListener('click', () => {
  clearForm();
  setMsg('Edição cancelada.', 'aviso');
});

els.busca.addEventListener('input', render);
els.filtroStatus.addEventListener('change', render);
els.ordem.addEventListener('change', render);

els.limparTudo.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  clearForm();
  setMsg('Todos os cadastros foram removidos.', 'sucesso');
  render();
});

els.btnExportar.addEventListener('click', exportJson);
els.importFile.addEventListener('change', () => {
  const file = els.importFile.files && els.importFile.files[0];
  if (file) importJsonFile(file);
  els.importFile.value = '';
});
els.btnTema.addEventListener('click', toggleTheme);

render();