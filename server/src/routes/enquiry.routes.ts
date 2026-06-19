import { Router } from 'express';
import { createEnquiry } from '../controllers/enquiry.controller.js';

const router = Router();

// POST /api/enquiry
router.post('/', createEnquiry);

export default router;
