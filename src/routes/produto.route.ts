import { Router } from "express";
import * as ProdutoController from '../controllers/produto.controller'

const router = Router()

router.get('/', ProdutoController.getAll)
router.post('/', ProdutoController.create)

export default router