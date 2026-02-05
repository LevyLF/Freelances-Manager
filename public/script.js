const API_URL = '';
let isLoginMode = true;
let token = localStorage.getItem('token');
let todosProjetos = [];
let filtroAtual = 'todos';


function checkAuth() {
    const loginScreen = document.getElementById('login-screen');
    const appScreen = document.getElementById('app-screen');

    if (token) {
        loginScreen.classList.add('hidden');
        appScreen.classList.remove('hidden');
        carregarProjetos();
    } else {
        loginScreen.classList.remove('hidden');
        appScreen.classList.add('hidden');
    }
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    document.getElementById('login-title').innerText = isLoginMode ? 'Entrar no Sistema' : 'Criar Conta Grátis';
    document.getElementById('auth-btn').innerText = isLoginMode ? 'Entrar' : 'Cadastrar';
    document.getElementById('toggle-msg').innerText = isLoginMode ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça Login';
}

async function handleAuth() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if(!email || !password) return alert('Preencha email e senha');

    const endpoint = isLoginMode ? '/login' : '/register';
    
    try {
        const response = await fetch(API_URL + endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) throw new Error(data.error || 'Erro na requisição');

        if (isLoginMode) {
            localStorage.setItem('token', data.token);
            token = data.token;
            checkAuth();
        } else {
            alert('Conta criada! Agora faça login.');
            toggleAuthMode();
        }
    } catch (error) {
        alert(error.message);
    }
}

function logout() {
    localStorage.removeItem('token');
    token = null;
    todosProjetos = [];
    checkAuth();
}


async function fetchAuthorized(url, options = {}) {
    options.headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    };
    
    const response = await fetch(url, options);
    if (response.status === 401) { logout(); return null; }
    return response;
}

async function carregarProjetos() {
    const res = await fetchAuthorized(`${API_URL}/projects`);
    if (res) {
        todosProjetos = await res.json();
        filtrarProjetos();
    }
}

async function salvarProjeto() {
    const clientName = document.getElementById('client').value;
    const title = document.getElementById('title').value;
    const value = document.getElementById('value').value;
    const dueDate = document.getElementById('dueDate').value;

    if(!clientName || !value) return alert('Preencha os campos!');

    await fetchAuthorized(`${API_URL}/projects`, {
        method: 'POST',
        body: JSON.stringify({ clientName, title, value, dueDate, status: 'Pendente' })
    });

    document.getElementById('client').value = '';
    document.getElementById('title').value = '';
    document.getElementById('value').value = '';
    document.getElementById('dueDate').value = '';
    carregarProjetos();
}

async function deletarProjeto(id) {
    if(confirm('Tem certeza?')) {
        await fetchAuthorized(`${API_URL}/projects/${id}`, { method: 'DELETE' });
        carregarProjetos();
    }
}

async function marcarPago(id) {
    await fetchAuthorized(`${API_URL}/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'Pago' })
    });
    carregarProjetos();
}


function getPrazoBadge(dataVencimento, status) {
    if (status === 'Pago') return ''; 
    if (!dataVencimento) return '';
    const hoje = new Date(); hoje.setHours(0,0,0,0);
    const vencimento = new Date(dataVencimento); vencimento.setMinutes(vencimento.getMinutes() + vencimento.getTimezoneOffset());
    const diffDias = Math.ceil((vencimento - hoje) / (1000 * 60 * 60 * 24));
    
    if (diffDias < 0) return `<span style="color:var(--danger); font-weight:bold; font-size:0.8rem">⚠️ Atrasado (${Math.abs(diffDias)}d)</span>`;
    else if (diffDias === 0) return `<span style="color:#d97706; font-weight:bold; font-size:0.8rem">Vence Hoje</span>`;
    return `<span style="color:var(--primary); font-size:0.8rem">Vence em ${diffDias}d</span>`;
}

function setFiltro(tipo) {
    filtroAtual = tipo;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-${tipo}`).classList.add('active');
    filtrarProjetos();
}

function filtrarProjetos() {
    const termo = document.getElementById('search').value.toLowerCase();
    const lista = todosProjetos.filter(proj => {
        const matchTexto = proj.clientName.toLowerCase().includes(termo) || proj.title.toLowerCase().includes(termo);
        let matchStatus = true;
        if (filtroAtual === 'pendente') matchStatus = proj.status !== 'Pago';
        if (filtroAtual === 'pago') matchStatus = proj.status === 'Pago';
        return matchTexto && matchStatus;
    });
    renderizarTela(lista);
}

function renderizarTela(projetos) {
    const lista = document.getElementById('lista-projetos');
    lista.innerHTML = '';
    
    let totalPago = 0; let totalPendente = 0;
    todosProjetos.forEach(p => {
        if(p.status === 'Pago') totalPago += parseFloat(p.value);
        else totalPendente += parseFloat(p.value);
    });
    document.getElementById('total-pago').innerText = totalPago.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('total-pendente').innerText = totalPendente.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    if(projetos.length === 0) {
        lista.innerHTML = '<div style="text-align:center; color:var(--text-muted); padding:20px;">Nenhum projeto encontrado.</div>';
        return;
    }

    projetos.forEach(proj => {
        const msgZap = `Olá ${proj.clientName}, sobre o projeto *${proj.title}*...`;
        const linkZap = `https://wa.me/?text=${encodeURIComponent(msgZap)}`;
        const badgePrazo = getPrazoBadge(proj.dueDate, proj.status);

        const div = document.createElement('div');
        div.className = 'project-card';
        div.innerHTML = `
            <div class="project-info">
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:5px">
                    <h3>${proj.title}</h3> ${badgePrazo}
                </div>
                <div class="meta-info">
                    <span><i class="ph-fill ph-user"></i> ${proj.clientName}</span>
                    <span><strong>R$ ${parseFloat(proj.value).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</strong></span>
                </div>
            </div>
            <div class="actions">
                ${proj.status !== 'Pago' ? 
                    `<a href="${linkZap}" target="_blank" class="btn-pill btn-whatsapp"><i class="ph-bold ph-whatsapp-logo"></i> Cobrar</a>
                     <button class="btn-pill btn-pay" onclick="marcarPago(${proj.id})"><i class="ph-bold ph-check-circle"></i> Receber</button>` : 
                    `<button class="btn-pill btn-pay paid"><i class="ph-fill ph-check-circle"></i> Pago</button>`
                }
                <button class="btn-delete-icon" onclick="deletarProjeto(${proj.id})"><i class="ph-bold ph-trash"></i></button>
            </div>
        `;
        lista.appendChild(div);
    });
}

function carregarTema() {
    const temaSalvo = localStorage.getItem('theme');
    const icons = document.querySelectorAll('.ph-moon, .ph-sun');
    if (temaSalvo === 'dark') {
        document.body.classList.add('dark-mode');
        icons.forEach(i => i.classList.replace('ph-moon', 'ph-sun'));
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    const icons = document.querySelectorAll('.ph-moon, .ph-sun');
    icons.forEach(i => {
        if(isDark) i.classList.replace('ph-moon', 'ph-sun');
        else i.classList.replace('ph-sun', 'ph-moon');
    });
}

function exportarRelatorio() {
    if (todosProjetos.length === 0) return alert('Sem dados!');
    const dados = todosProjetos.map(p => ({ "Cliente": p.clientName, "Projeto": p.title, "Valor": parseFloat(p.value), "Status": p.status, "Vencimento": p.dueDate }));
    const ws = XLSX.utils.json_to_sheet(dados);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Projetos");
    XLSX.writeFile(wb, "Meus_Projetos.xlsx");
}

carregarTema();
checkAuth();