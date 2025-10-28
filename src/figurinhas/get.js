import { Figurinha } from "./schema.js"

export const getFigurinha = async (req, res) => {
    try {
        return await Figurinha.find()
    } catch (error) {
        console.log('erro ao buscar as figurinhas', error.message)
        throw error
    }
}