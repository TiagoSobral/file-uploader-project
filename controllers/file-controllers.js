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
import { supabase } from '../db/supabase.js';

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

async function uploadMiddleware(req, res) {
	const file = req.file.buffer;
	const folderId = req.params.folderId;
	const contentType = req.file.mimetype;
	const fileUrl = `/${folderId}/${req.file.originalname}`;

	const { error } = await supabase.storage
		.from('files')
		.upload(fileUrl, file, { contentType: `${contentType}` });

	if (error) {
		console.log(error);
	}
}

// const upload = multer({ dest: 'uploads/' });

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
	const folderId = Number(req.params.folderId);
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

async function downloadFile(req, res) {
	const fileId = req.params.fileId;
	const file = getFile(fileId);
	const url = file.fileUrl;
	// figure out how to download a file from the cloud
}

const uploadFileMiddlewares = [
	upload.single('newFile'),
	uploadMiddleware,
	newFile,
];

export {
	uploadFileMiddlewares,
	newFolder,
	newFile,
	getFolderFiles,
	getFileDetails,
	eraseFile,
	eraseFolder,
	downloadFile,
};
