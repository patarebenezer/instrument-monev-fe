/* eslint-disable unicorn/no-nested-ternary */
import { Box } from '@chakra-ui/react';
import { useAtomValue } from 'jotai';
import { useRouter } from 'next/router';
import React from 'react';

import {
	areaSelectedAtom,
	madrasahSelectedAtom,
	pokjaSelectedAtom,
} from '@/store/instrument';

import {
	IM01Type,
	IM02Type,
	IM03Type,
	IM04Type,
	IM05Type,
	IM06Type,
	IM07Type,
	IM09Type,
	IM10Type,
	instrumentPendampinganType,
} from '@/zodSchemas/instrumentSchema';
import { madrasahSchemaType } from '@/zodSchemas/perjadin/permohonan';

type Props = {
	id: string;
	editArea?: boolean;
	editNsm?: boolean;
};

const arrayDateLabel = new Set([
	'waktu_pendampingan',
	'waktu_monitoring',
	'info_waktu_pendampingan',
]);

// eslint-disable-next-line sonarjs/cognitive-complexity
const JotFormEmbed = ({ id }: Props) => {
	const router = useRouter();

	const { _instrumentId, mode, parameter } = router.query;

	const madrasahSelected = useAtomValue(madrasahSelectedAtom);

	const areaSelected = useAtomValue(areaSelectedAtom);
	const pokjaSelected = useAtomValue(pokjaSelectedAtom);

	// eslint-disable-next-line unicorn/consistent-function-scoping
	const formatDate = (label: string, dateString: Date | string | unknown) => {
		if (dateString === '') {
			return dateString;
		}

		if (typeof dateString === 'string' || typeof dateString === 'number') {
			const dateObject = new Date(dateString);
			const day = dateObject.getDate() - 1;
			const month = dateObject.getMonth() + 1;
			const year = dateObject.getFullYear();

			return `[day]=${day}&${label}[month]=${month}&${label}[year]=${year}`;
		}

		return dateString;
	};

	const generateParameters = (
		data:
			| IM01Type
			| IM02Type
			| IM03Type
			| IM04Type
			| IM05Type
			| IM06Type
			| IM07Type
			| IM09Type
			| IM10Type
			| instrumentPendampinganType
			| madrasahSchemaType
			| unknown
	) => {
		if (data) {
			return Object.entries(data)
				.map(([key, value]) => {
					if (arrayDateLabel.has(key)) {
						value = formatDate(key, value);
						return `${key}${value}`;
					}

					return `${key}=${value}`;
				})
				.join('&');
		}
	};

	const queryParameters1 =
		mode === 'create'
			? generateParameters({
					...madrasahSelected,
					mode: 'create',
			  })
			: null;

	const queryParameters2 =
		mode === 'create'
			? generateParameters({
					...areaSelected,
					mode: 'create',
			  })
			: null;

	const queryParameters3 =
		mode === 'create'
			? generateParameters({
					...pokjaSelected,
					mode: 'create',
			  })
			: null;

	const jotFormSourceCode = `
  <iframe
    id="JotFormIFrame-231348782585467"
    title="Sample Request Form"
    onload="window.parent.scrollTo(0,0)"
    allowtransparency="true"
    allowfullscreen="true"
    allow="geolocation; microphone; camera"
    src="https://form.jotform.com/${id}?${
		parameter?.toString().toLowerCase() === 'nsm'
			? queryParameters1
			: parameter === 'no_registrasi_pokja'
			? queryParameters3
			: queryParameters2
	}"
    frameborder="0"
    style="min-width:100%;max-width:100%;height:700px;border:none;"
    scrolling="yes"
  >
  </iframe>
</script>
  <script type="text/javascript">
  var ifr = document.getElementById("JotFormIFrame-231348782585467");
  if (ifr) {
    var src = ifr.src;
    var iframeParams = [];
    if (window.location.href && window.location.href.indexOf("?") > -1) {
      iframeParams = iframeParams.concat(window.location.href.substr(window.location.href.indexOf("?") + 1).split('&'));
    }
    if (src && src.indexOf("?") > -1) {
      iframeParams = iframeParams.concat(src.substr(src.indexOf("?") + 1).split("&"));
      src = src.substr(0, src.indexOf("?"))
    }
    iframeParams.push("isIframeEmbed=1");
    ifr.src = src + "?" + iframeParams.join('&');
  }
  window.handleIFrameMessage = function(e) {
    if (typeof e.data === 'object') { return; }
    var args = e.data.split(":");
    if (args.length > 2) { iframe = document.getElementById("JotFormIFrame-" + args[(args.length - 1)]); } else { iframe = document.getElementById("JotFormIFrame"); }
    if (!iframe) { return; }
    switch (args[0]) {
      case "scrollIntoView":
        iframe.scrollIntoView();
        break;
      case "setHeight":
        iframe.style.height = args[1] + "px";
        if (!isNaN(args[1]) && parseInt(iframe.style.minHeight) > parseInt(args[1])) {
          iframe.style.minHeight = args[1] + "px";
        }
        break;
      case "collapseErrorPage":
        if (iframe.clientHeight > window.innerHeight) {
          iframe.style.height = window.innerHeight + "px";
        }
        break;
      case "reloadPage":
        window.location.reload();
        break;
      case "loadScript":
        if( !window.isPermitted(e.origin, ['jotform.com', 'jotform.pro']) ) { break; }
        var src = args[1];
        if (args.length > 3) {
            src = args[1] + ':' + args[2];
        }
        var script = document.createElement('script');
        script.src = src;
        script.type = 'text/javascript';
        document.body.appendChild(script);
        break;
      case "exitFullscreen":
        if      (window.document.exitFullscreen)        window.document.exitFullscreen();
        else if (window.document.mozCancelFullScreen)   window.document.mozCancelFullScreen();
        else if (window.document.mozCancelFullscreen)   window.document.mozCancelFullScreen();
        else if (window.document.webkitExitFullscreen)  window.document.webkitExitFullscreen();
        else if (window.document.msExitFullscreen)      window.document.msExitFullscreen();
        break;
    }
    var isJotForm = (e.origin.indexOf("jotform") > -1) ? true : false;
    if(isJotForm && "contentWindow" in iframe && "postMessage" in iframe.contentWindow) {
      var urls = {"docurl":encodeURIComponent(document.URL),"referrer":encodeURIComponent(document.referrer)};
      iframe.contentWindow.postMessage(JSON.stringify({"type":"urls","value":urls}), "*");
    }
  };
  window.isPermitted = function(originUrl, whitelisted_domains) {
    var url = document.createElement('a');
    url.href = originUrl;
    var hostname = url.hostname;
    var result = false;
    if( typeof hostname !== 'undefined' ) {
      whitelisted_domains.forEach(function(element) {
          if( hostname.slice((-1 * element.length - 1)) === '.'.concat(element) ||  hostname === element ) {
              result = true;
          }
      });
      return result;
    }
  };
  if (window.addEventListener) {
    window.addEventListener("message", handleIFrameMessage, false);
  } else if (window.attachEvent) {
    window.attachEvent("onmessage", handleIFrameMessage);
  }
  </script>`; // Ganti dengan source code yang disediakan oleh JotForm

	return (
		<Box as="div" dangerouslySetInnerHTML={{ __html: jotFormSourceCode }} />
	);
};

export default JotFormEmbed;
