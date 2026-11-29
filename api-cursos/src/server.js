import express from 'express';
import cursoRoute from './route/cursoRoute.js';

const app = express();
const PORTA = process.env.PORT || 3000;

app.use(express.json());

app.use('/cursos', cursoRoute);

// rota inexistente
app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota não encontrada.' });
});

app.listen(PORTA, () => {
  console.log(`API rodando em http://localhost:${PORTA}`);
});
