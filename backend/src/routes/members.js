import { Router } from 'express'
import {
  getMe, updateMe, listMembers, getMember, createMember, updateMember, deleteMember,
} from '../controllers/memberController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.get('/me', authenticate, authorize('member'), getMe)
router.put('/me', authenticate, authorize('member'), updateMe)

router.get('/', authenticate, authorize('admin'), listMembers)
router.get('/:id', authenticate, authorize('admin'), getMember)
router.post('/', authenticate, authorize('admin'), createMember)
router.put('/:id', authenticate, authorize('admin'), updateMember)
router.delete('/:id', authenticate, authorize('admin'), deleteMember)

export default router
