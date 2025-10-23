// Elementos DOM
const body = document.body;
const modoEscuroBtn = document.getElementById('modoEscuro');
const modal = document.getElementById('modal');
const fecharModalBtn = document.getElementById('fecharModal');
const botoesModal = document.querySelectorAll('.botao-modal');
const cancelarModalBtn = document.getElementById('cancelarModal');
const formulario = document.getElementById('formulario-cadastro');

function aplicarMascaras() {

}

function salvarDados(dados) {
    let dadosSalvos = JSON.parse(localStorage.getItem('dadosFormulario')) || [];
    dadosSalvos.push(dados);
    localStorage.setItem('dadosFormulario', JSON.stringify(dadosSalvos));
}

function limparFormulario() {
    formulario.reset();
}

const preferenciaModoEscuro = localStorage.getItem('modoEscuro') === 'true';


function aplicarModoEscuro() {
    if (preferenciaModoEscuro) {
        body.classList.add('dark-mode');
        modoEscuroBtn.textContent = '☀️';
    } else {
        body.classList.remove('dark-mode');
        modoEscuroBtn.textContent = '🌙';
    }
}


function alternarModoEscuro() {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        modoEscuroBtn.textContent = '☀️';
        localStorage.setItem('modoEscuro', 'true');
    } else {
        modoEscuroBtn.textContent = '🌙';
        localStorage.setItem('modoEscuro', 'false');
    }
}

function abrirModal() {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    limparFormulario();
}



function enviarFormulario(event) {
    event.preventDefault();
    
    const dados = {
        nome: document.getElementById('nome').value,
        endereco: document.getElementById('endereco').value,
        telefone: document.getElementById('telefone').value,
        cpf: document.getElementById('cpf').value,
        idade: document.getElementById('idade').value,
        rg: document.getElementById('rg').value,
        dataCadastro: new Date().toLocaleString('pt-BR')
    };
    
    salvarDados(dados);

    fecharModal();
    
    window.location.href = 'dados.html';
}


function inicializar() {

    aplicarModoEscuro();
    
    aplicarMascaras();
    
    modoEscuroBtn.addEventListener('click', alternarModoEscuro);
    
    botoesModal.forEach(botao => {
        botao.addEventListener('click', abrirModal);
    });
    
    fecharModalBtn.addEventListener('click', fecharModal);
    cancelarModalBtn.addEventListener('click', fecharModal);
    formulario.addEventListener('submit', enviarFormulario);
    
}

document.addEventListener('DOMContentLoaded', inicializar);