import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaSessionStore } from '@quixo3/prisma-session-store';
import expressSession from 'express-session';

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });
const session = expressSession({
	cookie: {
		maxAge: 7 * 24 * 60 * 60 * 1000, // ms
	},
	secret: process.env.COOKIE_SECRET,
	resave: false,
	saveUninitialized: false,
	store: new PrismaSessionStore(prisma, {
		checkPeriod: 2 * 60 * 1000, //ms
		dbRecordIdIsSessionId: true,
		dbRecordIdFunction: undefined,
	}),
});

export { prisma, session };
