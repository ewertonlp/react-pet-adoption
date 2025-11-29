import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connect } from "./db.js";
// import jwt from 'jsonwebtoken';

// Rotas
import authRouter from "./routes/auth.js";
import petRouter from "./routes/pet.js";
import usersRouter from "./routes/user.js";
// import adoptionRouter from "./routes/adoption.js";
// import donationRouter from "./routes/donation.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middlewares ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Conexão com MongoDB ---
connect();


// const TEST_TOKEN = ''; 
// const SECRET_KEY = process.env.JWT_SECRET.trim();

// console.log('Chave para teste (Tamanho):', SECRET_KEY.length);

// function testJwtVerification() {
//     try {
//         const decoded = jwt.verify(TEST_TOKEN, SECRET_KEY);
//         console.log('✅ TESTE SUCESSO: Token decodificado:', decoded);
//     } catch (error) {
//         console.error('❌ TESTE FALHA: Erro ao verificar token:', error.name, error.message);
//         console.error('Verifique o JWT_SECRET no .env.');
//     }
// }

// testJwtVerification();



// --- Rota inicial ---
app.get("/", (req, res) => {
  res.send("API de adoção de Animais funcionando!");
});

// --- Rotas principais ---
app.use("/api/auth", authRouter);
app.use("/api/pets", petRouter);
app.use("/api/users", usersRouter);
// app.use("/api/adoption", adoptionRouter);
// app.use("/api/donation", donationRouter);

// --- Inicia o servidor ---
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
