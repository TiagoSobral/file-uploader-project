import passport from 'passport';
import { body, validationResult } from 'express-validator';

/* 
-> This function allows errors to show when trying to log in wrong on login page
-> passport.authenticate has a callback option that accesses the messages sent by done() */
function authenticationPa(req, res, next) {
	passport.authenticate(
		'local',
		{
			successRedirect: '/',
			failureMessage: true,
		},
		(err, user, info) => {
			if (!user)
				return res.render('index', {
					errors: [{ message: 'username or password are incorrect' }],
				});
			if (err) return next(err);

			return req.login(user, () => {
				// res.redirect has to be called otherwise cannot post will be thrown
				res.redirect('/');
			});
		},
	)(req, res, next);
}

/* --- VALIDATION RESULT FUNCTION --- */

function validation(req, res, next) {
	let route = req.route.path;
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).render(`${route}`, {
			errors: errors.array(),
		});
	}
	next();
}

/* --- VALIDATION CHAIN --- */

const validationLoginFields = [
	body('username').trim().notEmpty().withMessage('username is empty'),
	body('password').trim().notEmpty().withMessage('password is empty'),
];

const validationSignupFields = [
	body('firstName').trim().notEmpty().withMessage('name required'),
	body('lastName').trim().notEmpty().withMessage('Username required'),
	body('signupUsername')
		.trim()
		.notEmpty()
		.withMessage('username is empty')
		.isEmail()
		.withMessage('username must an email'),
	body('signupPassword')
		.trim()
		.notEmpty()
		.withMessage('password is empty')
		.isStrongPassword({
			minLength: 8,
			minLowercase: 2,
			minUppercase: 2,
			minNumbers: 2,
			returnScore: true,
		}),
	body('confirmPassword').custom((value, { req }) => {
		return value === req.body.signupPassword;
	}),
];

const loginValidation = [validationLoginFields, validation, authenticationPa];
const signUpValidation = [validationSignupFields, validation];

export { validation, loginValidation, signUpValidation };
