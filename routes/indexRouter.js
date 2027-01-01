import { Router } from 'express';
import {
	loginValidation,
	signUpValidation,
} from '../controllers/validationControllers.js';
import {
	getUserFolders,
	newUser,
	userLogout,
} from '../controllers/userController.js';
import { newFolder } from '../controllers/file-controllers.js';
import { folderRouter } from './folderRouter.js';

const indexRouter = Router();

indexRouter.get('/', getUserFolders);
indexRouter.get('/sign-up', (req, res) => res.render('sign-up'));
indexRouter.get('/login', (req, res) => res.render('index'));
indexRouter.get('/logout', userLogout);

indexRouter.post('/sign-up', [signUpValidation, newUser]);
indexRouter.post('/login', loginValidation);
indexRouter.post('/new-folder', newFolder);

indexRouter.use('/folder', folderRouter);

export { indexRouter };
