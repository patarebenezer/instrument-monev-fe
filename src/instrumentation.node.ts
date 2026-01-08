import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { Resource } from '@opentelemetry/resources';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { SEMRESATTRS_SERVICE_NAME } from '@opentelemetry/semantic-conventions';

const sdk = new NodeSDK({
	resource: new Resource({
		[SEMRESATTRS_SERVICE_NAME]: 'pmp-fe',
	}),
	traceExporter: new OTLPTraceExporter({
		url: 'https://ot-collector.ops.madrasahkemenag.com/v1/traces',
	}),
	instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
