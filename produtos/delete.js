import produto from './array.js'

export function deleteProduto(req, res) {
    const { id } = req.params
    const produtoIndex = produto.findIndex((element) => element.id == id)

    if(produtoIndex !== -1){

        produto.splice(produtoIndex, 1)
        return res.status(200).send('produto removido!')
    }
    return res.status(404).send("produto não encontrado")
}