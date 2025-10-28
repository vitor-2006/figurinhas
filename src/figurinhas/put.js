import { Figurinha } from "./schema.js"

export const updateFigurinha = async (id, numero, tema) => {
    try {
        const updatedFigurinha = await Figurinha.findByIdAndUpdate(
            id,
            { numero, tema },
            { new:true, runValidators:true }
        )
        return updatedFigurinha
    } catch (error) {
        console.error('Erro ao atualizar Figurinha:', error.message)
        throw error
    }
}
