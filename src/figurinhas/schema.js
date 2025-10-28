import mongoose from "mongoose";

const FigurinhaSchema = new mongoose.Schema({
    numero: {
        type: Number,
        required: true
    },
    tema: {
        type: String,
        required: true
    }
})
export const Figurinha = mongoose.model('figurinha', FigurinhaSchema)