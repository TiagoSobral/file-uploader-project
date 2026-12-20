import { Router } from 'express';
import { uploadFileMiddlewares } from '../controllers/file-controllers.js';

const folderRouter = Router();

folderRouter.get('/:id', (req, res) => {
	res.render('folder', { id: req.params.id });
});
folderRouter.post('/:id/new-file', uploadFileMiddlewares);

// future -> delete file
// future -> delete own folder
// future -> rename file
// future -> rename folder (perhaps)

export { folderRouter };
