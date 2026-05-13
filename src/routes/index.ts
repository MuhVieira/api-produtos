import { Router } from "express";
import produtoRouter from './produto.route'

const router = Router()

router.use('/produto', produtoRouter)

export default router