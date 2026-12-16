import { hashPassword } from '../authentication/crypt.js';
import { addUser, getAllMessages } from '../db/queries.js';

async function newUser(req, res) {
	const { firstName, lastName, signupUsername, signupPassword } = req.body;
	const hashedPassword = await hashPassword(signupPassword);
	await addUser(firstName, lastName, signupUsername, false, hashedPassword);
	res.redirect('/');
}

/* async function getHomePageInfo(req, res) {
	const messagesArray = await getAllFiles();
	if (req.user) {
		return res.render('index', { user: req.user, messages: messagesArray });
	}
	res.render('index', { messages: messagesArray });
} */

export { newUser, getHomePageInfo };
