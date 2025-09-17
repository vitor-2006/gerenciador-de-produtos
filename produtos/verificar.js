function verificarNome(nome) {
    if(nome.length === 0 || !isNaN(nome)){
        return false
    }
    return true
}

function verificarCategoria(categoria) {
    if(categoria.length === 0 || !isNaN(categoria)){
        return false
    }
    return true
}

function verificarPreco(preco) {
    if(preco <= 0 || isNaN(preco)){
        return false
    }
    return true
}

function verificarEstoque(estoque) {
    if(estoque < 0 || isNaN(estoque)){
        return false
    }
    return true
}

export { verificarCategoria, verificarEstoque, verificarNome, verificarPreco }

