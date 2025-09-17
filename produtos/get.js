import { produto } from "./array.js";

export function getProduto (req, res) {
    if(produto.length === 0){
        return res.status(404).send("nenhum produto registrado!")
    }
    return res.status(201).send(produto)
}