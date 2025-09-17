import { produto } from "./array.js"

function pesqPorNome(req, res) {
    const { nome } = req.query
    if(nome.trim() === ""){
        return res.status(404).send("pesquisa nula!")
    }
    const nomeFind = produto.filter((element) => {
        if(element.nome.toLowerCase().trim() === nome.toLowerCase().trim()){
            return element
        }
    })
    if(!nomeFind){
        return res.status(404).send("nome não encontrado!")
    }
    return res.status(201).send(nomeFind)
}

function pesqPorCategoria(req, res) {
    const { categoria } = req.query
    if(categoria.trim() === ""){
        return res.status(404).send("pesquisa nula!")
    }
    const categoriaFind = produto.filter((element) => {
        if(element.categoria.toLowerCase().trim() === categoria.toLowerCase().trim()){
            return element
        }
    })
    if(!categoriaFind){
        return res.status(404).send("categoria não encontrada!")
    }
    return res.status(201).send(categoriaFind)
}

function pesqPorPreco(req, res) {
    const { preco } = req.query
    if(preco.trim() === ""){
        return res.status(404).send("pesquisa nula!")
    }
    const precoFind = produto.filter((element) => {
        if(element.preco.toLowerCase().trim() === preco.toLowerCase().trim()){
            return element
        }
    })
    if(!precoFind){
        return res.status(404).send("preço não encontrado!")
    }
    return res.status(201).send(precoFind)
}

function pesqPorEstoque(req, res) {
    const { estoque } = req.query
    if(estoque.trim() === ""){
        return res.status(404).send("pesquisa nula!")
    }
    const estoqueFind = produto.filter((element) => {
        if(element.estoque.toLowerCase().trim() === estoque.toLowerCase().trim()){
            return element
        }
    })
    if(!estoqueFind){
        return res.status(404).send("estoque não encontrado!")
    }
    return res.status(201).send(estoqueFind)
}

export {pesqPorCategoria, pesqPorEstoque, pesqPorNome, pesqPorPreco }