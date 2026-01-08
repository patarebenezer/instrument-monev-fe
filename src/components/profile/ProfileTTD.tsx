import { Box, Button, Card, CardBody, Flex, Text } from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import Cookies from 'js-cookie';
import React, { useEffect, useRef, useState } from 'react';
import { MdDelete, MdModeEdit } from 'react-icons/md';
import ReactSignatureCanvas from 'react-signature-canvas';

import * as styles from './style.module.css';

import { generateSvgFromPngUrl } from '@/lib/generateSvg';
import { useAppToast } from '@/hooks/utils/useAppToast';

import { apiImonev } from '@/store/api';
import { biodataUser } from '@/store/biodata';

const ProfileTTD = () => {
	const sigCanvas = useRef<ReactSignatureCanvas | undefined | null>();
	const [imageURL, setImageURL] = useState<string>();
	const [infoUser, setUser] = useAtom(biodataUser);
	const { successToast, errorToast } = useAppToast();
	const queryClient = useQueryClient();
	const [setEdit, getSetEdit] = useState<boolean>(false);

	const create = async () => {
		getSetEdit(true);
		const URL = sigCanvas.current?.getTrimmedCanvas().toDataURL('image/png');
		if (setEdit) {
			return await apiImonev
				.patch(
					`/api/v1/biodata/${Cookies.get('pmp-token')}`,
					{ ttd_pelaku_perjadin: URL },
					{
						headers: {
							Authorization: 'bearer ' + Cookies.get('monev-token'),
						},
					}
				)
				.then((response) => {
					setImageURL(URL);
					setUser({
						...infoUser,
						ttd_pelaku_perjadin: imageURL,
					});
					if (response.data.status === 1) {
						queryClient.invalidateQueries({
							queryKey: ['get-biodata-user'],
						});
						successToast({
							title: `TTD berhasil terubah`,
						});
					} else {
						errorToast({
							description: 'Terjadi kesalahan',
						});
					}
					return response.data;
				});
		}
	};

	useEffect(() => {
		if (
			infoUser?.ttd_pelaku_perjadin !== undefined &&
			infoUser?.ttd_pelaku_perjadin !== null
		) {
			if (infoUser?.ttd_pelaku_perjadin.includes('https')) {
				generateSvgFromPngUrl(infoUser?.ttd_pelaku_perjadin)
					.then((svgUrl) => {
						setImageURL(svgUrl);
						sigCanvas.current?.fromDataURL(svgUrl ?? '', {
							height: 140,
							width: 400,
							ratio: 1,
						});
					})
					.catch((error) => {
						console.error('Error:', error);
					});
			} else {
				setImageURL(infoUser?.ttd_pelaku_perjadin);
				sigCanvas.current?.fromDataURL(infoUser?.ttd_pelaku_perjadin ?? '', {
					height: 140,
					width: 400,
					ratio: 1,
				});
			}
		}
		return () => {};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<Box py={2}>
			<Card>
				<CardBody
					minH="257px"
					bg="#EDF2F7"
					p={0}
					display="flex"
					justifyContent="center"
					alignItems="center"
					m={0}
					style={{
						MozUserSelect: 'none',
						WebkitUserSelect: 'none',
						msUserSelect: 'none',
					}}
				>
					<ReactSignatureCanvas
						ref={(reference) => (sigCanvas.current = reference)}
						penColor="black"
						canvasProps={{
							height: 240,
							width: 500,
							className: styles.default.canvasSign,
						}}
					/>
				</CardBody>
			</Card>
			<Text py={3}>
				Dengan menandatangani dokumen melalui tanda tangan digital ini, maka
				saya menyetujui bahwa tanda tangan tersebut memiliki keabsahan yang sama
				dengan tanda tangan fisik sejauh dengan yang diizinkan oleh hukum
				setempat.
			</Text>
			<Flex justifyContent="end" gap={8} pt={5}>
				<Button
					rightIcon={<MdModeEdit color="white" />}
					minW="128px"
					bg="GreenPrimary.400"
					color="white"
					onClick={create}
				>
					{setEdit ? 'Simpan' : 'Edit'}
				</Button>
				<Button
					rightIcon={<MdDelete color="white" />}
					bg="red.500"
					color="white"
					minW="128px"
					onClick={() => sigCanvas.current?.clear()}
				>
					Hapus
				</Button>
			</Flex>
		</Box>
	);
};

export default ProfileTTD;
