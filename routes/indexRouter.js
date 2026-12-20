import { Router } from 'express';
import {
	loginValidation,
	signUpValidation,
} from '../controllers/validationControllers.js';
import { getUserFiles, newUser } from '../controllers/userController.js';
import {
	newFolder,
	uploadMiddlewares,
} from '../controllers/file-controllers.js';
import { folderRouter } from './folderRouter.js';

const indexRouter = Router();

indexRouter.get('/', getUserFiles);
indexRouter.get('/sign-up', (req, res) => res.render('sign-up'));
indexRouter.get('/login', (req, res) => res.render('index'));

indexRouter.post('/sign-up', [signUpValidation, newUser]);
indexRouter.post('/login', loginValidation);
indexRouter.post('/upload', uploadMiddlewares);
indexRouter.post('/new-folder', newFolder);

indexRouter.get('/folder', folderRouter);

export { indexRouter };
