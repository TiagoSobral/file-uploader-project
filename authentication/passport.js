import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { comparePassword } from './bcrypt.js';
import { prisma } from '../lib/prisma.js';

async function verify(username, password, done) {
	try {
		const user = await prisma.user.findUnique({
			where: { username: username },
		});
		const isPasswordValid = await comparePassword(password, user.password);
		if (!user) {
			return done(null, false);
		}
		if (!isPasswordValid) {
			return done(null, false);
		}
		return done(null, user);
	} catch (err) {
		return done(err);
	}
}

const strategy = new LocalStrategy(verify);

passport.use(strategy);

passport.serializeUser((user, done) => {
	done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
	try {
		const user = await prisma.user.findUnique({
			where: { id: id },
		});
		return done(null, user);
	} catch (error) {
		return done(error);
	}
});
