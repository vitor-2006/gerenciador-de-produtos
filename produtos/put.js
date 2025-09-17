import { produto } from "./array.js";
import { verificarCategoria, verificarEstoque, verificarNome, verificarPreco } from "./verificar.js";

export function putProduto (req, res) {
    const { id } = req.params

    const nomeFind = verificarNome(req.body.nome)
    if(!nomeFind){
        return res.status(400).send("nome inválido!")
    }

    const categoriaFind = verificarCategoria(req.body.categoria)
    if(!categoriaFind){
        return res.status(400).send("categoria inválida!")
    }
    
    const precoFind = verificarPreco(req.body.preco)
    if(!precoFind){
        return res.status(400).send("preço inválido!")
    }

    const estoqueFind = verificarEstoque(req.body.estoque)
    if(!estoqueFind){
        return res.status(400).send("estoque inválido!")
    }

    produto.find((element) => {
        if(element.id === parseInt(id)){
            let update = req.body
            element.nome = update.nome
            element.categoria = update.categoria
            element.preco = update.preco
            element.estoque = update.estoque
            return res.status(200).send("produto editado com sucesso!")
        }
    })
    return res.status(404).send("produto não encontrado!")
}