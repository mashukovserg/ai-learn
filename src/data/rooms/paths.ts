import { PathMetadata } from './types';

export const PATHS_METADATA: PathMetadata[] = [
  {
    id: 'beginner',
    intro: {
      ru: 'Этот путь разработан, чтобы дать вам твердое понимание современной эры ИИ.',
      en: 'This path is designed to give you a rock-solid understanding of the modern AI era.',
    },
    title: { ru: 'Основы AI', en: 'AI Foundations' },
    description: {
      ru: 'Идеальная точка входа. Изучите историю, терминологию и основные концепции LLM.',
      en: 'The perfect starting point. Learn the history, the terminology, and the core concepts of LLMs.',
    },
    icon: 'GraduationCap',
    difficulty: { ru: 'Новичок', en: 'Beginner' },
    unlocked: true,
    // Curriculum order: what an LLM is -> how it works -> where it came from ->
    // what it means for a career; then hands-on (open models), then applied use
    // (embeddings, grounding), with the Advanced research room last.
    roomIds: [
      'llm-landscape',
      'llm-mechanics',
      'ai-history',
      'ai-career-trajectories',
      'local-models-101',
      'llama-3-1-8b',
      'transfer-learning',
      'fine-tuning-101',
      'reasoning-models',
      'llm-interpretability',
      'embeddings-101',
      'local-rag-docs',
      'research-grounding',
      'ai-regulation-ru',
      'ai-regulation-eu',
      'ai-research',
    ],
    stages: [
      { title: { ru: 'Общая картина', en: 'The big picture' }, startsAt: 'llm-landscape' },
      { title: { ru: 'Открытые модели и дообучение', en: 'Open models and tuning' }, startsAt: 'local-models-101' },
      { title: { ru: 'Как рассуждают модели', en: 'How models reason' }, startsAt: 'reasoning-models' },
      { title: { ru: 'Поиск и источники', en: 'Search and sources' }, startsAt: 'embeddings-101' },
      { title: { ru: 'Право и исследования', en: 'Law and research' }, startsAt: 'ai-regulation-ru' },
    ],
  },
  {
    id: 'ideas-history',
    title: { ru: 'Идеи и споры об ИИ', en: 'Ideas and Debates in AI' },
    description: {
      ru: 'Как менялись представления об интеллекте, мышлении и автоматизации: от ранних идей до современных дебатов о рисках и роли AI.',
      en: 'How ideas about intelligence, reasoning, and automation evolved: from early concepts to modern debates on AI risk and societal impact.',
    },
    icon: 'BookOpen',
    difficulty: { ru: 'Новичок', en: 'Beginner' },
    unlocked: true,
    // Chronological: origins -> the ChatGPT break -> what the break did to one
    // concrete institution (search) -> what followed -> the forward-looking
    // debates (scaling and its second axis, test-time compute, then singularity
    // as the far horizon) -> risk and alignment -> whether we can look inside.
    roomIds: [
      'ai-history',
      'chatgpt-moment',
      'search-retrieval-to-synthesis',
      'post-chatgpt-history',
      'scaling-hypothesis',
      'reasoning-models',
      'ai-singularity',
      'ai-existential-risk',
      'ai-alignment-limits',
      'ai-political-philosophy',
      'llm-interpretability',
    ],
    stages: [
      { title: { ru: 'От истоков до ChatGPT и после', en: 'From the origins to ChatGPT and after' }, startsAt: 'ai-history' },
      { title: { ru: 'Куда ведёт масштабирование', en: 'Where scaling leads' }, startsAt: 'scaling-hypothesis' },
      { title: { ru: 'Риски, контроль и общество', en: 'Risk, control and society' }, startsAt: 'ai-existential-risk' },
    ],
  },
  {
    id: 'intermediate',
    title: { ru: 'Практический ML: от данных к моделям', en: 'Practical ML: From Data to Models' },
    description: {
      ru: 'Путь для тех, кто хочет понимать, как ML-системы строятся в реальности: подготовка данных, обучение, оценка качества и выбор архитектуры.',
      en: 'A track for learners who want to understand how ML systems are built in practice: data preparation, training, evaluation, and architecture choices.',
    },
    icon: 'Brain',
    difficulty: { ru: 'Средний', en: 'Intermediate' },
    unlocked: false,
    roomIds: [
      'local-models-101',
      'llama-3-1-8b',
      'transfer-learning',
      'fine-tuning-101',
      'embeddings-101',
      'local-rag-docs',
    ],
    stages: [
      { title: { ru: 'Модели и дообучение', en: 'Models and tuning' }, startsAt: 'local-models-101' },
      { title: { ru: 'Эмбеддинги и поиск', en: 'Embeddings and search' }, startsAt: 'embeddings-101' },
    ],
  },
  {
    id: 'agentic-systems',
    intro: {
      ru: 'Этот путь посвящен созданию автономных систем. Изучите, как превратить LLM из чат-бота в исполнительного агента, способного планировать и использовать инструменты.',
      en: 'This path is dedicated to building autonomous systems. Learn how to transform an LLM from a chatbot into an executive agent capable of planning and using tools.',
    },
    title: { ru: 'Агентские системы', en: 'Agentic Systems' },
    description: {
      ru: 'От простых чат-ботов к автономным исполнителям. Изучите, как строить системы, которые "делают", а не просто "говорят".',
      en: 'From simple chatbots to autonomous executors. Learn how to build systems that "do" rather than just "talk".',
    },
    icon: 'Cpu',
    difficulty: { ru: 'Продвинутый', en: 'Advanced' },
    unlocked: true,
    // What an agent is -> how it searches -> how it turns search into a rigorous
    // review -> how it reaches tools -> how many agents are coordinated.
    roomIds: [
      'ai-agents',
      'deep-search-agents',
      'research-ai-era',
      'ai-literature-review',
      'mcp-tool-ecosystems',
      'agentic-swarm-management',
    ],
    stages: [
      { title: { ru: 'Агенты-исследователи', en: 'Agents that do research' }, startsAt: 'ai-agents' },
      { title: { ru: 'Инструменты и координация', en: 'Tools and coordination' }, startsAt: 'mcp-tool-ecosystems' },
    ],
  },
  {
    id: 'agent-coding',
    title: { ru: 'Агентная разработка', en: 'Agent Coding' },
    description: {
      ru: 'Путь про инженерную работу с coding-агентами: чёткая постановка задач, проверяемые критерии качества, guardrails и безопасные релизы.',
      en: 'A path focused on engineering with coding agents: clear task framing, measurable quality criteria, guardrails, and safe releases.',
    },
    icon: 'Cpu',
    difficulty: { ru: 'Новичок', en: 'Beginner' },
    unlocked: true,
    // Module A (AC-101..104) — the foundations; then how the agent actually
    // works in practice (Claude Code loop, CLI, context engineering); then
    // Module B quality loops (testing, UI delivery); then the advanced tail.
    roomIds: [
      'agent-coding-foundations',      // AC-101
      'agentic-coding-tools',          // AC-102
      'git-safety-net',                // AC-105 — read the diff, undo cheaply; everything below assumes it
      'prompt-contracts',              // AC-103
      'multi-agent-collaboration',     // AC-104
      'claude-code-agentic-loop',      // how the loop runs
      'agentic-cli-tools',             // AC-201
      'opencode-terminal-agent',       // the same loop ideas in an open-source, model-agnostic tool
      'context-engineering-101',       // AC-204
      'agentic-testing-loop',          // AC-202
      'github-actions-ci',             // AC-206 — author the checks…
      'agentic-release-control',       // AC-205 — the local loop is green; who lets it into prod
      'agentic-guardrails',            // AC-301 — proving the guardrails hold before the rollout
      'agentic-cost-latency',          // AC-302 — the other limiter on autonomy: money and seconds
      'agentic-team-protocols',        // AC-303 — the written agreements that outlive the session
      'agentic-ui-delivery',           // AC-203
      'mcp-tool-ecosystems',
      'claude-code-pro-workflow',      // Advanced
    ],
    stages: [
      { title: { ru: 'Основы', en: 'Foundations' }, startsAt: 'agent-coding-foundations' },
      { title: { ru: 'Агент в работе', en: 'The agent at work' }, startsAt: 'claude-code-agentic-loop' },
      { title: { ru: 'Проверки и релиз', en: 'Checks and release' }, startsAt: 'agentic-testing-loop' },
      { title: { ru: 'Автономия в границах', en: 'Autonomy within limits' }, startsAt: 'agentic-guardrails' },
      { title: { ru: 'Углублённая практика', en: 'Advanced practice' }, startsAt: 'agentic-ui-delivery' },
    ],
  },
];
