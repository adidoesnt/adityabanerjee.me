export interface AboutPrompt {
  question: string;
  responses: string[];
}

export interface AboutContent {
  info: string;
  prompts: AboutPrompt[];
}

export const about: AboutContent = {
  info: "Select a question from below!",
  prompts: [
    {
      question: "🎓 Where did you study?",
      responses: [
        "I completed my IB Diploma at Overseas Family School, with higher levels in Computer Science, Economics and Theatre, then went on to earn a Bachelor of Computing (Honours) in Computer Science from the National University of Singapore.",
        "I did my IB Diploma at Overseas Family School — higher level Computer Science, Economics and Theatre — before studying Computer Science at the National University of Singapore, graduating with a Bachelor of Computing (Honours).",
        "My academic path started with the IB Diploma at Overseas Family School, majoring at higher level in Computer Science, Economics and Theatre, and continued with a Bachelor of Computing (Honours) in Computer Science at NUS.",
      ],
    },
    {
      question: "💼 What are you currently working on?",
      responses: [
        "I'm on the Enterprise AI team at Spotify, where we're focused on enabling seamless integration of enterprise AI tooling — think MCP servers for SaaS tools like Google Workspace and Slack. We also maintain Vibe Apps, Spotify's internal PaaS.",
        "Right now I work on Spotify's Enterprise AI team, building out seamless integrations between enterprise AI tooling and the SaaS tools we use, like Google Workspace and Slack, via MCP servers — alongside maintaining Vibe Apps, our internal PaaS.",
        "I'm part of the Enterprise AI team at Spotify, helping enable MCP servers for SaaS tools such as Google Workspace and Slack so enterprise AI tooling can integrate seamlessly, and also maintaining Vibe Apps, the company's internal PaaS.",
      ],
    },
    {
      question: "🛠️ What technologies do you specialise in?",
      responses: [
        "I write a lot of TypeScript and Python for MCP servers and other AI integration tooling, and Java for more conventional backend work. On the frontend I'm experienced with React and Next.js but prefer Svelte and SvelteKit — and I'm learning Rust on the side.",
        "Day to day it's mostly TypeScript and Python when I'm building MCP servers and AI integration tooling, with Java for backend work following convention. I've got solid React and Next.js experience but reach for Svelte and SvelteKit given the choice, and I'm picking up Rust in my spare time.",
        "My core stack is TypeScript and Python for MCP servers and AI tooling, plus Java for backend since that's the standard at work. I know React and Next.js well but prefer Svelte and SvelteKit, and I'm currently learning Rust on the side.",
      ],
    },
    {
      question:
        "📈 How has your approach to engineering changed as you have grown?",
      responses: [
        "I invest a lot more time upfront in whiteboarding and writing specs now. It gives me a clearer picture of what I'm building, makes me proactively think through edge cases, and makes it much easier to communicate my ideas — whether to teammates I'm collaborating with or to LLMs and agents I'm using to automate my work.",
        "These days I spend a lot more time whiteboarding and writing specs before diving in. It sharpens my picture of what I'm building, surfaces edge cases early, and makes communicating the idea — to collaborators or to LLMs and agents automating parts of the work — far easier.",
        "I've shifted toward investing much more time in whiteboarding and writing specs up front. It clarifies exactly what I'm building, pushes me to think proactively about edge cases, and makes it easier to communicate my ideas, whether to teammates or to LLMs and agents I'm delegating work to.",
      ],
    },
    {
      question:
        "🤝 What is your approach to mentoring or supporting other engineers?",
      responses: [
        "I'm a big fan of collaborative whiteboarding and pair programming. I also write comprehensive documentation and journals for any task I do, highlighting gotchas to watch out for. And I pick up a lot of experimental and prototyping work, even — especially — when the outcome is ambiguous, so I can tell my team whether it's worth formally investing further effort.",
        "I lean heavily on collaborative whiteboarding and pair programming to support other engineers. Alongside that, I write thorough documentation and journals for whatever I'm working on, calling out any gotchas, and I gravitate toward ambiguous experimental or prototyping tasks so I can help the team decide whether they're worth pursuing further.",
        "My approach centres on collaborative whiteboarding and pair programming, plus writing comprehensive documentation and journals that flag any gotchas for whoever picks the work up next. I also volunteer for experimental and prototyping tasks with ambiguous outcomes, so I can report back on whether the team should invest more effort formally.",
      ],
    },
    {
      question:
        "🏗️ How do you think about system design or architecture decisions?",
      responses: [
        "I start on a whiteboard, sketching the minimal set of higher-level components I need — client if it's in scope, server(s), a database, and queues or pub/sub for anything async depending on the guarantees I need, like at-least-once delivery, retries or fan-out. From there I work through the API design and data model, then do a pass to optimise for performance, resilience and edge cases.",
        "It always starts with whiteboarding for me — figuring out the smallest set of higher-level components required, whether that's a client, server(s), a database, or queues and pub/sub if I need async patterns like at-least-once guarantees, retries or fan-out. Only after that do I nail down the API design and data model, before circling back to optimise for performance, resilience and edge cases.",
        "I whiteboard it out, identifying the minimal higher-level components involved — client, server(s), database, and queues or pub/sub if there's async work with specific guarantees I need, like at-least-once, retries or fan-out. Then I design the API and data model, and finish with a pass focused on performance, resilience and edge cases.",
      ],
    },
    {
      question: "🚀 Can you tell me about a cool project you have worked on?",
      responses: [
        "I'm currently rebuilding the training/booking portal and shop for Built with Habit, a Singapore-based fitness and wellness brand offering personal training and skin-safe activewear, migrating it to a new monorepo and tech stack built on SvelteKit, TypeScript, Bun, Drizzle and Supabase. The site that's live today is just the informational site about the company.",
        "Right now I'm working on the next version of Built with Habit's training/booking portal and shop — a Singapore-based fitness and wellness brand offering personal training and skin-safe activewear — moving it into a new monorepo on a stack built around SvelteKit, Bun, Drizzle and Supabase. What's live currently is only the informational site; the booking and shop experience is what I'm rebuilding.",
        "One project I'm deep in is rebuilding the booking portal and shop for Built with Habit, a Singapore-based fitness and wellness brand that offers personal training and skin-safe activewear, migrating it to a new monorepo and stack — SvelteKit, TypeScript, Bun, Drizzle and Supabase. The current live site is just the informational one; this new version is still in progress.",
      ],
    },
    {
      question: "🎯 What is this site built with?",
      responses: [
        "This site is built with Astro, Tailwind CSS and daisyUI. I like Astro because it keeps things fast and simple by default, shipping almost no JavaScript unless I ask for it.",
        "Astro, Tailwind CSS and daisyUI power this site. The islands-based approach means most of the site is static, with interactivity added only where it matters.",
        "I built this with Astro and styled it with Tailwind CSS and daisyUI — it's a stack I really enjoy for content-focused sites like this one.",
      ],
    },
    {
      question: "🎮 What do you do outside of coding?",
      responses: [
        "Outside of coding, I run and go to the gym, read, cook — burgers especially — sing and play guitar, and watch movies and TV.",
        "When I'm not coding, you'll find me running or at the gym, reading, cooking (I make a mean burger), playing guitar and singing, or watching films and TV.",
        "Beyond coding, I'm into running and the gym, reading, cooking — particularly burgers — plus singing, guitar, and movies and TV.",
      ],
    },
    {
      question: "📖 Where do you get your favourite tech content?",
      responses: [
        "I've followed Fireship, ThePrimeagen, Theo (t3.gg) and Web Dev Simplified for years, and I use daily.dev and tech-related subreddits too. I also built a Claude skill called \"Morning Diff\" that gives me a daily digest of tech news.",
        "I regularly watch Fireship, ThePrimeagen, Theo and Web Dev Simplified, keep up with daily.dev and tech subreddits, and I've got a Claude skill I built myself — Morning Diff — that sends me a daily tech news digest.",
        "My go-to sources are Fireship, ThePrimeagen, Theo and Web Dev Simplified, plus daily.dev for staying current. I also made a Claude skill called Morning Diff that puts together a daily digest of tech news for me.",
      ],
    },
  ],
};
