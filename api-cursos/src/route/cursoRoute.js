import { Router } from 'express';
import * as cursoController from '../controller/cursoController.js';

const router = Router();

// GET /cursos -> lista todos os cursos
router.get('/', cursoController.listarCursos);

export default router;
