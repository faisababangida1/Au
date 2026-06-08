import express from 'express';
import {
  createProperty,
  getAllProperties,
  getPropertyById,
  updateProperty,
  deleteProperty
} from '../controllers/propertyController.js';
import { auth, checkRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAllProperties);
router.get('/:id', getPropertyById);
router.post('/', auth, checkRole(['landlord', 'agent']), createProperty);
router.put('/:id', auth, checkRole(['landlord', 'agent']), updateProperty);
router.delete('/:id', auth, checkRole(['landlord', 'agent']), deleteProperty);

export default router;
