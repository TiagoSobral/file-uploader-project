import { Router } from 'express';
import { signUpValidation } from '../controllers/validationControllers.js';
import { newUser } from '../controllers/userController.js';

const indexRouter = Router();

indexRouter.get('/', (req, res) => {
	res.render('index');
});
indexRouter.get('/sign-up', (req, res) => {
	res.render('sign-up');
});
indexRouter.post('/sign-up', [signUpValidation, newUser]);

export { indexRouter };
