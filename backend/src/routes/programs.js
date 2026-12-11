import { Router } from 'express'
import {
  listPrograms, getProgram, createProgram, updateProgram, deleteProgram,
} from '../controllers/programController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.get('/', listPrograms)
router.get('/:id', getProgram)
router.post('/', authenticate, authorize('admin'), createProgram)
router.put('/:id', authenticate, authorize('admin'), updateProgram)
router.delete('/:id', authenticate, authorize('admin'), deleteProgram)

export default router
