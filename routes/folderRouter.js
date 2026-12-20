import { Router } from 'express';

const folderRouter = Router();

folderRouter.get('/:name', (req, res) => {
	res.render('folder', { name: req.params.name });
});

// future -> delete file
// future -> delete own folder
// future -> rename file
// future -> rename folder (perhaps)

export { folderRouter };
