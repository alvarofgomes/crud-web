let clientes = [];
let produtos = [];

function showCard(id) {

    document.querySelectorAll('.card').forEach(card => card.style.display = 'none');
    document.getElementById(id).style.display = 'block';

    atualizarListas();

    if (id === 'adicionar-produto-cliente') atualizarSelectsAdicionarProduto();
    if (id === 'produtos-cliente') atualizarSelectClientesProdutos();
    if (id === 'menu-principal') mostrarClientesProdutosMenu();
}


function atualizarListas() {

    const tbodyClientes = document.querySelector('#tabela-clientes tbody');
    tbodyClientes.innerHTML = '';
    clientes.forEach((c, i) => {
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.nome}</td>
            <td>${c.cpf}</td>
            <td>
                <button onclick="editarCliente(${i})">Editar</button>
                <button onclick="excluirCliente(${i})">Excluir</button>
            </td>
        `;
        tbodyClientes.appendChild(tr);
    });

    const tbodyProdutos = document.querySelector('#tabela-produtos tbody');
    tbodyProdutos.innerHTML = '';
    produtos.forEach((p, i) => {
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.nome}</td>
            <td>${p.descricao}</td>
            <td>${p.quantidade}</td>
            <td>${p.preco.toFixed(2)}</td>
            <td>
                <button onclick="editarProduto(${i})">Editar</button>
                <button onclick="excluirProduto(${i})">Excluir</button>
            </td>
        `;
        tbodyProdutos.appendChild(tr);
    });

    atualizarSelectsAdicionarProduto();
    atualizarSelectClientesProdutos();
}

function cadastrarCliente() {
    let nome = document.getElementById('cliente-nome').value;
    let cpf = document.getElementById('cliente-cpf').value;
    if (nome && cpf) {
        clientes.push({ nome, cpf, produtos: [] });
        alert('Cliente cadastrado com sucesso!');
        document.getElementById('cliente-nome').value = '';
        document.getElementById('cliente-cpf').value = '';
        atualizarListas();
    } else alert('Preencha todos os campos!');
}

function editarCliente(index) {
    let nome = prompt('Novo nome:', clientes[index].nome);
    let cpf = prompt('Novo CPF:', clientes[index].cpf);
    if (nome && cpf) {
        clientes[index].nome = nome;
        clientes[index].cpf = cpf;
        atualizarListas();
    }
}

function excluirCliente(index) {
    if (confirm('Deseja realmente excluir este cliente?')) {
        clientes.splice(index, 1);
        atualizarListas();
    }
}

function cadastrarProduto() {
    let nome = document.getElementById('produto-nome').value;
    let descricao = document.getElementById('produto-desc').value;
    let quantidade = parseInt(document.getElementById('produto-qtd').value);
    let preco = parseFloat(document.getElementById('produto-preco').value);
    if (nome && descricao && !isNaN(quantidade) && !isNaN(preco)) {
        produtos.push({ nome, descricao, quantidade, preco });
        alert('Produto cadastrado com sucesso!');
        document.getElementById('produto-nome').value = '';
        document.getElementById('produto-desc').value = '';
        document.getElementById('produto-qtd').value = '';
        document.getElementById('produto-preco').value = '';
        atualizarListas();
    } else alert('Preencha todos os campos corretamente!');
}

function editarProduto(index) {
    let nome = prompt('Novo nome:', produtos[index].nome);
    let descricao = prompt('Nova descrição:', produtos[index].descricao);
    let quantidade = parseInt(prompt('Nova quantidade:', produtos[index].quantidade));
    let preco = parseFloat(prompt('Novo preço:', produtos[index].preco));
    if (nome && descricao && !isNaN(quantidade) && !isNaN(preco)) {
        produtos[index] = { nome, descricao, quantidade, preco };
        atualizarListas();
    }
}

function excluirProduto(index) {
    if (confirm('Deseja realmente excluir este produto?')) {
        produtos.splice(index, 1);
        atualizarListas();
    }
}

function adicionarProdutoCliente() {
    let idxCliente = document.getElementById('select-cliente').value;
    let idxProduto = document.getElementById('select-produto').value;
    if (idxCliente === "" || idxProduto === "") {
        alert("Selecione um cliente e um produto.");
        return;
    }
    clientes[idxCliente].produtos.push({ ...produtos[idxProduto] });
    alert('Produto adicionado ao cliente!');
    mostrarClientesProdutosMenu();
}

function exibirProdutosCliente() {
    let idxCliente = document.getElementById('select-cliente-prod').value;
    const tbody = document.querySelector('#tabela-produtos-cliente tbody');
    tbody.innerHTML = '';
    if (!clientes[idxCliente] || clientes[idxCliente].produtos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">Sem produtos cadastrados</td></tr>';
        return;
    }
    clientes[idxCliente].produtos.forEach(p => {
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.nome}</td>
            <td>${p.descricao}</td>
            <td>${p.quantidade}</td>
            <td>${p.preco.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function mostrarClientesProdutosMenu() {
    const div = document.getElementById('clientes-produtos-menu');
    div.innerHTML = '';
    if (clientes.length === 0) {
        div.innerHTML = '<p>Nenhum cliente cadastrado.</p>';
        return;
    }
    clientes.forEach(c => {
        let html = `<h3>${c.nome} (CPF: ${c.cpf})</h3>`;
        if (c.produtos.length === 0) {
            html += '<p>Sem produtos cadastrados</p>';
        } else {
            html += '<ul>';
            c.produtos.forEach(p => {
                html += `<li>${p.nome} | ${p.descricao} | Qtd: ${p.quantidade} | Preço: $${p.preco.toFixed(2)}</li>`;
            });
            html += '</ul>';
        }
        div.innerHTML += html;
    });
}

function atualizarSelectsAdicionarProduto() {
    const selectCliente = document.getElementById('select-cliente');
    const selectProduto = document.getElementById('select-produto');
    selectCliente.innerHTML = '';
    selectProduto.innerHTML = '';

    if (clientes.length === 0) {
        selectCliente.innerHTML = '<option value="">Nenhum cliente cadastrado</option>';
    } else {
        clientes.forEach((c, i) => {
            selectCliente.innerHTML += `<option value="${i}">${c.nome}</option>`;
        });
    }

    if (produtos.length === 0) {
        selectProduto.innerHTML = '<option value="">Nenhum produto cadastrado</option>';
    } else {
        produtos.forEach((p, i) => {
            selectProduto.innerHTML += `<option value="${i}">${p.nome}</option>`;
        });
    }
}

function atualizarSelectClientesProdutos() {
    const selectClienteProd = document.getElementById('select-cliente-prod');
    selectClienteProd.innerHTML = '';

    if (clientes.length === 0) {
        selectClienteProd.innerHTML = '<option value="">Nenhum cliente cadastrado</option>';
    } else {
        clientes.forEach((c, i) => {
            selectClienteProd.innerHTML += `<option value="${i}">${c.nome}</option>`;
        });
    }
    exibirProdutosCliente();
}

    function mascararCPF(input) {
        let cpf = input.value.replace(/\D/g, ''); // remove tudo que não é número
        if (cpf.length > 11) cpf = cpf.slice(0, 11); // limita a 11 números

        cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
        cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
        cpf = cpf.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

        input.value = cpf;
    }

    showCard('menu-principal');

showCard('menu-principal');
