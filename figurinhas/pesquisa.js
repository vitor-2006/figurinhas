import { Figurinha } from "./schema.js";

function escapeRegex(text) {
    return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '');
}

export const pesqPorNumero = async (numero) => {
    try {
      return await Figurinha.find({ numero: numero }).exec();
    } catch (error) {
      console.error('Erro ao pesquisar Figurinha', error.message);
      throw error;
    }
}

export const pesqPorTema = async (tema) => {
    try {
      const safeTema = escapeRegex(tema);
      console.log(safeTema)
      console.log(tema)
      return await Figurinha.find({ resposta: { $regex: safeTema, $options: "i" } }).exec();
    } catch (error) {
      console.error('Erro ao pesquisar Figurinha', error.message);
      throw error;
    }
}
