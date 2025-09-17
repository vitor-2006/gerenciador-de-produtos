import express from 'express'

import { getProduto } from './get.js'
import { postProduto } from './post.js'
import { putProduto } from './put.js'
import { deleteProduto } from './delete.js'
import { pesqPorEstoque, pesqPorCategoria, pesqPorNome, pesqPorPreco } from './pesquisa.js'

const routesProduto = express.Router()

routesProduto.get('/produtos', getProduto)
routesProduto.post('/produtos', postProduto)
routesProduto.put('/produtos/:id', putProduto)
routesProduto.delete('/produtos/:id', deleteProduto)

routesProduto.get('/produtos/nome/', pesqPorNome)
routesProduto.get('/produtos/categoria/', pesqPorCategoria)
routesProduto.get('/produtos/preco/', pesqPorPreco)
routesProduto.get('/produtos/estoque/', pesqPorEstoque)