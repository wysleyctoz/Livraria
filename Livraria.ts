interface ILivro {
    titulo: string;
    ano: number;
    isbn: string;
    preco: number;
    autor: string;
    editora: string;
    estoque: number;

    exibirDados(): void;
    atualizarEstoque(quantidade: number): void;
}

class LivroFisico implements ILivro {
    titulo: string;
    ano: number;
    isbn: string;
    preco: number;
    autor: string;
    editora: string;
    estoque: number;

    constructor(titulo: string, ano: number, isbn: string, preco: number, autor: string, editora: string, estoque: number) {
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.preco = preco;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
    }

    exibirDados(): void {
        console.log("Livro Físico");
        console.log(`Título: ${this.titulo}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Editora: ${this.editora}`);
        console.log(`Ano: ${this.ano}`);
        console.log(`ISBN: ${this.isbn}`);
        console.log(`Preço: R$${this.preco}`);
        console.log(`Estoque: ${this.estoque}`);
        console.log("---------------------------");
    }

    atualizarEstoque(quantidade: number): void {
        this.estoque += quantidade;
        console.log(`Estoque atualizado: ${this.estoque}`);
    }
}

class EBook implements ILivro {
    titulo: string;
    ano: number;
    isbn: string;
    preco: number;
    autor: string;
    editora: string;
    estoque: number;
    tamanhoArquivo: number;

    constructor(titulo: string, ano: number, isbn: string, preco: number, autor: string, editora: string, estoque: number, tamanhoArquivo: number) {
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.preco = preco;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
        this.tamanhoArquivo = tamanhoArquivo;
    }

    exibirDados(): void {
        console.log("EBook");
        console.log(`Título: ${this.titulo}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Editora: ${this.editora}`);
        console.log(`Ano: ${this.ano}`);
        console.log(`ISBN: ${this.isbn}`);
        console.log(`Preço: R$${this.preco}`);
        console.log(`Estoque: ${this.estoque}`);
        console.log(`Tamanho do Arquivo: ${this.tamanhoArquivo} MB`);
        console.log("---------------------------");
    }

    atualizarEstoque(quantidade: number): void {
        this.estoque += quantidade;
        console.log(`Estoque atualizado: ${this.estoque}`);
    }
}

class Livraria {
    private livros: ILivro[] = [];

    adicionarLivro(livro: ILivro): void {
        this.livros.push(livro);
        console.log(`Livro "${livro.titulo}" adicionado à livraria.`);
    }

    excluirLivro(isbn: string): void {
        this.livros = this.livros.filter(l => l.isbn !== isbn);
        console.log(`Livro com ISBN ${isbn} removido da livraria.`);
    }

    venderLivro(isbn: string): void {
        let livro: ILivro | undefined = undefined;

        for (let l of this.livros) {
            if (l.isbn === isbn) {
                livro = l;
                break;
            }
        }

        if (livro) {
            if (livro.estoque > 0) {
                livro.atualizarEstoque(-1);
                console.log(`Livro "${livro.titulo}" vendido com sucesso!`);
            } else {
                console.log(`Livro "${livro.titulo}" está sem estoque!`);
            }
        } else {
            console.log("Livro não encontrado.");
        }
    }

    listarLivros(): void {
        console.log("=== Livros disponíveis na Livraria ===");
        this.livros.forEach(livro => livro.exibirDados());
    }
}

const livraria = new Livraria();

const livro1 = new LivroFisico("Dom Casmurro", 1899, "123-A", 39.90, "Machado de Assis", "Editora A", 10);
const ebook1 = new EBook("O Senhor dos Anéis", 1954, "456-B", 29.90, "J.R.R. Tolkien", "Editora B", 5, 15);

livraria.adicionarLivro(livro1);
livraria.adicionarLivro(ebook1);

livraria.listarLivros();

livraria.venderLivro("123-A");
livraria.venderLivro("456-B");

livraria.listarLivros();

livraria.excluirLivro("123-A");
livraria.listarLivros();
