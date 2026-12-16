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

/* async function getAllFiles(id) {
	const files = await prisma.file.findMany({
		where: {
			userId: id,
		},
	});
	return files;
} */

export { addUser };
