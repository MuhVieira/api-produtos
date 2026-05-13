const bd = [
    {id: 1, titulo: "Teste", preco : 99.90}
]

export function getAll(){
    return bd
}

export function create(id: number, titulo: string, preco: number){
    const novoProduto = {id,titulo,preco}
    bd.push({id,titulo,preco})
    return novoProduto
}