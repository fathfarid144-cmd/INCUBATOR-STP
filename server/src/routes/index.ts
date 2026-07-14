import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/authMiddleware';
import { authLimiter } from '../middleware/rateLimiter';
import * as authCtrl from '../controllers/authController';
import * as formCtrl from '../controllers/formController';

const router = Router();

// ─── Auth Routes ─────────────────────────────
const authRouter = Router();
authRouter.post('/register', authLimiter, authCtrl.register);
authRouter.post('/login', authLimiter, authCtrl.login);
authRouter.get('/me', authenticate, authCtrl.getMe);
authRouter.put('/profile', authenticate, authCtrl.updateProfile);
authRouter.put('/change-password', authenticate, authCtrl.changePassword);

router.use('/auth', authRouter);

// ─── Form Routes ─────────────────────────────
const formRouter = Router();

// Templates (Admin only for CUD, authenticated for Read)
formRouter.get('/templates', authenticate, formCtrl.listTemplates);
formRouter.get('/templates/:id', authenticate, formCtrl.getTemplate);
formRouter.post('/templates', authenticate, requireRole(['ADMIN']), formCtrl.createTemplate);
formRouter.delete('/templates/:id', authenticate, requireRole(['ADMIN']), formCtrl.deleteTemplate);

// Fields (Admin only)
formRouter.post('/templates/:templateId/fields', authenticate, requireRole(['ADMIN']), formCtrl.addField);
formRouter.put('/fields/:fieldId', authenticate, requireRole(['ADMIN']), formCtrl.updateField);
formRouter.delete('/fields/:fieldId', authenticate, requireRole(['ADMIN']), formCtrl.deleteField);

// Responses
formRouter.post('/responses', authenticate, formCtrl.submitResponse);
formRouter.get('/responses', authenticate, requireRole(['ADMIN']), formCtrl.listResponses);

router.use('/forms', formRouter);

export default router;
