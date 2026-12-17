import { hashPassword } from '../authentication/bcrypt.js';
import { addUser } from '../db/queries.js';

async function newUser(req, res) {
	const { firstName, lastName, signupUsername, signupPassword } = req.body;
	const hashedPassword = await hashPassword(signupPassword);
	await addUser(firstName, lastName, signupUsername, hashedPassword);
	res.redirect('/');
}

/* async function getHomePageInfo(req, res) {
	const messagesArray = await getAllFiles();
	if (req.user) {
		return res.render('index', { user: req.user, messages: messagesArray });
	}
	res.render('index', { messages: messagesArray });
} */

export { newUser };
