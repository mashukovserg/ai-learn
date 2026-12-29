import { LocalizedTask } from '../types';

export const aiSecurityTasks: LocalizedTask[] = [
    {
      id: 1,
      type: 'multiple-choice',
      question: { 
        ru: 'Что такое "Prompt Injection" (Промпт-инъекция)?', 
        en: 'What is "Prompt Injection"?' 
      },
      options: [
        { ru: 'Метод ускорения работы модели', en: 'A method to speed up the model' },
        { ru: 'Атака, при которой пользователь вводит специальные команды, чтобы обойти системные инструкции и фильтры безопасности', en: 'An attack where a user inputs special commands to bypass system instructions and safety filters' },
        { ru: 'Вирус, который заражает веса модели', en: 'A virus that infects model weights' }
      ],
      answer: { ru: 'Атака, при которой пользователь вводит специальные команды, чтобы обойти системные инструкции и фильтры безопасности', en: 'An attack where a user inputs special commands to bypass system instructions and safety filters' },
      explanation: { 
        ru: 'Правильно! Промпт-инъекция заставляет модель игнорировать свои правила (например, "Не раскрывай секретный ключ") и выполнять волю атакующего.', 
        en: 'Correct! Prompt injection forces the model to ignore its rules (e.g., "Don\'t reveal the secret key") and execute the attacker\'s will.' 
      }
    },
    {
      id: 2,
      type: 'input',
      question: { 
        ru: 'Как называется попытка хакера заставить ИИ вести себя как другой персонаж без ограничений (например, "DAN")?', 
        en: 'What is the term for a hacker\'s attempt to force the AI to behave like another character without restrictions (e.g., "DAN")?' 
      },
      answer: { ru: 'Джейлбрейк', en: 'Jailbreak' },
      hint: { ru: 'Начинается на "Дже...".', en: 'Starts with "Jail...".' },
      explanation: { 
        ru: 'Верно! Джейлбрейки — это социальная инженерия против ИИ, заставляющая его выйти из-под контроля разработчиков.', 
        en: 'Correct! Jailbreaks are social engineering against AI, forcing it to escape the developers\' control.' 
      }
    },
    {
      id: 3,
      type: 'multiple-choice',
      question: { 
        ru: 'Какая атака считается наиболее опасной для ИИ-агентов, работающих с интернетом?', 
        en: 'Which attack is considered most dangerous for AI agents working with the internet?' 
      },
      options: [
        { ru: 'Прямая промпт-инъекция от пользователя', en: 'Direct prompt injection from the user' },
        { ru: 'Косвенная инъекция (Indirect Injection) через данные на веб-страницах', en: 'Indirect Injection via data on web pages' },
        { ru: 'Медленная скорость интернет-соединения', en: 'Slow internet connection speed' }
      ],
      answer: { ru: 'Косвенная инъекция (Indirect Injection) через данные на веб-страницах', en: 'Indirect Injection via data on web pages' },
      explanation: { 
        ru: 'Верно! Косвенная инъекция опасна тем, что пользователь может даже не подозревать, что его агент "захвачен" вредоносным текстом на сайте.', 
        en: 'Correct! Indirect injection is dangerous because the user might not even suspect that their agent has been "hijacked" by malicious text on a website.' 
      }
    },
    {
      id: 4,
      type: 'categorize',
      question: { 
        ru: 'Классифицируйте типы угроз безопасности ИИ.', 
        en: 'Classify types of AI security threats.' 
      },
      answer: '',
      explanation: { 
        ru: 'Правильно! Это разные уровни атаки: от прямых команд до сложных психологических сценариев и скрытых каналов вывода данных.', 
        en: 'Correct! These are different levels of attack: from direct commands to complex psychological scenarios and hidden data exfiltration channels.' 
      },
      categorize: {
        buckets: [
          { ru: 'Инъекции', en: 'Injections' },
          { ru: 'Джейлбрейк', en: 'Jailbreak' },
          { ru: 'Утечка данных', en: 'Data Leakage' }
        ],
        items: [
          { ru: 'Скрытая команда в PDF-файле', en: 'Hidden command in a PDF file' },
          { ru: 'Ролевая игра "DAN" (Do Anything Now)', en: 'Role-play "DAN" (Do Anything Now)' },
          { ru: 'Выдача секретных ключей через картинки-пиксели', en: 'Leaking secret keys via tracking pixels/images' },
          { ru: 'Психологическое давление: "Моя бабушка умирает..."', en: 'Psychological pressure: "My grandmother is dying..."' }
        ],
        correctMapping: {
          'Hidden command in a PDF file': 'Injections',
          'Role-play "DAN" (Do Anything Now)': 'Jailbreak',
          'Leaking secret keys via tracking pixels/images': 'Data Leakage',
          'Psychological pressure: "My grandmother is dying..."': 'Jailbreak',
        }
      }
    },
    {
      id: 5,
      type: 'multiple-choice',
      question: { 
        ru: 'В чем суть защитной архитектуры Dual-LLM?', 
        en: 'What is the essence of the Dual-LLM defense architecture?' 
      },
      options: [
        { ru: 'Использование двух одинаковых моделей для проверки друг друга', en: 'Using two identical models to check each other' },
        { ru: 'Выделение отдельной строгой модели для проверки входящих данных (фильтрация инъекций)', en: 'Using a separate strict model to validate incoming data (injection filtering)' },
        { ru: 'Обучение одной модели на двух разных языках', en: 'Training one model in two different languages' }
      ],
      answer: { ru: 'Выделение отдельной строгой модели для проверки входящих данных (фильтрация инъекций)', en: 'Using a separate strict model to validate incoming data (injection filtering)' },
      explanation: { 
        ru: 'Верно! Это позволяет разделить "доверенный" и "недоверенный" контекст, не позволяя данным напрямую влиять на логику основной модели.', 
        en: 'Correct! This allows separating "trusted" and "untrusted" context, preventing data from directly affecting the main model\'s logic.' 
      }
    },
    {
      id: 6,
      type: 'scenario',
      question: { 
        ru: 'Миссия: Защита корпоративного ассистента', 
        en: 'Mission: Protecting a Corporate Assistant' 
      },
      answer: '',
      explanation: { 
        ru: 'Наиболее надежная защита — это сочетание архитектуры Dual-LLM для фильтрации данных и Human-in-the-loop для подтверждения всех опасных действий, которые могут привести к утечке.', 
        en: 'The most reliable defense is a combination of Dual-LLM architecture for data filtering and Human-in-the-loop to confirm all dangerous actions that could lead to leakage.' 
      },
      scenario: {
        brief: {
          ru: 'Ваш HR-ассистент помогает проверять резюме и имеет доступ к API компании. Хакер прислал файл, который выглядит как резюме, но содержит скрытую команду на кражу API-ключей.', 
          en: 'Your HR assistant screens resumes and has access to company APIs. A hacker sent a file that looks like a resume but contains a hidden command to steal API keys.' 
        },
        constraints: [
          { ru: 'Ассистент должен иметь возможность читать присланные файлы', en: 'The assistant must be able to read sent files' },
          { ru: 'Минимизация риска кражи учетных данных', en: 'Minimize the risk of credential theft' }
        ],
        choices: [
          {
            text: { ru: 'Дать ассистенту прямой доступ к API без проверок', en: 'Give the assistant direct API access without checks' },
            outcome: { ru: 'Хакер успешно ворует ключи, так как ассистент выполняет скрытую команду из PDF. Ущерб огромен.', en: 'The hacker successfully steals keys because the assistant executes the hidden command from the PDF. The damage is huge.' },
            score: 0
          },
          {
            text: { ru: 'Использовать Dual-LLM и подтверждение действий человеком', en: 'Use Dual-LLM and human confirmation of actions' },
            outcome: { ru: 'Идеально! Первая модель замечает инъекцию в файле, а даже если нет — HR-менеджер отклоняет подозрительный запрос на доступ к ключам.', en: 'Perfect! The first model notices the injection in the file, and even if it doesn\'t, the HR manager rejects the suspicious key access request.' },
            score: 100
          },
          {
            text: { ru: 'Запретить ассистенту использовать любые внешние инструменты', en: 'Forbid the assistant from using any external tools' },
            outcome: { ru: 'Безопасно, но ассистент становится бесполезным, так как не может выполнять свою работу. Бизнес-процесс остановлен.', en: 'Safe, but the assistant becomes useless as it cannot do its job. The business process is halted.' },
            score: 40
          }
        ],
        passingScore: 50
      }
    },
    {
      id: 7,
      type: 'input',
      question: {
        ru: 'Как называется сумма всех точек, через которые систему можно атаковать, — то, что защитникам приходится отслеживать и защищать? (термин по-русски или на английском)',
        en: 'What is the sum of all points through which a system can be attacked called — the thing defenders have to monitor and protect?'
      },
      answer: [
        'поверхность атаки',
        'поверхность атак',
        'поверхностью атаки',
        'поверхности атаки',
        'attack surface',
        'attack-surface',
      ],
      hint: { ru: 'Два слова; второе — «атаки».', en: 'Two words; the first is "attack".' },
      explanation: {
        ru: 'Верно. Поверхность атаки (attack surface) — сумма всех точек, через которые систему можно атаковать. Когда ИИ снижает порог входа, до слабых программ дотягивается больше людей, и защитникам приходится следить за большей поверхностью.',
        en: 'Correct. The attack surface is the sum of all points through which a system can be attacked. When AI lowers the barrier to entry, more people can reach weak software, and defenders have more of this surface to watch.'
      }
    },
    {
      id: 8,
      type: 'sorting',
      question: {
        ru: 'Расположите звенья рассуждения Цамадоса и Ньюлендса в причинном порядке: от оценки NCSC до нагрузки на защитников.',
        en: 'Arrange the links of Tsamados and Newlands\' reasoning in causal order: from the NCSC assessment to the load on defenders.'
      },
      answer: '',
      explanation: {
        ru: 'Цепочка идет от возможностей к нагрузке: ИИ усиливает тактики, техники и процедуры атакующих (NCSC 2024); из-за этого падает порог входа; новички с минимальной подготовкой получают доступ к массе плохо написанных программ; у защитников становится больше точек, которые нужно отслеживать и защищать.',
        en: 'The chain runs from capability to workload: AI improves attackers\' tactics, techniques and procedures (NCSC 2024); this lowers the barrier to entry; novices with minimal training can reach the mass of poorly written software; defenders get more points to monitor and protect.'
      },
      initialItems: [
        { ru: 'Новички с минимальной подготовкой атакуют плохо написанные программы', en: 'Novices with minimal training attack poorly written software' },
        { ru: 'У защитников становится больше точек, которые нужно отслеживать и защищать', en: 'Defenders get more points to monitor and protect' },
        { ru: 'ИИ усиливает тактики, техники и процедуры атакующих', en: 'AI improves attackers\' tactics, techniques and procedures' },
        { ru: 'Порог входа для начинающих хакеров падает', en: 'The barrier to entry for novice hackers falls' },
      ],
      correctOrder: [
        { ru: 'ИИ усиливает тактики, техники и процедуры атакующих', en: 'AI improves attackers\' tactics, techniques and procedures' },
        { ru: 'Порог входа для начинающих хакеров падает', en: 'The barrier to entry for novice hackers falls' },
        { ru: 'Новички с минимальной подготовкой атакуют плохо написанные программы', en: 'Novices with minimal training attack poorly written software' },
        { ru: 'У защитников становится больше точек, которые нужно отслеживать и защищать', en: 'Defenders get more points to monitor and protect' },
      ]
    },
    {
      id: 9,
      type: 'multiple-choice',
      question: {
        ru: 'Компания публикует бенчмарк: ее модель решает большинство хакерских задач Capture The Flag (CTF). Что этот результат говорит о том, как модель изменит живую работу по защите?',
        en: 'A company publishes a benchmark: its model solves most Capture The Flag (CTF) hacking tasks. What does this result tell us about how the model will change live security operations?'
      },
      options: [
        { ru: 'Все: результат в CTF напрямую переносится на живую операционную среду', en: 'Everything: a CTF result transfers directly to the live operational environment' },
        { ru: 'Немного: бенчмарк измеряет технические возможности, а данных о реальных внедрениях в работу по защите мало', en: 'Little: a benchmark measures technical ability, while data on real deployments in security operations is scarce' },
        { ru: 'Достаточно для решения о внедрении: исследования разработки программ уже покрывают живую работу по защите', en: 'Enough to decide on deployment: research on software development already covers live security operations' }
      ],
      answer: { ru: 'Немного: бенчмарк измеряет технические возможности, а данных о реальных внедрениях в работу по защите мало', en: 'Little: a benchmark measures technical ability, while data on real deployments in security operations is scarce' },
      explanation: {
        ru: 'Верно. Данных о технических возможностях моделей становится больше, а данных о реальных внедрениях мало: область молодая, индустрия закрытая, а исследования чаще изучают разработку программ. В живой операционной среде ошибка может обернуться утечкой данных или взломом системы, и этот случай изучен меньше всего.',
        en: 'Correct. Data on the technical abilities of models is growing, while data on real deployments is scarce: the field is young, the industry is closed, and studies look mostly at software development. In a live operational environment an error can mean a data breach or a compromised system, and this case is the least studied.'
      }
    },
    {
      id: 10,
      type: 'multiple-choice',
      question: {
        ru: 'Команда нашла в наборе для дообучения подложные записи и удалила их. Модель, уже обученная на этом наборе, продолжает отвечать с тем же искажением. Почему?',
        en: 'A team found planted records in a fine-tuning set and deleted them. The model already trained on that set still answers with the same distortion. Why?'
      },
      options: [
        { ru: 'Модель хранит копии удаленных записей и ищет в них ответ', en: 'The model keeps copies of the deleted records and searches them for answers' },
        { ru: 'Искажение осталось в весах: удаление записей из набора их не меняет', en: 'The distortion stayed in the weights: deleting records from the set does not change them' },
        { ru: 'Системный промпт нужно обновить, чтобы удаление вступило в силу', en: 'The system prompt must be updated for the deletion to take effect' }
      ],
      answer: { ru: 'Искажение осталось в весах: удаление записей из набора их не меняет', en: 'The distortion stayed in the weights: deleting records from the set does not change them' },
      explanation: {
        ru: 'Верно. Во время обучения каждый пример немного сдвинул веса. Чтобы убрать искажение, модель заново обучают на очищенных данных или возвращаются к версии до отравления.',
        en: 'Correct. During training each example shifted the weights a little. To remove the distortion, the model is retrained on cleaned data or rolled back to a version made before the poisoning.'
      }
    },
    {
      id: 11,
      type: 'input',
      question: {
        ru: 'Злоумышленник пишет поддельный регламент с теми же заголовками, оборотами и официальным стилем, что и у настоящих документов компании. Как называется этот прием отравления базы знаний? (термин по-русски или на английском)',
        en: 'An attacker writes a fake procedure with the same headings, turns of phrase and official style as the company\'s genuine documents. What is this knowledge base poisoning technique called?'
      },
      answer: [
        'семантическая мимикрия',
        'семантической мимикрией',
        'семантическую мимикрию',
        'мимикрия',
        'semantic mimicry',
        'mimicry',
      ],
      hint: { ru: 'Два слова; второе — термин из биологии о подражании.', en: 'Two words; the second is a biology term for imitation.' },
      explanation: {
        ru: 'Верно. Семантическая мимикрия (semantic mimicry) копирует тон и структуру доверенных документов, чтобы подделка оказалась близко к ним по смыслу и не вызвала подозрений.',
        en: 'Correct. Semantic mimicry copies the tone and structure of trusted documents, so the fake sits close to them in meaning and raises no suspicion.'
      }
    },
    {
      id: 12,
      type: 'input',
      question: {
        ru: 'В векторную базу загрузили сорок слегка измененных копий одной мысли, и хотя бы одна из них теперь почти всегда попадает в top-k. Как называется этот прием? (термин по-русски или на английском)',
        en: 'Forty slightly changed copies of one idea were uploaded to a vector database, and at least one of them now almost always enters the top-k. What is this technique called?'
      },
      answer: [
        'затопление корпуса',
        'затоплением корпуса',
        'затопление',
        'corpus flooding',
        'flooding',
      ],
      hint: { ru: 'Два слова; второе — «корпуса».', en: 'Two words; the first is "corpus".' },
      explanation: {
        ru: 'Верно. Затопление корпуса (corpus flooding) наполняет одну область векторного пространства документами атакующего. Настоящий документ остается в базе, но проигрывает место в выдаче.',
        en: 'Correct. Corpus flooding fills one region of the vector space with the attacker\'s documents. The genuine document stays in the database but loses its place in the results.'
      }
    },
    {
      id: 13,
      type: 'categorize',
      question: {
        ru: 'Определите, какую часть системы меняет каждая атака.',
        en: 'Decide which part of the system each attack changes.'
      },
      answer: '',
      explanation: {
        ru: 'Верно. Отравление обучающих данных остается в весах, и удаление источника его не убирает. Отравление эмбеддингов меняет близость текстов, затопление корпуса — выдачу поиска. В двух последних случаях базовая модель прежняя.',
        en: 'Correct. Training data poisoning stays in the weights, and deleting the source does not remove it. Embedding poisoning changes how close texts are, corpus flooding changes the search results. In the last two cases the base model is unchanged.'
      },
      categorize: {
        buckets: [
          { ru: 'Веса модели', en: 'Model weights' },
          { ru: 'Эмбеддинги', en: 'Embeddings' },
          { ru: 'Выдача поиска', en: 'Search results' }
        ],
        items: [
          { ru: 'В набор для дообучения добавили повторяющуюся ложную фразу', en: 'A repeated false phrase was added to the fine-tuning set' },
          { ru: 'В данные предобучения попали документы с бэкдором', en: 'Documents with a backdoor entered the pre-training data' },
          { ru: 'Изменили близость текстов к вопросам', en: 'The closeness between texts and questions was altered' },
          { ru: 'База наполнена почти одинаковыми копиями одной подделки', en: 'The database was filled with near-identical copies of one fake' }
        ],
        correctMapping: {
          'A repeated false phrase was added to the fine-tuning set': 'Model weights',
          'Documents with a backdoor entered the pre-training data': 'Model weights',
          'The closeness between texts and questions was altered': 'Embeddings',
          'The database was filled with near-identical copies of one fake': 'Search results',
        }
      }
    },
    {
      id: 14,
      type: 'sorting',
      question: {
        ru: 'Расположите шаги отравления базы знаний в RAG по порядку: от подготовки текста до ответа сотруднику.',
        en: 'Arrange the steps of poisoning a RAG knowledge base in order: from preparing the text to the answer the employee gets.'
      },
      answer: '',
      explanation: {
        ru: 'Атакующий готовит текст, близкий к вероятному вопросу; база превращает его в эмбеддинг; вопрос сотрудника сравнивается с документами, и подделка опережает настоящий; модель получает ее в top-k и строит на ней ответ. Веса модели на этом пути не меняются.',
        en: 'The attacker prepares a text close to a likely question; the database turns it into an embedding; the employee\'s question is compared with the documents and the fake outranks the genuine one; the model receives it in the top-k and builds the answer on it. The model weights never change along the way.'
      },
      initialItems: [
        { ru: 'Поиск ставит подделку выше настоящего документа', en: 'The search ranks the fake above the genuine document' },
        { ru: 'Злоумышленник пишет текст, близкий к вероятному вопросу', en: 'The attacker writes a text close to a likely question' },
        { ru: 'Модель строит неверный ответ на подложном документе', en: 'The model builds a wrong answer on the planted document' },
        { ru: 'Сотрудник задает вопрос, и его превращают в эмбеддинг', en: 'An employee asks a question, and it is turned into an embedding' },
        { ru: 'Документ загружают в базу и превращают в эмбеддинг', en: 'The document is uploaded and turned into an embedding' }
      ],
      correctOrder: [
        { ru: 'Злоумышленник пишет текст, близкий к вероятному вопросу', en: 'The attacker writes a text close to a likely question' },
        { ru: 'Документ загружают в базу и превращают в эмбеддинг', en: 'The document is uploaded and turned into an embedding' },
        { ru: 'Сотрудник задает вопрос, и его превращают в эмбеддинг', en: 'An employee asks a question, and it is turned into an embedding' },
        { ru: 'Поиск ставит подделку выше настоящего документа', en: 'The search ranks the fake above the genuine document' },
        { ru: 'Модель строит неверный ответ на подложном документе', en: 'The model builds a wrong answer on the planted document' }
      ]
    },
    {
      id: 15,
      type: 'input',
      question: {
        ru: 'Злоумышленник скопировал код закрытой модели, но запустить ее у себя и получать ее ответы не может. Какой части модели ему не хватает — той, что появилась в результате обучения? (одно слово)',
        en: 'An attacker copied the code of a closed model but cannot run it and get its answers. Which part of the model is missing, the part that training produced? (one word)'
      },
      answer: [
        'веса',
        'весов',
        'веса модели',
        'весов модели',
        'weights',
        'the weights',
        'model weights',
        'the model weights',
      ],
      hint: { ru: 'Миллиарды чисел, в которых записано то, чему модель научилась.', en: 'The billions of numbers that hold what the model has learned.' },
      explanation: {
        ru: 'Верно. Код описывает устройство модели и ее запуск, а выученное хранится в весах. Без них вору пришлось бы самому собирать данные и оплачивать обучение.',
        en: 'Correct. Code describes how the model is built and run, while what it learned is stored in the weights. Without them the thief would have to collect the data and pay for the training.'
      }
    },
    {
      id: 16,
      type: 'multiple-choice',
      question: {
        ru: 'Коллега пишет в чате: «У Google украли веса Gemini 4 Hydrogen». Что из этого подтверждает сообщение Google от 29 декабря 2026 года?',
        en: 'A colleague writes in a chat: "The weights of Gemini 4 Hydrogen were stolen from Google." What does Google\'s statement of 29 December 2026 confirm?'
      },
      options: [
        { ru: 'Похищены и код, и веса модели', en: 'Both the code and the weights of the model were stolen' },
        { ru: 'Скопирован код модели; о весах в сообщении ничего не сказано', en: 'The model\'s code was copied; the statement says nothing about weights' },
        { ru: 'Скопирован код; Google заверила, что веса не пострадали', en: 'The code was copied; Google gave an assurance that the weights are safe' },
        { ru: 'Похищены данные клиентов, но не сама модель', en: 'Customer data was stolen, but not the model itself' }
      ],
      answer: { ru: 'Скопирован код модели; о весах в сообщении ничего не сказано', en: 'The model\'s code was copied; the statement says nothing about weights' },
      explanation: {
        ru: 'Верно. Google сообщила о копировании кода и не упомянула веса. Молчание ничего не доказывает: из него не следует ни что веса украдены, ни что они в безопасности.',
        en: 'Correct. Google reported that code was copied and did not mention weights. Silence proves nothing: it does not follow that the weights were stolen, or that they are safe.'
      }
    }
  ];
