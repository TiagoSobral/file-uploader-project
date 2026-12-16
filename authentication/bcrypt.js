import bcrypt from 'bcrypt';

const saltRounds = 10;

async function hashPassword(password) {
	const hashedPassword = await bcrypt.hash(password, saltRounds);
	return hashedPassword;
}

async function comparePassword(tryPassword, dbPassword) {
	const isValid = await bcrypt.compare(tryPassword, dbPassword);
	return isValid;
}

export { hashPassword, comparePassword };
