"use client";

import React from 'react';
import Link from 'next/link';
import Term from '@/components/Term';
import Terminal from '@/components/Terminal';
import Screenshot from '@/components/Screenshot';

const SHOTS = '/images/rooms/ai-operating-systems';
const REPO = 'https://github.com/omacom/omarchy';
const AI_MANUAL_URL = `${REPO}/blob/v4.6.3/manual/17-ai.md`;
const SECURITY_MANUAL_URL = `${REPO}/blob/v4.6.3/manual/48-security.md`;
const SNAPSHOT_MANUAL_URL = `${REPO}/blob/v4.6.3/manual/47-system-snapshots.md`;
const LAUNCHER_URL = `${REPO}/blob/v4.6.3/bin/omarchy-agent`;
const PR_7001_URL = `${REPO}/pull/7001`;
const RELEASE_46_URL = 'https://omarchy.org/news/2026/12/omarchy-4-6/';
const MS_SUPPORT_URL = 'https://support.microsoft.com/en-us/windows/ai/ai-features/experimental-agentic-features';
const MXC_URL = 'https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/';
const AIOS_URL = 'https://arxiv.org/abs/2403.16971';

const LINK_CLS = 'text-accent-300 hover:text-accent-200 underline underline-offset-4';

function Src({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer noopener" className={LINK_CLS}>{children}</a>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-neutral-300 leading-relaxed">{children}</p>;
}

function Chapter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="bg-card-dark border border-border-card rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-heading">{title}</h2>
        <div className="space-y-4">{children}</div>
      </div>
    </section>
  );
}

