/* 
-> the following function came to be due to needing to use verify messages
to populate view. 
-> passport.authenticate has a callback option that accesses the messages sent by done() 
-> for this callback to work req.login has to be called since we are manually checking the login validation
*/
function authenticationPa(req, res, next) {
	passport.authenticate('local', (err, user, info) => {
		if (!user) return res.render('login', { errors: [{ msg: info.msg }] });
		if (err) return next(err);

		return req.login(user, () => {
			// res.redirect has to be called otherwise cannot post will be thrown
			res.redirect('/');
		});
	})(req, res, next);
}

export { authenticationPa };
