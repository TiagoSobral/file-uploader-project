import { Router } from 'express';
import {
	getFolderFiles,
	uploadFileMiddlewares,
	getFileDetails,
	eraseFolder,
	eraseFile,
	downloadFile,
} from '../controllers/file-controllers.js';

const folderRouter = Router();

folderRouter.get('/:folderId', getFolderFiles);
folderRouter.get('/file/:fileId/details', getFileDetails);
folderRouter.get('file/:id/download', downloadFile);

folderRouter.post('/:folderId/new-file', uploadFileMiddlewares);
folderRouter.post('/file/:fileId/delete', eraseFile);
folderRouter.post('/:folderId/delete', eraseFolder);

// future -> rename file
// future -> rename folder (perhaps)

export { folderRouter };
