import { Router } from 'express'
import {
  listPlans, getPlan, createPlan, updatePlan, deletePlan,
} from '../controllers/planController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.get('/', listPlans)
router.get('/:id', getPlan)
router.post('/', authenticate, authorize('admin'), createPlan)
router.put('/:id', authenticate, authorize('admin'), updatePlan)
router.delete('/:id', authenticate, authorize('admin'), deletePlan)

export default router
