

// Lista de livros
let estoque = [];

// Adicionar livro
function adicionarLivro(titulo, autor, quantidade) {
    estoque.push({
        titulo: titulo,
        autor: autor,
        quantidade: quantidade
    });
}

// Remover livro
function removerLivro(titulo) {
    for (let i = 0; i < estoque.length; i++) {
        if (estoque[i].titulo === titulo) {
            estoque.splice(i, 1);
        }
    }
}

// Atualizar quantidade
function atualizarQuantidade(titulo, novaQuantidade) {
    for (let i = 0; i < estoque.length; i++) {
        if (estoque[i].titulo === titulo) {
            estoque[i].quantidade = novaQuantidade;
        }
    }
}

// Listar livros
function listarLivros() {
    for (let i = 0; i < estoque.length; i++) {
        console.log(
            estoque[i].titulo + " - " +
            estoque[i].autor + " - " +
            estoque[i].quantidade
        );
    }
}

// Teste
adicionarLivro("Dom Casmurro", "Machado de Assis", 5);
adicionarLivro("O Hobbit", "Tolkien", 3);

listarLivros();

atualizarQuantidade("O Hobbit", 10);
removerLivro("Dom Casmurro");

listarLivros