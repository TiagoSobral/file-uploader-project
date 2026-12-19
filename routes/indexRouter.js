import { Router } from 'express';
import {
	loginValidation,
	signUpValidation,
} from '../controllers/validationControllers.js';
import { newUser } from '../controllers/userController.js';
import { uploadMiddlewares } from '../controllers/file-controllers.js';

const indexRouter = Router();

indexRouter.get('/', (req, res) => {
	if (req.user) {
		return res.render('homepage', { user: req.user });
	}
	return res.render('index');
});
indexRouter.get('/sign-up', (req, res) => {
	res.render('sign-up');
});
indexRouter.post('/sign-up', [signUpValidation, newUser]);
indexRouter.get('/login', (req, res) => {
	res.render('index');
});
indexRouter.post('/login', loginValidation);
indexRouter.post('/upload', uploadMiddlewares);

export { indexRouter };
