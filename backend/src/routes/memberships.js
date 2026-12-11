import { Router } from 'express'
import {
  listMemberships, getMembership, createMembership, updateMembership, deleteMembership,
} from '../controllers/membershipController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.use(authenticate, authorize('admin'))

router.get('/', listMemberships)
router.get('/:id', getMembership)
router.post('/', createMembership)
router.put('/:id', updateMembership)
router.delete('/:id', deleteMembership)

export default router
