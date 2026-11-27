function adicionarAnotacao() {
    const novoTitulo = document.getElementById('input-titulo');
    const novaAnotacao = document.getElementById('input-anotacao');
    const valorTituloLimpo = novoTitulo.value.trim();
    const valorDescricaoLimpo = novaAnotacao.value.trim();

    if (valorTituloLimpo === '') {
        alert('Por favor, digite um título!');
        return;
    }

    if (valorDescricaoLimpo === '') {
        alert('Por favor, digite uma descrição!');
        return;
    }

    const anotacao = {
        id: Date.now(),
        titulo: valorTituloLimpo,
        descricao: valorDescricaoLimpo
    };

    salvarAnotacaoStorage(anotacao);
    criarItemNaTela(anotacao);

    novoTitulo.value = '';
    novaAnotacao.value = '';
    novoTitulo.focus();
}

function criarItemNaTela(anotacao) {
    const lista = document.getElementById('lista');
    const containerAnotacoes = document.getElementById('div-anotacoes');

    const novoItemLista = document.createElement('li');

    const novaAnotacao = document.createElement('div');
    const novoTitulo = document.createElement('p');
    const novaDescricao = document.createElement('p');

    novaAnotacao.className = 'texto-item';
    novoTitulo.className = 'item-titulo';
    novaDescricao.className = 'item-descricao';

    novoTitulo.textContent = anotacao.titulo;
    novaDescricao.textContent = anotacao.descricao;

    const btnExcluir = document.createElement('button');
    btnExcluir.textContent = 'Excluir';
    btnExcluir.className = 'botao-excluir';
    btnExcluir.onclick = function () {
        removerAnotacaoStorage(anotacao.id);
        novoItemLista.remove();
        if (lista.children.length === 0) {
            alert('Nenhuma anotação cadastrada.');
            containerAnotacoes.style.display = 'none';
        }
    };

    novaAnotacao.appendChild(novoTitulo);
    novaAnotacao.appendChild(novaDescricao);

    novoItemLista.appendChild(novaAnotacao);
    novoItemLista.appendChild(btnExcluir);

    lista.appendChild(novoItemLista);

    containerAnotacoes.style.display = 'block';
}

function obterAnotacoes() {
    const anotacoes = localStorage.getItem('anotacoes');
    return anotacoes ? JSON.parse(anotacoes) : [];
}

function salvarAnotacaoStorage(anotacao) {
    const anotacoes = obterAnotacoes();
    anotacoes.push(anotacao);
    localStorage.setItem('anotacoes', JSON.stringify(anotacoes));
}

function removerAnotacaoStorage(id) {
    const anotacoes = obterAnotacoes();
    const novasAnotacoes = anotacoes.filter(a => a.id !== id);
    localStorage.setItem('anotacoes', JSON.stringify(novasAnotacoes));
}

function carregarAnotacoes() {
    const anotacoes = obterAnotacoes();
    if (anotacoes.length == 0) {
        alert('Sem anotações para guardar!');
    } else {
        anotacoes.forEach(function (anotacao) {
            criarItemNaTela(anotacao);
        });
    }
}

carregarAnotacoes();