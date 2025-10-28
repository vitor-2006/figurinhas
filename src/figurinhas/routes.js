import express from 'express'
import { getFigurinha } from './get.js'
import { createFigurinha } from './post.js';
import { updateFigurinha } from "./put.js"
import { deleteFigurinha } from './delete.js';
import { pesqPorNumero, pesqPorTema } from './pesquisa.js'
import { middleWare } from '../middleware/authentication.js';

const routesFigurinha  = express.Router();

routesFigurinha.get('/figurinha', middleWare, async (req, res) => {
    const figurinhas = await getFigurinha()
    if(figurinhas) {
        return res.status(200).send(figurinhas)
    } else {
        return res.status(404).send({ message: 'não têm figurinhas registradas' })
    }
});

routesFigurinha.post('/figurinha', middleWare, async (req, res) => {
    const { numero, tema } = req.body
    const newFigurinha = await createFigurinha(numero, tema)
    if(!newFigurinha) {
        return res.status(400).send("Figurinha inválido!")
    }
    return res.status(201).send({ message: 'Figurinha criada com sucesso', figurinha: newFigurinha })
});

routesFigurinha.put('/figurinha/:id', middleWare, async (req, res) => {
    const { id } = req.params
    const { numero, tema } = req.body
    const updatedFigurinha = await updateFigurinha(id, numero, tema)
    if(updatedFigurinha) {
        return res.status(200).send({ message: 'Figurinha atualizada com sucesso', figurinha: updatedFigurinha })
    } else {
        return res.status(404).send({ message: 'Figurinha não encontrada ou inválida' })
    }
});

routesFigurinha.delete('/figurinha/:id', middleWare, async (req, res) => {
    const { id } = req.params
    const deletedFigurinha = deleteFigurinha(id)
    if(deletedFigurinha) {
        return res.status(200).send({ message:'Figurinha deletada com sucesso', Figurinha: deletedFigurinha })
    } else {
        return res.status(404).send({ message: 'Figurinha não encontrada' })
    }
});

routesFigurinha.get('/figurinha/search', middleWare, async (req, res) => {
    const { numero, tema } = req.query
    let searchFigurinha 
    if(numero) {
       searchFigurinha = await pesqPorNumero(numero)
    } else if(tema) {
        searchFigurinha = await pesqPorTema(tema)
    }
    if(searchFigurinha) {
        return res.status(200).send(searchFigurinha)
    } else {
        return res.status(404).send({ message: 'Figurinha não encontrada' })
    }
})

export {routesFigurinha}