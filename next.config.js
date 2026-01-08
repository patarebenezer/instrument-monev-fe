// This file sets a custom webpack configuration to use your Next.js app
// with Sentry.
// https://nextjs.org/docs/api-reference/next.config.js/introduction
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/
const { withSentryConfig } = require('@sentry/nextjs');
const {
	PHASE_DEVELOPMENT_SERVER,
	PHASE_PRODUCTION_BUILD,
} = require('next/dist/shared/lib/constants');

/** @type {import('next').NextConfig} */
const nextConfigDevelopment = {
	reactStrictMode: true,
	transpilePackages: ['jotai-devtools'],
	assetPrefix: '/imonev/',
	publicRuntimeConfig: {
		basePath: '/imonev',
	},
	basePath: '/imonev',
	experimental: {
		instrumentationHook: true,
	},
};

/** @type {import('next').NextConfig} */
const nextConfigProduction = {
	...nextConfigDevelopment,
	swcMinify: false,
	output: 'standalone',
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const configs = (phase, { defaultConfig }) => {
	if (phase === PHASE_DEVELOPMENT_SERVER) {
		return nextConfigDevelopment;
	}

	if (phase === PHASE_PRODUCTION_BUILD) {
		return nextConfigProduction;
	}

	return nextConfigProduction;
};

module.exports = withSentryConfig(
	configs,
	{
		silent: true,
		dryRun: true,
	},
	{
		hideSourceMaps: true,
	}
);
