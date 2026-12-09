export interface GlossaryTerm {
  id: string;
  term: { ru: string; en: string };
  definition: { ru: string; en: string };
}

export const GLOSSARY: Record<string, GlossaryTerm> = {
  'political-legitimacy': {
    id: 'political-legitimacy',
    term: { ru: 'Политическая легитимность', en: 'Political legitimacy' },
    definition: {
      ru: 'Политическая легитимность — наличие оснований считать осуществление власти оправданным для тех, кто ей подчинён. В контексте ИИ точность и полезность системы не создают легитимность автоматически: важны полномочие определять цель, публичность правил, подотчётность и возможность оспорить решение.',
      en: 'Political legitimacy is the presence of reasons for those subject to power to regard its exercise as justified. In AI, accuracy and utility do not automatically create legitimacy: authority to define the objective, public rules, accountability, and the ability to challenge a decision all matter.',
    },
  },
  'public-reason': {
    id: 'public-reason',
    term: { ru: 'Публичный разум', en: 'Public reason' },
    definition: {
      ru: 'Публичный разум — ролзианское требование обосновывать фундаментальные политические решения основаниями, которые граждане с разными мировоззрениями могут рассматривать как общие политические аргументы. «Так решила модель» или «это коммерческая тайна» этому требованию не отвечают.',
      en: 'Public reason is the Rawlsian requirement to justify fundamental political decisions with reasons citizens holding different worldviews can regard as shared political arguments. “The model decided” and “it is a trade secret” do not meet that requirement.',
    },
  },
  'non-domination': {
    id: 'non-domination',
    term: { ru: 'Не-господство', en: 'Non-domination' },
    definition: {
      ru: 'Не-господство — республиканское понимание свободы как независимости от произвольной, неконтролируемой власти другого. Даже если владелец ИИ-системы пока не вмешивается, зависимость остаётся политической проблемой, когда он может односторонне менять правила, а затронутые не могут потребовать обоснования.',
      en: 'Non-domination is the republican idea of freedom as independence from another party’s arbitrary, uncontrolled power. Even without present interference, dependence remains a political problem when an AI system owner can change rules unilaterally and affected people cannot demand justification.',
    },
  },
  'contestability': {
    id: 'contestability',
    term: { ru: 'Оспоримость', en: 'Contestability' },
    definition: {
      ru: 'Оспоримость — возможность не только узнать и понять решение ИИ-системы, но и потребовать его пересмотра или изменения самого правила. Она требует понятного основания, компетентного адресата жалобы и эффективного средства исправления последствий.',
      en: 'Contestability is the ability not only to learn about and understand an AI decision, but to demand review of the outcome or change to the rule itself. It requires an intelligible reason, a competent recipient for complaints, and an effective remedy.',
    },
  },
  'cognitive-debt': {
    id: 'cognitive-debt',
    term: { ru: 'Когнитивный долг', en: 'Cognitive debt' },
    definition: {
      ru: 'Когнитивный долг — состояние, когда решение принято за вас моделью и вы приняли результат, не имея основания, по которому он выбран. Отличается от когнитивной разгрузки: разгрузка передаёт механическую и уже понятную работу (шаблонный код, переименование, забытый синтаксис), долг передаёт суждение — как задача должна быть устроена. Долг возвращается в момент, когда систему нужно чинить или менять, а объяснить её устройство некому.',
      en: 'Cognitive debt is the state where a model made the decision for you and you accepted the result without the reasoning that selected it. It differs from cognitive offloading: offloading hands over mechanical work you already understand (boilerplate, renames, forgotten syntax), while debt hands over judgement — how the task should be structured. The debt comes due when the system has to be fixed or changed and nobody can explain how it works.'
    }
  },
  'illusion-of-competence': {
    id: 'illusion-of-competence',
    term: { ru: 'Иллюзия компетентности', en: 'Illusion of competence' },
    definition: {
      ru: 'Иллюзия компетентности — расхождение между тем, насколько человек считает себя разобравшимся в задаче, и тем, насколько он в ней разобрался. Термин закреплён в работе Prather et al. (ICER 2024) о новичках, пишущих код с GenAI: буксующие участники заканчивали сессию уверенными, что справились лучше, чем справились. Диагностируется просто — просьбой объяснить готовое решение без обращения к модели.',
      en: 'The illusion of competence is the gap between how well a person believes they have understood a task and how well they actually have. The term was fixed by Prather et al. (ICER 2024) in their study of novices coding with GenAI: struggling participants finished the session convinced they had done better than they had. It is easy to diagnose — ask them to explain the finished solution without consulting the model.'
    }
  },
  'skill-acquisition-efficiency': {
    id: 'skill-acquisition-efficiency',
    term: { ru: 'Эффективность освоения навыка', en: 'Skill-acquisition efficiency' },
    definition: {
      ru: 'Эффективность освоения навыка — определение интеллекта, предложенное Франсуа Шолле в «On the Measure of Intelligence» (2019): мерить не то, насколько система хороша в конкретной задаче, а насколько дёшево она осваивает новую задачу при заданных априорных знаниях и опыте. Различие практическое: имея неограниченные данные или подсказки, любой уровень навыка можно «купить», и тогда результат теста говорит о подготовке, а не о способности обобщать.',
      en: 'Skill-acquisition efficiency is the definition of intelligence proposed by François Chollet in "On the Measure of Intelligence" (2019): measure not how good a system is at a given task, but how cheaply it picks up a new one, relative to the priors and experience it started with. The distinction is practical: with unlimited data or priors any level of skill can be "bought", and a test score then reports preparation rather than the ability to generalise.'
    }
  },
  'value-alignment': {
    id: 'value-alignment',
    term: { ru: 'Выравнивание ценностей', en: 'Value Alignment' },
    definition: {
      ru: 'Выравнивание ценностей (value alignment) — задача сделать так, чтобы поведение ИИ-системы соответствовало человеческим ценностям, а у затронутых её решениями были основания эти решения принять. Техническая сторона — методы вроде RLHF и конституционного ИИ; нормативная — вопрос, чьи именно ценности и почему им следовать при обоснованном разногласии.',
      en: 'Value alignment is the task of making an AI system\'s behaviour match human values — and giving those affected by its decisions reason to accept them. The technical side covers methods like RLHF and constitutional AI; the normative side asks whose values, and why they should be followed under reasonable disagreement.'
    }
  },
  'context-engineering': {
    id: 'context-engineering',
    term: { ru: 'Контекст-инжиниринг', en: 'Context Engineering' },
    definition: {
      ru: 'Контекст-инжиниринг — дисциплина управления всем информационным окружением агента: что и когда попадает в контекстное окно (инструкции, память, инструменты, подгружаемые знания, история диалога). Главный принцип — минимальный объём максимально полезной информации. Промпт-инжиниринг сегодня рассматривается как её часть.',
      en: 'Context engineering is the discipline of managing an agent\'s entire information environment: what enters the context window and when (instructions, memory, tools, retrieved knowledge, dialogue history). The core principle is the minimal volume of maximally useful information. Prompt engineering is now viewed as a subset of it.'
    }
  },
  'context-rot': {
    id: 'context-rot',
    term: { ru: 'Context rot', en: 'Context rot' },
    definition: {
      ru: 'Context rot («гниение контекста») — деградация качества ответов агента по мере того, как контекст распухает и устаревает: мёртвые ссылки, дубли и шум конкурируют с задачей за внимание модели. Лечится регулярной гигиеной: аудит, чистка, вынос деталей в файлы, подгружаемые по требованию.',
      en: 'Context rot is the degradation of an agent\'s output quality as its context bloats and goes stale: dead references, duplicates, and noise compete with the actual task for the model\'s attention. The cure is regular hygiene: audits, cleanup, and moving details into files loaded on demand.'
    }
  },
  'ripgrep': {
    id: 'ripgrep',
    term: { ru: 'ripgrep (rg)', en: 'ripgrep (rg)' },
    definition: {
      ru: 'ripgrep — консольная утилита рекурсивного поиска по коду, вызывается командой `rg`. На больших репозиториях заметно быстрее `grep`, по умолчанию уважает `.gitignore` и пропускает бинарные файлы, поэтому выдаёт меньше мусора и берётся как базовый инструмент discovery-фазы. В систему не входит: ставится отдельно (`brew install ripgrep`, `sudo apt install ripgrep`). Если установить нельзя, тот же результат дают `grep -r` и `git grep`.',
      en: 'ripgrep is a command-line recursive code search tool, invoked as `rg`. On large repositories it is noticeably faster than `grep`, respects `.gitignore` by default, and skips binary files, so it returns less noise — which is why it is the baseline discovery tool. It does not ship with the OS: install it separately (`brew install ripgrep`, `sudo apt install ripgrep`). If you cannot install it, `grep -r` and `git grep` give the same result.'
    }
  },
  'entity-resolution': {
    id: 'entity-resolution',
    term: { ru: 'Разрешение сущностей', en: 'Entity Resolution' },
    definition: {
      ru: 'Разрешение сущностей (entity resolution) — задача свести множество разных представлений одного объекта (например, десятки написаний одной должности) к единой канонической записи. Главная сложность — связь «многие к одному» и зашумлённые данные; решается каскадом лексических и семантических методов с явным исходом «нет совпадения».',
      en: 'Entity resolution is the task of collapsing many different representations of the same object (for example, dozens of spellings of one job title) into a single canonical record. The core challenge is the many-to-one relationship and noisy data; it is solved with a cascade of lexical and semantic methods, with an explicit "no match" outcome.'
    }
  },
  'cosine-similarity': {
    id: 'cosine-similarity',
    term: { ru: 'Косинусное сходство', en: 'Cosine Similarity' },
    definition: {
      ru: 'Косинусное сходство — мера близости двух векторов (эмбеддингов) по углу между ними: значение около 1 означает близкий смысл, около 0 — несвязанный. В матчинге по нему оценивают, насколько название вакансии семантически близко к профилю профессии.',
      en: 'Cosine similarity measures how close two vectors (embeddings) are by the angle between them: a value near 1 means similar meaning, near 0 means unrelated. In matching it scores how semantically close a vacancy title is to a profession profile.'
    }
  },
  'fuzzy-matching': {
    id: 'fuzzy-matching',
    term: { ru: 'Нечёткое совпадение', en: 'Fuzzy Matching' },
    definition: {
      ru: 'Нечёткое совпадение (fuzzy matching) — сравнение строк, устойчивое к опечаткам и мелким различиям: оно возвращает степень похожести, а не только «равно / не равно». В лексическом слое реализуется библиотеками вроде rapidfuzz.',
      en: 'Fuzzy matching compares strings in a way that tolerates typos and small differences: it returns a degree of similarity rather than just equal / not-equal. In the lexical layer it is implemented with libraries like rapidfuzz.'
    }
  },
  'precision': {
    id: 'precision',
    term: { ru: 'Точность (Precision)', en: 'Precision' },
    definition: {
      ru: 'Точность (precision) — доля верных среди сделанных присвоений: из всех пар, которые матчер назначил, сколько правильных. Стратегия precision-first держит точность высокой ценой охвата.',
      en: 'Precision is the share of correct assignments among those made: of all the pairs the matcher assigned, how many are right. A precision-first strategy keeps precision high at the cost of coverage.'
    }
  },
  'recall': {
    id: 'recall',
    term: { ru: 'Полнота (Recall)', en: 'Recall' },
    definition: {
      ru: 'Полнота (recall) — доля найденных верных пар из всех существующих: сколько правильных совпадений матчер вообще обнаружил. Полнота и точность обычно в противофазе: рост одной снижает другую.',
      en: 'Recall is the share of correct pairs found out of all that exist: how many of the true matches the matcher discovered at all. Recall and precision usually trade off: raising one lowers the other.'
    }
  },
  'gold-set': {
    id: 'gold-set',
    term: { ru: 'Золотой набор', en: 'Gold Set' },
    definition: {
      ru: 'Золотой набор (gold set) — небольшой набор пар, размеченных вручную как эталон, на котором измеряют точность и полноту и калибруют пороги. Без него качество матчинга нельзя измерить объективно.',
      en: 'A gold set is a small set of hand-labeled reference pairs used to measure precision and recall and calibrate thresholds. Without it, matching quality cannot be measured objectively.'
    }
  },
  'llm': {
    id: 'llm',
    term: { ru: 'LLM', en: 'LLM' },
    definition: { 
      ru: 'Large Language Model (Большая языковая модель) — нейросеть, обученная на огромных массивах текста для предсказания следующего слова.', 
      en: 'Large Language Model — a neural network trained on massive amounts of text to predict the next token.' 
    }
  },
  'token': {
    id: 'token',
    term: { ru: 'Токен', en: 'Token' },
    definition: { 
      ru: 'Токен — базовая единица текста для ИИ: это может быть часть слова, целое слово или отдельный символ. Модель читает и генерирует именно токены; их количество напрямую влияет на стоимость запроса, скорость ответа и объем контекста.', 
      en: 'A token is the basic unit of text for AI: it can be a subword fragment, a full word, or a single character. Models read and generate tokens, and token count directly affects request cost, response speed, and available context length.' 
    }
  },
  'context-window': {
    id: 'context-window',
    term: { ru: 'Контекстное окно', en: 'Context Window' },
    definition: {
      ru: 'Контекстное окно — максимальный объём текста (в токенах), который модель может одновременно учитывать при генерации ответа. Всё, что не помещается в окно, не влияет на текущий шаг рассуждения.',
      en: 'A context window is the maximum amount of text (in tokens) a model can consider at once while generating a response. Content outside that window does not influence the current reasoning step.'
    }
  },
  'bpe': {
    id: 'bpe',
    term: { ru: 'BPE', en: 'BPE' },
    definition: { 
      ru: 'Byte Pair Encoding — алгоритм токенизации, который объединяет наиболее часто встречающиеся пары символов в один фрагмент.', 
      en: 'Byte Pair Encoding — a tokenization algorithm that merges the most frequent pairs of characters into a single unit.' 
    }
  },
  'rag': {
    id: 'rag',
    term: { ru: 'RAG', en: 'RAG' },
    definition: { 
      ru: 'Retrieval-Augmented Generation — метод, позволяющий ИИ искать факты во внешних базах данных перед генерацией ответа.', 
      en: 'Retrieval-Augmented Generation — a method that allows AI to retrieve facts from external databases before generating a response.' 
    }
  },
  'rlhf': {
    id: 'rlhf',
    term: { ru: 'RLHF', en: 'RLHF' },
    definition: { 
      ru: 'Reinforcement Learning from Human Feedback — обучение модели на основе оценок и предпочтений людей.', 
      en: 'Reinforcement Learning from Human Feedback — training a model based on human rankings and preferences.' 
    }
  },
  'embeddings': {
    id: 'embeddings',
    term: { ru: 'Эмбеддинги', en: 'Embeddings' },
    definition: { 
      ru: 'Математическое представление смысла текста в виде вектора (набора чисел).', 
      en: 'A mathematical representation of text meaning as a vector (a set of numbers).' 
    }
  },
  'agent': {
    id: 'agent',
    term: { ru: 'Агент', en: 'Agent' },
    definition: { 
      ru: 'Автономная система на базе ИИ, которая может планировать действия и использовать инструменты для достижения цели.', 
      en: 'An autonomous system based on AI that can plan actions and use tools to achieve a goal.' 
    }
  },
  'hallucination': {
    id: 'hallucination',
    term: { ru: 'Галлюцинация', en: 'Hallucination' },
    definition: { 
      ru: 'Ситуация, когда ИИ уверенно выдает ложную или вымышленную информацию за правду.', 
      en: 'A situation where an AI confidently presents false or invented information as truth.' 
    }
  },
  'sft': {
    id: 'sft',
    term: { ru: 'SFT', en: 'SFT' },
    definition: { 
      ru: 'Supervised Fine-Tuning — обучение модели на готовых примерах "вопрос-ответ", написанных экспертами.', 
      en: 'Supervised Fine-Tuning — training a model on expert-written "question-answer" pairs.' 
    }
  },
  'dpo': {
    id: 'dpo',
    term: { ru: 'DPO', en: 'DPO' },
    definition: { 
      ru: 'Direct Preference Optimization — современный метод настройки ИИ напрямую на предпочтениях человека без промежуточных моделей.', 
      en: 'Direct Preference Optimization — a method to align AI directly on human preferences without reward models.' 
    }
  },
  'ppo': {
    id: 'ppo',
    term: { ru: 'PPO', en: 'PPO' },
    definition: { 
      ru: 'Proximal Policy Optimization — алгоритм обучения с подкреплением, используемый в RLHF для стабильной настройки модели.', 
      en: 'Proximal Policy Optimization — a reinforcement learning algorithm used in RLHF for stable model tuning.' 
    }
  },
  'orchestrator': {
    id: 'orchestrator',
    term: { ru: 'Оркестратор', en: 'Orchestrator' },
    definition: { 
      ru: 'Агент верхнего уровня, который распределяет задачи между другими специализированными агентами.', 
      en: 'A top-level agent that coordinates and assigns tasks to other specialized agents.' 
    }
  },
  'function-calling': {
    id: 'function-calling',
    term: { ru: 'Function Calling', en: 'Function Calling' },
    definition: { 
      ru: 'Способность модели выдавать структурированные данные (JSON) для автоматического вызова внешних программ.', 
      en: 'The model\'s ability to output structured data (JSON) to automatically call external tools.' 
    }
  },
  'sdk': {
    id: 'sdk',
    term: { ru: 'SDK', en: 'SDK' },
    definition: {
      ru: 'Software Development Kit - набор библиотек, примеров и инструментов, который упрощает интеграцию API в приложение.',
      en: 'Software Development Kit - a package of libraries, examples, and tools that simplifies API integration in an application.'
    }
  },
  'vector-db': {
    id: 'vector-db',
    term: { ru: 'Векторная БД', en: 'Vector DB' },
    definition: { 
      ru: 'База данных, которая хранит информацию в виде чисел (векторов) для быстрого поиска по смыслу, а не по словам.', 
      en: 'A database that stores information as vectors for fast semantic searching instead of keyword matching.' 
    }
  },
  'chunking': {
    id: 'chunking',
    term: { ru: 'Чанкинг', en: 'Chunking' },
    definition: { 
      ru: 'Процесс разбиения длинных документов на маленькие фрагменты (чанки) для лучшей обработки моделью.', 
      en: 'The process of breaking down long documents into small fragments (chunks) for better model processing.' 
    }
  },
  'code-red': {
    id: 'code-red',
    term: { ru: 'Красный код', en: 'Code Red' },
    definition: {
      ru: 'Внутренний режим экстренной мобилизации в компании, когда руководство считает угрозу стратегической и ускоряет принятие решений, запуск проектов и перераспределение ресурсов.',
      en: 'An internal emergency mobilization mode inside a company where leadership treats a threat as strategic and accelerates decisions, project launches, and resource reallocation.'
    }
  },
  'prompt-injection': {
    id: 'prompt-injection',
    term: { ru: 'Промпт-инъекция', en: 'Prompt Injection' },
    definition: { 
      ru: 'Атака, заставляющая ИИ игнорировать свои правила и выполнять команды злоумышленника.', 
      en: 'An attack that forces the AI to ignore its instructions and follow the attacker\'s commands.' 
    }
  },
  'attack-surface': {
    id: 'attack-surface',
    term: { ru: 'Поверхность атаки', en: 'Attack surface' },
    definition: {
      ru: 'Сумма всех точек, через которые систему можно атаковать: открытые сервисы, слабые программы, учетные записи, подключенные инструменты. Каждая новая точка — еще одно место, которое защитникам приходится отслеживать и защищать.',
      en: 'The sum of all points through which a system can be attacked: exposed services, weak software, user accounts, connected tools. Every new point is one more place that defenders have to monitor and protect.'
    }
  },
  'guardrails': {
    id: 'guardrails',
    term: { ru: 'Guardrails', en: 'Guardrails' },
    definition: {
      ru: 'Guardrails — набор технических и продуктовых ограничений для LLM-систем: фильтрация входа, проверка аргументов, ограничения прав, правила эскалации и блокирующие quality-gates перед релизом.',
      en: 'Guardrails are technical and product-level constraints for LLM systems: input filtering, argument validation, permission limits, escalation rules, and blocking quality gates before release.'
    }
  },
  'quality-gate': {
    id: 'quality-gate',
    term: { ru: 'Quality gate', en: 'Quality Gate' },
    definition: {
      ru: 'Quality gate — блокирующее условие перед выпуском: сборка, линтеры, тесты, проверки безопасности. Это не один общий тест, а набор независимых проверок, и любая непройденная останавливает слияние ветки или выкат в прод.',
      en: 'A quality gate is a blocking condition before release: build, linters, tests, security checks. It is not one big test but a set of independent checks — any failing check stops the merge or the rollout.'
    }
  },
  'branch-protection': {
    id: 'branch-protection',
    term: { ru: 'Защита ветки', en: 'Branch Protection' },
    definition: {
      ru: 'Правило репозитория, которое запрещает пушить напрямую в основную ветку и требует, чтобы перечисленные проверки закончились успехом, а изменение прошло ревью. Именно защита ветки делает quality gate не обходимым.',
      en: 'A repository rule that forbids pushing straight to the main branch and requires the listed checks to pass and the change to be reviewed. Branch protection is what makes a quality gate impossible to bypass.'
    }
  },
  'canary-release': {
    id: 'canary-release',
    term: { ru: 'Canary (канареечный выпуск)', en: 'Canary Release' },
    definition: {
      ru: 'Canary — выкат, при котором новая версия сначала получает небольшую долю трафика. Её метрики сравнивают с остальной частью; выкат расширяют только при отсутствии деградации, а при плохих сигналах трафик возвращают на прежнюю версию.',
      en: 'A canary release routes a small share of traffic to the new version first. Its metrics are compared against the rest of the fleet; the rollout expands only if nothing degrades, and traffic returns to the previous version when signals look bad.'
    }
  },
  'feature-flag': {
    id: 'feature-flag',
    term: { ru: 'Feature flag (фича-флаг)', en: 'Feature Flag' },
    definition: {
      ru: 'Feature flag — переключатель, который управляет поведением кода без нового деплоя. Функция уезжает в прод выключенной, включается для части пользователей и выключается одним изменением конфигурации, поэтому откат стоит дёшево.',
      en: 'A feature flag is a switch that controls code behavior without a new deployment. A feature ships to production turned off, is enabled for a subset of users, and is turned off again by a single config change — which makes rollback cheap.'
    }
  },
  'multimodality': {
    id: 'multimodality',
    term: { ru: 'Мультимодальность', en: 'Multimodality' },
    definition: { 
      ru: 'Способность модели одновременно работать с разными типами данных: текстом, изображениями, видео и звуком.', 
      en: 'The ability of a model to simultaneously process different types of data: text, images, video, and sound.' 
    }
  },
  'scaling-laws': {
    id: 'scaling-laws',
    term: { ru: 'Законы масштабирования', en: 'Scaling Laws' },
    definition: { 
      ru: 'Эмпирические правила, согласно которым способности ИИ предсказуемо растут при увеличении данных, вычислений и размера модели.', 
      en: 'Empirical rules stating that AI capabilities grow predictably with increases in data, compute, and model size.' 
    }
  },
  'parameters': {
    id: 'parameters',
    term: { ru: 'Параметры', en: 'Parameters' },
    definition: { 
      ru: 'Внутренние переменные ("веса") нейросети, которые настраиваются во время обучения. Чем их больше, тем потенциально сложнее задачи может решать модель.', 
      en: 'Internal variables ("weights") of a neural network adjusted during training. More parameters generally mean more complex problem-solving capabilities.' 
    }
  },
  'evals': {
    id: 'evals',
    term: { ru: 'Эвалюация (Evals)', en: 'Evals' },
    definition: { 
      ru: 'Система тестов и метрик для измерения качества, точности и безопасности ответов ИИ.', 
      en: 'A system of tests and metrics used to measure the quality, accuracy, and safety of AI responses.' 
    }
  },
  'inference': {
    id: 'inference',
    term: { ru: 'Инференс', en: 'Inference' },
    definition: {
      ru: 'Инференс (inference) — этап использования уже обученной модели для получения ответа на запрос. Это не обучение, а применение готовых весов.',
      en: 'Inference is the stage where a trained model is used to produce an answer to a prompt. It is model usage, not training.'
    }
  },
  'softmax': {
    id: 'softmax',
    term: { ru: 'Softmax', en: 'Softmax' },
    definition: {
      ru: 'Softmax — математический шаг, который превращает сырые баллы модели (logits) в вероятности по всем кандидатам. После него можно сравнивать варианты как распределение: чем выше вероятность, тем чаще токен будет выбран при генерации.',
      en: 'Softmax is a mathematical step that converts the model\'s raw scores (logits) into probabilities across all candidates. After this normalization, token choices can be compared as a probability distribution for decoding.'
    }
  },
  'lighthill-report': {
    id: 'lighthill-report',
    term: { ru: 'Отчет Лайтхилла', en: 'Lighthill Report' },
    definition: {
      ru: 'Критический отчет 1973 года в Великобритании, в котором физик Джеймс Лайтхилл заявил о провале текущих исследований ИИ. Это привело к резкому сокращению финансирования и началу первой "AI-зимы".',
      en: 'A critical 1973 report in the UK where physicist James Lighthill highlighted the failure of AI research. It led to drastic funding cuts and the first "AI Winter".'
    }
  },
  'geoffrey-hinton': {
    id: 'geoffrey-hinton',
    term: { ru: 'Джеффри Хинтон', en: 'Geoffrey Hinton' },
    definition: {
      ru: 'Ученый, известный как "крестный отец ИИ". Один из главных разработчиков метода обратного распространения ошибки и AlexNet. В 2023 году ушел из Google, чтобы открыто предупреждать о рисках бесконтрольного развития сверхразума.',
      en: 'A scientist known as the "Godfather of AI." A key developer of backpropagation and AlexNet. In 2023, he left Google to warn about the risks of uncontrolled superintelligence development.'
    }
  },
  'li-fei-fei': {
    id: 'li-fei-fei',
    term: { ru: 'Ли Фей-Фей', en: 'Li Fei-Fei' },
    definition: {
      ru: 'Профессор Стэнфорда, создательница ImageNet. Её работа доказала, что для прорыва в ИИ качественные данные важнее, чем сложные алгоритмы.',
      en: 'Stanford professor and creator of ImageNet. Her work proved that high-quality data is more critical for AI breakthroughs than complex algorithms.'
    }
  },
  'wordnet': {
    id: 'wordnet',
    term: { ru: 'WordNet', en: 'WordNet' },
    definition: {
      ru: 'Семантическая база данных английского языка, где слова объединены в иерархию по смыслу (синонимы, антонимы, "является частью").',
      en: 'A semantic database of the English language where words are grouped into a hierarchy by meaning (synonyms, antonyms, "is-a" relations).'
    }
  },
  'amt': {
    id: 'amt',
    term: { ru: 'Mechanical Turk', en: 'Mechanical Turk' },
    definition: {
      ru: 'Платформа Amazon для выполнения микрозадач людьми. Использовалась для ручной проверки миллионов картинок в ImageNet.',
      en: 'Amazon\'s crowdsourcing platform for micro-tasks. Used for human verification of millions of images in ImageNet.'
    }
  },
  'alexnet': {
    id: 'alexnet',
    term: { ru: 'AlexNet', en: 'AlexNet' },
    definition: {
      ru: 'Нейросеть, победившая в ImageNet 2012 с огромным отрывом. Она доказала эффективность глубокого обучения и использования GPU.',
      en: 'The neural network that won ImageNet 2012 by a huge margin, proving the effectiveness of deep learning and GPU acceleration.'
    }
  },
  'backpropagation': {
    id: 'backpropagation',
    term: { ru: 'Обратное распространение', en: 'Backpropagation' },
    definition: {
      ru: 'Основной алгоритм обучения нейросетей, позволяющий корректировать веса модели на основе ошибки в предсказании.',
      en: 'The fundamental algorithm for training neural networks by adjusting model weights based on prediction errors.'
    }
  },
  'nvidia': {
    id: 'nvidia',
    term: { ru: 'NVIDIA', en: 'NVIDIA' },
    definition: {
      ru: 'Технологическая компания, чьи графические процессоры (GPU) стали основным "двигателем" обучения современных ИИ-моделей.',
      en: 'A technology company whose Graphics Processing Units (GPUs) became the primary engine for training modern AI models.'
    }
  },
  'marvin-minsky': {
    id: 'marvin-minsky',
    term: { ru: 'Марвин Минский', en: 'Marvin Minsky' },
    definition: {
      ru: 'Один из отцов-основателей ИИ и лидер Символического подхода. Верил в возможность описать разум через логические правила.',
      en: 'One of the founding fathers of AI and a leader of the Symbolic approach. He believed intelligence could be described via logic rules.'
    }
  },
  'john-von-neumann': {
    id: 'john-von-neumann',
    term: { ru: 'Джон фон Нейман', en: 'John von Neumann' },
    definition: {
      ru: 'Математик и пионер вычислительной техники. Один из первых, кто обсуждал идею технологической сингулярности и ускоряющегося прогресса.',
      en: 'A mathematician and computing pioneer. One of the first to discuss technological singularity and accelerating progress.'
    }
  },
  'ij-good': {
    id: 'ij-good',
    term: { ru: 'И.Дж. Гуд', en: 'I.J. Good' },
    definition: {
      ru: 'Математик и криптоаналитик, сформулировавший идею "интеллектуального взрыва" и сверхинтеллектуальной машины в 1965 году.',
      en: 'A mathematician and cryptanalyst who formalized the "intelligence explosion" and the ultraintelligent machine idea in 1965.'
    }
  },
  'ray-kurzweil': {
    id: 'ray-kurzweil',
    term: { ru: 'Рэй Курцвайль', en: 'Ray Kurzweil' },
    definition: {
      ru: 'Футуролог и инженер, популяризировавший идею сингулярности в книге "Сингулярность уже близко". Известен прогнозами экспоненциального роста технологий.',
      en: 'A futurist and engineer who popularized singularity ideas in "The Singularity Is Near." Known for forecasts based on exponential technology growth.'
    }
  },
  'eliezer-yudkowsky': {
    id: 'eliezer-yudkowsky',
    term: { ru: 'Элиезер Юдковский', en: 'Eliezer Yudkowsky' },
    definition: {
      ru: 'Исследователь AI Safety, который популяризировал проблему выравнивания и мысленный эксперимент о "максимизаторе скрепок".',
      en: 'An AI Safety researcher who popularized alignment concerns and the "paperclip maximizer" thought experiment.'
    }
  },
  'nick-bostrom': {
    id: 'nick-bostrom',
    term: { ru: 'Ник Бостром', en: 'Nick Bostrom' },
    definition: {
      ru: 'Философ Оксфордского университета, автор книги "Сверхинтеллект", где подробно разобраны риски неконтролируемого AGI.',
      en: 'An Oxford philosopher and author of "Superintelligence," with a detailed analysis of uncontrolled AGI risks.'
    }
  },
  'andrej-karpathy': {
    id: 'andrej-karpathy',
    term: { ru: 'Андрей Карпатый', en: 'Andrej Karpathy' },
    definition: {
      ru: 'Известный AI-инженер, сооснователь OpenAI. Ввел термин "Software 2.0", описывающий программирование через обучение нейросетей.',
      en: 'Renowned AI engineer and OpenAI co-founder. Coined the term "Software 2.0" to describe programming through neural network training.'
    }
  },
  'transformer': {
    id: 'transformer',
    term: { ru: 'Трансформер', en: 'Transformer' },
    definition: {
      ru: 'Архитектура нейросетей, представленная в 2017 году. Позволяет модели смотреть на весь текст сразу, а не последовательно.',
      en: 'A neural network architecture introduced in 2017. It allows models to process entire sequences at once rather than sequentially.'
    }
  },
  'rnn': {
    id: 'rnn',
    term: { ru: 'RNN', en: 'RNN' },
    definition: {
      ru: 'Рекуррентные нейронные сети — старый тип архитектуры для текста, который читал слова по одному и часто забывал начало.',
      en: 'Recurrent Neural Networks — an older architecture for text that processed words one by one and often "forgot" the beginning.'
    }
  },
  'lstm': {
    id: 'lstm',
    term: { ru: 'LSTM', en: 'LSTM' },
    definition: {
      ru: 'Улучшенная версия RNN с "долгой краткосрочной памятью". Могла помнить более длинные контексты, но всё еще была медленной.',
      en: 'An improved version of RNN with "Long Short-Term Memory." It could handle longer context but remained slow due to sequential nature.'
    }
  },
  'self-attention': {
    id: 'self-attention',
    term: { ru: 'Self-Attention', en: 'Self-Attention' },
    definition: {
      ru: 'Механизм "самовнимания", позволяющий модели математически вычислять важность связи каждого слова с каждым другим.',
      en: 'A mechanism allowing the model to mathematically compute the importance of the relationship between every word in a sequence.'
    }
  },
  'latent-space': {
    id: 'latent-space',
    term: { ru: 'Латентное пространство', en: 'Latent Space' },
    definition: {
      ru: 'Сжатое математическое представление данных, где похожие концепции находятся близко друг к другу. В генерации изображений диффузия происходит именно здесь, а не в пикселях.',
      en: 'A compressed mathematical representation of data where similar concepts are close together. In image generation, diffusion happens here rather than in pixel space.'
    }
  },
  'vae': {
    id: 'vae',
    term: { ru: 'VAE', en: 'VAE' },
    definition: {
      ru: 'Variational Autoencoder — компонент модели, который сжимает картинку в латентный код и разжимает её обратно в пиксели после генерации.',
      en: 'Variational Autoencoder — a component that compresses an image into a latent code and decodes it back into pixels after generation.'
    }
  },
  'lora-image': {
    id: 'lora-image',
    term: { ru: 'LoRA (графика)', en: 'LoRA (Graphics)' },
    definition: {
      ru: 'Low-Rank Adaptation — легкий "микро-плагин" для модели, обучающий её конкретному персонажу, стилю или объекту без переобучения всей сети.',
      en: 'Low-Rank Adaptation — a lightweight "micro-plugin" for a model that teaches it a specific character, style, or object without retraining the entire network.'
    }
  },
  'fstec': {
    id: 'fstec',
    term: { ru: 'ФСТЭК', en: 'FSTEC' },
    definition: {
      ru: 'Федеральная служба по техническому и экспортному контролю — ведомство, отвечающее за защиту информации и сертификацию систем безопасности.',
      en: 'Federal Service for Technical and Export Control — the agency responsible for information protection and security system certification.',
    }
  },
  'fsb': {
    id: 'fsb',
    term: { ru: 'ФСБ', en: 'FSB' },
    definition: {
      ru: 'Федеральная служба безопасности — орган, курирующий вопросы криптографии и безопасности критической инфраструктуры.',
      en: 'Federal Security Service — the body overseeing cryptography and critical infrastructure security.',
    }
  },
  'gdpr': {
    id: 'gdpr',
    term: { ru: 'GDPR', en: 'GDPR' },
    definition: {
      ru: 'Общий регламент по защите данных — европейский стандарт приватности и обработки персональной информации.',
      en: 'General Data Protection Regulation — the European standard for privacy and personal information processing.',
    }
  },
  'sandbox': {
    id: 'sandbox',
    term: { ru: 'Песочница (ЭПР)', en: 'Sandbox (EPR)' },
    definition: {
      ru: 'Экспериментальный правовой режим, позволяющий тестировать новые технологии (например, беспилотники) в ограниченных условиях без соблюдения всех общих законов.',
      en: 'An experimental legal regime that allows testing new technologies (e.g., self-driving cars) in a limited environment without complying with all general laws.',
    }
  },
  'mcp': {
    id: 'mcp',
    term: { ru: 'MCP', en: 'MCP' },
    definition: {
      ru: 'Model Context Protocol — открытый стандарт для подключения AI-моделей к внешним инструментам и данным через единый протокол. Часто сравнивают с «USB-C для AI».',
      en: 'Model Context Protocol — an open standard for connecting AI models to external tools and data through a unified protocol. Often called "USB-C for AI".'
    }
  },
  'mcp-server': {
    id: 'mcp-server',
    term: { ru: 'MCP Server', en: 'MCP Server' },
    definition: {
      ru: 'Серверный компонент MCP, который предоставляет инструменты (tools), ресурсы (resources) и шаблоны промптов (prompts) для AI-модели через стандартизированный интерфейс.',
      en: 'The server-side MCP component that exposes tools, resources, and prompt templates to an AI model through a standardized interface.'
    }
  },
  'json-rpc': {
    id: 'json-rpc',
    term: { ru: 'JSON-RPC', en: 'JSON-RPC' },
    definition: {
      ru: 'JSON-RPC 2.0 — легковесный протокол удалённого вызова процедур поверх JSON. Поддерживает запросы, ответы и уведомления. Используется в MCP и LSP.',
      en: 'JSON-RPC 2.0 — a lightweight remote procedure call protocol over JSON. Supports requests, responses, and notifications. Used in MCP and LSP.'
    }
  },
  'lsp': {
    id: 'lsp',
    term: { ru: 'LSP', en: 'LSP' },
    definition: {
      ru: 'Language Server Protocol — протокол между IDE и языковым сервером для подсветки, автодополнения и диагностики кода. MCP заимствует ту же идею «один протокол — много клиентов».',
      en: 'Language Server Protocol — a protocol between an IDE and a language server for highlighting, autocompletion, and code diagnostics. MCP borrows the same "one protocol — many clients" idea.'
    }
  },
  'mcp-inspector': {
    id: 'mcp-inspector',
    term: { ru: 'MCP Inspector', en: 'MCP Inspector' },
    definition: {
      ru: 'Интерактивный инструмент для отладки MCP-серверов прямо в браузере: позволяет вызывать tools, читать resources и проверять prompts без написания клиентского кода.',
      en: 'An interactive tool for debugging MCP servers in the browser: lets you call tools, read resources, and verify prompts without writing client code.'
    }
  },
  'brussels-effect': {
    id: 'brussels-effect',
    term: { ru: 'Эффект Брюсселя', en: 'Brussels Effect' },
    definition: {
      ru: 'Явление, при котором стандарты Евросоюза де-факто становятся глобальными, так как международные компании предпочитают следовать самым строгим правилам для доступа на рынок ЕС.',
      en: 'A phenomenon where EU standards become de facto global standards as international companies choose to follow the strictest rules to maintain access to the EU market.',
    }
  },
  'conformity-assessment': {
    id: 'conformity-assessment',
    term: { ru: 'Оценка соответствия', en: 'Conformity Assessment' },
    definition: {
      ru: 'Обязательная процедура подтверждения того, что ИИ-система высокого риска отвечает всем требованиям безопасности, прозрачности и качества до выхода на рынок.',
      en: 'A mandatory process of demonstrating that a high-risk AI system meets all safety, transparency, and quality requirements before being placed on the market.',
    }
  },
  'rope': {
    id: 'rope',
    term: { ru: 'RoPE', en: 'RoPE' },
    definition: {
      ru: 'Rotary Position Embeddings — способ закодировать позицию токена через поворот его вектора. Главное преимущество: RoPE можно «растянуть» постфактум, продолжая обучение на длинных последовательностях — именно так Llama 3.1 достигла окна контекста в 128K токенов.',
      en: 'Rotary Position Embeddings — a way to encode a token\'s position by rotating its vector. Key advantage: RoPE can be "stretched" after the fact by continuing training on longer sequences — this is how Llama 3.1 reached a 128K-token context window.',
    },
  },
  'gqa': {
    id: 'gqa',
    term: { ru: 'GQA', en: 'GQA' },
    definition: {
      ru: 'Grouped-Query Attention — механизм внимания, в котором несколько query-голов делят одну пару ключ/значение (Key/Value). Качество почти не страдает по сравнению с обычным multi-head attention, но KV-кэш в разы меньше — это критично для длинных контекстов и инференса на скромном железе.',
      en: 'Grouped-Query Attention — an attention mechanism where several query heads share a single Key/Value pair. Quality is nearly identical to standard multi-head attention, but the KV cache is several times smaller — critical for long contexts and inference on modest hardware.',
    },
  },
  'open-weights': {
    id: 'open-weights',
    term: { ru: 'Открытые веса', en: 'Open Weights' },
    definition: {
      ru: 'Открытые веса (open weights) — модель, чьи обученные параметры можно скачать и запустить на своём железе. Важно: это не то же самое, что open source — обучающие данные и пайплайн обучения обычно не публикуются, а лицензия может ограничивать коммерческое использование.',
      en: 'Open weights — a model whose trained parameters can be downloaded and run on your own hardware. Important: this is not the same as open source — the training data and training pipeline are usually not published, and the license may restrict commercial use.',
    },
  },
  'quantization': {
    id: 'quantization',
    term: { ru: 'Квантизация', en: 'Quantization' },
    definition: {
      ru: 'Квантизация — сжатие весов модели за счёт снижения точности чисел (например, с 16 бит до 4–8 бит на параметр). Модель занимает в 2–4 раза меньше памяти и работает быстрее ценой небольшой потери качества. Популярные уровни: Q8 (почти без потерь) и Q4 (заметная экономия, лёгкая деградация).',
      en: 'Quantization — compressing model weights by lowering numeric precision (for example, from 16 bits down to 4–8 bits per parameter). The model takes 2–4x less memory and runs faster at the cost of a small quality loss. Common levels: Q8 (nearly lossless) and Q4 (big savings, slight degradation).',
    },
  },
  'vram': {
    id: 'vram',
    term: { ru: 'VRAM', en: 'VRAM' },
    definition: {
      ru: 'VRAM (видеопамять) — память видеокарты, в которую при локальном запуске загружаются веса модели и KV-кэш. Именно объём VRAM определяет, какая модель поместится: 8 ГБ хватает на 7–8B в Q4, 16 ГБ — на 8B без сжатия. На Mac с Apple Silicon роль VRAM играет объединённая память.',
      en: 'VRAM (video memory) — the GPU memory that holds the model weights and KV cache when running locally. VRAM capacity determines which model fits: 8 GB handles a 7–8B model in Q4, 16 GB fits an 8B model uncompressed. On Apple Silicon Macs, unified memory plays the role of VRAM.',
    },
  },
  'transient-failure': {
    id: 'transient-failure',
    term: { ru: 'Транзиентный сбой', en: 'Transient Failure' },
    definition: {
      ru: 'Транзиентный сбой — временная ошибка, которая проходит сама: сеть на секунду пропала, сервис был перегружен, API ответил слишком поздно. Такие сбои не чинят, а пережидают: повтор через небольшую паузу часто оказывается успешным. Противоположность — постоянный сбой, при котором повторять бесполезно и нужна другая стратегия восстановления.',
      en: 'A transient failure is a temporary error that goes away on its own: the network dropped for a second, a service was overloaded, an API answered too late. Such failures are not fixed but waited out: a retry after a short pause often succeeds. The opposite is a permanent failure, where retrying is pointless and a different recovery strategy is needed.',
    },
  },
  'circuit-breaker': {
    id: 'circuit-breaker',
    term: { ru: 'Circuit Breaker', en: 'Circuit Breaker' },
    definition: {
      ru: 'Circuit Breaker («предохранитель») — паттерн отказоустойчивости: после серии отказов зависимость временно помечается как нерабочая, и запросы сразу идут в обход, не тратя время на заведомо мёртвое соединение. Через паузу система осторожно проверяет, ожил ли сервис. Название — от электрического автомата, который размыкает цепь при перегрузке.',
      en: 'Circuit Breaker is a fault-tolerance pattern: after a series of failures, a dependency is temporarily marked as broken and requests immediately route around it instead of wasting time on a connection known to be dead. After a pause, the system carefully probes whether the service has recovered. The name comes from the electrical breaker that opens a circuit on overload.',
    },
  },
  'graceful-degradation': {
    id: 'graceful-degradation',
    term: { ru: 'Плавная деградация', en: 'Graceful Degradation' },
    definition: {
      ru: 'Плавная деградация (graceful degradation) — свойство системы при отказе части компонентов терять качество, а не падать целиком: показать сохранённую копию вместо живого поиска, отдать упрощённый ответ вместо ошибки. Пользователь получает худший, но рабочий результат — и часто вообще не замечает сбоя.',
      en: 'Graceful degradation is a system property: when some components fail, the system loses quality instead of collapsing entirely — it shows a saved copy instead of live search, or a simplified answer instead of an error. The user gets a worse but working result, and often does not notice the failure at all.',
    },
  },
  'fault-tolerance': {
    id: 'fault-tolerance',
    term: { ru: 'Отказоустойчивость', en: 'Fault Tolerance' },
    definition: {
      ru: 'Отказоустойчивость (fault tolerance) — способность системы продолжать работу, когда отдельные её компоненты отказывают. Достигается избыточностью (дублирование сервисов, резервные копии) и стратегиями восстановления вроде retry, fallback и rollback. Проектируется из допущения, что отказы неизбежны: вопрос не «если», а «когда».',
      en: 'Fault tolerance is a system\'s ability to keep working when individual components fail. It is achieved through redundancy (duplicated services, backups) and recovery strategies like retry, fallback, and rollback. It is designed on the assumption that failures are inevitable: the question is not "if" but "when."',
    },
  },
  'diff': {
    id: 'diff',
    term: { ru: 'Diff (различия)', en: 'Diff' },
    definition: {
      ru: 'Diff — построчное сравнение двух состояний кода: что было и что стало. Строки со знаком «−» удалены, со знаком «+» добавлены, остальные показаны как контекст. Diff, а не описание словами, — единица ревью: именно по нему видно, что изменение сделало на самом деле, включая то, о чём автор не упомянул.',
      en: 'A diff is a line-by-line comparison of two code states: what was there and what is there now. Lines marked “−” were removed, lines marked “+” were added, the rest is context. The diff — not a prose description — is the unit of review: it shows what a change actually did, including the parts the author never mentioned.',
    },
  },
  'commit': {
    id: 'commit',
    term: { ru: 'Коммит', en: 'Commit' },
    definition: {
      ru: 'Коммит — сохранённое состояние репозитория с автором, временем и сообщением. Два свойства делают его полезным в агентной работе: к любому коммиту можно вернуться, и он задаёт гранулярность отката. Один коммит на одно осмысленное изменение позволяет отменить неудачную часть, не теряя удачную.',
      en: 'A commit is a saved repository state with an author, a timestamp, and a message. Two properties make it useful in agent work: any commit can be returned to, and it sets the granularity of undo. One commit per meaningful change lets you drop the part that failed without losing the part that worked.',
    },
  },
  'staging-area': {
    id: 'staging-area',
    term: { ru: 'Индекс (staging area)', en: 'Staging Area' },
    definition: {
      ru: 'Индекс — промежуточная зона между рабочими файлами и коммитом: сюда командой add кладут именно те изменения, которые войдут в следующий коммит. Благодаря индексу из большой пачки правок агента можно собрать несколько отдельных коммитов вместо одного общего.',
      en: 'The staging area sits between your working files and the commit: `add` puts exactly the changes that will go into the next commit there. Thanks to it, a large batch of agent edits can be assembled into several separate commits instead of one lump.',
    },
  },
  'revert': {
    id: 'revert',
    term: { ru: 'Revert (обратный коммит)', en: 'Revert' },
    definition: {
      ru: 'Revert создаёт новый коммит, который отменяет изменения указанного старого, не стирая историю. Это безопасный способ отката для веток, которые уже видели другие: их локальные копии остаются согласованными, а в истории видно и ошибку, и её отмену.',
      en: 'Revert creates a new commit that undoes the changes of an earlier one without erasing history. It is the safe way to roll back a branch other people have already pulled: their local copies stay consistent, and the history shows both the mistake and its undo.',
    },
  },
  'reflog': {
    id: 'reflog',
    term: { ru: 'Reflog', en: 'Reflog' },
    definition: {
      ru: 'Reflog — локальный журнал того, куда указывала ветка в последние дни, включая состояния, потерянные после жёсткого сброса или неудачного rebase. Пока запись жива (по умолчанию около 90 дней), «удалённый» коммит можно найти по её хешу и вернуть.',
      en: 'The reflog is a local journal of where a branch pointed over recent days, including states lost to a hard reset or a failed rebase. While an entry survives (about 90 days by default), a “deleted” commit can be found by its hash and brought back.',
    },
  },
  'worktree': {
    id: 'worktree',
    term: { ru: 'Worktree', en: 'Worktree' },
    definition: {
      ru: 'Worktree — дополнительная рабочая копия того же репозитория в отдельной папке со своей веткой. Один репозиторий, несколько независимых рабочих директорий: два агента работают параллельно и не перетирают файлы друг друга, а переключение между задачами не требует прятать незавершённые правки.',
      en: 'A worktree is an extra working copy of the same repository in its own folder, on its own branch. One repository, several independent working directories: two agents can work in parallel without overwriting each other’s files, and switching tasks no longer requires stashing unfinished edits.',
    },
  },
  'ci-cd': {
    id: 'ci-cd',
    term: { ru: 'CI/CD', en: 'CI/CD' },
    definition: {
      ru: 'CI (непрерывная интеграция) — автоматическая сборка и проверка каждого изменения на чистой машине, независимо от того, что установлено у автора. CD — продолжение того же конвейера до выкладки. Смысл CI прост: «у меня работает» перестаёт быть аргументом, потому что проверку выполняет нейтральная сторона.',
      en: 'CI (continuous integration) is the automatic build and check of every change on a clean machine, regardless of what the author has installed locally. CD extends the same pipeline to delivery. The point of CI is simple: “works on my machine” stops being an argument, because a neutral party runs the check.',
    },
  },
  'gh-cli': {
    id: 'gh-cli',
    term: { ru: 'gh (GitHub CLI)', en: 'gh (GitHub CLI)' },
    definition: {
      ru: 'gh — официальный консольный клиент GitHub: показывает статус проверок пул-реквеста, логи прогонов и артефакты прямо в терминале, текстом. Ставится отдельно (brew install gh / sudo apt install gh) и один раз просит войти через gh auth login. Прав не добавляет: работает от имени вошедшего аккаунта и упирается в те же правила репозитория, что и веб-интерфейс.',
      en: 'gh is the official GitHub command-line client: it shows pull request check status, run logs, and artifacts right in the terminal, as text. It is installed separately (brew install gh / sudo apt install gh) and asks you to sign in once with gh auth login. It grants no extra rights: it acts as the signed-in account and hits the same repository rules as the web interface.',
    },
  },
  'workflow': {
    id: 'workflow',
    term: { ru: 'Workflow (GitHub Actions)', en: 'Workflow (GitHub Actions)' },
    definition: {
      ru: 'Workflow — описанный в YAML сценарий автоматизации, который лежит в репозитории в папке .github/workflows. В нём заданы события-триггеры (push, пул-реквест, расписание, ручной запуск), набор задач (jobs) и шаги внутри каждой. Workflow — это код: он проходит ревью и меняется вместе с проектом.',
      en: 'A workflow is a YAML automation script stored in the repository under .github/workflows. It defines trigger events (push, pull request, schedule, manual run), a set of jobs, and the steps inside each. A workflow is code: it goes through review and evolves with the project.',
    },
  },
  'runner': {
    id: 'runner',
    term: { ru: 'Runner', en: 'Runner' },
    definition: {
      ru: 'Runner — машина, на которой выполняется задача workflow. Хостится либо платформой (свежая виртуалка на каждый запуск), либо самой командой (self-hosted). Ключевое свойство — чистота: runner не знает про локальные настройки разработчика, поэтому ловит зависимости, которые «работают» только потому, что были установлены вручную.',
      en: 'A runner is the machine that executes a workflow job. It is either hosted by the platform (a fresh virtual machine per run) or by the team itself (self-hosted). Its key property is cleanliness: a runner knows nothing about a developer’s local setup, so it catches dependencies that “work” only because someone installed them by hand.',
    },
  },
  'matrix-build': {
    id: 'matrix-build',
    term: { ru: 'Матричная сборка', en: 'Matrix Build' },
    definition: {
      ru: 'Матрица — способ запустить одну и ту же задачу в нескольких вариантах окружения сразу: разные версии языка, операционные системы, наборы зависимостей. Задача описывается один раз, а CI разворачивает её в набор параллельных запусков, и падение видно точечно — в конкретной комбинации.',
      en: 'A matrix runs the same job across several environment variants at once: different language versions, operating systems, dependency sets. The job is written once, and CI expands it into a set of parallel runs, so a failure is pinpointed to a specific combination.',
    },
  },
  'build-artifact': {
    id: 'build-artifact',
    term: { ru: 'Артефакт сборки', en: 'Build Artifact' },
    definition: {
      ru: 'Артефакт — файл, сохранённый прогоном CI и доступный после его окончания: отчёт о покрытии, лог тестов, скриншоты упавших проверок, собранный пакет. Артефакты превращают закончившийся запуск из строчки «failed» в материал для разбора, который можно скачать и посмотреть.',
      en: 'An artifact is a file saved by a CI run and downloadable after it finishes: a coverage report, a test log, screenshots of failed checks, a built package. Artifacts turn a finished run from a bare “failed” line into evidence you can download and inspect.',
    },
  },
  'ci-secrets': {
    id: 'ci-secrets',
    term: { ru: 'Секреты CI', en: 'CI Secrets' },
    definition: {
      ru: 'Секреты — токены, ключи и пароли, которые CI хранит в зашифрованном виде и подставляет в задачу как переменные окружения. В логах они маскируются, в исходном коде их нет. Правило разделения простое: workflow ссылается на имя секрета, а значение известно только платформе.',
      en: 'Secrets are tokens, keys, and passwords that CI stores encrypted and injects into a job as environment variables. They are masked in logs and absent from source code. The separation rule is simple: the workflow references a secret by name, while the value is known only to the platform.',
    },
  },
  'human-in-the-loop': {
    id: 'human-in-the-loop',
    term: { ru: 'Human-in-the-Loop', en: 'Human-in-the-Loop' },
    definition: {
      ru: 'Human-in-the-Loop («человек в контуре») — принцип, при котором автоматическая система в определённых точках передаёт решение человеку: когда автоматическое восстановление исчерпано, действие необратимо или уверенность низкая. Качество передачи решает всё: вместе с задачей человек должен получить полный контекст — что система пыталась сделать и что именно пошло не так.',
      en: 'Human-in-the-Loop is the principle of an automated system handing the decision to a human at defined points: when automated recovery is exhausted, an action is irreversible, or confidence is low. The quality of the handoff decides everything: along with the task, the human must receive the full context — what the system was trying to do and what exactly went wrong.',
    },
  },
  'generative-search': {
    id: 'generative-search',
    term: { ru: 'Генеративный поиск', en: 'Generative search' },
    definition: {
      ru: 'Генеративный поиск — способ выдачи, при котором система отвечает связным текстом, собранным языковой моделью из найденных документов, вместо ранжированного списка ссылок. Механика извлечения та же, что в RAG; отличается единица выдачи: не документ, а утверждение. Продуктовые формы — AI Overviews, Perplexity, ChatGPT Search.',
      en: 'Generative search is a mode of output where the system answers with coherent prose composed by a language model from retrieved documents, instead of returning a ranked list of links. The retrieval mechanics are the same as in RAG; what differs is the unit of output — a claim rather than a document. Product forms include AI Overviews, Perplexity, and ChatGPT Search.',
    },
  },
  'provenance': {
    id: 'provenance',
    term: { ru: 'Происхождение сведений', en: 'Provenance' },
    definition: {
      ru: 'Происхождение сведений (provenance) — возможность проследить, из какого источника взято конкретное утверждение. В списочной выдаче происхождение встроено в саму форму: ссылка и есть документ. В сгенерированном ответе утверждение и ссылка производятся разными процессами, поэтому их соответствие становится отдельным проверяемым фактом.',
      en: 'Provenance is the ability to trace a specific claim back to the source it came from. In a list of results, provenance is built into the form itself: the link is the document. In a generated answer the claim and the citation are produced by different processes, so their correspondence becomes a separate fact that has to be checked.',
    },
  },
  'verifiability': {
    id: 'verifiability',
    term: { ru: 'Проверяемость', en: 'Verifiability' },
    definition: {
      ru: 'Проверяемость в генеративном поиске — измеримое свойство пары «утверждение и приставленная к нему ссылка». Измеряется с двух сторон: доля предложений, полностью подтверждённых своими ссылками, и доля ссылок, которые действительно подтверждают своё предложение. В работе 2023 года эти доли составили около 51,5 % и 74,5 %, причём более беглые ответы оказались в среднем менее проверяемыми.',
      en: 'Verifiability in generative search is a measurable property of the pair "claim and the citation attached to it". It is measured from two directions: the share of sentences fully supported by their citations, and the share of citations that actually support their sentence. A 2023 study put these at roughly 51.5% and 74.5%, with more fluent answers proving on average less verifiable.',
    },
  },
  'serendipity': {
    id: 'serendipity',
    term: { ru: 'Серендипность', en: 'Serendipity' },
    definition: {
      ru: 'Серендипность — свойство поисковой выдачи приводить пользователя к тому, чего он не искал: соседняя ссылка меняет постановку самого вопроса. В списке она возникает как побочный эффект формы — видны результаты, о которых вы не спрашивали. Шах и Бендер называют её утрату одним из трёх последствий перехода к сгенерированному ответу.',
      en: 'Serendipity is the property of search results leading a user to what they were not looking for: an adjacent link reframes the question itself. In a list it arises as a side effect of the form — you see results you did not ask about. Shah and Bender name its loss as one of the three consequences of moving to a generated answer.',
    },
  },
  'echo-chamber': {
    id: 'echo-chamber',
    term: { ru: 'Эхо-камера', en: 'Echo chamber' },
    definition: {
      ru: 'Эхо-камера — ситуация, в которой человек преимущественно получает подтверждение уже имеющейся позиции. В поиске она возникает через избирательное восприятие: запрос формулируется под ожидаемый ответ. Исследование CHI 2024 показало, что генеративный интерфейс усиливает этот эффект сильнее обычного поиска, а смещение при этом переезжает из порядка ссылок в текст синтеза, где его труднее заметить.',
      en: 'An echo chamber is a situation where a person predominantly receives confirmation of the view they already hold. In search it arises through selective exposure: the query is phrased around the expected answer. A CHI 2024 study found that a generative interface amplifies the effect more than conventional search, with the bias moving from the order of links into the synthesised text, where it is harder to notice.',
    },
  },
  'empirical-puzzle': {
    id: 'empirical-puzzle',
    term: { ru: 'Эмпирическая загадка', en: 'Empirical puzzle' },
    definition: {
      ru: 'Эмпирическая загадка — вопрос вида «почему наблюдается неожиданный факт X?», в отличие от темы, которая просто называет область. Разница практическая: у темы нет критерия завершения и она расширяется бесконечно, а загадка задаёт правило остановки — работа закончена, когда загадка объяснена. Настоящая загадка требует минимум двух конкурирующих объяснений; если с самого начала допускается одно, доказательства превращаются в иллюстрацию.',
      en: 'An empirical puzzle is a question of the form "why is surprising fact X the case?", as opposed to a topic, which merely names an area. The difference is practical: a topic has no completion criterion and expands forever, while a puzzle supplies a stopping rule — the work ends when the puzzle is explained. A real puzzle demands at least two competing explanations; if only one is allowed from the start, evidence becomes illustration.',
    },
  },
  'controlled-vocabulary': {
    id: 'controlled-vocabulary',
    term: { ru: 'Контролируемый словарь', en: 'Controlled vocabulary' },
    definition: {
      ru: 'Контролируемый словарь — заранее составленный список того, как один и тот же концепт называют в литературе. Нужен потому, что ключевое слово не равно концепту: один концепт живёт под несколькими словами, одно слово покрывает несколько концептов. Для каждого понятия фиксируют предпочтительный термин, синонимы, более широкие и узкие понятия, смежные концепты и исторические названия. Улучшает и поисковые запросы, и промпты агентам, и собственный аргумент — нестабильные термины означают нестабильные выводы.',
      en: 'A controlled vocabulary is a list, prepared in advance, of the ways one concept is named across the literature. It is needed because a keyword is not a concept: one concept lives under several words, and one word covers several concepts. For each notion you record the preferred term, synonyms, broader and narrower notions, related concepts, and historical labels. It improves search queries, agent prompts, and the argument itself — unstable terms mean unstable conclusions.',
    },
  },
  'prepared-serendipity': {
    id: 'prepared-serendipity',
    term: { ru: 'Подготовленная серендипность', en: 'Prepared serendipity' },
    definition: {
      ru: 'Подготовленная серендипность — механизм, благодаря которому неожиданная находка вообще опознаётся как находка. Предварительное чтение раскладывает в памяти «аттракторы» — имена, споры, термины; когда один из них всплывает в неожиданном месте, исследователь видит связь, которую неподготовленный читатель пропустит. Отсюда практическое следствие: агент, показывающий только запрошенное, отрезает именно ту периферию, из которой такие находки и приходят. Серендипность описывает свойство самой выдачи, подготовленная серендипность — готовность читателя его использовать.',
      en: 'Prepared serendipity is the mechanism by which an unexpected find is recognised as a find at all. Prior reading places "attractors" in memory — names, disputes, terms; when one surfaces in an unexpected place, the researcher sees a connection an unprepared reader would miss. The practical consequence: an agent that shows only what was asked for cuts off exactly the periphery such finds come from. Compare serendipity as a property of the results themselves.',
    },
  },
  'citation-chaining': {
    id: 'citation-chaining',
    term: { ru: 'Цепочка цитирований', en: 'Citation chaining' },
    definition: {
      ru: 'Цепочка цитирований — способ собрать ядро литературы по полю, двигаясь не запросами, а ссылками. Берут 5–10 сильных стартовых работ и идут по их спискам литературы назад (кто на них повлиял) и по индексам цитирований вперёд (кто их развил). Повторяющиеся имена, работы и термины и образуют карту поля — её не даст ни один одиночный запрос, даже адресованный агенту.',
      en: 'Citation chaining is a way of assembling the core literature of a field by following references rather than issuing queries. You take 5–10 strong seed works and walk their reference lists backward (who influenced them) and citation indexes forward (who built on them). The recurring names, works, and terms form the map of the field — no single query, even one addressed to an agent, will produce it.',
    },
  },
  'slr': {
    id: 'slr',
    term: { ru: 'Систематический обзор (SLR)', en: 'Systematic review (SLR)' },
    definition: {
      ru: 'Систематический обзор отличается от обычного обзора литературы примерно так же, как перепись от прогулки по городу: задача — найти и оценить всю релевантную литературу по конкретному вопросу, следуя протоколу, зафиксированному до начала поиска. Протокол минимизирует предвзятость и делает результат воспроизводимым. Методология выросла в доказательной медицине 1990-х и разошлась по социальным наукам, инженерии и образованию. Цена строгости высока: типичный обзор занимает больше года и требует команды.',
      en: 'A systematic review differs from an ordinary literature review roughly as a census differs from a stroll through town: the task is to find and appraise all relevant literature on a specific question, following a protocol fixed before the search begins. The protocol minimises bias and makes the result reproducible. The methodology grew out of 1990s evidence-based medicine and spread to the social sciences, engineering, and education. The price of that rigour is high: a typical review takes over a year and needs a team.',
    },
  },
  'active-learning': {
    id: 'active-learning',
    term: { ru: 'Active learning', en: 'Active learning' },
    definition: {
      ru: 'Active learning — цикл, в котором модель и человек обучают друг друга по ходу работы. Исследователь размечает небольшой стартовый набор примеров; классификатор обучается и ранжирует остальные по вероятности оказаться нужными; человек проверяет верх списка, и его решения дообучают модель — дальше цикл повторяется. В скрининге литературы это меняет не объём чтения, а его порядок: релевантные работы всплывают наверх, решение по каждой по-прежнему принимает человек.',
      en: 'Active learning is a loop in which the model and the human train each other as the work proceeds. The researcher labels a small seed set of examples; a classifier trains and ranks the rest by how likely they are to be wanted; the human reviews the top of the list, and those decisions retrain the model — then the cycle repeats. In literature screening it changes not the volume of reading but its order: relevant work floats to the top, while every decision still belongs to the human.',
    },
  },
  'benchmark-contamination': {
    id: 'benchmark-contamination',
    term: { ru: 'Контаминация бенчмарка', en: 'Benchmark contamination' },
    definition: {
      ru: 'Контаминация — попадание вопросов и ответов теста в обучающие данные модели. Модели учатся на корпусах, собранных из интернета, а вопросы популярных бенчмарков лежат в этом интернете годами — модель воспроизводит ответ по памяти, и тест засчитывает это как рассуждение. Снаружи оба случая неотличимы; ловится контаминация только свежими задачами той же трудности (как в эксперименте GSM1k) или закрытым набором вопросов.',
      en: 'Contamination is test questions and answers ending up in a model’s training data. Models train on corpora scraped from the internet, and the questions of popular benchmarks have been sitting on that internet for years — the model reproduces the answer from memory, and the test scores it as reasoning. From outside the two cases are indistinguishable; contamination is caught only with fresh problems of equal difficulty (as in the GSM1k experiment) or with a private question set.',
    },
  },
  'test-time-compute': {
    id: 'test-time-compute',
    term: { ru: 'Test-time compute', en: 'Test-time compute' },
    definition: {
      ru: 'Test-time compute — вычисления, которые модель тратит на размышления в момент ответа: раскладывает задачу на шаги, проверяет гипотезы, ловит собственные ошибки. Это второй закон роста в дополнение к масштабированию обучения: точность на трудных задачах растёт с бюджетом размышлений, но растут и цена, и время — у результата теперь всегда есть сноска, сколько модель думала и сколько это стоило.',
      en: 'Test-time compute is the computation a model spends thinking at answer time: breaking the problem into steps, checking hypotheses, catching its own mistakes. It is a second growth law alongside training-time scaling: accuracy on hard tasks grows with the thinking budget — but so do cost and latency, so every result now carries a footnote for how long the model thought and what that cost.',
    },
  },
  'career-framework': {
    id: 'career-framework',
    term: { ru: 'Карьерная рамка', en: 'Career framework' },
    definition: {
      ru: 'Карьерная рамка (career framework, карьерная лестница) — внутренний документ компании, который описывает уровни, ожидания на каждом из них и то, по каким осям человека оценивают. Часть компаний публикует свои рамки открыто: у Dropbox software-инженеры идут по IC1–IC7, ML-инженеры той же компании — только по IC1–IC5, менеджеры по отдельной ветке M3–M7, а оценка ведётся по четырём столпам (Results, Direction, Talent, Culture). Рамки не совпадают между компаниями ни числом уровней, ни осями оценки, поэтому титул сам по себе не переносится: сравнивать себя нужно с текстом конкретной рамки.',
      en: 'A career framework (career ladder) is a company-internal document describing levels, the expectations at each, and the axes a person is assessed on. Some companies publish theirs: at Dropbox software engineers run IC1–IC7, the same company’s ML engineers only IC1–IC5, managers sit on a separate M3–M7 track, and assessment runs on four pillars (Results, Direction, Talent, Culture). Frameworks agree neither on the number of levels nor on what they measure, so a title does not transfer between companies — compare yourself against the text of the specific framework.',
    },
  },
  'ic-track': {
    id: 'ic-track',
    term: { ru: 'IC-трек', en: 'IC track' },
    definition: {
      ru: 'IC-трек (individual contributor) — путь роста без людей в прямом подчинении: влияние растёт через технические решения, а не через размер команды. Противопоставляется менеджерскому треку, но не является его младшей версией: в опубликованных рамках верхние уровни IC (staff, principal) стоят на одной высоте с менеджерскими. Переход между треками — развилка, а не повышение или понижение.',
      en: 'The IC (individual contributor) track is growth without direct reports: influence grows through technical decisions rather than headcount. It is the counterpart of the management track, not a junior version of it — in published frameworks the upper IC levels (staff, principal) sit level with managerial ones. Moving between tracks is a branch, not a promotion or a demotion.',
    },
  },
  'staff-engineer': {
    id: 'staff-engineer',
    term: { ru: 'Staff-инженер', en: 'Staff engineer' },
    definition: {
      ru: 'Staff-инженер — уровень IC-трека выше senior, на котором «одна должность» распадается на разные работы. Уилл Ларсон описывает четыре архетипа: Tech Lead ведёт подход и исполнение одной команды или кластера команд; Architect отвечает за направление и качество критичного технического домена; Solver берётся за сложные проблемы, названные руководством приоритетными; Right Hand расширяет внимание и полномочия руководителя. Первые два годами работают с одними людьми над одними задачами, вторые два переходят от пожара к пожару.',
      en: 'Staff engineer is the IC level above senior at which "one job title" splits into different jobs. Will Larson describes four archetypes: the Tech Lead guides approach and execution for a team or cluster of teams; the Architect owns direction and quality of a critical technical domain; the Solver takes on hard problems leadership has named a priority; the Right Hand extends a senior executive’s attention and authority. The first two work with the same people on the same problems for years; the latter two move from fire to fire.',
    },
  },
  'ai-engineer': {
    id: 'ai-engineer',
    term: { ru: 'AI-инженер', en: 'AI engineer' },
    definition: {
      ru: 'AI-инженер — роль, выделившаяся после того, как доступ к сильным моделям стал возможен через API: человек строит продукт поверх готовой модели, не обучая её. Термин закрепил swyx в июне 2023 года («The Rise of the AI Engineer»), процитировав Карпатого: «One can be quite successful in this role without ever training anything». Основная работа — контекст, инструменты, оценка качества, стоимость и надёжность ответа, а не архитектура сети.',
      en: 'AI engineer is the role that separated out once strong models became reachable through an API: you build a product on top of a model instead of training one. The term was fixed by swyx in June 2023 ("The Rise of the AI Engineer"), quoting Karpathy: "One can be quite successful in this role without ever training anything." The work is context, tools, evaluation, cost, and answer reliability — not network architecture.',
    },
  },
  'research-engineer': {
    id: 'research-engineer',
    term: { ru: 'Research engineer', en: 'Research engineer' },
    definition: {
      ru: 'Research engineer — роль на стыке исследования и инженерии: постановка и анализ экспериментов, реализация идей в коде, масштабирование обучающей инфраструктуры. В лабораториях граница с research scientist размыта: Anthropic публикует совмещённые вакансии «Research Engineer / Research Scientist» и прямо предлагает откликаться «любому на спектре исследователь/инженер», подбирая роль под background кандидата, а не наоборот.',
      en: 'Research engineer is a role on the seam between research and engineering: designing and analysing experiments, turning ideas into code, scaling training infrastructure. In the labs the boundary with research scientist is soft: Anthropic posts combined "Research Engineer / Research Scientist" roles and explicitly encourages "anyone along the researcher/engineer spectrum" to apply, fitting the role to the candidate’s background rather than the other way round.',
    },
  },
  'slo': {
    id: 'slo',
    term: { ru: 'SLO', en: 'SLO' },
    definition: {
      ru: 'SLO (service level objective) — заранее объявленная цель по качеству работы сервиса: например, 99% ответов быстрее двух секунд за календарный месяц. Отличается от обещания «работает хорошо» тем, что её можно нарушить измеримо. Для систем на языковых моделях к обычным SLO по доступности и задержке добавляют цели по доле ответов, прошедших eval-набор, и по стоимости одного ответа.',
      en: 'An SLO (service level objective) is a pre-declared target for how well a service works — for example, 99% of answers under two seconds over a calendar month. Unlike a promise that something "works well", an SLO can be missed measurably. For systems built on language models, the usual availability and latency objectives are joined by targets for the share of answers passing an eval suite and for the cost per answer.',
    },
  },
  'red-teaming': {
    id: 'red-teaming',
    term: { ru: 'Red teaming', en: 'Red teaming' },
    definition: {
      ru: 'Проще всего проверить замок, попробовав его вскрыть. Red teaming — это когда команда целенаправленно атакует собственную систему до того, как её увидят пользователи: подбирает формулировки, обходящие фильтры, ищет сценарии, где модель выдаёт запрещённое или раскрывает лишнее. Название пришло из военных учений, где «красные» играют за противника. Отличие от обычного тестирования — в цели: тест проверяет, что заявленное работает, red team ищет то, о чём никто не подумал.',
      en: 'The simplest way to test a lock is to try picking it. Red teaming is a team deliberately attacking its own system before users ever see it: hunting for phrasings that slip past filters, for situations where the model emits forbidden content or leaks something it should not. The name comes from military exercises where the "red" side plays the adversary. It differs from ordinary testing in intent: a test confirms the stated behaviour works, a red team looks for what nobody thought of.',
    },
  },
  'jailbreak': {
    id: 'jailbreak',
    term: { ru: 'Джейлбрейк', en: 'Jailbreak' },
    definition: {
      ru: 'У модели есть правила, которым она обучена следовать: не объяснять, как навредить, не выдавать чужие данные. Джейлбрейк — формулировка запроса, которая уводит модель от этих правил, обычно через подмену рамки: ролевая игра, «это для книги», просьба «повторить за бабушкой». Ломается не код, а контекст: система остаётся исправной, но модель начинает считать, что правило к этому случаю не относится.',
      en: 'A model has rules it was trained to follow: do not explain how to cause harm, do not reveal other people\'s data. A jailbreak is a prompt phrased to steer the model away from those rules, usually by swapping the frame: role-play, "it is for a novel", "repeat what grandma used to say". Nothing in the code breaks — the system stays healthy, but the model concludes the rule does not apply to this case.',
    },
  },
  'pii': {
    id: 'pii',
    term: { ru: 'Персональные данные (PII)', en: 'Personal Data (PII)' },
    definition: {
      ru: 'Часть данных позволяет узнать конкретного человека: имя, телефон, адрес, номер паспорта или карты, а иногда и связка безобидных полей вместе. Такие данные называют персональными, в английской практике — PII (personally identifiable information). Для системы с LLM это граница ответственности: персональные данные нельзя без основания отправлять во внешний API, и их принято маскировать заглушками вроде [NAME_1] до отправки.',
      en: 'Some data points identify a specific person: a name, a phone number, an address, a passport or card number — sometimes a combination of individually harmless fields. Such data is called personal data, or PII (personally identifiable information). For an LLM system it marks a responsibility boundary: personal data must not be sent to an external API without grounds, and is normally masked with placeholders like [NAME_1] before the call.',
    },
  },
  'adversarial-eval': {
    id: 'adversarial-eval',
    term: { ru: 'Состязательный набор проверок', en: 'Adversarial Eval Set' },
    definition: {
      ru: 'Обычный набор тестов состоит из типичных запросов и проверяет, что система отвечает правильно. Состязательный набор состоит из запросов, придуманных, чтобы её сломать: обходы фильтров, инъекции в данных, пограничные случаи политики. Он собирается из находок red team и растёт после каждого инцидента, поэтому со временем описывает не идеальный сценарий, а реальную историю попыток обойти систему.',
      en: 'An ordinary test set consists of typical requests and checks that the system answers correctly. An adversarial eval set consists of requests designed to break it: filter bypasses, injections hidden in data, policy edge cases. It is assembled from red-team findings and grows after every incident, so over time it describes not the happy path but the real history of attempts to get around the system.',
    },
  },
  'prompt-caching': {
    id: 'prompt-caching',
    term: { ru: 'Кэширование промпта', en: 'Prompt Caching' },
    definition: {
      ru: 'Агент на каждом шаге отправляет модели одно и то же начало: системные инструкции, описания инструментов, файлы проекта. Кэширование промпта позволяет поставщику модели запомнить эту неизменную часть и не обрабатывать её заново — повторное чтение из кэша стоит заметно дешевле обычных входных токенов и возвращается быстрее. Работает только для точного совпадения префикса, поэтому стабильное начинается сверху, а изменчивое дописывается снизу.',
      en: 'At every step an agent sends the model the same opening: system instructions, tool descriptions, project files. Prompt caching lets the provider retain that unchanging portion instead of reprocessing it — a cache read costs noticeably less than regular input tokens and returns faster. It only matches an exact prefix, which is why stable content goes at the top and volatile content is appended at the bottom.',
    },
  },
  'ttft': {
    id: 'ttft',
    term: { ru: 'Время до первого токена (TTFT)', en: 'Time to First Token (TTFT)' },
    definition: {
      ru: 'Когда ответ печатается на экране постепенно, человек оценивает скорость не по тому, когда текст закончился, а по тому, когда он начался. Промежуток от отправки запроса до появления первого символа называют TTFT — time to first token. Общее время ответа и TTFT — разные величины, и оптимизируются они разными средствами: длинный ответ с быстрым началом ощущается отзывчивым, короткий с трёхсекундной паузой — нет.',
      en: 'When an answer streams onto the screen, a person judges speed not by when the text ends but by when it starts. The gap between sending the request and seeing the first character is called TTFT — time to first token. Total response time and TTFT are different quantities optimised by different means: a long answer that starts quickly feels responsive, a short one after a three-second pause does not.',
    },
  },
  'model-routing': {
    id: 'model-routing',
    term: { ru: 'Маршрутизация моделей', en: 'Model Routing' },
    definition: {
      ru: 'Внутри одной задачи шаги неодинаковы: определить язык файла — простая работа, спроектировать миграцию — сложная. Маршрутизация моделей означает, что система выбирает исполнителя под шаг, а не берёт самую сильную модель на всё: дешёвая и быстрая на классификацию и извлечение, дорогая на рассуждение и генерацию кода. Стоимость падает не за счёт качества, а за счёт того, что дорогая модель перестаёт делать дешёвую работу.',
      en: 'Within a single task the steps are not equal: detecting a file\'s language is easy work, designing a migration is hard. Model routing means the system picks the executor per step instead of running the strongest model for everything: a cheap fast model for classification and extraction, an expensive one for reasoning and code generation. Cost falls not by sacrificing quality but by stopping the expensive model from doing cheap work.',
    },
  },
  'token-budget': {
    id: 'token-budget',
    term: { ru: 'Бюджет токенов', en: 'Token Budget' },
    definition: {
      ru: 'Агент, оставленный без ограничений, может крутить цикл «поправил — сломал — поправил» до исчерпания счёта. Бюджет токенов — заранее заданный потолок расхода на один прогон, обычно вместе с лимитом шагов и времени. Он не улучшает ответ, а делает стоимость предсказуемой и превращает бесконечный цикл в честный отказ, который видно и можно передать человеку.',
      en: 'An agent left without limits can spin a "fixed it — broke it — fixed it" loop until the invoice runs out. A token budget is a ceiling on spend for a single run, usually paired with step and wall-clock limits. It does not improve the answer; it makes cost predictable and converts a runaway loop into an honest stop that is visible and can be handed to a human.',
    },
  },
  'batch-api': {
    id: 'batch-api',
    term: { ru: 'Пакетный режим (Batch API)', en: 'Batch API'},
    definition: {
      ru: 'Часть работы никто не ждёт в реальном времени: ночная переразметка архива, прогон оценочного набора, генерация описаний для каталога. Пакетный режим принимает такие запросы списком и возвращает результат в течение оговорённого окна (обычно до суток) — за это поставщики берут заметно меньше, чем за немедленный ответ. Обмен простой: вы отдаёте срочность и получаете цену.',
      en: 'Some work nobody is waiting on in real time: an overnight re-labelling of an archive, an eval-set run, generating catalogue descriptions. A batch mode accepts such requests as a list and returns results within an agreed window (typically up to a day) — providers charge noticeably less for this than for an immediate answer. The trade is simple: you give up urgency and get price.',
    },
  },
  'rate-limit': {
    id: 'rate-limit',
    term: { ru: 'Лимит запросов', en: 'Rate Limit' },
    definition: {
      ru: 'Поставщик модели ограничивает, сколько запросов и токенов один клиент может израсходовать в минуту. При превышении приходит не ответ, а отказ с кодом 429. Для агента это штатная ситуация, а не поломка: правильная реакция — подождать и повторить с растущей паузой, а не бить в стену повторами. Параллельный запуск десяти агентов упирается в этот потолок раньше, чем в стоимость.',
      en: 'A model provider caps how many requests and tokens one client may consume per minute. Exceed it and you get a refusal with code 429 rather than an answer. For an agent this is a normal condition, not a breakage: the correct reaction is to wait and retry with a growing pause, not to hammer the wall. Launching ten agents in parallel hits this ceiling before it hits the budget.',
    },
  },
  'tracing': {
    id: 'tracing',
    term: { ru: 'Трассировка прогона', en: 'Tracing' },
    definition: {
      ru: 'Когда прогон агента стоил вдесятеро больше обычного, итоговая цифра в счёте не объясняет причину. Трассировка — запись прогона по шагам: каждый вызов модели и инструмента со своим временем, числом токенов и результатом. Она превращает вопрос «почему так дорого» в конкретный ответ: тридцать перечитываний одного файла на шаге семь. Отдельный шаг такой записи принято называть спаном.',
      en: 'When an agent run cost ten times the usual, the total on the invoice does not explain why. Tracing is a step-by-step record of the run: every model and tool call with its own duration, token count, and result. It turns "why was this so expensive" into a concrete answer — thirty re-reads of one file at step seven. An individual step in that record is conventionally called a span.',
    },
  },
  'p95': {
    id: 'p95',
    term: { ru: 'Перцентиль задержки (P95)', en: 'Latency Percentile (P95)' },
    definition: {
      ru: 'Средняя задержка скрывает как раз тех, кому плохо: если девять запросов ответили за секунду, а десятый за минуту, среднее выглядит приемлемо. Перцентиль отвечает на другой вопрос: P95 — время, в которое уложились 95% запросов, то есть граница для худших пяти процентов. Именно этот «хвост» замечают пользователи и на нём ставят пороги, а не на среднем.',
      en: 'An average latency hides exactly the users having a bad time: if nine requests answer in a second and the tenth takes a minute, the mean still looks acceptable. A percentile answers a different question: P95 is the time within which 95% of requests completed — the boundary for the worst five percent. That tail is what users notice, and it is what thresholds are set on, not the mean.',
    },
  },
  'compute': {
    id: 'compute',
    term: { ru: 'Вычислительные мощности (compute)', en: 'Compute' },
    definition: {
      ru: 'Обучение и работа модели измеряются не только в деньгах, но и в количестве выполненных операций — сколько GPU-часов ушло на прогон. Эту величину называют compute, «вычисления». Она стала единицей учёта в отрасли и в регулировании: пороги в европейском законе об ИИ заданы именно через compute, потраченный на обучение, потому что его можно посчитать, в отличие от расплывчатой «мощности» модели.',
      en: 'Training and running a model is measured not only in money but in operations performed — how many GPU-hours a run consumed. That quantity is called compute. It has become the industry\'s and the regulator\'s unit of account: the thresholds in the EU AI Act are defined through training compute precisely because it can be counted, unlike a vague notion of model "power".',
    },
  },
  'ux': {
    id: 'ux',
    term: { ru: 'Пользовательский опыт (UX)', en: 'User Experience (UX)' },
    definition: {
      ru: 'UX — то, каким продукт ощущается в использовании: сколько шагов до цели, понятно ли, что произошло, приходится ли ждать. От интерфейса (UI) отличается охватом: UI — что нарисовано на экране, UX — весь путь пользователя, включая задержки, ошибки и восстановление после них. Для систем с LLM это особенно заметно: одна и та же модель за быстрым потоковым ответом и за трёхсекундной паузой воспринимается по-разному.',
      en: 'UX is how a product feels in use: how many steps to the goal, whether it is clear what just happened, whether you have to wait. It differs from the interface (UI) in scope: UI is what is drawn on screen, UX is the whole path a user takes, including delays, errors, and recovery from them. In LLM systems this shows sharply — the same model behind a fast streaming answer and behind a three-second pause is perceived as two different products.',
    },
  },
  'bias': {
    id: 'bias',
    term: { ru: 'Предвзятость (bias)', en: 'Bias' },
    definition: {
      ru: 'Модель повторяет закономерности своих обучающих данных, включая те, что отражают неравенство в самих данных: если в выборке резюме на инженерные позиции почти нет женщин, модель воспроизведёт эту диспропорцию как норму. Такой систематический перекос называют предвзятостью. Он не появляется из злого умысла и не лечится одной правкой кода — работать приходится с составом данных, метриками справедливости и проверками на выходе.',
      en: 'A model repeats the patterns in its training data, including those that encode inequality in the data itself: if a résumé sample for engineering roles contains almost no women, the model reproduces that imbalance as the norm. Such systematic skew is called bias. It does not arise from ill intent and is not fixed by one code change — the work runs through data composition, fairness metrics, and output-side checks.',
    },
  },
  'liability': {
    id: 'liability',
    term: { ru: 'Юридическая ответственность', en: 'Legal Liability' },
    definition: {
      ru: 'Когда система с ИИ причинила вред, вопрос «кто отвечает» имеет юридический, а не технический ответ. Ответственность — обязанность возместить вред, и законодатели распределяют её между участниками цепочки: разработчиком модели, оператором системы, владельцем сервиса и пользователем — соразмерно степени вины. Для продуктовой команды это означает, что роль в цепочке нужно понимать заранее: она определяет, какие логи и проверки придётся предъявлять.',
      en: 'When an AI system causes harm, "who is responsible" has a legal answer, not a technical one. Liability is the obligation to compensate for harm, and lawmakers distribute it across the chain: the model developer, the system operator, the service owner, and the end user — proportionate to fault. For a product team this means knowing your position in that chain in advance: it determines which logs and checks you will have to produce.',
    },
  },
  'prompt-engineering': {
    id: 'prompt-engineering',
    term: { ru: 'Промпт-инжиниринг', en: 'Prompt Engineering' },
    definition: {
      ru: 'Один и тот же вопрос, заданный по-разному, даёт разные по качеству ответы, и разница воспроизводима. Промпт-инжиниринг — работа над формулировкой запроса как над инженерным артефактом: роль, контекст, примеры, требования к формату, явные границы. Сегодня его рассматривают как часть более широкой дисциплины — контекст-инжиниринга, который управляет всем, что попадает в окно модели, а не только текстом инструкции.',
      en: 'The same question asked in different ways yields answers of different quality, and the difference is reproducible. Prompt engineering treats the wording of a request as an engineering artefact: role, context, examples, format requirements, explicit boundaries. It is now regarded as part of the wider discipline of context engineering, which governs everything entering the model\'s window, not just the instruction text.',
    },
  },
  'design-system': {
    id: 'design-system',
    term: { ru: 'Дизайн-система', en: 'Design System' },
    definition: {
      ru: 'Чтобы кнопки в разных углах продукта выглядели одинаково, недостаточно договорённости на словах — нужен общий набор компонентов и значений: цвета, отступы, типографика, состояния. Это и есть дизайн-система. Для агента она ценна тем, что переводит «сделай красиво» в проверяемое требование: агент не видит макет глазами, но может сверить свой код с перечнем допустимых токенов и компонентов.',
      en: 'For buttons in different corners of a product to look alike, a verbal agreement is not enough — you need a shared set of components and values: colours, spacing, typography, states. That is a design system. For an agent its value is that it converts "make it look good" into a checkable requirement: the agent cannot see the mockup, but it can check its code against the list of allowed tokens and components.',
    },
  },
  'pr-template': {
    id: 'pr-template',
    term: { ru: 'Шаблон пул-реквеста', en: 'Pull Request Template' },
    definition: {
      ru: 'Ревьюер открывает изменение и хочет знать четыре вещи: что просили сделать, что сделано, чему из этого можно верить и где искать пробелы. Если каждый автор отвечает на них по-своему или не отвечает вовсе, ревью начинается с допроса. Шаблон пул-реквеста — заранее заданный список полей, который платформа подставляет в описание каждого нового изменения; для кода, написанного агентом, в нём обязательно поле «что проверено и как» с пометкой, что автор прогнал сам.',
      en: 'A reviewer opens a change and wants to know four things: what was asked, what was done, which of it can be trusted, and where to look for gaps. If every author answers in their own way or not at all, the review starts as an interrogation. A pull request template is a preset list of fields the platform inserts into the description of every new change; for agent-written code it must carry a “what was verified and how” field marking what the author ran themselves.',
    },
  },
  'review-rubric': {
    id: 'review-rubric',
    term: { ru: 'Рубрика ревью', en: 'Review Rubric' },
    definition: {
      ru: 'Два ревьюера, читая одно и то же изменение без договорённости, смотрят на разное: один на стиль, другой на тесты, третий на то, что ему попалось первым. Рубрика — короткий список вопросов в фиксированном порядке, которые ревьюер задаёт каждому изменению: совпадает ли diff с задачей, тронуты ли опасные файлы, держится ли утверждение «проверено». Она делает ревью воспроизводимым и даёт команде основание вернуть изменение без спора о вкусах.',
      en: 'Two reviewers reading the same change without an agreement look at different things: one at style, another at tests, a third at whatever caught their eye first. A rubric is a short list of questions in a fixed order that a reviewer puts to every change: does the diff match the task, were dangerous files touched, does the “verified” claim hold. It makes review reproducible and gives the team grounds to return a change without an argument about taste.',
    },
  },
  'handoff-note': {
    id: 'handoff-note',
    term: { ru: 'Записка о передаче', en: 'Handoff Note' },
    definition: {
      ru: 'Когда сессия агента закрывается, всё, что он знал о задаче, исчезает; человек, который его вёл, к утру помнит половину. Записка о передаче — короткий текст в условленном месте, который пишет человек перед тем, как отойти от задачи: что сделано, что не работает и на чём, следующий шаг, ловушки, на которые уже наступили, и команды для воспроизведения. Её отличие от итога, написанного агентом, — пометка, что проверено самим человеком, а что только предполагается.',
      en: 'When an agent session closes, everything it knew about the task is gone; the human who drove it remembers half by morning. A handoff note is a short text in an agreed place, written by the human before stepping away from the task: what is done, what fails and where, the next step, the traps already stepped on, and the commands to reproduce. What sets it apart from a summary written by the agent is the mark of what the human verified themselves and what is only assumed.',
    },
  },
  'decision-record': {
    id: 'decision-record',
    term: { ru: 'Запись о решении (ADR)', en: 'Decision Record (ADR)' },
    definition: {
      ru: 'Код показывает, что сделано, но не почему. Через год человек — или агент, читающий репозиторий, — увидит странное место и «починит» его, не зная, что оно было выбрано намеренно. Запись о решении — короткий файл в репозитории с четырьмя частями: контекст, решение, статус, последствия. Записи не правят задним числом: устаревшую помечают как заменённую и пишут рядом новую, чтобы история выбора сохранилась. Формат предложил Майкл Найгард в 2011 году.',
      en: 'Code shows what was done but not why. A year later a person — or an agent reading the repository — will see an odd spot and “fix” it without knowing it was chosen on purpose. A decision record is a short file in the repository with four parts: context, decision, status, consequences. Records are not edited after the fact: an outdated one is marked superseded and a new one is written next to it, so the history of the choice survives. Michael Nygard proposed the format in 2011.',
    },
  },
  'codeowners': {
    id: 'codeowners',
    term: { ru: 'CODEOWNERS', en: 'CODEOWNERS' },
    definition: {
      ru: 'Некоторые файлы в репозитории важнее других: конфигурация проверок, миграции базы, общий файл правил для агентов. Хочется, чтобы изменение в них не прошло мимо человека, который за них отвечает, — и чтобы об этом не надо было помнить. CODEOWNERS — файл, в котором путям сопоставлены ответственные; платформа сама назначает их ревьюерами, а вместе с защитой ветки делает их одобрение обязательным. Так владение становится правилом системы, а не устной договорённостью.',
      en: 'Some files in a repository matter more than others: the checks configuration, database migrations, the shared rules file for agents. You want a change to them never to slip past the person responsible — and you do not want to have to remember that. CODEOWNERS is a file that maps paths to owners; the platform assigns them as reviewers on its own and, together with branch protection, makes their approval mandatory. Ownership becomes a rule of the system rather than a verbal agreement.',
    },
  },
  'transfer-learning': {
    id: 'transfer-learning',
    term: { ru: 'Transfer learning (перенос обучения)', en: 'Transfer Learning' },
    definition: {
      ru: 'Для узкой задачи редко хватает данных, чтобы обучить модель с нуля: пятисот размеченных снимков мало, чтобы сеть сама открыла, что такое край или текстура. Transfer learning — подход, при котором модель сначала учат на большой и общей задаче, где данных много и разметка дешёвая, а потом переиспользуют выученное для целевой задачи: дообучают, добавляют небольшую надстройку или просто дают инструкцию в промпте. Схему коротко записывают как «pretrain → adapt».',
      en: 'A narrow task rarely has enough data to train a model from scratch: five hundred labelled scans are too few for a network to discover on its own what an edge or a texture is. Transfer learning is the approach where a model is first trained on a large, general task with plenty of cheaply labelled data, and what it learned is then reused for the target task: by fine-tuning, by adding a small add-on, or simply by giving instructions in the prompt. The scheme is written in short as "pretrain → adapt".',
    },
  },
  'pretraining': {
    id: 'pretraining',
    term: { ru: 'Предобучение (pretraining)', en: 'Pretraining' },
    definition: {
      ru: 'Первый и самый дорогой этап обучения модели. Её учат на огромном корпусе решать общую задачу, для которой ответы есть в самих данных: предсказать следующее слово (GPT) или пропущенное слово (BERT) — людям ничего размечать не нужно, текст сам служит ключом ответов. Итог — базовая модель: она хорошо продолжает текст и хранит большую часть знаний, которые потом используются во всех адаптациях, но ещё не умеет вести себя как ассистент.',
      en: 'The first and most expensive stage of training a model. It is trained on a huge corpus to solve a general task whose answers are already in the data: predict the next word (GPT) or a masked word (BERT) — nobody has to label anything, the text itself is the answer key. The result is a base model: it continues text well and holds most of the knowledge that every later adaptation draws on, but it does not yet behave like an assistant.',
    },
  },
  'post-training': {
    id: 'post-training',
    term: { ru: 'Post-training (пост-обучение)', en: 'Post-training' },
    definition: {
      ru: 'Всё обучение, которое идёт после предобучения и превращает «продолжателя текстов» в ассистента: обычно сначала SFT на примерах инструкций и ответов, затем обучение с подкреплением — на оценках людей (RLHF) или на задачах с проверяемым ответом, например в математике и коде. Формально это тоже перенос обучения: веса предобученной модели сдвигаются под новую цель. Данных здесь на порядки меньше, чем при предобучении, но поведение продукта меняется заметно.',
      en: 'All the training that comes after pretraining and turns a "text continuer" into an assistant: usually SFT on examples of instructions and answers first, then reinforcement learning — on human ratings (RLHF) or on tasks with verifiable answers, such as maths and code. Formally this is transfer learning too: the pretrained weights shift toward a new goal. It uses orders of magnitude less data than pretraining, yet it changes the product\'s behaviour noticeably.',
    },
  },
  'ai-overviews': {
    id: 'ai-overviews',
    term: { ru: 'AI Overviews', en: 'AI Overviews' },
    definition: {
      ru: 'AI Overviews — блок Google Поиска, в котором языковая модель пишет короткий ответ по найденным страницам и ставит его над органическими ссылками; источники показаны ссылками сбоку или под текстом. Вырос из эксперимента Search Generative Experience (Search Labs, май 2023), запущен в США в мае 2024 года и к концу 2024-го расширен на большинство стран. Ключевая особенность формы: список результатов сохранён, но первый экран занимает сгенерированный текст — поэтому спор об этом продукте идёт не о качестве ответов, а о том, сколько трафика доходит до источников.',
      en: 'AI Overviews is the Google Search block in which a language model writes a short answer from retrieved pages and places it above the organic links; sources are shown as links beside or below the text. It grew out of the Search Generative Experience experiment (Search Labs, May 2023), launched in the US in May 2024 and reached most countries by the end of that year. The defining trait of the form: the result list is kept, but the first screen belongs to generated text — which is why the argument about this product is less about answer quality than about how much traffic still reaches the sources.',
    },
  },
  'ironies-of-automation': {
    id: 'ironies-of-automation',
    term: { ru: 'Иронии автоматизации', en: 'Ironies of automation' },
    definition: {
      ru: 'Чем больше задачи отдано автомату, тем хуже человек готов вмешаться, когда автомат ошибётся: навык ручного управления без практики угасает, следить за системой, которая почти всегда права, скучно и трудно, а вмешательство требуется в самых редких и сложных ситуациях. Это наблюдение Лизанн Бейнбридж из статьи «Ironies of automation» (Automatica, 1983). Следствие для любых схем «модель решает, человек присматривает»: надзор нужно проектировать как работу с тренировкой и реальными полномочиями, а не как подпись под готовым решением.',
      en: 'The more of a task is handed to the automation, the less prepared the human is to step in when it fails: manual skill decays without practice, watching a system that is almost always right is dull and hard, and intervention is demanded in the rarest and hardest situations. The observation is Lisanne Bainbridge\'s, from "Ironies of automation" (Automatica, 1983). The consequence for any "the model decides, a human watches" scheme: oversight has to be designed as real work with practice and real authority, not as a signature under a finished decision.',
    },
  },
  'chain-of-thought': {
    id: 'chain-of-thought',
    term: { ru: 'Chain of thought (цепочка рассуждений)', en: 'Chain of Thought' },
    definition: {
      ru: 'Языковая модель тратит на каждый токен один и тот же объём вычислений. Если ответ на трудную задачу нужно выдать сразу, вся работа должна уместиться в эти несколько шагов. Если же модель сначала выписывает промежуточные шаги, каждый шаг становится частью входа для следующего — получается черновик, на который можно опереться. Такие промежуточные шаги перед ответом называют цепочкой рассуждений (chain of thought, CoT). Её можно вызвать промптом («рассуждай по шагам») или выучить обучением, как у моделей-рассуждателей.',
      en: 'A language model spends the same amount of computation on every token. If the answer to a hard problem must come out at once, all the work has to fit into those few steps. If the model first writes out intermediate steps, each step becomes part of the input for the next one — a scratchpad it can lean on. Such intermediate steps before the answer are called a chain of thought (CoT). It can be elicited with a prompt ("reason step by step") or learned through training, as in reasoning models.',
    },
  },
  'rlvr': {
    id: 'rlvr',
    term: { ru: 'RLVR (обучение с подкреплением на проверяемых наградах)', en: 'RLVR (Reinforcement Learning with Verifiable Rewards)' },
    definition: {
      ru: 'В математике и программировании ответ часто можно проверить без человека: сравнить число с эталоном или прогнать тесты. Тогда награду для обучения с подкреплением выдаёт программа: правильный итог — плюс, неправильный — ноль. Модель пробует много решений, и закрепляются те ходы мысли, которые чаще приводят к верному ответу. Такой режим называют RLVR — reinforcement learning with verifiable rewards. Он дешевле RLHF, где оценки ставят люди, но работает только там, где правильность можно проверить автоматически.',
      en: 'In maths and programming an answer can often be checked without a human: compare the number with a reference, or run the tests. The reward for reinforcement learning is then issued by a program: a correct result earns a point, a wrong one earns zero. The model tries many solutions, and the lines of reasoning that more often lead to a correct answer get reinforced. This regime is called RLVR — reinforcement learning with verifiable rewards. It is cheaper than RLHF, where people give the ratings, but it works only where correctness can be checked automatically.',
    },
  },
  'distillation': {
    id: 'distillation',
    term: { ru: 'Дистилляция (distillation)', en: 'Distillation' },
    definition: {
      ru: 'Большая модель дорога в работе, а её умение хочется получить в маленькой. Для этого большую модель-«учителя» просят решить много задач, а её ответы — вместе с рассуждениями — используют как обучающие примеры для маленькой модели-«ученика». Ученик учится подражать учителю обычным дообучением (SFT), без собственного обучения с подкреплением. Этот приём называют дистилляцией. Так из DeepSeek-R1 получили семейство моделей R1-Distill на основе Qwen и Llama.',
      en: 'A large model is expensive to run, and you want its skill in a small one. So the large "teacher" model is asked to solve many problems, and its answers — together with the reasoning — become training examples for a small "student" model. The student learns to imitate the teacher through ordinary fine-tuning (SFT), without reinforcement learning of its own. This technique is called distillation. That is how the R1-Distill family, based on Qwen and Llama, was obtained from DeepSeek-R1.',
    },
  },
  'cot-faithfulness': {
    id: 'cot-faithfulness',
    term: { ru: 'Верность рассуждений (CoT faithfulness)', en: 'Chain-of-Thought Faithfulness' },
    definition: {
      ru: 'Человек, который объясняет своё решение, может искренне назвать не ту причину, по которой он его принял. С моделью то же: текст рассуждения — это ещё один выход модели, а не запись её внутренних вычислений. Верностью рассуждений (CoT faithfulness) называют степень, в которой написанная цепочка отражает настоящие причины ответа. Её проверяют экспериментом: дают модели подсказку, видят, что ответ из-за неё изменился, и смотрят, упомянула ли модель подсказку в рассуждении.',
      en: 'A person explaining a decision can sincerely name a reason other than the one that actually drove it. The same holds for a model: the text of its reasoning is one more output of the model, not a record of its internal computation. Chain-of-thought faithfulness is the degree to which the written chain reflects the real reasons for the answer. It is tested by experiment: give the model a hint, see that the answer changed because of it, and check whether the model mentioned the hint in its reasoning.',
    },
  },
  'mechanistic-interpretability': {
    id: 'mechanistic-interpretability',
    term: { ru: 'Механистическая интерпретируемость', en: 'Mechanistic Interpretability' },
    definition: {
      ru: 'Можно объяснять модель снаружи — по тому, как ответ меняется при изменении входа. А можно разбирать её изнутри, как часовщик разбирает механизм: искать, какие направления в активациях кодируют понятия и какие цепочки вычислений связывают их от входа к ответу. Второй подход называют механистической интерпретируемостью (mechanistic interpretability). Её единицы — признаки (features) и схемы (circuits): признак — понятие, которое модель представляет внутри, схема — путь, по которому признаки влияют друг на друга и на ответ.',
      en: 'You can explain a model from the outside — by how the answer changes when the input changes. Or you can take it apart from the inside, the way a watchmaker takes apart a movement: look for which directions in the activations encode concepts, and which chains of computation link them from input to answer. The second approach is called mechanistic interpretability. Its units are features and circuits: a feature is a concept the model represents internally, a circuit is the path along which features influence each other and the answer.',
    },
  },
  'superposition': {
    id: 'superposition',
    term: { ru: 'Суперпозиция', en: 'Superposition' },
    definition: {
      ru: 'Понятий, которые модели полезно различать, намного больше, чем нейронов в слое. Но большинство понятий в любом конкретном тексте отсутствует: в фразе про погоду нет ни Python, ни ДНК. Поэтому модель может хранить больше признаков, чем у неё измерений, — каждый как своё направление, почти не пересекаясь с другими, пока они редко встречаются вместе. Это и называют суперпозицией. Её следствие — полисемантичные нейроны: один нейрон участвует в нескольких несвязанных понятиях, и читать модель «по нейронам» не получается.',
      en: 'There are far more concepts a model would find useful to tell apart than there are neurons in a layer. But most concepts are absent from any given text: a sentence about the weather contains neither Python nor DNA. So the model can store more features than it has dimensions — each as its own direction, barely interfering with the others as long as they rarely occur together. This is called superposition. Its consequence is polysemantic neurons: one neuron takes part in several unrelated concepts, so the model cannot be read "neuron by neuron".',
    },
  },
  'sparse-autoencoder': {
    id: 'sparse-autoencoder',
    term: { ru: 'Sparse autoencoder (разреженный автокодировщик, SAE)', en: 'Sparse Autoencoder (SAE)' },
    definition: {
      ru: 'Если признаки в модели лежат в суперпозиции, их надо как-то «распутать». Sparse autoencoder — небольшая отдельная сеть, которую учат восстанавливать активации слоя модели через словарь из тысяч или миллионов признаков, с условием, что на каждом токене включено лишь несколько из них. Из-за этого условия признаки словаря часто получаются понятными человеку: «Золотые Ворота», «ошибка в коде», «текст на иврите». Найденный признак можно проверить, искусственно усилив его и посмотрев, как изменится поведение модели.',
      en: 'If a model\'s features sit in superposition, they need to be "untangled" somehow. A sparse autoencoder is a small separate network trained to reconstruct a model layer\'s activations through a dictionary of thousands or millions of features, under the constraint that only a few of them are active on each token. Because of that constraint, the dictionary\'s features often turn out human-readable: "the Golden Gate Bridge", "a bug in code", "text in Hebrew". A feature found this way can be tested by artificially amplifying it and watching how the model\'s behaviour changes.',
    },
  },
  'probing': {
    id: 'probing',
    term: { ru: 'Пробинг (probing)', en: 'Probing' },
    definition: {
      ru: 'Чтобы узнать, хранит ли модель внутри какое-то свойство — например, часть речи слова или состояние доски в игре, — можно взять её активации на многих примерах и обучить на них маленький отдельный классификатор угадывать это свойство. Такой классификатор называют зондом (probe), а метод — пробингом. Если зонд угадывает хорошо, информация из активаций извлекается. Но это ещё не доказывает, что сама модель ею пользуется: для этого нужен эксперимент с вмешательством в активации.',
      en: 'To find out whether a model stores some property internally — say, a word\'s part of speech, or the state of a game board — you can take its activations on many examples and train a small separate classifier on them to guess that property. Such a classifier is called a probe, and the method probing. If the probe guesses well, the information can be read out of the activations. But that does not yet prove the model itself uses it: that takes an experiment that intervenes in the activations.',
    },
  },
};
