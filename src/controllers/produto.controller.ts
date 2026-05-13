import { Request, Response } from 'express';
import * as ProdutoService from '../services/produto.service'

export function getAll(req: Request, res: Response){
    const produtos = ProdutoService.getAll()
    res.json(produtos)
}

export function create(req: Request, res: Response){
    const produto = req.body
    const novoProduto = ProdutoService.create(produto)
    if(!novoProduto){
        res.status(400).send('Erro ao cadastrar')
    }
    res.json(novoProduto)
}