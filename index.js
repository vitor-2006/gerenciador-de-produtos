import express from 'express'
import { routesProduto } from './produtos/routes.js';
const app = express();
const port = 3000;

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(routesProduto)

app.listen(port, () => {
    console.log("Api iniciada na porta: " + port);
});