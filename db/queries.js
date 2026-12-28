import { prisma } from '../lib/prisma.js';

async function addUser(firstName, lastName, userName, password) {
	await prisma.user.create({
		data: {
			username: userName,
			firstName: firstName,
			lastName: lastName,
			password: password,
		},
	});
}

async function createFolder(id, folderName) {
	await prisma.user.update({
		where: { id: id },
		data: {
			folders: {
				create: { name: folderName },
			},
		},
	});
}

async function addFile(folderId, filename, fileUrl, size) {
	await prisma.folder.update({
		where: { id: folderId },
		data: {
			files: {
				create: { title: filename, fileUrl: fileUrl, size: size },
			},
		},
	});
}

async function getFolder(folderId) {
	const folder = await prisma.folder.findUnique({
		where: {
			id: folderId,
		},
	});
	return folder;
}

async function getAllFolders(userId) {
	const folders = await prisma.folder.findMany({
		where: {
			userId: userId,
		},
	});
	return folders;
}

async function getFilesFromFolder(folderId) {
	const files = await prisma.file.findMany({
		where: {
			folderId: folderId,
		},
	});
	return files;
}

async function getFile(fileId) {
	const file = await prisma.file.findUnique({
		where: {
			id: fileId,
		},
	});
	return file;
}

async function deleteFile(fileId, folderId) {
	await prisma.file.delete({
		where: {
			id: fileId,
			folderId: folderId,
		},
	});
}

async function deleteFolder(folderId) {
	await prisma.file.deleteMany({
		where: {
			folderId: folderId,
		},
	});

	await prisma.folder.delete({
		where: {
			id: folderId,
		},
	});
}

export {
	addUser,
	addFile,
	createFolder,
	getAllFolders,
	getFilesFromFolder,
	getFile,
	deleteFile,
	deleteFolder,
	getFolder,
};
