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

async function newFile(req, res, next) {
	const file = req.file.buffer;
	const fileName = req.file.originalname;
	const folderId = Number(req.params.folderId);
	const contentType = req.file.mimetype;
	const fileSize = Number(req.file.size) / (1024 * 1024);
	const folder = await getFolder(folderId);
	const files = await getFilesFromFolder(folderId);
	const fileUrl = `/${folder.name}/${fileName}`;

	const { error } = await supabase.storage
		.from(folder.name)
		.upload(fileName, file, { contentType: `${contentType}` });

	if (!error) {
		await addFile(folderId, fileName, fileUrl, fileSize);
		return res.redirect(`/folder/${folderId}`);
	} else {
		// since redirect doesn't allow more parameters res.render with info needs to be set
		res.render('folder', { files: files, errors: error, folder: folder });
	}
}

async function newFolder(req, res) {
	const user = req.user;

	const { error } = await supabase.storage.createBucket(req.body.folderName);

	if (!error) {
		await createFolder(user.id, req.body.folderName);
		return res.redirect('/');
	}

	res.render('homepage', { user: user, errors: error });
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
	const file = await getFile(fileId);

	res.render('file', { user: user, file: file, folderId: folderId });
}

async function eraseFile(req, res) {
	const folderId = Number(req.params.folderId);
	const fileId = Number(req.params.fileId);

	const folder = await getFolder(folderId);
	const file = await getFile(fileId);
	const deleteFile = await supabase.from(folder.name).remove([file.title]);

	// first deletes from supabase, if there is no error deletes from database
	if (!deleteFile.error) {
		await deleteFile(fileId, folderId);
		return res.redirect(`/folder/${folderId}`);
	}

	// in case that there is error it will show error on the page
	const files = getFilesFromFolder(folderId);
	res.render('folder', {
		user: user,
		folder: folder,
		files: files,
		errors: deleteFile.error,
	});
}

async function eraseFolder(req, res) {
	const folderId = Number(req.params.folderId);
	// folder is needed since supabase has folders with names (might change)
	const folder = await getFolder(folderId);

	// empty bucket first
	const emptyFolder = await supabase.storage.emptyBucket(folder.name);
	// delete bucket after
	const deleteBucket = await supabase.storage.deleteBucket(folder.name);

	if (!emptyFolder.error && !deleteBucket) {
		await deleteFolder(folderId);

		return res.redirect('/');
	}
	console.log(emptyFolder.error, deleteBucket.error);
}

async function downloadFile(req, res) {
	const fileId = Number(req.params.fileId);
	const file = await getFile(fileId);
	const url = file.fileUrl;

	const { data, error } = await supabase.storage.from('files').download(url);

	let newFile = Buffer.from(await data.arrayBuffer());

	if (error) {
		console.log(error);
	}

	res.attachment(url);
	// sets Content-Disposition: attachment to header and content type
	res.send(newFile);
	// sends file which prompts browser to download
}

const uploadFileMiddlewares = [upload.single('newFile'), newFile];

export {
	uploadFileMiddlewares,
	newFolder,
	getFolderFiles,
	getFileDetails,
	eraseFile,
	eraseFolder,
	downloadFile,
};
