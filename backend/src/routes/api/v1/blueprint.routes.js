import { Router } from 'express';
import blueprintController from '../../../controllers/blueprint.controller.js';

const router = Router();

router.get('/', blueprintController.getAll);
router.get('/:id', blueprintController.getById);

export default router;
