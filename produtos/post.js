import { produto, idGen } from "./array.js";
import { verificarCategoria, verificarEstoque, verificarNome, verificarPreco } from "./verificar.js";

export function postProduto(req, res) {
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

    const novoProduto = 
        {
        'nome': req.body.nome,
        'categoria': req.body.categoria,
        'preco': req.body.preco,
        'estoque': req.body.estoque,
        'id': idGen.value
        }
    idGen.value++
    produto.push(novoProduto)
    return res.status(200).send('produto registrado!')
}