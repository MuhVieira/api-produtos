import * as ProdutoRepository from '../repositories/produto.repository'

interface IProduto {
    id: number
    titulo: string
    preco: number
}

export function getAll(){
    const produtos = ProdutoRepository.getAll()
    if(produtos.length <= 0){
        throw new Error('Nenhum produto cadastrado')
    }
    return produtos
}

export function create(produto: IProduto){
    if(produto.titulo === ""){
        return false
    }

    const novoProduto = ProdutoRepository.create(produto.id, produto.titulo, produto.preco)
    return novoProduto
}