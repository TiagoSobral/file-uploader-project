import express from 'express';
import path from 'node:path';
import 'dotenv/config.js';
import './authentication/passport.js';
import './db/supabase.js';
import { session } from './lib/prisma.js';
import { indexRouter } from './routes/indexRouter.js';
import passport from 'passport';

const app = express();
const PORT = 3000;
const __dirname = import.meta.dirname;
const assetsPath = path.join(__dirname, 'styles');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(assetsPath));
app.use(session);
app.use(passport.session());
app.use('/', indexRouter);

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.listen(PORT, (error) => {
	if (error) {
		throw error;
	}
	console.log(`listening on port ${PORT}`);
});
