import Script from 'next/script';

type ChatbotOptions = {
	CHATBOT_API_URL?: string;
	CHATBOT_API_KEY: string;
	CHATBOT_APP_NAME: string;
	CHATBOT_WIDGET_STYLE?: {
		position?: string;
		top?: string;
		right?: string;
		bottom?: string;
		left?: string;
		width?: string;
		backgroudColor?: string;
	};
};

const ChatWidget: React.FC = () => {
	const stagingChatbotOptions: ChatbotOptions = {
		CHATBOT_API_URL: 'https://chatbot.kemenag.go.id',
		CHATBOT_API_KEY: '27be7841-2429-4e47-82b8-82fb87270aac',
		CHATBOT_APP_NAME: 'imonev-app',
		CHATBOT_WIDGET_STYLE: {
			position: 'fixed',
			bottom: '1.5rem',
			right: '1.5rem',
		},
	};

	const productionChatbotOptions: ChatbotOptions = {
		CHATBOT_API_KEY: '27be7841-2429-4e47-82b8-82fb87270aac',
		CHATBOT_APP_NAME: 'imonev-app',
	};

	let chatbotOptions: ChatbotOptions = stagingChatbotOptions;

	// set the chatbot options based on the deployment version
	if (process.env.DEPLOYMENT_ENVIRONMENT === 'PRODUCTION') {
		chatbotOptions = productionChatbotOptions;
	}

	return (
		<>
			<Script
				async
				src="https://widget.chatbot.impstudio.id/chatbot-chat-widget.js"
				strategy="lazyOnload"
			/>
			<Script
				id="chatbot-chat-widget-options-script"
				dangerouslySetInnerHTML={{
					__html: `window.CHATBOT_OPTIONS=${JSON.stringify(chatbotOptions)}`,
				}}
			/>
		</>
	);
};

export default ChatWidget;
