import { Router } from 'express';
import {
	getFolderFiles,
	uploadFileMiddlewares,
	getFileDetails,
	eraseFolder,
	eraseFile,
} from '../controllers/file-controllers.js';

const folderRouter = Router();

folderRouter.get('/:id', getFolderFiles);
folderRouter.get('/:folderId/file/:fileId/details', getFileDetails);
folderRouter.get('file/:id/download', downloadFile);

folderRouter.post('file/:id/new-file', uploadFileMiddlewares);
folderRouter.post('/:folderId/file/:fileId/delete', eraseFile);
folderRouter.post('/:folderId/delete', eraseFolder);

// future -> rename file
// future -> rename folder (perhaps)

export { folderRouter };
