import multer from 'multer';
import { addFile, createFolder, getAllFolders } from '../db/queries.js';

const upload = multer({ dest: 'uploads/', limits: { fileSize: 100 } });
const uploadMiddlewares = upload.single('uploaded-file');

async function newFolder(req, res) {
	const user = req.user;
	await createFolder(user.id, req.body.folderName);
	const folders = await getAllFolders(user.id);
	res.render('homepage', { user: user, folders: folders });
}

async function newFile(req, res) {
	const fileName = req.file.name;
	const fileUrl = req.fileUrl;
	const folder = req.params.id;
	await addFile(folder, fileName, fileUrl);
	const files = await getFiles(folder);
	res.render('folder', { files: files });
}

export { uploadMiddlewares, newFolder, newFile };
