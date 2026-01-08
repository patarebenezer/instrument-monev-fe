import { Button, Flex, Text } from '@chakra-ui/react';
import Cookies from 'js-cookie';
import React from 'react';

const BannerCookie = () => {
	const [isAgree, setIsAgree] = React.useState(false);
	const cookieAcepted = Cookies.get('cookies_accepted');

	React.useEffect(() => {
		if (cookieAcepted?.toString() !== undefined) {
			setIsAgree(true);
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [cookieAcepted]);

	return (
		<Flex w="100vw">
			{isAgree === false &&
				!!cookieAcepted &&
				cookieAcepted?.toString().length > 0 && (
					<Flex
						w="100%"
						h="32"
						position="absolute"
						bottom={0}
						bg="black"
						color="white"
						zIndex={999}
						px="32"
						py="5"
						justifyContent="space-between"
					>
						<Text>
							Situs web ini menggunakan cookie untuk meningkatkan pengalaman
							penjelajahan Anda dan menyediakan konten yang dipersonalisasi.
							Dengan mengeklik "Terima," Anda memberikan persetujuan untuk
							penggunaan cookie oleh kami.
						</Text>
						<Button
							variant="outline"
							borderColor="white"
							_hover={{ bg: 'GreenPrimary.400' }}
							onClick={() => {
								Cookies.set('cookies_accepted', 'true');
								setIsAgree(true);
							}}
						>
							Terima
						</Button>
					</Flex>
				)}
		</Flex>
	);
};

export default BannerCookie;
