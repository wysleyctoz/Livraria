var LivroFisico = /** @class */ (function () {
    function LivroFisico(titulo, ano, isbn, preco, autor, editora, estoque) {
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.preco = preco;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
    }
    LivroFisico.prototype.exibirDados = function () {
        console.log("📘 Livro Físico");
        console.log("T\u00EDtulo: ".concat(this.titulo));
        console.log("Autor: ".concat(this.autor));
        console.log("Editora: ".concat(this.editora));
        console.log("Ano: ".concat(this.ano));
        console.log("ISBN: ".concat(this.isbn));
        console.log("Pre\u00E7o: R$".concat(this.preco));
        console.log("Estoque: ".concat(this.estoque));
        console.log("---------------------------");
    };
    LivroFisico.prototype.atualizarEstoque = function (quantidade) {
        this.estoque += quantidade;
        console.log("Estoque atualizado: ".concat(this.estoque));
    };
    return LivroFisico;
}());
var EBook = /** @class */ (function () {
    function EBook(titulo, ano, isbn, preco, autor, editora, estoque, tamanhoArquivo) {
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.preco = preco;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
        this.tamanhoArquivo = tamanhoArquivo;
    }
    EBook.prototype.exibirDados = function () {
        console.log("EBook");
        console.log("T\u00EDtulo: ".concat(this.titulo));
        console.log("Autor: ".concat(this.autor));
        console.log("Editora: ".concat(this.editora));
        console.log("Ano: ".concat(this.ano));
        console.log("ISBN: ".concat(this.isbn));
        console.log("Pre\u00E7o: R$".concat(this.preco));
        console.log("Estoque: ".concat(this.estoque));
        console.log("Tamanho do Arquivo: ".concat(this.tamanhoArquivo, " MB"));
        console.log("---------------------------");
    };
    EBook.prototype.atualizarEstoque = function (quantidade) {
        this.estoque += quantidade;
        console.log("Estoque atualizado: ".concat(this.estoque));
    };
    return EBook;
}());
var Livraria = /** @class */ (function () {
    function Livraria() {
        this.livros = [];
    }
    Livraria.prototype.adicionarLivro = function (livro) {
        this.livros.push(livro);
        console.log("Livro \"".concat(livro.titulo, "\" adicionado \u00E0 livraria."));
    };
    Livraria.prototype.excluirLivro = function (isbn) {
        this.livros = this.livros.filter(function (l) { return l.isbn !== isbn; });
        console.log("Livro com ISBN ".concat(isbn, " removido da livraria."));
    };
    Livraria.prototype.venderLivro = function (isbn) {
        var livro = this.livros.find(function (l) { return l.isbn === isbn; });
        if (livro) {
            if (livro.estoque > 0) {
                livro.atualizarEstoque(-1);
                console.log("Livro \"".concat(livro.titulo, "\" vendido com sucesso!"));
            }
            else {
                console.log("Livro \"".concat(livro.titulo, "\" est\u00E1 sem estoque!"));
            }
        }
        else {
            console.log("Livro não encontrado.");
        }
    };
    Livraria.prototype.listarLivros = function () {
        console.log("=== Livros disponíveis na Livraria ===");
        this.livros.forEach(function (livro) { return livro.exibirDados(); });
    };
    return Livraria;
}());
var livraria = new Livraria();
var livro1 = new LivroFisico("Dom Casmurro", 1899, "123-A", 39.90, "Machado de Assis", "Editora A", 10);
var ebook1 = new EBook("O Senhor dos Anéis", 1954, "456-B", 29.90, "J.R.R. Tolkien", "Editora B", 5, 15);
livraria.adicionarLivro(livro1);
livraria.adicionarLivro(ebook1);
livraria.listarLivros();
livraria.venderLivro("123-A");
livraria.venderLivro("456-B");
livraria.listarLivros();
livraria.excluirLivro("123-A");
livraria.listarLivros();
