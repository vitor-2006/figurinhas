import { Figurinha } from "./schema.js"

export const createFigurinha = async (numero, tema) => {
    try {
        const newFigurinha = new Figurinha({ numero, tema })
        return await newFigurinha.save()
    } catch (error) {
        console.error('Erro ao criar Figurinha', error.message)
        throw error
    }
}