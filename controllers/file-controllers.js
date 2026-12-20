import multer from 'multer';
import {
	addFile,
	createFolder,
	getAllFolders,
	getFilesFromFolder,
} from '../db/queries.js';

const upload = multer({ dest: 'uploads/' });

async function newFolder(req, res) {
	const user = req.user;
	await createFolder(user.id, req.body.folderName);

	const folders = await getAllFolders(user.id);
	res.render('homepage', { user: user, folders: folders });
}

async function newFile(req, res) {
	const fileName = req.file.originalname;
	const fileUrl = req.file.path;
	const folderId = Number(req.params.id);

	await addFile(folderId, fileName, fileUrl);

	const files = await getFilesFromFolder(folderId);
	res.render('folder', { files: files });
}

const uploadFileMiddlewares = [upload.single('newFile'), newFile];

export { uploadFileMiddlewares, newFolder, newFile };
