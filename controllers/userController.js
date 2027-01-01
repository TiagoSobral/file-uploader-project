import { hashPassword } from '../authentication/bcrypt.js';
import { addUser } from '../db/queries.js';
import { getAllFolders } from '../db/queries.js';

async function newUser(req, res) {
	const { firstName, lastName, signupUsername, signupPassword } = req.body;
	const hashedPassword = await hashPassword(signupPassword);
	await addUser(firstName, lastName, signupUsername, hashedPassword);
	res.redirect('/');
}

async function getUserFolders(req, res) {
	if (req.user) {
		const folders = await getAllFolders(req.user.id);
		return res.render('homepage', { user: req.user, folders: folders });
	}
	return res.render('index');
}

function userLogout(req, res) {
	req.logout((err) => {
		if (err) {
			return next(err);
		}
		return res.redirect('/');
	});
}

export { newUser, getUserFolders, userLogout };
