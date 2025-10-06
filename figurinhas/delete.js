import { Figurinha } from "./schema.js"

export const deleteFigurinha = async (id) => {
    try {
        return await Figurinha.findByIdAndDelete(id)
    } catch (error) {
        console.error('Erro ao deletar Figurinha:', error.message)
        throw error
    }
}