import mongoose from 'mongoose'
import dotenv from "dotenv";

dotenv.config();

export async function connect() {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("MongoDB conectado com sucesso!")
    } catch (error) {
        console.error("Erro ao conectar ao MongoDB:", error)
        
    }
    
}