export default function AiOperatingSystemsTheory({ lang }: { lang: string }) {
  const ru = lang === 'ru';

  return (
    <div className="space-y-12">
      <Chapter title={ru ? 'Глава 1: Чьими ключами пользуется агент' : 'Chapter 1: Whose Keys the Agent Uses'}>
        <P>
          {ru
            ? 'Представьте, что вы наняли мастера починить кран и отдали ему всю связку ключей: от квартиры, от машины, от сейфа. Мастер честный и сейф не тронет. Но если его обманут по телефону — «хозяин просил вынести документы», — связка сработает и для обманщика. Поэтому управляющие зданиями выдают подрядчику отдельный пропуск: только нужный этаж и только на время работ.'
            : 'Imagine you hired a plumber to fix a tap and handed over your whole key ring: the flat, the car, the safe. The plumber is honest and will not touch the safe. But if someone tricks them over the phone — "the owner asked you to bring the documents out" — the key ring works for the trickster too. That is why building managers give a contractor a separate pass: only the floor they need, and only while the work lasts.'}
        </P>
        <P>
          {ru ? (
            <>Операционная система — программа, которая раздаёт такие пропуска на компьютере. Она решает, какой процесс получит процессор и память, кому можно читать файл, а кому — выйти в сеть. Права она привязывает к учётной записи: всё, что вы запустили, работает от вашего имени. Для текстового редактора это удобно. Для <Term id="agent" lang={lang}>агента</Term>, который сам выбирает команды, это означает полную связку ключей.</>
          ) : (
            <>An operating system is the program that hands out such passes on a computer. It decides which process gets the processor and memory, who may read a file, and who may reach the network. It ties rights to a user account: everything you launch runs in your name. For a text editor that is convenient. For an <Term id="agent" lang={lang}>agent</Term> that picks its own commands, it means the whole key ring.</>
          )}
        </P>
        <P>
          {ru ? (
            <>Ошибиться агент может и без злого умысла: неверно понять задачу и удалить не ту папку. Бывает и хуже. Если в документе или на веб-странице спрятана чужая инструкция, модель может принять её за вашу. Это <Term id="prompt-injection" lang={lang}>инъекция промпта</Term>, ей посвящена комната <Link href={`/${lang}/rooms/ai-security`} className={LINK_CLS}>«LLM Security»</Link>. Отсюда старое правило безопасности, которое с агентами стало важнее: принцип наименьших привилегий. Программа получает ровно те права, которые нужны для задачи, и не больше.</>
          ) : (
            <>An agent can do harm with no ill intent: it misreads the task and deletes the wrong folder. It can get worse. If a document or a web page hides someone else&apos;s instruction, the model may take it for yours. This is <Term id="prompt-injection" lang={lang}>prompt injection</Term>, covered in the <Link href={`/${lang}/rooms/ai-security`} className={LINK_CLS}>LLM Security</Link> room. Hence an old security rule that agents have made more important: the principle of least privilege. A program gets exactly the rights its task needs, and no more.</>
          )}
        </P>
        <P>
          {ru
            ? 'Словами «операционная система для ИИ» сейчас называют три разные вещи, и их легко спутать. Первая — обычная система, в которую агенты встроены как часть рабочего стола; пример — Omarchy. Вторая — обычная система, которая учится отделять агента от человека; пример — Windows. Третья — слой, который делит саму языковую модель между многими агентами, как обычная система делит процессор; пример — исследовательский проект AIOS.'
            : 'The words "operating system for AI" now name three different things, and they are easy to confuse. The first is an ordinary system with agents built into the desktop; the example is Omarchy. The second is an ordinary system that learns to separate the agent from the human; the example is Windows. The third is a layer that shares the language model itself among many agents, the way an ordinary system shares the processor; the example is the research project AIOS.'}
        </P>
        <P>
          {ru
            ? 'Эти три подхода отвечают на разные вопросы: как удобно позвать агента, как ограничить ущерб от него и как обслужить сотню агентов сразу. Дальше вы разберёте каждый по первоисточникам. Продукты меняются быстро, поэтому у каждого факта указана версия или дата. Сами вопросы проживут дольше, чем конкретные версии.'
            : 'The three approaches answer different questions: how to call an agent conveniently, how to limit the damage it can do, and how to serve a hundred agents at once. You will take each one apart from primary sources. Products change quickly, so every fact here carries a version or a date. The questions themselves will outlive any particular version.'}
        </P>
      </Chapter>

      <Chapter title={ru ? 'Глава 2: Omarchy — агент как часть рабочего стола' : 'Chapter 2: Omarchy — the Agent as Part of the Desktop'}>
        <P>
          {ru
            ? 'Если вы печёте хлеб раз в год, форма лежит в дальнем шкафу. Если каждый день — она стоит на столе. С кодинг-агентами случилось то же: пока ими пользовались изредка, хватало отдельной установки. Когда агент нужен каждый час, его хочется вызывать одной клавишей, как поиск или калькулятор.'
            : 'If you bake bread once a year, the tin sits at the back of a cupboard. If you bake every day, it stands on the counter. The same happened with coding agents: while people used them now and then, a separate install was enough. When you need an agent every hour, you want to call it with one key, like search or a calculator.'}
        </P>
        <P>
          {ru ? (
            <>На этой идее построен <Src href={REPO}>Omarchy</Src> — дистрибутив Linux, который делает Давид Хейнемейер Ханссон (DHH), автор Ruby on Rails. Дистрибутив — это готовая сборка: ядро Linux плюс выбранные за вас программы и настройки. Omarchy собран на основе Arch Linux, распространяется под открытой лицензией MIT, а его репозиторий создан в июне 2025 года. «Агентной ОС» его называют сами авторы, в анонсе версии 4.6. Это самоназвание, а не технический класс систем: ядро внутри обычное.</>
          ) : (
            <><Src href={REPO}>Omarchy</Src> is built on this idea. It is a Linux distribution made by David Heinemeier Hansson (DHH), the author of Ruby on Rails. A distribution is a ready-made assembly: the Linux kernel plus programs and settings chosen for you. Omarchy is based on Arch Linux, ships under the open MIT license, and its repository dates from June 2025. It is the authors themselves who call it &quot;the agentic OS&quot;, in the 4.6 announcement. That is a self-description, not a technical class of systems: the kernel inside is an ordinary one.</>
          )}
        </P>
        <P>
          {ru ? (
            <>Что именно встроено, описывает <Src href={AI_MANUAL_URL}>руководство версии 4.6.3</Src> (декабрь 2026). Вы выбираете агента по умолчанию — Claude Code, Codex, OpenCode и другие, — и он открывается сочетанием клавиш. Ваши личные правила лежат в одном файле <code>~/.agents/AGENTS.md</code>, и система подключает его к разным агентам. Если программа аварийно завершилась, уведомление предлагает передать разбор агенту. Снимок ниже показывает панель, где всё это собрано.</>
          ) : (
            <>What exactly is built in is described by the <Src href={AI_MANUAL_URL}>manual for version 4.6.3</Src> (December 2026). You choose a default agent — Claude Code, Codex, OpenCode and others — and it opens with a key combination. Your personal rules live in one file, <code>~/.agents/AGENTS.md</code>, and the system links it into different agents. If a program crashes, a notification offers to hand the analysis to the agent. The capture below shows the panel that brings all this together.</>
          )}
        </P>
        <Screenshot
          src={`${SHOTS}/omarchy-4-6-agents-panel.webp`}
          alt={ru
            ? 'Две панели агентов Omarchy 4.6: слева выбор первого агента по подписке, с оплатой по расходу или на локальной модели; справа расход и лимиты подключённых сервисов и запущенная локальная модель'
            : 'Two Omarchy 4.6 agent panels: on the left, choosing a first agent by subscription, pay as you go, or local model; on the right, usage and limits of connected services and a running local model'}
          width={1456}
          height={1128}
          caption={ru
            ? 'Панель агентов Omarchy 4.6. Снимок страницы анонса omarchy.org, 1 января 2027 года. Нажмите, чтобы рассмотреть.'
            : 'The Omarchy 4.6 agents panel. Captured from the omarchy.org announcement page on 1 January 2027. Tap to view larger.'}
        />
        <P>
          {ru
            ? 'Слева — первый запуск: три способа подключить модель, по подписке, с оплатой по расходу или на своём компьютере. Справа — обычный день: расход денег, остаток лимитов и локальная модель со звёздочкой, то есть выбранная по умолчанию. Обратите внимание, чего здесь нет: панель показывает, сколько агент потратил, но не показывает, к каким файлам он получил доступ. Цифры скорости и памяти приводят сами авторы, независимого замера на снимке нет.'
            : 'On the left is the first launch: three ways to connect a model, by subscription, pay as you go, or on your own computer. On the right is an ordinary day: money spent, limits remaining, and a local model with a star, meaning it is the default. Notice what is missing: the panel shows how much an agent has used, but not which files it was given access to. The speed and memory figures are the authors\' own; the capture contains no independent measurement.'}
        </P>
        <P>
          {ru
            ? 'Ещё одна встроенная вещь — навыки (skills): папки с инструкциями, по которым агент учится менять именно эту систему, например тему оформления или панель. Руководство само называет их экспериментальными и советует начинать с режима планирования, чтобы сначала увидеть, что агент собирается изменить. Совет годится для любой системы: сначала план, потом правки.'
            : 'One more built-in part is skills: folders of instructions that teach an agent to change this particular system, such as its theme or its bar. The manual itself calls them experimental and advises starting in plan mode, so that you first see what the agent intends to change. The advice fits any system: first the plan, then the edits.'}
        </P>
      </Chapter>

      <Chapter title={ru ? 'Глава 3: Локальная модель и что она защищает' : 'Chapter 3: A Local Model and What It Protects'}>
        <P>
          {ru
            ? 'Переводчика можно нанять по телефону, а можно посадить в соседней комнате. Во втором случае разговор не выходит из здания. Но если переводчик сам берёт трубку и звонит наружу, стены уже не помогают. С моделью на своём компьютере всё устроено так же, и здесь легко сделать неверный вывод.'
            : 'You can hire an interpreter over the phone, or seat one in the next room. In the second case the conversation does not leave the building. But if the interpreter picks up a phone and calls out, the walls no longer help. A model on your own computer works the same way, and it is easy to draw the wrong conclusion here.'}
        </P>
        <P>
          {ru ? (
            <>В версии 4.6 (декабрь 2026) Omarchy научился сам ставить <Term id="open-weights" lang={lang}>модели с открытыми весами</Term>. Система смотрит на память компьютера, предлагает подходящие варианты, скачивает выбранный и подключает к нему агента. Руководство предупреждает о цене: загрузка в десятки гигабайт, и большая часть памяти занята, пока модель работает. Как выбирать размер модели под свою машину, разобрано в комнате <Link href={`/${lang}/rooms/local-models-101`} className={LINK_CLS}>о локальных моделях</Link>.</>
          ) : (
            <>In version 4.6 (December 2026) Omarchy learned to install <Term id="open-weights" lang={lang}>open-weight models</Term> by itself. The system looks at the computer&apos;s memory, offers options that fit, downloads the one you pick, and connects an agent to it. The manual warns about the price: a download of tens of gigabytes, and most of the memory in use while the model runs. Choosing a model size for your machine is covered in the room on <Link href={`/${lang}/rooms/local-models-101`} className={LINK_CLS}>local models</Link>.</>
          )}
        </P>
        <P>
          {ru
            ? 'Модель запускается в контейнере. Контейнер — это изолированная среда для процесса: система показывает ему только выделенные файлы и ресурсы, как арендатору показывают только его комнату. По руководству, контейнер с моделью не имеет доступа к сети. Значит, запрос и код, которые вы отправили модели, не уходят к внешнему сервису.'
            : 'The model runs in a container. A container is an isolated environment for a process: the system shows it only the files and resources it was given, the way a tenant is shown only their own room. According to the manual, the container with the model has no network access. So the prompt and the code you send to the model do not go to an outside service.'}
        </P>
        <Terminal
          title="omarchy · bash"
          lines={[
            { cmd: 'omarchy models list', comment: ru ? '# какие модели подходят этой машине' : '# which models fit this machine' },
            { cmd: 'omarchy models use best text', comment: ru ? '# скачать и запустить рекомендованную' : '# download and start the recommended one' },
            { cmd: 'omarchy models status', comment: ru ? '# что сейчас запущено' : '# what is running now' },
          ]}
        />
        <P>
          {ru
            ? 'Теперь важная граница. Модель и агент — разные программы. Модель только отвечает текстом. Агент читает этот текст и выполняет команды на компьютере. Закрыта от сети именно модель, а агент работает снаружи контейнера. Он может открыть веб-страницу, отправить файл или удалить папку, если ему это разрешено. Локальная модель решает вопрос «кто увидит мой запрос», но не вопрос «что агент сделает с моими файлами».'
            : 'Now an important boundary. The model and the agent are different programs. The model only answers with text. The agent reads that text and runs commands on the computer. It is the model that is cut off from the network, while the agent works outside the container. It can open a web page, send a file, or delete a folder if it is allowed to. A local model settles the question "who will see my prompt", but not the question "what will the agent do with my files".'}
        </P>
        <P>
          {ru
            ? 'Удобно держать два вопроса отдельно. Первый — конфиденциальность: куда уходят данные. Второй — полномочия: что программа может изменить. Перенос модели на свой компьютер улучшает первый пункт и никак не меняет второй. Для второго нужны права и изоляция самого агента, о них следующие две главы.'
            : 'It helps to keep two questions apart. The first is confidentiality: where the data goes. The second is authority: what a program can change. Moving the model onto your computer improves the first and does nothing for the second. The second needs rights and isolation for the agent itself, and the next two chapters are about that.'}
        </P>
      </Chapter>

      <Chapter title={ru ? 'Глава 4: Цена удобства' : 'Chapter 4: The Price of Convenience'}>
        <P>
          {ru
            ? 'Дверь, которая открывается сама, удобна, пока к ней подходите только вы. У агента похожая развилка. Если он спрашивает разрешение на каждую команду, вы сидите рядом и нажимаете «да». Если не спрашивает, вы свободны, но ошибку заметите уже после того, как она случилась.'
            : 'A door that opens by itself is convenient as long as you are the only one walking up to it. An agent faces a similar fork. If it asks permission for every command, you sit beside it pressing "yes". If it does not ask, you are free, but you notice a mistake only after it has happened.'}
        </P>
        <P>
          {ru ? (
            <>Omarchy по умолчанию выбирает второе. <Src href={AI_MANUAL_URL}>Руководство</Src> прямо говорит: агенты, открытые горячей клавишей, работают без остановок на вопросы, «так что будьте готовы, что они действительно будут что-то делать». Это видно и в <Src href={LAUNCHER_URL}>скрипте запуска</Src> версии 4.6.3: несколько агентов стартуют с флагом <code>--yolo</code>, то есть с автоматическим одобрением действий. Для Claude Code и Codex авторы в августе 2026 года <Src href={PR_7001_URL}>сменили полный обход проверок</Src> на режимы с автоматической проверкой: человека не спрашивают, но действие оценивает программа.</>
          ) : (
            <>By default Omarchy picks the second. The <Src href={AI_MANUAL_URL}>manual</Src> says it plainly: agents opened with the hotkey run without stopping to ask, &quot;so be ready for them to actually do things&quot;. The <Src href={LAUNCHER_URL}>launch script</Src> of version 4.6.3 shows it too: several agents start with the <code>--yolo</code> flag, meaning actions are approved automatically. For Claude Code and Codex, in August 2026 the authors <Src href={PR_7001_URL}>replaced a full bypass of checks</Src> with automatic-review modes: no human is asked, but a program evaluates the action.</>
          )}
        </P>
        <P>
          {ru ? (
            <>Есть и более сильный переключатель — <code>sudo</code> без пароля. Команда <code>sudo</code> выполняет действие с правами администратора, и обычно система спрашивает перед этим пароль. Omarchy позволяет отключить вопрос на 15 минут, час, день или навсегда. <Src href={SECURITY_MANUAL_URL}>Глава о безопасности</Src> описывает последствия честно: пока режим включён, любая ваша программа может сделать что угодно от имени администратора. Не только агент, а любая. Поэтому срок выбирают по задаче: нужен час — включайте на час.</>
          ) : (
            <>There is a stronger switch as well: <code>sudo</code> without a password. The <code>sudo</code> command runs an action with administrator rights, and normally the system asks for a password first. Omarchy lets you turn that question off for 15 minutes, an hour, a day, or permanently. The <Src href={SECURITY_MANUAL_URL}>security chapter</Src> describes the consequences honestly: while the mode is on, any program of yours can do anything as administrator. Not just the agent, any program. So match the period to the task: if you need an hour, turn it on for an hour.</>
          )}
        </P>
        <P>
          {ru ? (
            <>А если агент всё-таки что-то сломал? Omarchy делает снимок системы при каждом обновлении, и к нему можно вернуться. Но <Src href={SNAPSHOT_MANUAL_URL}>снимок возвращает только системные файлы</Src>. Домашняя папка <code>/home</code> с вашими документами и проектами остаётся как есть. Агент при этом работает именно там: запущенный из домашней папки, он открывается в <code>~/Work</code>. Получается, что самая вероятная ошибка агента снимком не лечится.</>
          ) : (
            <>And what if the agent does break something? Omarchy takes a system snapshot on every update, and you can go back to it. But <Src href={SNAPSHOT_MANUAL_URL}>a snapshot restores only the system files</Src>. The home folder, <code>/home</code>, with your documents and projects, stays as it is. Yet that is exactly where the agent works: launched from the home folder, it opens in <code>~/Work</code>. So the agent&apos;s most likely mistake is one the snapshot does not cure.</>
          )}
        </P>
        <P>
          {ru ? (
            <>Проекты защищают другим способом. Код фиксируйте в git до запуска агента: комната <Link href={`/${lang}/rooms/git-safety-net`} className={LINK_CLS}>о git</Link> показывает, как откатиться. Документы копируйте на другой диск или в облако. Опасную задачу отдавайте агенту в отдельной среде, где нет ваших ключей и личных файлов. Прочитанные нами главы руководства 4.6.3, об ИИ и о безопасности, не описывают изоляцию самого агента от ваших файлов, так что этот шаг остаётся за вами.</>
          ) : (
            <>Projects are protected in another way. Commit code to git before you start the agent: the <Link href={`/${lang}/rooms/git-safety-net`} className={LINK_CLS}>git room</Link> shows how to roll back. Copy documents to another disk or to the cloud. Give a dangerous task to the agent in a separate environment that holds none of your keys or personal files. The two chapters of the 4.6.3 manual we read, on AI and on security, do not describe isolating the agent itself from your files, so that step is yours.</>
          )}
        </P>
      </Chapter>

      <Chapter title={ru ? 'Глава 5: Windows — отдельный пропуск для агента' : 'Chapter 5: Windows — a Separate Pass for the Agent'}>
        <P>
          {ru
            ? 'Вернёмся к мастеру и пропуску. Чтобы выдать пропуск, охрана должна отличать мастера от хозяина. На обычном компьютере система их не различает: файл удалили вы или ваш агент — в обоих случаях это сделала ваша учётная запись. Microsoft начала с того, что разделила эти две личности.'
            : 'Back to the plumber and the pass. To issue a pass, security has to tell the plumber from the owner. On an ordinary computer the system cannot: whether you deleted a file or your agent did, your account did it. Microsoft started by splitting these two identities.'}
        </P>
        <P>
          {ru ? (
            <>На <Src href={MS_SUPPORT_URL}>странице поддержки Windows</Src> описано рабочее пространство агента (agent workspace): агент получает собственную учётную запись и отдельный сеанс Windows. Права у него свои, и действия можно отличить от ваших. Агенту доступны шесть папок, среди них «Документы» и «Загрузки». Функция выключена по умолчанию, включает её только администратор, и сразу для всех пользователей компьютера. Последние датированные правки страницы — декабрь 2025 года, тогда это была предварительная версия. Проверьте страницу, прежде чем опираться на эти детали.</>
          ) : (
            <>A <Src href={MS_SUPPORT_URL}>Windows support page</Src> describes the agent workspace: the agent gets its own user account and a separate Windows session. It has its own rights, and its actions can be told apart from yours. Six folders are open to it, Documents and Downloads among them. The feature is off by default, only an administrator can turn it on, and it turns on for every user of the computer at once. The last dated edits on the page are from December 2025, when this was a preview. Check the page before you rely on these details.</>
          )}
        </P>
        <P>
          {ru ? (
            <>В октябре 2026 года Microsoft объявила о выпуске <Src href={MXC_URL}>Microsoft Execution Containers</Src> (MXC). Это инструмент для разработчиков: вместе с агентом они описывают политику — какие файлы ему можно читать, какие менять, куда можно выходить в сеть. Политика хранится вне агента, и сам он изменить её не может. В этом отличие от просьбы в промпте. Фразу «не трогай папку с документами» модель может забыть или счесть отменённой. Запрет системы срабатывает независимо от того, что решила модель.</>
          ) : (
            <>In October 2026 Microsoft announced the release of <Src href={MXC_URL}>Microsoft Execution Containers</Src> (MXC). This is a tool for developers: along with the agent they describe a policy — which files it may read, which it may change, where it may go on the network. The policy is kept outside the agent, and the agent cannot change it. That is the difference from a request in a prompt. The model may forget the phrase &quot;do not touch the documents folder&quot;, or decide it has been overridden. A ban set by the system works whatever the model decided.</>
          )}
        </P>
        <P>
          {ru
            ? 'Стены бывают разной толщины, и MXC предлагает несколько. Контейнер процесса — лёгкая изоляция, доступная на Windows, macOS и Linux. Контейнер сеанса запускает агента под отдельной учётной записью, со своим рабочим столом и буфером обмена; он есть только в Windows 11. Контейнер WSL даёт среду Linux внутри Windows 11. Микровиртуальная машина (MicroVM) отделяет агента на уровне оборудования; в октябре 2026 года Microsoft помечала её как экспериментальную.'
            : 'Walls come in different thicknesses, and MXC offers several. A process container is light isolation, available on Windows, macOS, and Linux. A session container runs the agent under a separate account with its own desktop and clipboard; it exists only on Windows 11. A WSL container provides a Linux environment inside Windows 11. A micro virtual machine (MicroVM) separates the agent at the hardware level; in October 2026 Microsoft marked it as experimental.'}
        </P>
        <P>
          {ru
            ? 'Чего изоляция не даёт? Она не делает модель устойчивой к обману. Microsoft сама предупреждает: вредный текст в документе может перебить инструкции агента. Изоляция ограничивает последствия: обманутый агент испортит только то, что ему открыто. Если открыты «Документы» и сеть, он может отправить ваши документы наружу, оставаясь в рамках своих прав. Поэтому узкая политика важнее самого факта, что контейнер есть.'
            : 'What does isolation not give you? It does not make the model resistant to deception. Microsoft itself warns that malicious text in a document can override an agent\'s instructions. Isolation limits the consequences: a deceived agent damages only what is open to it. If Documents and the network are both open, it can send your documents out while staying within its rights. So a narrow policy matters more than the mere fact that a container exists.'}
        </P>
      </Chapter>

      <Chapter title={ru ? 'Глава 6: AIOS — система, которая делит саму модель' : 'Chapter 6: AIOS — a System That Shares the Model Itself'}>
        <P>
          {ru
            ? 'В кафе один повар и двадцать заказов. Если все официанты одновременно кричат ему в окно, кухня встаёт. Если заказы висят в очереди и повар берёт их по порядку, работа идёт. Когда на одной видеокарте запущена одна модель, а агентов много, возникает ровно эта картина: модель — повар, запросы агентов — заказы.'
            : 'A café has one cook and twenty orders. If all the waiters shout through the hatch at once, the kitchen stalls. If the orders hang in a queue and the cook takes them in turn, the work flows. When one model runs on one graphics card and there are many agents, you get exactly this picture: the model is the cook, the agents\' requests are the orders.'}
        </P>
        <P>
          {ru ? (
            <>Группа из Ратгерского университета предложила для этого <Src href={AIOS_URL}>AIOS</Src> (первая версия статьи — март 2024 года, публикация на конференции COLM 2025). Авторы берут приёмы обычных операционных систем и применяют их к языковой модели. Главная часть — планировщик (scheduler): он собирает запросы в очередь и решает, чей запрос модель обработает следующим. Долгий запрос можно прервать, сохранить его состояние и продолжить позже. Так агент с короткой задачей не ждёт, пока закончит агент с длинной.</>
          ) : (
            <>A group at Rutgers University proposed <Src href={AIOS_URL}>AIOS</Src> for this (the first version of the paper is from March 2024; it was published at the COLM 2025 conference). The authors take techniques from ordinary operating systems and apply them to a language model. The central part is the scheduler: it gathers requests into a queue and decides whose request the model handles next. A long request can be interrupted, its state saved, and continued later. That way an agent with a short task does not wait for an agent with a long one.</>
          )}
        </P>
        <P>
          {ru
            ? 'Рядом с планировщиком работают другие части. Менеджер контекста сохраняет и восстанавливает состояние прерванного ответа. Менеджер памяти следит за историей диалогов и переносит старое на диск. Менеджер инструментов не даёт двум агентам одновременно занять инструмент, который рассчитан на одного. Менеджер доступа проверяет права агентов и спрашивает человека перед необратимым действием, например удалением.'
            : 'Other parts work alongside the scheduler. The context manager saves and restores the state of an interrupted answer. The memory manager tracks conversation histories and moves old ones to disk. The tool manager keeps two agents from taking a tool meant for one at the same time. The access manager checks agents\' rights and asks a human before an irreversible action such as a deletion.'}
        </P>
        <P>
          {ru
            ? 'Слово «система» в названии не должно вводить в заблуждение: AIOS не заменяет Linux. Она работает поверх обычной ОС и обращается к оборудованию через неё. Авторы сообщают об ускорении до 2,1 раза. Это лучший результат для одного сочетания агента и модели: одна видеокарта, небольшая модель, сотни одновременных агентов. Если у вас один агент и облачная модель, очереди на вашем компьютере нет, и ускорять планировщику нечего.'
            : 'The word "system" in the name should not mislead you: AIOS does not replace Linux. It runs on top of an ordinary OS and reaches the hardware through it. The authors report a speed-up of up to 2.1 times. That is the best result, for one pairing of agent and model: one graphics card, a small model, hundreds of agents at once. If you have one agent and a cloud model, there is no queue on your computer, and the scheduler has nothing to speed up.'}
        </P>
        <P>
          {ru
            ? 'Теперь соберём всё в порядок действий. Прежде чем пустить агента на компьютер, сначала назовите задачу. Затем выпишите файлы и адреса в сети, без которых её не выполнить. После этого закройте всё остальное правами или контейнером. Дальше сохраните то, что агент может испортить: код в git, документы в копию. И только потом запускайте агента, а после работы проверьте, что он изменил. Этот порядок одинаков для Omarchy, Windows и macOS: меняются кнопки, но не вопросы.'
            : 'Now let us turn it all into an order of steps. Before you let an agent onto a computer, first name the task. Then list the files and network addresses it cannot be done without. After that, close off everything else with rights or a container. Next, save what the agent could damage: code in git, documents in a copy. Only then start the agent, and when it has finished, check what it changed. The order is the same for Omarchy, Windows, and macOS: the buttons change, the questions do not.'}
        </P>
      </Chapter>

      <section>
        <div className="bg-card-dark border border-border-card rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-heading">{ru ? 'Источники' : 'Sources'}</h2>
          <ul className="list-disc pl-5 space-y-2 text-neutral-300 leading-relaxed">
            <li><Src href={AI_MANUAL_URL}>Omarchy Manual v4.6.3: AI</Src></li>
            <li><Src href={SECURITY_MANUAL_URL}>Omarchy Manual v4.6.3: Security</Src></li>
            <li><Src href={SNAPSHOT_MANUAL_URL}>Omarchy Manual v4.6.3: System snapshots</Src></li>
            <li><Src href={RELEASE_46_URL}>Omarchy 4.6, {ru ? 'анонс' : 'announcement'} (2026)</Src></li>
            <li><Src href={MS_SUPPORT_URL}>Microsoft Support: Experimental Agentic Features</Src></li>
            <li><Src href={MXC_URL}>Windows Developer Blog: Microsoft Execution Containers (07.10.2026)</Src></li>
            <li><Src href={AIOS_URL}>Mei et al., «AIOS: LLM Agent Operating System», COLM 2025, arXiv:2403.16971</Src></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
