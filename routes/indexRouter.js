import { Router } from 'express';
import {
	loginValidation,
	signUpValidation,
} from '../controllers/validationControllers.js';
import { newUser } from '../controllers/userController.js';
import {
	newFolder,
	uploadMiddlewares,
} from '../controllers/file-controllers.js';
import { getAllFolders } from '../db/queries.js';

const indexRouter = Router();

indexRouter.get('/', async (req, res) => {
	if (req.user) {
		const folders = await getAllFolders(req.user.id);
		return res.render('homepage', { user: req.user, folders: folders });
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
indexRouter.post('/new-folder', newFolder);

export { indexRouter };
