import { Router } from 'express';
import {
	getFolderFiles,
	uploadFileMiddlewares,
	getFileDetails,
} from '../controllers/file-controllers.js';

const folderRouter = Router();

folderRouter.get('/:id', getFolderFiles);
folderRouter.get('/:folderId/file/:fileId/details', getFileDetails);
folderRouter.post('/:id/new-file', uploadFileMiddlewares);

// future -> delete file
// future -> delete own folder
// future -> rename file
// future -> rename folder (perhaps)

export { folderRouter };
