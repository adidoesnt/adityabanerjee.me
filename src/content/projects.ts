export interface FeaturedProject {
	name: string;
	href: string;
	/** Text for the popup's link button; defaults to "GitHub". */
	linkLabel?: string;
	imageSrc: string;
	description: string;
	longDescription: string[];
}

export const tooltips = {
	allProjects: "Click on a project's name to view its GitHub page.",
};

export const fallbackDescription = 'This project does not have a description.';

export const featuredProjects: FeaturedProject[] = [
	{
		name: 'builtwithhabit.com',
		href: 'https://builtwithhabit.com',
		linkLabel: 'Website',
		imageSrc: '/bwh-logo.png',
		description: 'The website and blog for builtwithhabit, a personal training and activewear brand.',
		longDescription: [
			'builtwithhabit is a fitness and wellness brand founded by my partner Ishita, offering tailored personal training programs and skin-safe, high-performance activewear. It grew out of Beings of Habit, the health and wellness platform we previously worked on together. This is its public website, where visitors can learn about the brand, explore training packages, join the activewear waitlist and read the blog.',
			'The site is built with <b>Astro and Svelte islands</b>, styled with Tailwind CSS and daisyUI, and deployed on Vercel. It lives in a Turborepo monorepo using Bun workspaces, alongside the other builtwithhabit apps, and shares UI components and styling with them.',
			'The contact form sends email through AWS SES, and an AWS Lambda function forwards mail sent to builtwithhabit addresses (SES → S3 → Lambda). I also wrote a <b>Claude Code plugin</b> that lets non-technical collaborators write, publish and deploy blog posts without touching git.',
			'You can visit the website <a class="text-primary underline hover:opacity-70" href="https://builtwithhabit.com" target="_blank" rel="noopener noreferrer">here</a>.',
		],
	},
	{
		name: 'Terrarium',
		href: 'https://github.com/adidoesnt/terrarium',
		imageSrc: '/terrarium-logo.svg',
		description: 'A 2D grid world in Rust where LLM agents forage, survive and try not to starve.',
		longDescription: [
			'Terrarium is a small 2D grid world where <b>LLM agents</b> live, forage for berries and try not to starve, while I watch what they do. It started as a side project for learning Rust and having fun with agents.',
			'Each agent only sees a 9×9 window around itself, described to it as text. An agent can be driven by a local model (Llama 3.1 8B via Ollama), which replies with a short thought and an action, or by a "smooth brain" that just wanders randomly and eats whatever it stands on. Running both in the same seeded world is the actual experiment: without a dumb control group, "the LLM seems to be doing well" is unfalsifiable.',
			'The world is rendered with macroquad and egui. Model calls run on background threads, so a slow model never blocks rendering; the simulation clock simply waits for every agent to decide. I also keep a build journal recording what I built and, more importantly, why.',
			'This project is currently in progress, with memory, speech between agents and an event log up next. The GitHub repository can be found <a class="text-primary underline hover:opacity-70" href="https://github.com/adidoesnt/terrarium" target="_blank" rel="noopener noreferrer">here</a>.',
		],
	},
	{
		name: 'EchoFinder 2',
		href: 'https://github.com/adidoesnt/echofinder-2',
		imageSrc: '/ef-logo.svg',
		description: 'A Telegram bot that searches and summarises chat history using RAG.',
		longDescription: [
			'EchoFinder 2 is a Telegram bot that helps you find and catch up on messages in a conversation. It brings together two bots that my long-time friend and frequent collaborator Vishesh and I built: EchoFinder, a <b>RAG-based chat history search engine</b>, and TeleDr, an <b>LLM-based chat summarisation bot</b>. I merged our work from both projects into a single bot, so this version builds on code from both of us.',
			'Typing <code>/search</code> followed by anything you remember about a message finds the messages that best match it, using embeddings and a similarity search over the conversation. Typing <code>/tldr</code> followed by a number <i>n</i> summarises the last <i>n</i> messages.',
			'This iteration is written in Python using pyTelegramBotAPI, with OpenAI for embeddings and summaries and ChromaDB as the vector database. The bot and ChromaDB are containerised with Docker and deployed to Heroku through GitHub Actions.',
			'Here is a link to the project\'s <a class="text-primary underline hover:opacity-70" href="https://github.com/adidoesnt/echofinder-2" target="_blank" rel="noopener noreferrer">GitHub repository</a>.',
		],
	},
];
