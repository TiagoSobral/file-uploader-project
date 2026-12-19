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

async function addFile(idFolder, filename, fileUrl) {
	await prisma.folder.update({
		where: { id: idFolder },
		data: {
			files: {
				create: { title: filename, fileUrl: fileUrl },
			},
		},
	});
}

async function getAllFolders(userId) {
	const folders = await prisma.folder.findMany({
		where: {
			id: userId,
		},
	});
	return folders;
}

export { addUser, addFile, createFolder, getAllFolders };
