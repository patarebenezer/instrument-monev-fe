import Cookies from 'js-cookie';
import { useRouter } from 'next/router';
import * as React from 'react';

const unauthedPaths = new Set([
	'/',
	'/login',
	'/register',
	'/forgot_password',
	'/validate',
	'/validate/login',
	'/redirect',
	'/redirect/login',
	'/navigate',
]);

const AuthWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const currentUser = Cookies.get('user-id');

	const monevToken = Cookies.get('monev-token');

	const router = useRouter();

	const pathname = router.pathname;

	const noCheck = unauthedPaths.has(pathname);

	React.useEffect(() => {
		if (noCheck) {
			return;
		}

		if (!!monevToken && monevToken.length === 0) {
			router.push('/');
		}

		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [monevToken, currentUser, noCheck]);

	return <>{children}</>;
};

export default AuthWrapper;
