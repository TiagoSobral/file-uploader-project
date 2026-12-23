import multer from 'multer';
import {
	addFile,
	createFolder,
	getAllFolders,
	getFilesFromFolder,
	getFile,
	deleteFile,
	deleteFolder,
	getFolder,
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
	const fileSize = Number(req.file.size) / (1024 * 1024);

	await addFile(folderId, fileName, fileUrl, fileSize);

	const files = await getFilesFromFolder(folderId);
	res.render('folder', { files: files });
}

async function getFolderFiles(req, res) {
	const user = req.user;
	const folderId = Number(req.params.id);
	const currFolder = await getFolder(folderId);
	const files = await getFilesFromFolder(folderId);

	res.render('folder', { user: user, files: files, folder: currFolder });
}

async function getFileDetails(req, res) {
	const user = req.user;
	const folderId = Number(req.params.folderId);
	const fileId = Number(req.params.fileId);
	const file = await getFile(folderId, fileId);

	res.render('file', { user: user, file: file, id: folderId });
}

async function eraseFile(req, res) {
	const folderId = req.params.folderId;
	const fileId = req.params.fileId;

	await deleteFile(fileId, folderId);
	const files = await getFile(folderId, fileId);

	res.render('folder', { user: user, files: files });
}

async function eraseFolder(req, res) {
	const folderId = req.params.folderId;

	await deleteFolder(folderId);

	const folders = await getAllFolders(user.id);
	res.render('homepage', { user: user, folders: folders });
}

const uploadFileMiddlewares = [upload.single('newFile'), newFile];

export {
	uploadFileMiddlewares,
	newFolder,
	newFile,
	getFolderFiles,
	getFileDetails,
	eraseFile,
	eraseFolder,
};
