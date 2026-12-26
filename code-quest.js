(function () {
'use strict';

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}

function inlineCode(text) {
  return '<code>' + esc(text) + '</code>';
}

function snippet(text) {
  return '<pre class="snippet">' + esc(text) + '</pre>';
}

const HTML_BLOCK = {
  id: 'html',
  name: 'База HTML',
  short: 'HTML',
  icon: '<>',
  fileName: 'index.html',
  langTag: 'HTML',
  summary: [
    'Строишь структуру страницы с помощью семантических тегов',
    'Используешь заголовки, абзацы, списки, ссылки и кнопки',
    'Создаёшь таблицы, формы и подписанные изображения',
    'Следишь за доступностью: alt, label, aria-атрибуты',
    'Собираешь мини-страницу «Мой кружок»'
  ],
  finalText: 'HTML: семантика, таблицы, формы, изображения, доступность и мини-страница.',
  tasks: [
    {
      title: 'Первый заголовок',
      desc: `HTML — это скелет страницы. Он состоит из элементов, а элементы записывают тегами. Самый главный заголовок страницы создают тегом ${inlineCode('<h1>')}.`,
      goals: [`Добавь заголовок ${inlineCode('<h1>')} с текстом «Моя первая страница»`],
      theory: `<p>Тег — это команда в угловых скобках. У большинства элементов есть открывающий тег, содержимое и закрывающий тег с косой чертой.</p><p>Заголовок ${inlineCode('<h1>')} — самый главный на странице. Обычно он один и рассказывает, о чём страница.</p>${snippet('<h1>Текст заголовка</h1>')}`,
      starter: '<!-- Добавь заголовок h1 -->\n',
      test: async () => {
        const h1 = document.querySelector('h1');
        if (!h1) {
          return { ok: false, message: 'Заголовка пока нет. Добавь элемент <code>&lt;h1&gt;Моя первая страница&lt;/h1&gt;</code>.' };
        }
        const text = __cq.norm(h1.textContent);
        if (text.toLowerCase() !== 'моя первая страница') {
          return { ok: false, message: `Заголовок есть, но текст другой. Сейчас: «${__cq.esc(text || 'пусто')}». Нужно: «Моя первая страница».` };
        }
        return { ok: true, message: 'Готово! Заголовок <code>h1</code> появился на странице.' };
      }
    },
    {
      title: 'Абзац текста',
      desc: `Абзац обычного текста записывают тегом ${inlineCode('<p>')}. Он помогает разбить текст на смысловые части.`,
      goals: [`Добавь абзац ${inlineCode('<p>')} с любым текстом о себе`],
      theory: `<p>${inlineCode('<p>')} — блочный элемент: он начинается с новой строки, а браузер сам добавляет небольшие отступы сверху и снизу.</p><p>Внутри абзаца может быть обычный текст и другие элементы, например ${inlineCode('<strong>')} или ${inlineCode('<a>')}.</p>${snippet('<p>Текст обычного абзаца.</p>')}`,
      starter: '<h1>Моя первая страница</h1>\n<!-- Добавь абзац p -->',
      test: async () => {
        const p = document.querySelector('p');
        if (!p) {
          return { ok: false, message: 'Абзаца пока нет. Добавь элемент <code>&lt;p&gt;...&lt;/p&gt;</code> с текстом.' };
        }
        const text = __cq.norm(p.textContent);
        if (text.length < 3) {
          return { ok: false, message: 'Абзац есть, но он почти пустой. Напиши в нём хотя бы пару слов о себе.' };
        }
        return { ok: true, message: 'Абзац добавлен! Страница стала информативнее.' };
      }
    },
    {
      title: 'Заголовки поменьше',
      desc: `Заголовки бывают разных уровней: ${inlineCode('<h2>')} — раздел, ${inlineCode('<h3>')} — подраздел. Так странице проще читать.`,
      goals: [`Добавь ${inlineCode('<h2>')} с текстом «Мои увлечения»`, `Добавь ${inlineCode('<h3>')} с текстом «Любимое занятие»`],
      theory: `<p>Всего есть шесть уровней заголовков: от ${inlineCode('<h1>')} до ${inlineCode('<h6>')}. Чем меньше номер, тем важнее заголовок.</p><p>Заголовки строят иерархию: ${inlineCode('<h1>')} — тема страницы, ${inlineCode('<h2>')} — крупный раздел, ${inlineCode('<h3>')} — подраздел внутри него.</p>${snippet('<h2>Название раздела</h2>\n<h3>Название подраздела</h3>')}`,
      starter: '<h1>Моя первая страница</h1>\n<!-- Добавь h2 и h3 -->',
      test: async () => {
        const issues = [];
        const h2 = document.querySelector('h2');
        const h3 = document.querySelector('h3');
        if (!h2) {
          issues.push('Не хватает заголовка <code>&lt;h2&gt;Мои увлечения&lt;/h2&gt;</code>.');
        } else if (__cq.norm(h2.textContent).toLowerCase() !== 'мои увлечения') {
          issues.push(`У <code>h2</code> другой текст: «${__cq.esc(__cq.norm(h2.textContent) || 'пусто')}». Нужно «Мои увлечения».`);
        }
        if (!h3) {
          issues.push('Не хватает заголовка <code>&lt;h3&gt;Любимое занятие&lt;/h3&gt;</code>.');
        } else if (__cq.norm(h3.textContent).toLowerCase() !== 'любимое занятие') {
          issues.push(`У <code>h3</code> другой текст: «${__cq.esc(__cq.norm(h3.textContent) || 'пусто')}». Нужно «Любимое занятие».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Отлично! Иерархия заголовков выстроена.' };
      }
    },
    {
      title: 'Маркированный список',
      desc: `Список с точками создают с помощью тега ${inlineCode('<ul>')}. Каждый пункт внутри — тег ${inlineCode('<li>')}.`,
      goals: [`Создай маркированный список ${inlineCode('<ul>')} из трёх любимых предметов или занятий`],
      theory: `<p>${inlineCode('<ul>')} — контейнер маркированного списка, а ${inlineCode('<li>')} — один пункт списка (list item). Маркеры браузер рисует сам.</p><p>Внутри ${inlineCode('<ul>')} могут быть только пункты ${inlineCode('<li>')}, но внутрь каждого пункта можно вкладывать текст и другие теги.</p>${snippet('<ul>\n  <li>Первый пункт</li>\n  <li>Второй пункт</li>\n</ul>')}`,
      starter: '<h1>Что я люблю</h1>\n<!-- Создай список ul с тремя пунктами li -->',
      test: async () => {
        const ul = document.querySelector('ul');
        if (!ul) {
          return { ok: false, message: 'Маркированного списка пока нет. Создай <code>&lt;ul&gt;</code> с тремя пунктами <code>&lt;li&gt;</code>.' };
        }
        const items = Array.from(ul.querySelectorAll('li')).filter((li) => __cq.norm(li.textContent));
        if (items.length < 3) {
          const word = items.length === 1 ? 'пункт' : (items.length >= 2 && items.length <= 4 ? 'пункта' : 'пунктов');
          return { ok: false, message: `В списке пока ${items.length} ${word}. Нужно минимум три непустых пункта <code>&lt;li&gt;</code>.` };
        }
        return { ok: true, message: 'Список готов! В нём три пункта.' };
      }
    },
    {
      title: 'Нумерованный список',
      desc: `Список с числами создают с помощью тега ${inlineCode('<ol>')}. Пункты внутри — всё те же ${inlineCode('<li>')}.`,
      goals: [`Создай нумерованный список ${inlineCode('<ol>')} из трёх шагов`],
      theory: `<p>${inlineCode('<ol>')} — упорядоченный список (ordered list). Браузер сам нумерует пункты по порядку.</p><p>Внутри ${inlineCode('<ol>')} так же используются ${inlineCode('<li>')}. Выбирай ${inlineCode('<ol>')}, когда важен порядок: план, инструкция, шаги рецепта.</p>${snippet('<ol>\n  <li>Первый шаг</li>\n  <li>Второй шаг</li>\n</ol>')}`,
      starter: '<h1>План на день</h1>\n<!-- Создай нумерованный список ol из трёх шагов -->',
      test: async () => {
        const ol = document.querySelector('ol');
        if (!ol) {
          return { ok: false, message: 'Нумерованного списка пока нет. Создай <code>&lt;ol&gt;</code> с тремя пунктами <code>&lt;li&gt;</code>.' };
        }
        const items = Array.from(ol.querySelectorAll('li')).filter((li) => __cq.norm(li.textContent));
        if (items.length < 3) {
          const word = items.length === 1 ? 'пункт' : (items.length >= 2 && items.length <= 4 ? 'пункта' : 'пунктов');
          return { ok: false, message: `В списке пока ${items.length} ${word}. Нужно минимум три непустых пункта <code>&lt;li&gt;</code>.` };
        }
        return { ok: true, message: 'Нумерованный список готов!' };
      }
    },
    {
      title: 'Ссылка на сайт',
      desc: `Ссылка создаётся тегом ${inlineCode('<a>')}. Адрес сайта указывают в атрибуте ${inlineCode('href')}, а текст ссылки — между тегами.`,
      goals: [`Добавь ссылку на любимый сайт: ${inlineCode('<a href="https://...">Название сайта</a>')}`],
      theory: `<p>Тег ${inlineCode('<a>')} (anchor) превращает текст в ссылку. Атрибут ${inlineCode('href')} хранит адрес, куда ведёт ссылка.</p><p>Адрес лучше указывать полностью, вместе с ${inlineCode('https://')}. Текст между открывающим и закрывающим тегом — то, что увидит и нажмёт пользователь.</p>${snippet('<a href="https://example.org">Текст ссылки</a>')}`,
      starter: '<h1>Полезные ссылки</h1>\n<!-- Добавь ссылку на любимый сайт -->',
      test: async () => {
        const link = document.querySelector('a');
        if (!link) {
          return { ok: false, message: 'Ссылки пока нет. Добавь элемент <code>&lt;a href="https://..."&gt;Название сайта&lt;/a&gt;</code>.' };
        }
        const href = String(link.getAttribute('href') || '').trim();
        const text = __cq.norm(link.textContent);
        const issues = [];
        if (!/^https?:\/\//i.test(href)) {
          issues.push('У ссылки нет полного адреса в <code>href</code>. Адрес должен начинаться с <code>https://</code>.');
        }
        if (!text) {
          issues.push('Внутри ссылки нет текста. Напиши, куда она ведёт, например «Сайт с примерами».');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Ссылка готова! У неё есть адрес и текст.' };
      }
    },
    {
      title: 'Выделение текста',
      desc: `Тег ${inlineCode('<strong>')} делает текст важным и жирным, а ${inlineCode('<em>')} — интонационно выделенным и курсивным.`,
      goals: [`Оберни слово «программировать» в ${inlineCode('<strong>')}`, `Оберни слово «рисовать» в ${inlineCode('<em>')}`],
      theory: `<p>${inlineCode('<strong>')} означает «важно»: браузер по умолчанию показывает такой текст жирным. ${inlineCode('<em>')} означает «смысловое ударение»: браузер показывает его курсивом.</p><p>Важно не просто сделать текст жирным, а обернуть в теги само слово внутри абзаца.</p>${snippet('<p>Я люблю <strong>читать</strong> и <em>гулять</em>.</p>')}`,
      starter: '<h1>Обо мне</h1>\n<p>Я люблю программировать и рисовать.</p>',
      test: async () => {
        const p = document.querySelector('p');
        if (!p) {
          return { ok: false, message: 'Абзац с текстом не найден. Верни абзац <code>&lt;p&gt;...&lt;/p&gt;</code> из заготовки.' };
        }
        const issues = [];
        const strong = p.querySelector('strong');
        const em = p.querySelector('em');
        if (!strong) {
          issues.push('Слово «программировать» пока не обёрнуто в <code>&lt;strong&gt;</code>.');
        } else if (!__cq.norm(strong.textContent).toLowerCase().includes('программировать')) {
          issues.push('В <code>&lt;strong&gt;</code> должно быть слово «программировать».');
        }
        if (!em) {
          issues.push('Слово «рисовать» пока не обёрнуто в <code>&lt;em&gt;</code>.');
        } else if (!__cq.norm(em.textContent).toLowerCase().includes('рисовать')) {
          issues.push('В <code>&lt;em&gt;</code> должно быть слово «рисовать».');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Здорово! Теперь важные слова выделены разметкой.' };
      }
    },
    {
      title: 'Кнопка',
      desc: `Кнопку создаёт тег ${inlineCode('<button>')}. Пока кнопка просто есть на странице — оживлять её мы будем в блоке JavaScript.`,
      goals: [`Добавь кнопку ${inlineCode('<button>')} с текстом «Нажми на меня»`],
      theory: `<p>${inlineCode('<button>')} — интерактивный элемент. Пользователь может нажать на него мышью, пальцем или клавиатурой.</p><p>Это не ссылка: кнопка сама по себе никуда не ведёт. Её поведение задаёт JavaScript, который ты подключишь в следующем блоке.</p>${snippet('<button type="button">Текст кнопки</button>')}`,
      starter: '<h1>Кнопка</h1>\n<!-- Добавь кнопку button -->',
      test: async () => {
        const button = document.querySelector('button');
        if (!button) {
          return { ok: false, message: 'Кнопки пока нет. Добавь <code>&lt;button&gt;Нажми на меня&lt;/button&gt;</code>.' };
        }
        const text = __cq.norm(button.textContent).toLowerCase();
        if (text !== 'нажми на меня') {
          return { ok: false, message: `Текст кнопки другой: «${__cq.esc(__cq.norm(button.textContent) || 'пусто')}». Нужно: «Нажми на меня».` };
        }
        return { ok: true, message: 'Кнопка на месте! В блоке JavaScript мы научим её реагировать на клик.' };
      }
    },
    {
      title: 'Атрибуты id и class',
      desc: `Атрибуты добавляют элементу дополнительные свойства. ${inlineCode('id')} — уникальное имя элемента, ${inlineCode('class')} — имя группы для стилей и скриптов.`,
      goals: [`Добавь заголовку ${inlineCode('<h1>')} атрибут ${inlineCode('id="profile-title"')}`, `Добавь абзацу ${inlineCode('<p>')} атрибут ${inlineCode('class="note"')}`],
      theory: `<p>Атрибут записывают внутри открывающего тега парой «имя=значение», значение — в кавычках.</p><p>${inlineCode('id')} должен быть уникальным на странице, а один и тот же ${inlineCode('class')} можно назначать многим элементам. По этим именам элементы находят CSS и JavaScript.</p>${snippet('<h1 id="main-title">Заголовок</h1>\n<p class="text">Абзац</p>')}`,
      starter: '<h1>Мой профиль</h1>\n<p>Я учусь в 7 классе и люблю программирование.</p>',
      extraCss: '#profile-title { color: #ffd166; }\n.note { color: #b8f3dd; }',
      test: async () => {
        const h1 = document.querySelector('h1');
        const p = document.querySelector('p');
        const issues = [];
        if (!h1) {
          issues.push('Заголовок <code>h1</code> не найден.');
        } else if (h1.id !== 'profile-title') {
          issues.push('У заголовка пока нет атрибута <code>id="profile-title"</code>.');
        }
        if (!p) {
          issues.push('Абзац <code>p</code> не найден.');
        } else if (!p.classList.contains('note')) {
          issues.push('У абзаца пока нет атрибута <code>class="note"</code>.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Отлично! Теперь к этим элементам можно обращаться из CSS и JavaScript по имени.' };
      }
    },
    {
      title: 'Мини-страница «Мои любимые книги»',
      desc: 'Собери небольшую страницу из уже знакомых элементов. В ней должны быть заголовок, абзац, маркированный список книг и ссылка на сайт с книгами.',
      goals: [
        'Заголовок <code>h1</code> с названием страницы',
        'Абзац <code>p</code> с парой слов о книгах',
        'Маркированный список <code>ul</code> минимум из двух книг',
        'Ссылка <code>a</code> с адресом <code>https://...</code> и текстом'
      ],
      theory: `<p>Страница собирается из элементов, как конструктор. Сначала ставят главный заголовок, затем поясняющий абзац, списки и ссылки.</p><p>Проверь, что каждый тег закрыт, список находится внутри ${inlineCode('<ul>')}, а у ссылки есть ${inlineCode('href')}.</p>${snippet('<h1>Название страницы</h1>\n<p>Описание страницы.</p>\n<ul>\n  <li>Первый пункт</li>\n</ul>\n<a href="https://example.org">Текст ссылки</a>')}`,
      starter: '<!-- Собери мини-страницу:\nзаголовок h1, абзац p, список ul из двух книг и ссылку a -->\n',
      test: async () => {
        const issues = [];
        const h1 = document.querySelector('h1');
        const p = document.querySelector('p');
        const ul = document.querySelector('ul');
        const link = document.querySelector('a');
        if (!h1 || !__cq.norm(h1.textContent)) {
          issues.push('Добавь непустой заголовок <code>&lt;h1&gt;</code>.');
        }
        if (!p || __cq.norm(p.textContent).length < 3) {
          issues.push('Добавь абзац <code>&lt;p&gt;</code> хотя бы с парой слов.');
        }
        if (!ul) {
          issues.push('Добавь маркированный список <code>&lt;ul&gt;</code>.');
        } else {
          const items = Array.from(ul.querySelectorAll('li')).filter((li) => __cq.norm(li.textContent));
          if (items.length < 2) {
            issues.push('В списке <code>ul</code> нужно минимум два непустых пункта <code>li</code>.');
          }
        }
        if (!link) {
          issues.push('Добавь ссылку <code>&lt;a href="https://..."&gt;...&lt;/a&gt;</code>.');
        } else {
          const href = String(link.getAttribute('href') || '').trim();
          if (!/^https?:\/\//i.test(href)) issues.push('У ссылки должен быть полный адрес, начинающийся с <code>https://</code>.');
          if (!__cq.norm(link.textContent)) issues.push('У ссылки должен быть видимый текст.');
        }
        if (issues.length) return { ok: false, message: '<b>Страница ещё не готова:</b><br>' + issues.join('<br>') };
        return { ok: true, message: 'Готово! Мини-страница собрана: заголовок, абзац, список и ссылка на месте.' };
      }
    }
  ]
};

const JS_BLOCK = {
  id: 'js',
  name: 'База JS',
  short: 'JS',
  icon: '{ }',
  fileName: 'script.js',
  langTag: 'JS',
  summary: [
    'Меняешь текст, стили и значения полей через JavaScript',
    'Используешь условия, функции и массивы объектов',
    'Обрабатываешь клики, ввод и несколько элементов сразу',
    'Создаёшь и удаляешь DOM-элементы',
    'Собираешь мини-проект «Космическая викторина»'
  ],
  finalText: 'JS: DOM, события, массивы, функции, создание элементов и мини-проекты.',
  tasks: [
    {
      title: 'Меняем текст',
      desc: `JavaScript может менять содержимое страницы. Сначала находят элемент по ${inlineCode('id')} с помощью ${inlineCode("document.getElementById('hello')")}, а потом меняют его свойство ${inlineCode('textContent')}.`,
      goals: [`Замени текст у элемента с ${inlineCode('id="hello"')} на «Привет, JavaScript!»`],
      theory: `<p>Браузер строит из HTML дерево элементов — DOM. JavaScript обращается к этому дереву и может менять текст, стили и атрибуты.</p><p>Метод ${inlineCode("document.getElementById('message')")} находит элемент по его ${inlineCode('id')}, а свойство ${inlineCode('textContent')} читает или заменяет текст внутри элемента.</p><p>В этом блоке твой код уже подключён как ${inlineCode('<script>')} в конце страницы, поэтому элементы уже существуют.</p>${snippet("const message = document.getElementById('message');\nmessage.textContent = 'Новый текст';")}`,
      starter: "const title = document.getElementById('hello');\n// Задай title.textContent нужный текст\n",
      html: '<h1 id="hello">Привет!</h1>\n<p>JavaScript может менять текст на странице.</p>',
      test: async () => {
        const hello = document.getElementById('hello');
        if (!hello) {
          return { ok: false, message: 'Элемент с <code>id="hello"</code> не найден. Верни разметку из заготовки.' };
        }
        const text = __cq.norm(hello.textContent);
        if (text.toLowerCase() !== 'привет, javascript!') {
          return { ok: false, message: `Сейчас в заголовке: «${__cq.esc(text || 'пусто')}». Нужно: «Привет, JavaScript!».` };
        }
        return { ok: true, message: 'Готово! JavaScript изменил текст на странице.' };
      }
    },
    {
      title: 'Переменная',
      desc: `Переменная — это имя, под которым хранится значение. Создают её словами ${inlineCode('let')} или ${inlineCode('const')}. Подставь значение переменной в строку с помощью ${inlineCode('+')}.`,
      goals: ['Создай переменную <code>name</code> с любым именем и выведи в <code>#out</code> фразу «Привет, {name}!»'],
      theory: `<p>${inlineCode('const')} создаёт переменную, значение которой не будет меняться, а ${inlineCode('let')} — переменную, которую можно менять.</p><p>Текст (строку) записывают в кавычках. Знак ${inlineCode('+')} склеивает строки: ${inlineCode("'Я люблю ' + fruit")}.</p>${snippet("const fruit = 'яблоко';\nconst phrase = 'Я люблю ' + fruit;")}`,
      starter: "const out = document.getElementById('out');\n// Создай переменную name и выведи приветствие\n",
      html: '<h1>Знакомство</h1>\n<p id="out">Здесь появится приветствие</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        const text = __cq.norm(out.textContent);
        const issues = [];
        if (!/^привет,\s*.+!$/i.test(text)) {
          issues.push(`Нужно вывести фразу вида «Привет, Алиса!». Сейчас: «${__cq.esc(text || 'пусто')}».`);
        }
        if (!/\b(?:let|const|var)\s+name\b/.test(window.__cqSource || '')) {
          issues.push('Создай переменную <code>name</code> через <code>let</code> или <code>const</code> и используй её в приветствии.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Отлично! Ты создал переменную name и подставил её в строку.' };
      }
    },
    {
      title: 'Числа и сумма',
      desc: `Числа можно хранить в переменных и складывать с помощью оператора ${inlineCode('+')}. Результат вычисления тоже можно вывести на страницу.`,
      goals: ['Создай переменные <code>a</code> и <code>b</code> со значениями 7 и 5 и выведи в <code>#out</code> их сумму'],
      theory: `<p>Числа записывают без кавычек: ${inlineCode('1')}, ${inlineCode('-2')}, ${inlineCode('3.14')}. В кавычках это уже строка, и ${inlineCode('+')} будет склеивать её, а не складывать.</p><p>Когда число попадает в ${inlineCode('textContent')}, браузер сам превращает его в текст для показа на странице.</p>${snippet("const first = 3;\nconst second = 4;\nresult.textContent = first + second;")}`,
      starter: "const out = document.getElementById('out');\n// Создай переменные a и b\n// Выведи в out их сумму\n",
      html: '<h1>Считаем</h1>\n<p id="out">Здесь появится результат</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; font-size: 22px; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        const text = __cq.norm(out.textContent);
        const src = window.__cqSource || '';
        const issues = [];
        if (text !== '12') {
          issues.push(`В <code>#out</code> должно быть число 12. Сейчас: «${__cq.esc(text || 'пусто')}».`);
        }
        if (!(/\b7\b/.test(src) && /\b5\b/.test(src) && src.includes('+'))) {
          issues.push('Нужно сложить 7 и 5 с помощью оператора <code>+</code>, а не писать готовое число.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Верно! 7 + 5 = 12.' };
      }
    },
    {
      title: 'Первый клик',
      desc: `Событие ${inlineCode('click')} происходит, когда пользователь нажимает на кнопку. Обработчик события — это функция, которая запускается в ответ на клик.`,
      goals: ['Сделай так, чтобы по клику текст кнопки менялся на «Готово! ✨»'],
      theory: `<p>Событие — это действие пользователя: клик, нажатие клавиши, ввод текста. Обработчик события — функция, которую нужно заранее подключить.</p><p>Один из способов — свойство ${inlineCode('onclick')}. Ты присваиваешь ему функцию, и браузер вызовет её позже, когда пользователь кликнет.</p>${snippet("button.onclick = function () {\n  button.textContent = 'Новый текст';\n};")}`,
      starter: "const magic = document.getElementById('magic');\n// Добавь обработчик клика, который изменит текст кнопки\n",
      html: '<h1>Первая кнопка</h1>\n<button id="magic" type="button">Нажми на меня</button>',
      test: async () => {
        const magic = document.getElementById('magic');
        if (!magic) return { ok: false, message: 'Кнопка <code>#magic</code> не найдена. Верни разметку из заготовки.' };
        const before = __cq.norm(magic.textContent);
        magic.click();
        await __cq.wait(40);
        const after = __cq.norm(magic.textContent);
        if (after === before) {
          return { ok: false, message: 'Текст кнопки не изменился после клика. Проверь, что обработчик подключён к кнопке.' };
        }
        if (!after.toLowerCase().includes('готово')) {
          return { ok: false, message: `Текст изменился на «${__cq.esc(after)}», но нужно «Готово! ✨».` };
        }
        return { ok: true, message: 'Кнопка ожила! Обработчик сработал по клику.' };
      }
    },
    {
      title: 'Цвет по клику',
      desc: `JavaScript может менять не только текст, но и стиль. Например, свойство ${inlineCode('style.background')} задаёт цвет фона элемента.`,
      goals: [`Сделай так, чтобы по клику фон кнопки стал зелёным: ${inlineCode('#34d399')}`],
      theory: `<p>У каждого элемента есть объект ${inlineCode('style')}. Через него можно менять CSS-свойства прямо из JavaScript.</p><p>Свойства записывают в camelCase: ${inlineCode('background')}, ${inlineCode('backgroundColor')}, ${inlineCode('fontSize')}. Цвет удобно задавать в формате ${inlineCode('#RRGGBB')}.</p>${snippet("element.onclick = function () {\n  element.style.background = 'tomato';\n};")}`,
      starter: "const paint = document.getElementById('paint');\n// По клику задай paint.style.background = '#34d399'\n",
      html: '<h1>Цветная кнопка</h1>\n<button id="paint" type="button">Покрась меня</button>',
      test: async () => {
        const paint = document.getElementById('paint');
        if (!paint) return { ok: false, message: 'Кнопка <code>#paint</code> не найдена. Верни разметку из заготовки.' };
        const before = getComputedStyle(paint).backgroundColor;
        if (__cq.rgb(before, 52, 211, 153)) {
          return { ok: false, message: 'Фон кнопки уже зелёный до клика. Нужно менять его именно по событию click.' };
        }
        paint.click();
        await __cq.wait(40);
        const after = getComputedStyle(paint).backgroundColor;
        if (!__cq.rgb(after, 52, 211, 153)) {
          return { ok: false, message: 'После клика фон кнопки должен стать зелёным <code>#34d399</code>.' };
        }
        return { ok: true, message: 'Готово! По клику кнопка стала зелёной.' };
      }
    },
    {
      title: 'Счётчик нажатий',
      desc: 'Переменные помогают хранить состояние. Например, счётчик нажатий. При каждом клике увеличивай число на 1 и выводи его на страницу.',
      goals: ['Сделай так, чтобы каждый клик увеличивал число в <code>#count</code> на 1'],
      theory: `<p>Чтобы значение менялось, переменную объявляют через ${inlineCode('let')}. Запись ${inlineCode('clicks = clicks + 1')} берёт старое значение, прибавляет 1 и сохраняет результат обратно.</p><p>Обработчик вызывается при каждом клике заново, поэтому значение растёт.</p>${snippet("let clicks = 0;\nclicks = clicks + 1;")}`,
      starter: "let count = 0;\nconst out = document.getElementById('count');\nconst plus = document.getElementById('plus');\n// По клику увеличивай count и выводи его в out\n",
      html: '<h1>Счётчик</h1>\n<p class="counter-line">Нажатий: <span id="count">0</span></p>\n<button id="plus" type="button">+1</button>',
      extraCss: '.counter-line { font-size: 20px; }\n#count { color: #ffd166; font-weight: 800; font-size: 24px; }',
      test: async () => {
        const out = document.getElementById('count');
        const plus = document.getElementById('plus');
        if (!out || !plus) {
          return { ok: false, message: 'Элементы <code>#count</code> или <code>#plus</code> не найдены. Верни разметку из заготовки.' };
        }
        for (let click = 1; click <= 3; click += 1) {
          plus.click();
          await __cq.wait(25);
          const text = __cq.norm(out.textContent);
          if (text !== String(click)) {
            return { ok: false, message: `После ${click}-го клика в <code>#count</code> должно быть ${click}, а сейчас «${__cq.esc(text || 'пусто')}».` };
          }
        }
        return { ok: true, message: 'Счётчик работает: три клика — и на странице число 3.' };
      }
    },
    {
      title: 'Условие if / else',
      desc: `Условие ${inlineCode('if')} выполняет один код, если выражение истинно, и другой код после ${inlineCode('else')} — если ложно.`,
      goals: ['По клику на кнопку проверь число из поля <code>#age</code>: если меньше 18 — выведи «Доступ запрещён», иначе — «Добро пожаловать»'],
      theory: `<p>Сравнения возвращают истину или ложь: ${inlineCode('score >= 60')}, ${inlineCode('score === 100')}.</p><p>Свойство ${inlineCode('.value')} у поля ввода возвращает строку. Чтобы сравнивать как число, используют ${inlineCode('Number(input.value)')} или ${inlineCode('parseInt(input.value)')}.</p><p>Код после ${inlineCode('if (условие)')} выполняется, когда условие истинно; код после ${inlineCode('else')} — когда ложно.</p>${snippet("if (score >= 60) {\n  result.textContent = 'Сдано';\n} else {\n  result.textContent = 'Не сдано';\n}")}`,
      starter: "const age = document.getElementById('age');\nconst result = document.getElementById('result');\nconst check = document.getElementById('check');\n// По клику проверь age.value и выведи результат в result\n",
      html: '<h1>Проверка возраста</h1>\n<label for="age">Сколько тебе лет?</label>\n<input id="age" type="number" min="0" placeholder="Введи число">\n<button id="check" type="button">Проверить</button>\n<p id="result">Здесь появится результат</p>',
      extraCss: '#result { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const age = document.getElementById('age');
        const result = document.getElementById('result');
        const check = document.getElementById('check');
        if (!age || !result || !check) {
          return { ok: false, message: 'Поля или кнопка не найдены. Верни разметку из заготовки.' };
        }
        const issues = [];
        age.value = '12';
        check.click();
        await __cq.wait(40);
        let text = __cq.norm(result.textContent).toLowerCase().replace(/ё/g, 'е');
        if (!text.includes('доступ запрещен')) {
          issues.push(`Для 12 лет ожидается «Доступ запрещён», а сейчас: «${__cq.esc(__cq.norm(result.textContent) || 'пусто')}».`);
        }
        age.value = '25';
        check.click();
        await __cq.wait(40);
        text = __cq.norm(result.textContent).toLowerCase().replace(/ё/g, 'е');
        if (!text.includes('добро пожаловать')) {
          issues.push(`Для 25 лет ожидается «Добро пожаловать», а сейчас: «${__cq.esc(__cq.norm(result.textContent) || 'пусто')}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Условие работает: 12 лет — доступ запрещён, 25 лет — добро пожаловать.' };
      }
    },
    {
      title: 'Функция',
      desc: `Функция — это блок кода, который можно вызывать по имени. Она может принимать аргументы и возвращать результат с помощью ${inlineCode('return')}.`,
      goals: ['Создай функцию <code>double(number)</code>, которая возвращает число, умноженное на 2', 'Выведи в <code>#out</code> результат <code>double(21)</code>'],
      theory: `<p>Функцию объявляют словом ${inlineCode('function')}, затем пишут имя, параметры в круглых скобках и тело в фигурных.</p><p>${inlineCode('return')} возвращает результат наружу и сразу завершает функцию. Вызов ${inlineCode('triple(7)')} заменяется на то, что функция вернула.</p><p>Функцию можно вызывать много раз с разными аргументами: ${inlineCode('triple(5)')}, ${inlineCode('triple(7)')}.</p>${snippet("function triple(number) {\n  return number * 3;\n}\n\nresult.textContent = triple(7);")}`,
      starter: "const out = document.getElementById('out');\n// Создай функцию double\n// Выведи в out результат double(21)\n",
      html: '<h1>Удвоитель</h1>\n<p>Функция должна возвращать число, умноженное на 2.</p>\n<p id="out">Здесь появится результат</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        if (typeof double !== 'function') {
          return { ok: false, message: 'Функция с именем <code>double</code> не найдена. Создай её через <code>function double(number) { ... }</code>.' };
        }
        const issues = [];
        try {
          const checks = [
            { arg: 5, expected: 10 },
            { arg: 0, expected: 0 },
            { arg: -3, expected: -6 }
          ];
          checks.forEach((item) => {
            const actual = double(item.arg);
            if (actual !== item.expected) {
              issues.push(`<code>double(${item.arg})</code> вернула ${__cq.esc(String(actual))}, а должна вернуть ${item.expected}.`);
            }
          });
        } catch (error) {
          issues.push('Вызов функции <code>double</code> завершился ошибкой: <code>' + __cq.esc(error && error.message ? error.message : String(error)) + '</code>.');
        }
        const outText = __cq.norm(out.textContent);
        if (outText !== '42') {
          issues.push(`В <code>#out</code> должен появиться результат <code>double(21)</code>, то есть 42. Сейчас: «${__cq.esc(outText || 'пусто')}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Функция double работает: double(5) = 10, а в #out вывелось 42.' };
      }
    },
    {
      title: 'addEventListener',
      desc: `Событие можно обработать современным способом — методом ${inlineCode('addEventListener')}. Он принимает название события ${inlineCode("'click'")} и функцию, которая выполнится при клике.`,
      goals: ['Подключи обработчик через <code>addEventListener</code>, чтобы по клику в <code>#out</code> появилось «Привет, мир!»'],
      theory: `<p>Метод ${inlineCode("addEventListener('click', функция)")} подключает обработчик к элементу. Первый аргумент — название события, второй — функция-обработчик.</p><p>В отличие от свойства ${inlineCode('onclick')}, так можно подключить несколько обработчиков к одному событию. Это современный и более гибкий способ.</p>${snippet("button.addEventListener('click', function () {\n  output.textContent = 'Клик!';\n});")}`,
      starter: "const btn = document.getElementById('hello');\nconst out = document.getElementById('out');\n// Подключи обработчик через btn.addEventListener('click', ...)\n",
      html: '<h1>Слушаем событие</h1>\n<p id="out">Нажми на кнопку…</p>\n<button id="hello" type="button">Поздороваться</button>',
      extraCss: '#out { color: #ffd166; font-weight: 700; }',
      test: async () => {
        const btn = document.getElementById('hello');
        const out = document.getElementById('out');
        if (!btn || !out) {
          return { ok: false, message: 'Кнопка или элемент <code>#out</code> не найдены. Верни разметку из заготовки.' };
        }
        const issues = [];
        if (!/addEventListener\s*\(/.test(window.__cqSource || '')) {
          issues.push('Нужно подключить обработчик именно через <code>addEventListener</code>.');
        }
        const before = __cq.norm(out.textContent);
        btn.click();
        await __cq.wait(40);
        const after = __cq.norm(out.textContent);
        if (after === before) {
          issues.push('После клика текст в <code>#out</code> не изменился. Подключи обработчик к кнопке.');
        } else if (!after.toLowerCase().includes('привет, мир')) {
          issues.push(`После клика должно появиться «Привет, мир!». Сейчас: «${__cq.esc(after)}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'addEventListener подключён, и по клику появляется приветствие.' };
      }
    },
    {
      title: 'Мини-проект: лампочка',
      desc: 'Собери всё вместе: переменную-флаг, условие и событие. Пусть кнопка включает и выключает лампочку.',
      goals: ['По клику переключай лампу: выключена — <code>#2a3160</code>, включена — <code>#ffd166</code>'],
      theory: `<p>Флаг — это переменная-переключатель со значениями ${inlineCode('true')} и ${inlineCode('false')}. Восклицательный знак ${inlineCode('!')} меняет значение на противоположное: ${inlineCode('isActive = !isActive')}.</p><p>После переключения флага условие решает, что сделать: включённое состояние — одно действие, выключенное — другое. Можно менять ${inlineCode('element.style.background')} или переключать класс через ${inlineCode('classList.toggle')}.</p>${snippet("let isActive = false;\nbutton.addEventListener('click', function () {\n  isActive = !isActive;\n  if (isActive) {\n    // включённое состояние\n  } else {\n    // выключенное состояние\n  }\n});")}`,
      starter: "let isOn = false;\nconst lamp = document.getElementById('lamp');\nconst switchBtn = document.getElementById('switch');\n// По клику переключай isOn и меняй цвет лампы\n",
      html: '<h1>Лампочка</h1>\n<div class="lamp-wrap"><div id="lamp" class="lamp"></div></div>\n<button id="switch" type="button">Переключить свет</button>',
      test: async () => {
        const lamp = document.getElementById('lamp');
        const switchBtn = document.getElementById('switch');
        if (!lamp || !switchBtn) {
          return { ok: false, message: 'Лампа или кнопка не найдены. Верни разметку из заготовки.' };
        }
        const issues = [];
        const initial = getComputedStyle(lamp).backgroundColor;
        if (!__cq.rgb(initial, 42, 49, 96)) {
          issues.push('Сначала лампа должна быть выключена: фон <code>#2a3160</code>.');
        }
        switchBtn.click();
        await __cq.wait(300);
        const on = getComputedStyle(lamp).backgroundColor;
        if (!__cq.rgb(on, 255, 209, 102)) {
          issues.push('После первого клика лампа не зажглась. Нужен фон <code>#ffd166</code>.');
        }
        switchBtn.click();
        await __cq.wait(300);
        const off = getComputedStyle(lamp).backgroundColor;
        if (!__cq.rgb(off, 42, 49, 96)) {
          issues.push('После второго клика лампа не выключилась. Нужен фон <code>#2a3160</code>.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Лампочка работает: первый клик зажигает свет, второй — выключает.' };
      }
    }
  ]
};

const CSS_BLOCK = {
  id: 'css',
  name: 'База CSS',
  short: 'CSS',
  icon: '#',
  fileName: 'style.css',
  langTag: 'CSS',
  summary: [
    'Выбираешь элементы селекторами и задаёшь им свойства',
    'Используешь псевдоклассы, transition и CSS-переменные',
    'Строишь Flexbox, Grid, sticky-элементы и адаптивные сетки',
    'Оформляешь градиенты, тени и hover-эффекты',
    'Собираешь карточку профиля как мини-проект'
  ],
  finalText: 'CSS: селекторы, псевдоклассы, transition, переменные, Grid, позиционирование и адаптивность.',
  tasks: [
    {
      title: 'Цвет текста',
      desc: `CSS отвечает за внешний вид страницы. Правило состоит из селектора и свойств в фигурных скобках. Селектор ${inlineCode('h1')} выбирает заголовки, а свойство ${inlineCode('color')} задаёт цвет текста.`,
      goals: [`Покрась заголовок ${inlineCode('h1')} в жёлтый цвет ${inlineCode('#ffd166')}`],
      theory: `<p>CSS-правило выглядит так: ${inlineCode('селектор { свойство: значение; }')}. Селектор говорит, к каким элементам применить стиль, а свойство — что именно изменить.</p><p>Например, селектор ${inlineCode('h2')} выбирает все заголовки h2. Цвета записывают по-разному: ${inlineCode('#ff9f1c')}, ${inlineCode('rgb(255, 159, 28)')} или названием. В фигурных скобках свойство отделяют от значения двоеточием, а правило — точкой с запятой.</p>${snippet("h2 {\n  color: #ff9f1c;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>CSS меняет мир</h1>\n<p class="lead">Стиль задаётся отдельными правилами.</p>',
      test: async () => {
        const h1 = document.querySelector('h1');
        if (!h1) return { ok: false, message: 'Заголовок <code>h1</code> не найден. Верни разметку из заготовки.' };
        const color = getComputedStyle(h1).color;
        if (!__cq.rgb(color, 255, 209, 102)) {
          return { ok: false, message: 'Заголовок пока не жёлтый. Добавь для селектора <code>h1</code> свойство <code>color: #ffd166;</code>.' };
        }
        return { ok: true, message: 'Цвет применился! Заголовок стал жёлтым.' };
      }
    },
    {
      title: 'Фон карточки',
      desc: `Свойство ${inlineCode('background')} задаёт цвет фона. Селектор ${inlineCode('.card')} выбирает элемент с классом ${inlineCode('card')} — нашу карточку.`,
      goals: [`Сделай фон карточки ${inlineCode('.card')} тёмно-фиолетовым ${inlineCode('#2a1f5c')}`],
      theory: `<p>Класс в CSS выбирают через точку: ${inlineCode('.card')} означает «элементы с классом card».</p><p>${inlineCode('background')} — это сокращённая запись для фона. Для цвета можно использовать и ${inlineCode('background-color')}: результат будет тем же.</p><p>Если правил несколько, применяется то, что написано ниже, при одинаковой важности. CSS-файл подключается после базовых стилей, поэтому твоё правило переопределит базовый цвет.</p>${snippet(".panel {\n  background: #203a6b;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Тёмная карточка</h1>\n<p class="lead">Фон этой карточки можно изменить через CSS.</p>',
      test: async () => {
        const card = document.querySelector('.card');
        if (!card) return { ok: false, message: 'Карточка с классом <code>card</code> не найдена.' };
        const background = getComputedStyle(card).backgroundColor;
        if (!__cq.rgb(background, 42, 31, 92)) {
          return { ok: false, message: 'Фон карточки пока не такой. Для селектора <code>.card</code> задай <code>background: #2a1f5c;</code>.' };
        }
        return { ok: true, message: 'Фон карточки изменился!' };
      }
    },
    {
      title: 'Размер шрифта',
      desc: `Свойство ${inlineCode('font-size')} задаёт размер текста. Размеры записывают в пикселях, например ${inlineCode('40px')}.`,
      goals: [`Установи заголовку ${inlineCode('h1')} размер шрифта ${inlineCode('40px')}`],
      theory: `<p>${inlineCode('font-size')} задаёт высоту букв. Для экрана чаще всего используют пиксели: ${inlineCode('18px')}, ${inlineCode('16px')}.</p><p>Размер шрифта наследуется дочерними элементами, если у них не задан свой. Правило для конкретного селектора изменит только выбранные элементы.</p>${snippet("p {\n  font-size: 18px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Большой заголовок</h1>\n<p class="lead">Размер этого заголовка задаётся в CSS.</p>',
      test: async () => {
        const h1 = document.querySelector('h1');
        if (!h1) return { ok: false, message: 'Заголовок <code>h1</code> не найден. Верни разметку из заготовки.' };
        const size = getComputedStyle(h1).fontSize;
        if (size !== '40px') {
          return { ok: false, message: `Сейчас размер шрифта заголовка — ${__cq.esc(size)}. Нужно <code>40px</code>: для <code>h1</code> задай <code>font-size: 40px;</code>.` };
        }
        return { ok: true, message: 'Заголовок стал крупнее! Свойство font-size работает.' };
      }
    },
    {
      title: 'Выравнивание текста',
      desc: `Свойство ${inlineCode('text-align')} выравнивает текст: ${inlineCode('left')} — по левому краю, ${inlineCode('center')} — по центру, ${inlineCode('right')} — по правому краю.`,
      goals: ['Выровняй абзац с классом <code>.lead</code> по центру'],
      theory: `<p>${inlineCode('text-align')} выравнивает строки текста внутри блочного элемента. У абзаца по умолчанию выравнивание по левому краю.</p><p>Класс ${inlineCode('.lead')} есть только у нужного абзаца, поэтому правило для него не затронет остальные элементы.</p>${snippet(".caption {\n  text-align: right;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>По центру</h1>\n<p class="lead">Этот абзац нужно выровнять по центру страницы.</p>',
      test: async () => {
        const lead = document.querySelector('.lead');
        const h1 = document.querySelector('h1');
        if (!lead) return { ok: false, message: 'Абзац с классом <code>lead</code> не найден. Верни разметку из заготовки.' };
        const issues = [];
        if (getComputedStyle(lead).textAlign !== 'center') {
          issues.push('Абзац <code>.lead</code> пока не выровнен по центру.');
        }
        if (h1 && getComputedStyle(h1).textAlign === 'center') {
          issues.push('Заголовок тоже оказался по центру. Выровнять нужно только абзац <code>.lead</code>.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Абзац выровнен по центру, а заголовок остался слева.' };
      }
    },
    {
      title: 'Рамка и скругление',
      desc: `Свойство ${inlineCode('border')} рисует рамку вокруг элемента, а ${inlineCode('border-radius')} скругляет его углы.`,
      goals: [`Добавь карточке ${inlineCode('.card')} рамку ${inlineCode('3px solid #8b7bff')}`, `Скругли углы карточки до ${inlineCode('24px')}`],
      theory: `<p>Короткая запись ${inlineCode('border: 2px dashed #ff9f1c;')} задаёт сразу толщину, стиль и цвет рамки. ${inlineCode('solid')} — сплошная линия, ${inlineCode('dashed')} — пунктир.</p><p>${inlineCode('border-radius')} скругляет углы. Значение ${inlineCode('12px')} — радиус скругления; если указать ${inlineCode('50%')}, круг получится из квадрата.</p><p>Пример ниже — учебный: в этом задании правило должно применяться к элементу с классом <code>card</code> и использовать значения из блока «Цель».</p>${snippet(".frame {\n  border: 2px dashed #ff9f1c;\n  border-radius: 12px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Карточка в рамке</h1>\n<p class="lead">Добавь карточке заметную рамку и скругление.</p>',
      test: async () => {
        const card = document.querySelector('.card');
        if (!card) return { ok: false, message: 'Карточка с классом <code>card</code> не найдена.' };
        const cs = getComputedStyle(card);
        const issues = [];
        if (cs.borderTopWidth !== '3px' || cs.borderTopStyle !== 'solid') {
          issues.push('Рамка пока не такая. Нужна сплошная рамка толщиной <code>3px</code>: <code>border: 3px solid #8b7bff;</code>.');
        } else if (!__cq.rgb(cs.borderTopColor, 139, 123, 255)) {
          issues.push('Цвет рамки пока другой. Нужен <code>#8b7bff</code>.');
        }
        if (cs.borderTopLeftRadius !== '24px') {
          issues.push('Углы карточки скруглены не на <code>24px</code>. Добавь <code>border-radius: 24px;</code>.');
        }
        if (!issues.length) return { ok: true, message: 'Карточка получила рамку и скруглённые углы!' };
        let parsedBorder = false;
        let parsedRadius = false;
        try {
          for (const sheet of Array.from(document.styleSheets)) {
            let rules;
            try {
              rules = Array.from(sheet.cssRules || []);
            } catch (error) {
              continue;
            }
            for (const rule of rules) {
              if (!rule.style || !rule.selectorText) continue;
              const selectors = rule.selectorText.split(',').map((item) => item.trim());
              if (!selectors.includes('.card')) continue;
              if (rule.style.borderTopWidth === '3px' && rule.style.borderTopStyle === 'solid' && __cq.rgb(rule.style.borderTopColor, 139, 123, 255)) {
                parsedBorder = true;
              }
              if (rule.style.borderTopLeftRadius === '24px') {
                parsedRadius = true;
              }
            }
          }
        } catch (error) {
          parsedBorder = false;
          parsedRadius = false;
        }
        if (parsedBorder && parsedRadius) {
          return { ok: true, message: 'Правило написано верно: рамка и скругление заданы для карточки.' };
        }
        return { ok: false, message: issues.join('<br>') };
      }
    },
    {
      title: 'Внутренний отступ',
      desc: `${inlineCode('padding')} — внутренний отступ: расстояние между содержимым элемента и его рамкой. Он делает блок просторнее.`,
      goals: [`Добавь блоку ${inlineCode('.box')} внутренний отступ ${inlineCode('20px')} со всех сторон`],
      theory: `<p>Блочная модель элемента состоит из содержимого, внутренних отступов (${inlineCode('padding')}), рамки (${inlineCode('border')}) и внешних отступов (${inlineCode('margin')}).</p><p>Запись ${inlineCode('padding: 16px;')} задаёт одинаковый внутренний отступ со всех четырёх сторон. Если нужно по-разному, значения перечисляют по часовой стрелке: сверху, справа, снизу, слева.</p>${snippet(".panel {\n  padding: 16px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="box">Этот блок станет просторнее, если добавить внутренний отступ.</div>',
      test: async () => {
        const box = document.querySelector('.box');
        if (!box) return { ok: false, message: 'Блок с классом <code>box</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(box);
        const sides = ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'];
        const ok = sides.every((side) => cs[side] === '20px');
        if (!ok) {
          return { ok: false, message: 'Внутренний отступ должен быть <code>20px</code> со всех сторон: <code>padding: 20px;</code>.' };
        }
        return { ok: true, message: 'Блок стал просторнее! Внутренний отступ работает.' };
      }
    },
    {
      title: 'Внешний отступ',
      desc: `${inlineCode('margin')} — внешний отступ: расстояние от элемента до соседних элементов и краёв родителя.`,
      goals: [`Добавь блоку ${inlineCode('.box')} внешний отступ ${inlineCode('32px')} со всех сторон`],
      theory: `<p>${inlineCode('padding')} добавляет пространство внутри рамки, а ${inlineCode('margin')} — снаружи. Внешний отступ отодвигает элемент от других блоков.</p><p>Запись ${inlineCode('margin: 24px;')} задаёт одинаковый внешний отступ со всех сторон. Внешние отступы соседних блоков иногда «схлопываются» — это нормальное поведение CSS.</p>${snippet(".panel {\n  margin: 24px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="box">У этого блока появится внешний отступ.</div>',
      test: async () => {
        const box = document.querySelector('.box');
        if (!box) return { ok: false, message: 'Блок с классом <code>box</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(box);
        const sides = ['marginTop', 'marginRight', 'marginBottom', 'marginLeft'];
        const ok = sides.every((side) => cs[side] === '32px');
        if (!ok) {
          return { ok: false, message: 'Внешний отступ должен быть <code>32px</code> со всех сторон: <code>margin: 32px;</code>.' };
        }
        return { ok: true, message: 'Внешний отступ работает: блок отодвинулся от соседних элементов.' };
      }
    },
    {
      title: 'Класс для нескольких элементов',
      desc: `Один класс можно использовать на нескольких элементах. Селектор ${inlineCode('.done')} применит правило ко всем элементам с этим классом.`,
      goals: [`Сделай все элементы с классом ${inlineCode('.done')} зелёными ${inlineCode('#34d399')} и зачёркнутыми`],
      theory: `<p>Класс — это ярлык, который можно повесить на многие элементы. Селектор ${inlineCode('.done')} сработает сразу для всех выполненных дел.</p><p>${inlineCode('text-decoration: line-through')} рисует линию через текст, а ${inlineCode('text-decoration: underline')} — подчёркивает. Правила можно объединять в одном блоке.</p>${snippet(".old {\n  color: #ff9f1c;\n  text-decoration: underline;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Список дел</h1>\n<ul class="todo">\n  <li class="done">Сделать зарядку</li>\n  <li>Прочитать книгу</li>\n  <li class="done">Полить цветы</li>\n</ul>',
      test: async () => {
        const doneItems = Array.from(document.querySelectorAll('.done'));
        if (!doneItems.length) return { ok: false, message: 'Элементы с классом <code>done</code> не найдены. Верни разметку из заготовки.' };
        const issues = [];
        doneItems.forEach((item) => {
          const cs = getComputedStyle(item);
          if (!__cq.rgb(cs.color, 52, 211, 153)) issues.push('Не все элементы <code>.done</code> стали зелёными <code>#34d399</code>.');
          if (!cs.textDecorationLine.includes('line-through')) issues.push('Не все элементы <code>.done</code> зачёркнуты. Добавь <code>text-decoration: line-through;</code>.');
        });
        const other = document.querySelector('.todo li:not(.done)');
        if (other) {
          const otherStyle = getComputedStyle(other);
          if (__cq.rgb(otherStyle.color, 52, 211, 153) || otherStyle.textDecorationLine.includes('line-through')) {
            issues.push('Стиль должен применяться только к элементам с классом <code>.done</code>, а не ко всем пунктам списка.');
          }
        }
        if (issues.length) return { ok: false, message: Array.from(new Set(issues)).join('<br>') };
        return { ok: true, message: 'Класс .done применился ко всем выполненным делам.' };
      }
    },
    {
      title: 'Flexbox',
      desc: `${inlineCode('display: flex')} превращает блок в флекс-контейнер и располагает элементы в ряд. ${inlineCode('justify-content')} выравнивает их по горизонтали, а ${inlineCode('gap')} задаёт расстояние между ними.`,
      goals: [
        `Сделай ${inlineCode('.row')} флекс-контейнером: ${inlineCode('display: flex')}`,
        `Расположи участников по центру: ${inlineCode('justify-content: center')}`,
        `Добавь промежуток между ними ${inlineCode('12px')}: ${inlineCode('gap: 12px')}`
      ],
      theory: `<p>Флекс-контейнер — родитель, у которого задано ${inlineCode('display: flex')}. Его прямые дети становятся флекс-элементами и выстраиваются в ряд по главной оси.</p><p>${inlineCode('justify-content')} выравнивает элементы по главной оси (например, <code>center</code> или <code>space-between</code>), а ${inlineCode('gap')} добавляет равные промежутки между ними.</p>${snippet(".menu {\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Наша команда</h1>\n<div class="row">\n  <div class="member">Аня</div>\n  <div class="member">Боря</div>\n  <div class="member">Вера</div>\n</div>',
      test: async () => {
        const row = document.querySelector('.row');
        if (!row) return { ok: false, message: 'Блок с классом <code>row</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(row);
        const issues = [];
        if (cs.display !== 'flex') issues.push('Блок <code>.row</code> пока не флекс-контейнер. Добавь <code>display: flex;</code>.');
        if (cs.flexDirection !== 'row') issues.push('Участники должны идти в ряд: <code>flex-direction: row;</code> (это значение по умолчанию).');
        if (cs.justifyContent !== 'center') issues.push('Участники пока не по центру. Добавь <code>justify-content: center;</code>.');
        if (cs.columnGap !== '12px') issues.push('Между участниками пока нет промежутка <code>12px</code>. Добавь <code>gap: 12px;</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Flexbox работает: участники стоят в ряд по центру с промежутком 12px.' };
      }
    },
    {
      title: 'Мини-проект: карточка товара',
      desc: 'Собери всё вместе и оформи карточку товара. Нужно несколько правил: для <code>.product</code> и для <code>.price</code>.',
      goals: [
        'Для <code>.product</code>: фон <code>#1f2550</code>, рамка <code>2px solid #8b7bff</code>, скругление <code>20px</code>, внутренний отступ <code>24px</code>, текст по центру',
        'Для <code>.price</code>: цвет <code>#ffd166</code>, размер <code>24px</code>, жирность <code>700</code>'
      ],
      theory: `<p>В одном CSS-файле может быть много правил. Каждое правило начинается с селектора и содержит свойства в фигурных скобках.</p><p>Свойство ${inlineCode('font-weight')} задаёт жирность текста: ${inlineCode('700')} — жирный, ${inlineCode('400')} — обычный. ${inlineCode('text-align')} выравнивает содержимое блока.</p>${snippet(".banner {\n  background: #203040;\n  border: 1px solid #ff9f1c;\n  border-radius: 12px;\n  padding: 16px;\n  text-align: right;\n}\n\n.note {\n  color: #abcdef;\n  font-size: 18px;\n  font-weight: 400;\n}")}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="product">\n  <h1>Рюкзак для учёбы</h1>\n  <p class="price">2 490 ₽</p>\n  <button type="button">Купить</button>\n</div>',
      test: async () => {
        const product = document.querySelector('.product');
        const price = document.querySelector('.price');
        if (!product || !price) return { ok: false, message: 'Блок <code>.product</code> или цена <code>.price</code> не найдены. Верни разметку из заготовки.' };
        const pcs = getComputedStyle(product);
        const issues = [];
        if (!__cq.rgb(pcs.backgroundColor, 31, 37, 80)) issues.push('У <code>.product</code> пока не тот фон. Нужен <code>#1f2550</code>.');
        if (pcs.borderTopWidth !== '2px' || pcs.borderTopStyle !== 'solid') issues.push('У <code>.product</code> нужна рамка <code>2px solid #8b7bff</code>.');
        else if (!__cq.rgb(pcs.borderTopColor, 139, 123, 255)) issues.push('Цвет рамки <code>.product</code> должен быть <code>#8b7bff</code>.');
        if (pcs.borderTopLeftRadius !== '20px') issues.push('Скругление <code>.product</code> должно быть <code>20px</code>.');
        if (pcs.paddingTop !== '24px' || pcs.paddingRight !== '24px' || pcs.paddingBottom !== '24px' || pcs.paddingLeft !== '24px') issues.push('Внутренний отступ <code>.product</code> должен быть <code>24px</code> со всех сторон.');
        if (pcs.textAlign !== 'center') issues.push('Текст внутри <code>.product</code> нужно выровнять по центру.');
        if (!__cq.rgb(getComputedStyle(price).color, 255, 209, 102)) issues.push('Цвет <code>.price</code> должен быть <code>#ffd166</code>.');
        if (getComputedStyle(price).fontSize !== '24px') issues.push('Размер шрифта <code>.price</code> должен быть <code>24px</code>.');
        if (getComputedStyle(price).fontWeight !== '700') issues.push('Жирность <code>.price</code> должна быть <code>700</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Карточка товара оформлена! Ты применил сразу несколько CSS-свойств.' };
      }
    }
  ]
};

const PRO_BLOCK = {
  id: 'pro',
  name: 'Продвинутая практика',
  short: 'Практика',
  tabPrefix: '',
  icon: 'PRO',
  summary: [
    'Собираешь таблицы и формы',
    'Используешь сложные селекторы, Grid и позиционирование',
    'Пишешь циклы, функции и работаешь с DOM',
    'Делаешь мини-игры: кликер, викторину, крестики-нолики',
    'Создаёшь полезные приложения: пароли, команды, мемы и квест'
  ],
  finalText: 'Практика: HTML, CSS и JS в мини-играх, полезных приложениях и проектах.',
  tasks: [
    {
      kind: 'html',
      title: 'Таблица расписания',
      desc: `Таблицы состоят из строк ${inlineCode('<tr>')} и ячеек. Для заголовков столбцов используют ${inlineCode('<th>')}, для данных — ${inlineCode('<td>')}.`,
      goals: [
        `Создай таблицу ${inlineCode('<table>')} с тремя строками ${inlineCode('<tr>')}`,
        'В первой строке сделай минимум две непустые ячейки-заголовка <code>th</code>',
        'В двух следующих строках заполни минимум по две непустые ячейки <code>td</code>'
      ],
      theory: `<p>Таблица состоит из строк <code>tr</code>. Внутри строки находятся ячейки: <code>th</code> — заголовок, <code>td</code> — данные.</p><p>Обычно первая строка содержит заголовки столбцов, а следующие строки — значения.</p>${snippet('<table>\n  <tr>\n    <th>Заголовок 1</th>\n    <th>Заголовок 2</th>\n  </tr>\n  <tr>\n    <td>Значение 1</td>\n    <td>Значение 2</td>\n  </tr>\n</table>')}`,
      starter: '<!-- Собери таблицу из трёх строк -->\n',
      test: async () => {
        const table = document.querySelector('table');
        if (!table) return { ok: false, message: 'Таблицы пока нет. Создай <code>&lt;table&gt;</code> с тремя строками <code>&lt;tr&gt;</code>.' };
        const rows = Array.from(table.querySelectorAll('tr'));
        if (rows.length < 3) {
          const word = rows.length === 1 ? 'строка' : (rows.length >= 2 && rows.length <= 4 ? 'строки' : 'строк');
          return { ok: false, message: `В таблице пока ${rows.length} ${word}. Нужно минимум три строки.` };
        }
        const headers = Array.from(rows[0].querySelectorAll('th')).filter((cell) => __cq.norm(cell.textContent));
        if (headers.length < 2) {
          return { ok: false, message: 'В первой строке нужно минимум две непустые ячейки-заголовка <code>&lt;th&gt;</code>.' };
        }
        const dataRows = rows.slice(1).filter((row) => Array.from(row.querySelectorAll('td')).filter((cell) => __cq.norm(cell.textContent)).length >= 2);
        if (dataRows.length < 2) {
          return { ok: false, message: 'Нужно минимум две строки с данными: в каждой по две непустые ячейки <code>&lt;td&gt;</code>.' };
        }
        return { ok: true, message: 'Таблица готова: заголовки и данные на месте.' };
      }
    },
    {
      kind: 'html',
      title: 'Форма знакомства',
      desc: `Форма объединяет поля ввода. ${inlineCode('<label>')} подписывает поле, а совпадение ${inlineCode('for')} у подписи и ${inlineCode('id')} у поля связывает их.`,
      goals: [
        `Создай форму ${inlineCode('<form>')}`,
        `Добавь подпись «Твоё имя» с ${inlineCode('for="username"')} и поле ${inlineCode('<input id="username" type="text">')}`,
        `Добавь кнопку с ${inlineCode('type="button"')} и текстом «Поздороваться»`
      ],
      theory: `<p>Форма объединяет поля ввода. Подпись <code>label</code> связывают с полем через одинаковые значения <code>for</code> и <code>id</code>: так нажатие на подпись тоже активирует поле.</p><p>Атрибут <code>type</code> задаёт вид поля и кнопки. Для обычной кнопки, которая не отправляет форму, указывают <code>type="button"</code>.</p>${snippet('<form>\n  <label for="nickname">Никнейм</label>\n  <input id="nickname" type="text">\n  <button type="button">Отправить</button>\n</form>')}`,
      starter: '<!-- Собери форму из подписи, поля и кнопки -->\n',
      test: async () => {
        const form = document.querySelector('form');
        if (!form) return { ok: false, message: 'Формы пока нет. Создай элемент <code>&lt;form&gt;</code>.' };
        const issues = [];
        const label = form.querySelector('label[for="username"]');
        const input = form.querySelector('#username');
        const button = form.querySelector('button');
        if (!label) {
          issues.push('Нет подписи <code>&lt;label for="username"&gt;</code> внутри формы.');
        } else if (!__cq.norm(label.textContent).toLowerCase().replace(/ё/g, 'е').includes('твое имя')) {
          issues.push('Текст подписи должен быть «Твоё имя».');
        }
        if (!input) {
          issues.push('Нет поля <code>&lt;input id="username"&gt;</code> внутри формы.');
        } else if (String(input.getAttribute('type') || '').toLowerCase() !== 'text') {
          issues.push('У поля должен быть атрибут <code>type="text"</code>.');
        }
        if (!button) {
          issues.push('В форме нет кнопки <code>&lt;button&gt;</code>.');
        } else {
          if (String(button.getAttribute('type') || '').toLowerCase() !== 'button') {
            issues.push('Кнопке нужен атрибут <code>type="button"</code>.');
          }
          if (__cq.norm(button.textContent).toLowerCase() !== 'поздороваться') {
            issues.push('Текст кнопки должен быть «Поздороваться».');
          }
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Форма собрана! Подпись связана с полем, кнопка на месте.' };
      }
    },
    {
      kind: 'css',
      title: 'Зебра для списка',
      desc: `Псевдокласс ${inlineCode(':nth-child(even)')} выбирает каждый чётный элемент внутри родителя. Так делают «зебру» — чередование фона строк.`,
      goals: [`Сделай фон каждого чётного пункта списка ${inlineCode('.zebra')} цветом ${inlineCode('#1b2148')}`],
      theory: `<p>Псевдоклассы выбирают элементы по их состоянию или положению. <code>:nth-child(even)</code> срабатывает для 2-го, 4-го, 6-го… ребёнка, <code>:nth-child(odd)</code> — для 1-го, 3-го, 5-го…</p><p>Правило применяют к конкретному списку или таблице, чтобы не задеть остальные элементы.</p>${snippet('.list li:nth-child(even) {\n  background: #eef2ff;\n}')}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Расписание на неделю</h1>\n<ul class="zebra">\n  <li>Понедельник</li>\n  <li>Вторник</li>\n  <li>Среда</li>\n  <li>Четверг</li>\n</ul>',
      extraCss: '.zebra { margin-top: 8px; }\n.zebra li { padding: 7px 10px; border-bottom: 1px solid rgba(255, 255, 255, .08); }',
      test: async () => {
        const items = Array.from(document.querySelectorAll('.zebra li'));
        if (items.length < 4) return { ok: false, message: 'В списке <code>.zebra</code> не хватает пунктов. Верни разметку из заготовки.' };
        const issues = [];
        items.forEach((item, index) => {
          const background = getComputedStyle(item).backgroundColor;
          if (index % 2 === 1) {
            if (!__cq.rgb(background, 27, 33, 72)) issues.push('Чётные пункты списка пока не окрашены в <code>#1b2148</code>.');
          } else if (__cq.rgb(background, 27, 33, 72)) {
            issues.push('Фон должен быть только у чётных пунктов. Проверь селектор <code>.zebra li:nth-child(even)</code>.');
          }
        });
        if (issues.length) return { ok: false, message: Array.from(new Set(issues)).join('<br>') };
        return { ok: true, message: 'Зебра работает: чётные пункты выделены цветом.' };
      }
    },
    {
      kind: 'css',
      title: 'Сетка карточек',
      desc: `CSS Grid раскладывает элементы по строкам и колонкам. ${inlineCode('display: grid')} включает сетку, ${inlineCode('grid-template-columns')} задаёт колонки, а ${inlineCode('gap')} — промежутки.`,
      goals: [
        `Сделай ${inlineCode('.grid')} сеткой: ${inlineCode('display: grid')}`,
        'Задай две колонки одинаковой ширины',
        `Добавь промежуток между карточками ${inlineCode('12px')}`
      ],
      theory: `<p>CSS Grid — это раскладка по строкам и колонкам. У сетки есть контейнер с ${inlineCode('display: grid')} и его прямые дети-ячейки.</p><p>${inlineCode('grid-template-columns')} задаёт колонки, ${inlineCode('gap')} — расстояние между ячейками и строками.</p>${snippet('.layout {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 16px;\n}')}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<h1>Наши проекты</h1>\n<div class="grid">\n  <div class="tile">Игра</div>\n  <div class="tile">Сайт</div>\n  <div class="tile">Рисунок</div>\n  <div class="tile">Анимация</div>\n</div>',
      extraCss: '.tile { padding: 18px 12px; border-radius: 12px; background: #1b2148; border: 1px solid rgba(255, 255, 255, .1); color: #e7e6ff; text-align: center; font-weight: 700; }',
      test: async () => {
        const grid = document.querySelector('.grid');
        if (!grid) return { ok: false, message: 'Блок с классом <code>grid</code> не найден. Верни разметку из заготовки.' };
        const cs = getComputedStyle(grid);
        const issues = [];
        if (cs.display !== 'grid') issues.push('Блок <code>.grid</code> пока не сетка. Добавь <code>display: grid;</code>.');
        const columns = cs.gridTemplateColumns.split(/\s+/).filter(Boolean);
        if (columns.length !== 2) issues.push('Нужно ровно две колонки. Например, <code>grid-template-columns: 1fr 1fr;</code>.');
        if (cs.rowGap !== '12px' || cs.columnGap !== '12px') issues.push('Между карточками должен быть промежуток <code>12px</code> по вертикали и горизонтали.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Сетка работает: две колонки и промежуток 12px.' };
      }
    },
    {
      kind: 'css',
      title: 'Бейдж на карточке',
      desc: `${inlineCode('position: relative')} задаёт точку отсчёта для абсолютно позиционированных детей. ${inlineCode('position: absolute')} вынимает элемент из потока и размещает его по координатам ${inlineCode('top')}, ${inlineCode('right')}, ${inlineCode('bottom')}, ${inlineCode('left')}.`,
      goals: [
        `Сделай ${inlineCode('.product')} относительно позиционированным: ${inlineCode('position: relative')}`,
        `Поставь ${inlineCode('.badge')} в правый верхний угол карточки: ${inlineCode('position: absolute; top: 12px; right: 12px;')}`
      ],
      theory: `<p>Обычный поток элементов не позволяет свободно накладывать бейджи и подписи. Для этого используют позиционирование.</p><p>Родитель с <code>position: relative</code> становится системой координат. Ребёнок с <code>position: absolute</code> привязывается к ней через <code>top</code>, <code>right</code>, <code>bottom</code> и <code>left</code>.</p>${snippet('.wrapper {\n  position: relative;\n}\n\n.pin {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}')}`,
      starter: '/* Напиши свои CSS-правила здесь */\n',
      html: '<div class="product">\n  <span class="badge">Новинка</span>\n  <h1>Рюкзак для учёбы</h1>\n  <p>Удобный рюкзак для школы.</p>\n</div>',
      extraCss: '.product { padding: 24px; border: 1px solid rgba(255, 255, 255, .12); border-radius: 18px; background: #1b2148; }\n.badge { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #ffd166; color: #14122b; font-size: 12px; font-weight: 800; }',
      test: async () => {
        const product = document.querySelector('.product');
        const badge = document.querySelector('.badge');
        if (!product || !badge) return { ok: false, message: 'Карточка <code>.product</code> или бейдж <code>.badge</code> не найдены. Верни разметку из заготовки.' };
        const productStyle = getComputedStyle(product);
        const badgeStyle = getComputedStyle(badge);
        const issues = [];
        if (productStyle.position !== 'relative') issues.push('Карточка <code>.product</code> должна быть <code>position: relative</code>.');
        if (badgeStyle.position !== 'absolute') issues.push('Бейдж <code>.badge</code> должен быть <code>position: absolute</code>.');
        if (badgeStyle.top !== '12px') issues.push('Бейдж должен отступать от верхнего края на <code>12px</code>: <code>top: 12px;</code>.');
        if (badgeStyle.right !== '12px') issues.push('Бейдж должен отступать от правого края на <code>12px</code>: <code>right: 12px;</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Бейдж закреплён в правом верхнем углу карточки!' };
      }
    },
    {
      kind: 'js',
      title: 'Список из массива',
      desc: `Массив хранит значения по порядку. Перебрать его можно циклом или методом ${inlineCode('forEach')}, а новые элементы создать через ${inlineCode('document.createElement')} и добавить через ${inlineCode('appendChild')}.`,
      goals: [`Выведи каждый элемент массива ${inlineCode('games')} в список ${inlineCode('#games')} как отдельный ${inlineCode('<li>')}`],
      theory: `<p>Массив записывают в квадратных скобках: элементы идут по порядку и доступны по индексу. Метод <code>forEach</code> вызывает функцию для каждого элемента.</p><p><code>document.createElement('li')</code> создаёт новый элемент, <code>textContent</code> задаёт его текст, а <code>appendChild</code> добавляет его внутрь списка.</p>${snippet("const fruits = ['Яблоко', 'Груша'];\nfruits.forEach(function (fruit) {\n  const item = document.createElement('li');\n  item.textContent = fruit;\n  list.appendChild(item);\n});")}`,
      starter: "const games = ['Minecraft', 'Roblox', 'Terraria'];\nconst list = document.getElementById('games');\n// Перебери массив games и добавь каждый элемент в список как <li>\n",
      html: '<h1>Мои любимые игры</h1>\n<ul id="games"></ul>',
      test: async () => {
        const list = document.getElementById('games');
        if (!list) return { ok: false, message: 'Список <code>#games</code> не найден. Верни разметку из заготовки.' };
        const expected = ['Minecraft', 'Roblox', 'Terraria'];
        const items = Array.from(list.querySelectorAll('li')).map((item) => __cq.norm(item.textContent));
        const issues = [];
        if (items.length !== expected.length || expected.some((value, index) => items[index] !== value)) {
          issues.push('В списке должны быть элементы массива <code>games</code>: Minecraft, Roblox, Terraria — по одному <code>li</code> на каждый.');
        }
        if (!/\.forEach\s*\(|\bfor\s*\(|\bmap\s*\(/.test(window.__cqSource || '')) {
          issues.push('Нужно перебрать массив циклом или <code>forEach</code>, а не вставлять готовые пункты вручную.');
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Массив перебран, все игры попали в список!' };
      }
    },
    {
      kind: 'js',
      title: 'Переключатель темы',
      desc: `Метод ${inlineCode('classList.toggle')} добавляет класс, если его нет, и удаляет, если он уже есть. Класс включает заранее подготовленные CSS-стили.`,
      goals: [`По клику на кнопку ${inlineCode('#toggle')} переключай у блока ${inlineCode('#panel')} класс ${inlineCode('active')}`],
      theory: `<p>У каждого элемента есть <code>classList</code> — список его классов. Методы <code>add</code>, <code>remove</code>, <code>toggle</code> и <code>contains</code> помогают менять классы из JavaScript.</p><p>В CSS заранее описывают состояние через класс, например <code>.panel.active</code>. Когда класс появляется, элемент получает особый стиль.</p>${snippet("button.addEventListener('click', function () {\n  box.classList.toggle('is-open');\n});")}`,
      starter: "const panel = document.getElementById('panel');\nconst toggle = document.getElementById('toggle');\n// По клику переключай у panel класс active\n",
      html: '<h1>Переключатель темы</h1>\n<div id="panel" class="panel">Нажми на кнопку, чтобы изменить тему блока.</div>\n<button id="toggle" type="button">Переключить тему</button>',
      extraCss: '.panel { padding: 22px; border-radius: 16px; background: #1b2148; color: #e7e6ff; border: 1px solid rgba(255, 255, 255, .12); transition: background .2s ease, color .2s ease, border-color .2s ease; }\n.panel.active { background: #8b7bff; color: #10122a; border-color: #b39dff; }',
      test: async () => {
        const panel = document.getElementById('panel');
        const toggle = document.getElementById('toggle');
        if (!panel || !toggle) return { ok: false, message: 'Блок <code>#panel</code> или кнопка <code>#toggle</code> не найдены. Верни разметку из заготовки.' };
        const issues = [];
        if (panel.classList.contains('active')) issues.push('Сначала у блока <code>#panel</code> не должно быть класса <code>active</code>.');
        toggle.click();
        await __cq.wait(260);
        if (!panel.classList.contains('active')) issues.push('После первого клика у <code>#panel</code> должен появиться класс <code>active</code>.');
        if (!__cq.rgb(getComputedStyle(panel).backgroundColor, 139, 123, 255)) issues.push('После включения фон блока должен стать <code>#8b7bff</code>.');
        toggle.click();
        await __cq.wait(260);
        if (panel.classList.contains('active')) issues.push('После второго клика класс <code>active</code> должен исчезнуть.');
        if (!__cq.rgb(getComputedStyle(panel).backgroundColor, 27, 33, 72)) issues.push('После выключения фон блока должен вернуться к <code>#1b2148</code>.');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Переключатель работает: класс active добавляется и убирается.' };
      }
    },
    {
      kind: 'js',
      title: 'Калькулятор скидки',
      desc: 'Функция может принимать несколько параметров и возвращать результат. Условие внутри функции помогает обработать нулевую скидку.',
      goals: [
        `Создай функцию ${inlineCode('getFinalPrice(price, discount)')}`,
        'Она должна возвращать цену с учётом скидки в процентах',
        `Выведи в ${inlineCode('#out')} результат ${inlineCode('getFinalPrice(1000, 15)')}`
      ],
      theory: `<p>Функция может принимать несколько параметров. Внутри доступны все переданные значения, а <code>return</code> возвращает результат наружу.</p><p>Условие <code>if</code> внутри функции помогает обработать особый случай, например нулевую скидку.</p>${snippet("function addFee(amount, fee) {\n  if (fee === 0) {\n    return amount;\n  }\n  return amount + amount * fee / 100;\n}")}`,
      starter: "const out = document.getElementById('out');\n// Создай функцию getFinalPrice(price, discount)\n// Выведи в out результат getFinalPrice(1000, 15)\n",
      html: '<h1>Калькулятор скидки</h1>\n<p>Функция считает цену со скидкой.</p>\n<p id="out">Здесь появится результат</p>',
      extraCss: '#out { color: #ffd166; font-weight: 700; font-size: 22px; }',
      test: async () => {
        const out = document.getElementById('out');
        if (!out) return { ok: false, message: 'Элемент <code>#out</code> не найден. Верни разметку из заготовки.' };
        if (typeof getFinalPrice !== 'function') {
          return { ok: false, message: 'Функция с именем <code>getFinalPrice</code> не найдена. Создай её через <code>function getFinalPrice(price, discount) { ... }</code>.' };
        }
        const issues = [];
        try {
          const checks = [
            { price: 1000, discount: 15, expected: 850 },
            { price: 500, discount: 10, expected: 450 },
            { price: 200, discount: 0, expected: 200 }
          ];
          checks.forEach((item) => {
            const actual = Number(getFinalPrice(item.price, item.discount));
            if (actual !== item.expected) {
              issues.push(`<code>getFinalPrice(${item.price}, ${item.discount})</code> вернула ${__cq.esc(String(actual))}, а должна вернуть ${item.expected}.`);
            }
          });
        } catch (error) {
          issues.push('Вызов функции <code>getFinalPrice</code> завершился ошибкой: <code>' + __cq.esc(error && error.message ? error.message : String(error)) + '</code>.');
        }
        const outValue = Number(__cq.norm(out.textContent).replace(',', '.'));
        if (outValue !== 850) {
          issues.push(`В <code>#out</code> должно быть число 850. Сейчас: «${__cq.esc(__cq.norm(out.textContent) || 'пусто')}».`);
        }
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Функция работает: 1000 со скидкой 15% дают 850.' };
      }
    },
    {
      kind: 'js',
      title: 'Список покупок',
      desc: 'Соедини несколько приёмов: прочитай значение поля, проверь его, создай новый элемент, добавь в список и очисти поле.',
      goals: [
        `По клику на ${inlineCode('#add')} добавляй текст из ${inlineCode('#item')} в список ${inlineCode('#list')} как новый ${inlineCode('<li>')}`,
        'Пустые строки и одни пробелы не добавляй, а после добавления очищай поле'
      ],
      theory: `<p>Значение поля ввода хранится в свойстве <code>value</code>. Метод <code>trim()</code> убирает пробелы в начале и конце строки — это помогает проверить, что поле не пустое.</p><p>Новый элемент создают через <code>document.createElement</code>, задают текст через <code>textContent</code> и добавляют внутрь контейнера через <code>appendChild</code>. После добавления поле очищают, присвоив <code>value</code> пустую строку.</p>${snippet("const value = input.value.trim();\nif (value !== '') {\n  const tag = document.createElement('span');\n  tag.textContent = value;\n  container.appendChild(tag);\n  input.value = '';\n}")}`,
      starter: "const input = document.getElementById('item');\nconst addBtn = document.getElementById('add');\nconst list = document.getElementById('list');\n// По клику добавляй текст из поля как новый li\n// Пустой ввод и пробелы не добавляй, после добавления очищай поле\n",
      html: '<h1>Список покупок</h1>\n<label for="item">Что купить?</label>\n<input id="item" type="text" placeholder="Например, хлеб">\n<button id="add" type="button">Добавить</button>\n<ul id="list" class="shopping"></ul>',
      extraCss: '#list { margin-top: 16px; }',
      test: async () => {
        const input = document.getElementById('item');
        const addBtn = document.getElementById('add');
        const list = document.getElementById('list');
        if (!input || !addBtn || !list) return { ok: false, message: 'Поле, кнопка или список не найдены. Верни разметку из заготовки.' };
        const issues = [];
        const count = () => list.querySelectorAll('li').length;
        const texts = () => Array.from(list.querySelectorAll('li')).map((li) => __cq.norm(li.textContent));
        addBtn.click();
        await __cq.wait(30);
        if (count() !== 0) issues.push('Пустой ввод не должен добавлять пункт.');
        input.value = '   ';
        addBtn.click();
        await __cq.wait(30);
        if (count() !== 0) issues.push('Одни пробелы не должны добавлять пункт.');
        input.value = 'Молоко';
        addBtn.click();
        await __cq.wait(30);
        if (count() !== 1 || texts()[0] !== 'Молоко') issues.push('После ввода «Молоко» в списке должен появиться один пункт «Молоко».');
        if (input.value !== '') issues.push('После добавления поле ввода нужно очистить.');
        input.value = 'Хлеб';
        addBtn.click();
        await __cq.wait(30);
        const lastTexts = texts();
        if (count() !== 2 || lastTexts[0] !== 'Молоко' || lastTexts[1] !== 'Хлеб') issues.push('В списке должны быть два пункта: «Молоко» и «Хлеб».');
        if (input.value !== '') issues.push('После второго добавления поле тоже нужно очистить.');
        if (issues.length) return { ok: false, message: Array.from(new Set(issues)).join('<br>') };
        return { ok: true, message: 'Список покупок работает: пустой ввод игнорируется, новые пункты добавляются.' };
      }
    },
    {
      kind: 'js',
      title: 'Мини-проект: викторина',
      desc: `Атрибуты ${inlineCode('data-*')} хранят дополнительные данные прямо в HTML. В JavaScript они доступны через ${inlineCode('dataset')}: например, ${inlineCode('data-correct')} превращается в ${inlineCode('dataset.correct')}.`,
      goals: [
        'Подключи обработчик клика к каждой кнопке <code>.answer</code>',
        `Если у нажатой кнопки ${inlineCode('data-correct="true"')} — выведи в ${inlineCode('#result')} «Верно!», иначе — «Неверно»`
      ],
      theory: `<p>Атрибуты <code>data-*</code> позволяют привязать к элементу собственные данные. Значение из <code>data-correct</code> в JavaScript читается как <code>element.dataset.correct</code> — это строка.</p><p>Метод <code>querySelectorAll</code> возвращает все подходящие элементы, а у <code>NodeList</code> есть <code>forEach</code>, чтобы каждому добавить обработчик события.</p>${snippet("buttons.forEach(function (button) {\n  button.addEventListener('click', function () {\n    // button.dataset... — данные конкретной кнопки\n  });\n});")}`,
      starter: "const buttons = document.querySelectorAll('.answer');\nconst result = document.getElementById('result');\n// Для каждой кнопки добавь обработчик клика\n// Проверь dataset.correct и выведи ответ в result\n",
      html: '<h1>Викторина</h1>\n<p>Столица Франции?</p>\n<div class="answers">\n  <button class="answer" type="button" data-correct="false">Берлин</button>\n  <button class="answer" type="button" data-correct="true">Париж</button>\n  <button class="answer" type="button" data-correct="false">Мадрид</button>\n</div>\n<p id="result">Выбери ответ</p>',
      extraCss: '.answers { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 14px 0; }\n.answers .answer { margin: 0; padding: 8px 14px; font-size: 14px; }\n#result { font-weight: 700; color: #ffd166; }',
      test: async () => {
        const buttons = Array.from(document.querySelectorAll('.answer'));
        const result = document.getElementById('result');
        if (buttons.length !== 3 || !result) return { ok: false, message: 'Кнопки викторины или строка результата не найдены. Верни разметку из заготовки.' };
        const issues = [];
        const word = () => __cq.norm(result.textContent).toLowerCase().replace(/[.!]+$/g, '').trim();
        buttons[0].click();
        await __cq.wait(30);
        if (word() !== 'неверно') issues.push('После нажатия «Берлин» должно появиться «Неверно».');
        buttons[1].click();
        await __cq.wait(30);
        if (word() !== 'верно') issues.push('После нажатия «Париж» должно появиться «Верно!».');
        buttons[2].click();
        await __cq.wait(30);
        if (word() !== 'неверно') issues.push('После нажатия «Мадрид» должно снова появиться «Неверно».');
        if (issues.length) return { ok: false, message: issues.join('<br>') };
        return { ok: true, message: 'Викторина работает: правильные и неправильные ответы различаются.' };
      }
    }
  ]
};

const HTML_STEP2_TASKS = [
  {
    title: 'Семантическая страница',
    desc: `На старших страницах важно не только расположить блоки, но и объяснить браузеру их роль. Для этого используют семантические теги: ${inlineCode('<header>')}, ${inlineCode('<nav>')}, ${inlineCode('<main>')}, ${inlineCode('<section>')} и ${inlineCode('<footer>')}.`,
    goals: [
      `Создай ${inlineCode('<header>')} с заголовком ${inlineCode('<h1>Мой сайт</h1>')}`,
      `Добавь ${inlineCode('<nav>')} с двумя ссылками на ${inlineCode('#about')} и ${inlineCode('#contacts')}`,
      `В ${inlineCode('<main>')} размести два ${inlineCode('<section>')} с id ${inlineCode('about')} и ${inlineCode('contacts')}`,
      `Добавь ${inlineCode('<footer>')} с текстом «© 2026»`
    ],
    theory: `<p>Семантические теги — это те же контейнеры, но с понятным именем. Они подсказывают браузеру, поисковику и программам чтения с экрана, что находится в блоке.</p><p>${inlineCode('<header>')} — шапка страницы или раздела, ${inlineCode('<nav>')} — навигация, ${inlineCode('<main>')} — главное содержимое, ${inlineCode('<section>')} — смысловой раздел, ${inlineCode('<footer>')} — подвал.</p><p>Ссылки внутри страницы ведут на ${inlineCode('id')} элементов: ${inlineCode('href="#about"')} ищет элемент с ${inlineCode('id="about"')}.</p>${snippet('<header>\n  <h2>Название</h2>\n</header>\n<nav>\n  <a href="#info">О проекте</a>\n</nav>\n<main>\n  <section id="info">...</section>\n</main>\n<footer>Подпись</footer>')}`,
    starter: '<!-- Собери семантическую страницу: header, nav, main с двумя section и footer -->\n',
    test: async () => {
      const header = document.querySelector('header');
      const h1 = header ? header.querySelector('h1') : null;
      if (!header || !h1) return { ok: false, message: 'Нужна шапка <code>&lt;header&gt;</code> с заголовком <code>&lt;h1&gt;Мой сайт&lt;/h1&gt;</code>.' };
      if (__cq.norm(h1.textContent).toLowerCase() !== 'мой сайт') {
        return { ok: false, message: `Заголовок в шапке пока другой: «${__cq.esc(__cq.norm(h1.textContent) || 'пусто')}». Нужно: «Мой сайт».` };
      }
      const nav = document.querySelector('nav');
      const navLinks = nav ? Array.from(nav.querySelectorAll('a')) : [];
      const hrefs = navLinks.map((link) => link.getAttribute('href'));
      if (!nav || !hrefs.includes('#about') || !hrefs.includes('#contacts')) {
        return { ok: false, message: 'В <code>&lt;nav&gt;</code> нужны две ссылки с адресами <code>#about</code> и <code>#contacts</code>.' };
      }
      if (navLinks.some((link) => !__cq.norm(link.textContent))) {
        return { ok: false, message: 'У каждой ссылки в навигации должен быть видимый текст.' };
      }
      const main = document.querySelector('main');
      const about = main ? main.querySelector('section#about') : null;
      const contacts = main ? main.querySelector('section#contacts') : null;
      if (!main || !about || !contacts) {
        return { ok: false, message: 'В <code>&lt;main&gt;</code> должны быть два раздела: <code>#about</code> и <code>#contacts</code>.' };
      }
      const aboutText = __cq.norm(about.textContent);
      const contactsText = __cq.norm(contacts.textContent);
      if (!aboutText || !contactsText) {
        return { ok: false, message: 'Наполни оба раздела текстом: комментариев для проверки недостаточно.' };
      }
      const footer = document.querySelector('footer');
      if (!footer || !__cq.norm(footer.textContent).includes('2026')) {
        return { ok: false, message: 'Добавь <code>&lt;footer&gt;</code> с подписью, в которой есть «2026».' };
      }
      return { ok: true, message: 'Семантическая структура страницы готова!' };
    }
  },
  {
    title: 'Статья и цитата',
    desc: `Статья — самостоятельный материал. Внутри неё удобно выделять шапку с датой, цитату и источник. Для этого есть ${inlineCode('<article>')}, ${inlineCode('<time>')}, ${inlineCode('<blockquote>')} и ${inlineCode('<cite>')}.`,
    goals: [
      `Создай ${inlineCode('<article>')} с ${inlineCode('<header>')}, заголовком ${inlineCode('<h2>')} и датой ${inlineCode('<time datetime="2026-05-15">15 мая</time>')}`,
      `Добавь ${inlineCode('<blockquote cite="https://example.com/book">')} с текстом цитаты`,
      `В ${inlineCode('<footer>')} статьи добавь ${inlineCode('<cite>')} с названием источника`,
      `Добавь в статью хотя бы один абзац ${inlineCode('<p>')}`
    ],
    theory: `<p>${inlineCode('<article>')} — это цельный материал: новость, рассказ или карточка. Его можно отделить от остальной страницы, и он останется понятным.</p><p>Тег ${inlineCode('<time>')} хранит дату в машиночитаемом виде: человек видит «15 мая», а атрибут ${inlineCode('datetime="2026-05-15"')} сообщает точную дату.</p><p>${inlineCode('<blockquote>')} выделяет цитату, а ${inlineCode('<cite>')} — источник. Текст цитаты можно взять любой; важно показать структуру.</p>${snippet('<article>\n  <header>\n    <h2>Название статьи</h2>\n    <time datetime="2026-01-01">1 января</time>\n  </header>\n  <p>Текст статьи.</p>\n</article>')}`,
    starter: '<!-- Собери статью с датой, цитатой и источником -->\n',
    test: async () => {
      const article = document.querySelector('article');
      if (!article) return { ok: false, message: 'Нужна статья <code>&lt;article&gt;</code>.' };
      const header = article.querySelector('header');
      const title = header ? header.querySelector('h2') : null;
      if (!header || !title || !__cq.norm(title.textContent)) {
        return { ok: false, message: 'В статье должна быть шапка <code>&lt;header&gt;</code> с непустым заголовком <code>h2</code>.' };
      }
      const time = header.querySelector('time[datetime="2026-05-15"]');
      if (!time || !__cq.norm(time.textContent)) {
        return { ok: false, message: 'В шапке статьи нужна дата <code>&lt;time datetime="2026-05-15"&gt;15 мая&lt;/time&gt;</code>.' };
      }
      const quote = article.querySelector('blockquote[cite="https://example.com/book"]');
      if (!quote || !__cq.norm(quote.textContent)) {
        return { ok: false, message: 'Добавь цитату <code>&lt;blockquote cite="https://example.com/book"&gt;</code> с текстом.' };
      }
      const articleFooter = article.querySelector('footer');
      const source = articleFooter ? articleFooter.querySelector('cite') : null;
      if (!source || !__cq.norm(source.textContent)) {
        return { ok: false, message: 'В подвале статьи <code>&lt;footer&gt;</code> нужен источник <code>&lt;cite&gt;</code>.' };
      }
      if (!article.querySelector('p') || !__cq.norm(article.querySelector('p').textContent)) {
        return { ok: false, message: 'Добавь в статью хотя бы один абзац <code>&lt;p&gt;</code> с текстом.' };
      }
      return { ok: true, message: 'Статья с датой и цитатой собрана!' };
    }
  },
  {
    title: 'Оглавление и якоря',
    desc: `Когда страница длинная, вверху делают оглавление. Ссылки в нём ведут к разделам по ${inlineCode('id')}: ${inlineCode('href="#html"')} открывает элемент с ${inlineCode('id="html"')}.`,
    goals: [
      `Создай ${inlineCode('<nav>')} со списком ${inlineCode('<ul>')} из трёх ссылок: на ${inlineCode('#html')}, ${inlineCode('#css')} и ${inlineCode('#js')} с текстами «HTML», «CSS» и «JavaScript»`,
      `Размести три раздела ${inlineCode('<section>')} с id ${inlineCode('html')}, ${inlineCode('css')} и ${inlineCode('js')}`,
      `В каждом разделе должен быть заголовок ${inlineCode('<h2>')} с названием раздела`
    ],
    theory: `<p>Якорь — это элемент с ${inlineCode('id')}. Ссылка с # ведёт к нему без перезагрузки страницы. Это удобно для оглавлений и больших материалов.</p><p>Внутри ${inlineCode('<nav>')} ссылки обычно оформляют списком. Так оглавление удобнее читать и перебирать с клавиатуры.</p>${snippet('<nav>\n  <ul>\n    <li><a href="#start">Начало</a></li>\n    <li><a href="#end">Конец</a></li>\n  </ul>\n</nav>')}`,
    starter: '<!-- Сделай оглавление и три раздела с id -->\n',
    test: async () => {
      const list = document.querySelector('nav ul');
      const links = list ? Array.from(list.querySelectorAll('a')) : [];
      const hrefs = links.map((link) => link.getAttribute('href'));
      const linkTexts = links.map((link) => __cq.norm(link.textContent).toLowerCase());
      if (!list || !hrefs.includes('#html') || !hrefs.includes('#css') || !hrefs.includes('#js')) {
        return { ok: false, message: 'В <code>&lt;nav&gt;</code> нужен список с тремя ссылками на <code>#html</code>, <code>#css</code> и <code>#js</code>.' };
      }
      if (!['html', 'css', 'javascript'].every((name) => linkTexts.includes(name))) {
        return { ok: false, message: 'Тексты ссылок должны быть «HTML», «CSS» и «JavaScript».' };
      }
      const checks = [['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript']];
      for (const [id, expected] of checks) {
        const section = document.querySelector(`section#${id}`);
        const heading = section ? section.querySelector('h2') : null;
        if (!section || !heading) {
          return { ok: false, message: `Нужен раздел <code>section#${id}</code> с заголовком <code>h2</code>.` };
        }
        if (__cq.norm(heading.textContent).toLowerCase() !== expected.toLowerCase()) {
          return { ok: false, message: `В разделе <code>#${id}</code> ожидается заголовок «${expected}».` };
        }
      }
      return { ok: true, message: 'Оглавление связано с разделами, якоря работают!' };
    }
  },
  {
    title: 'Таблица с итогом',
    desc: `У большой таблицы должны быть подпись и смысловые части. ${inlineCode('<thead>')} хранит заголовки, ${inlineCode('<tbody>')} — данные, ${inlineCode('<tfoot>')} — итог. Объединение ячеек делают атрибутом ${inlineCode('colspan')}.`,
    goals: [
      `Добавь к таблице ${inlineCode('<caption>Уроки вторника</caption>')}`,
      `Оформи строку заголовков как ${inlineCode('<thead>')} с тремя ячейками ${inlineCode('<th>')}`,
      `Оформи три строки данных в ${inlineCode('<tbody>')}, в каждой по три ${inlineCode('<td>')}`,
      `Добавь ${inlineCode('<tfoot>')} с одной ячейкой ${inlineCode('<td colspan="3">Всего: 3 урока</td>')}`
    ],
    theory: `<p>${inlineCode('<caption>')} — подпись таблицы, она объясняет, что в ней. ${inlineCode('<thead>')}, ${inlineCode('<tbody>')} и ${inlineCode('<tfoot>')} делят таблицу на смысловые части.</p><p>Атрибут ${inlineCode('colspan="3"')} растягивает одну ячейку на три столбца. Это удобно для итоговой строки.</p><p>Проверь, что все строки находятся внутри своих групп, а не висят прямо в ${inlineCode('<table>')}.</p>${snippet('<table>\n  <caption>Подпись</caption>\n  <thead>\n    <tr><th>Колонка 1</th><th>Колонка 2</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Значение</td><td>Значение</td></tr>\n  </tbody>\n</table>')}`,
    starter: `<table>\n  <tr>\n    <th>Урок</th>\n    <th>Кабинет</th>\n    <th>Учитель</th>\n  </tr>\n  <tr>\n    <td>Математика</td>\n    <td>201</td>\n    <td>Иванова</td>\n  </tr>\n</table>\n`,
    test: async () => {
      const table = document.querySelector('table');
      if (!table) return { ok: false, message: 'Таблица не найдена. Верни <code>&lt;table&gt;</code>.' };
      const caption = table.querySelector('caption');
      if (!caption || __cq.norm(caption.textContent).toLowerCase() !== 'уроки вторника') {
        return { ok: false, message: 'Добавь подпись <code>&lt;caption&gt;Уроки вторника&lt;/caption&gt;</code>.' };
      }
      const thead = table.querySelector('thead');
      const headers = thead ? Array.from(thead.querySelectorAll('th')) : [];
      if (!thead || headers.length < 3 || headers.some((th) => !__cq.norm(th.textContent))) {
        return { ok: false, message: 'В <code>&lt;thead&gt;</code> нужна строка с тремя непустыми <code>&lt;th&gt;</code>.' };
      }
      const tbody = table.querySelector('tbody');
      const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];
      if (!tbody || rows.length < 3) {
        return { ok: false, message: 'В <code>&lt;tbody&gt;</code> нужно минимум три строки данных.' };
      }
      const badRow = rows.find((row) => Array.from(row.querySelectorAll('td')).filter((cell) => __cq.norm(cell.textContent)).length < 3);
      if (badRow) {
        return { ok: false, message: 'В каждой строке <code>tbody</code> должно быть три непустые ячейки <code>td</code>.' };
      }
      const tfoot = table.querySelector('tfoot');
      const total = tfoot ? tfoot.querySelector('td[colspan="3"]') : null;
      if (!tfoot || !total || !__cq.norm(total.textContent).toLowerCase().includes('всего')) {
        return { ok: false, message: 'Добавь <code>&lt;tfoot&gt;</code> с ячейкой <code>td colspan="3"</code> и текстом «Всего: 3 урока».' };
      }
      if (table.children.length && Array.from(table.children).some((child) => child.tagName === 'TR')) {
        return { ok: false, message: 'Строки <code>tr</code> должны находиться внутри <code>thead</code>, <code>tbody</code> или <code>tfoot</code>, а не прямо в <code>table</code>.' };
      }
      return { ok: true, message: 'Таблица с подписью, группами и итогом готова!' };
    }
  },
  {
    title: 'Форма заявки',
    desc: `Форма собирает данные. Чтобы пользователь понимал, что вводить, каждому полю нужна подпись ${inlineCode('<label>')}, связанная с полем через ${inlineCode('for')} и ${inlineCode('id')}.`,
    goals: [
      `Создай ${inlineCode('<form>')} с ${inlineCode('<fieldset>')} и ${inlineCode('<legend>Заявка в клуб</legend>')}`,
      `Добавь ${inlineCode('<label for="name">Имя</label>')} и ${inlineCode('<input id="name" name="name" type="text" required>')}`,
      `Добавь ${inlineCode('<label for="email">Почта</label>')} и ${inlineCode('<input id="email" name="email" type="email" required>')}`,
      `Добавь ${inlineCode('<select id="grade" name="grade">')} с тремя ${inlineCode('<option>')} и кнопку ${inlineCode('<button type="submit">Отправить</button>')}`
    ],
    theory: `<p>${inlineCode('<label for="nick">')} и ${inlineCode('id="nick"')} связывают подпись и поле. Если они совпадают, клик по подписи ставит курсор в поле, а скринридер читает его название.</p><p>Тип поля подсказывает браузеру формат: ${inlineCode('type="email"')} проверит почту, ${inlineCode('type="number"')} — число. Атрибут ${inlineCode('required')} делает поле обязательным.</p><p>${inlineCode('<fieldset>')} и ${inlineCode('<legend>')} группируют связанные поля и дают группе название.</p>${snippet('<form>\n  <fieldset>\n    <legend>Контакты</legend>\n    <label for="nick">Ник</label>\n    <input id="nick" name="nick" type="text">\n    <button type="submit">Отправить</button>\n  </fieldset>\n</form>')}`,
    starter: `<form>\n  <!-- Добавь fieldset, legend, подписи, поля и кнопку -->\n</form>\n`,
    test: async () => {
      const form = document.querySelector('form');
      if (!form) return { ok: false, message: 'Нужна форма <code>&lt;form&gt;</code>.' };
      const fieldset = form.querySelector('fieldset');
      const legend = fieldset ? fieldset.querySelector('legend') : null;
      if (!fieldset || !legend || __cq.norm(legend.textContent).toLowerCase() !== 'заявка в клуб') {
        return { ok: false, message: 'Внутри формы нужен <code>&lt;fieldset&gt;</code> с <code>&lt;legend&gt;Заявка в клуб&lt;/legend&gt;</code>.' };
      }
      const nameLabel = form.querySelector('label[for="name"]');
      const nameInput = form.querySelector('input#name');
      if (!nameLabel || !nameInput || nameInput.getAttribute('type') !== 'text' || !nameInput.hasAttribute('required')) {
        return { ok: false, message: 'Добавь подпись <code>label[for="name"]</code> и обязательное поле <code>input#name</code> с типом text.' };
      }
      const emailLabel = form.querySelector('label[for="email"]');
      const emailInput = form.querySelector('input#email');
      if (!emailLabel || !emailInput || emailInput.getAttribute('type') !== 'email' || !emailInput.hasAttribute('required')) {
        return { ok: false, message: 'Добавь подпись <code>label[for="email"]</code> и обязательное поле <code>input#email</code> с типом email.' };
      }
      if (__cq.norm(nameLabel.textContent) !== 'Имя' || __cq.norm(emailLabel.textContent) !== 'Почта') {
        return { ok: false, message: 'Тексты подписей должны быть «Имя» и «Почта».' };
      }
      const select = form.querySelector('select#grade');
      const options = select ? Array.from(select.querySelectorAll('option')).filter((option) => __cq.norm(option.textContent)) : [];
      if (!select || options.length < 3) {
        return { ok: false, message: 'Добавь <code>&lt;select id="grade" name="grade"&gt;</code> с тремя непустыми вариантами.' };
      }
      const button = form.querySelector('button[type="submit"]');
      if (!button || !__cq.norm(button.textContent)) {
        return { ok: false, message: 'Добавь кнопку <code>&lt;button type="submit"&gt;Отправить&lt;/button&gt;</code>.' };
      }
      return { ok: true, message: 'Форма с подписями, полями и кнопкой собрана!' };
    }
  },
  {
    title: 'Картинка с подписью',
    desc: `Изображение несёт смысл, поэтому ему нужен ${inlineCode('alt')} — текст для тех, кто не видит картинку. Подпись оформляют через ${inlineCode('<figure>')} и ${inlineCode('<figcaption>')}.`,
    goals: [
      `Добавь изображению ${inlineCode('alt="Два круга"')}`,
      `Оберни изображение в ${inlineCode('<figure>')}`,
      `Добавь подпись ${inlineCode('<figcaption>Наша картинка</figcaption>')}`
    ],
    theory: `<p>${inlineCode('alt')} — это не подпись под картинкой, а её краткое описание. Если изображение декоративное, ${inlineCode('alt=""')} оставляют пустым, но для смыслового изображения описание обязательно.</p><p>${inlineCode('<figure>')} объединяет картинку и подпись, а ${inlineCode('<figcaption>')} показывает эту подпись. Это семантическая пара, как ${inlineCode('<table>')} и ${inlineCode('<caption>')}.</p><p>В заготовке картинка уже есть — тебе нужно сделать её доступной и подписанной.</p>${snippet('<figure>\n  <img src="..." alt="Краткое описание">\n  <figcaption>Подпись к картинке</figcaption>\n</figure>')}`,
    starter: `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='160'%3E%3Crect width='260' height='160' rx='18' fill='%231b2148'/%3E%3Ccircle cx='86' cy='76' r='30' fill='%238b7bff'/%3E%3Ccircle cx='170' cy='76' r='30' fill='%2322d3ee'/%3E%3C/svg%3E">\n`,
    test: async () => {
      const figure = document.querySelector('figure');
      const image = figure ? figure.querySelector('img') : document.querySelector('img');
      if (!figure) return { ok: false, message: 'Оберни изображение в <code>&lt;figure&gt;</code>.' };
      if (!image) return { ok: false, message: 'Внутри <code>&lt;figure&gt;</code> не найдено изображение. Верни его из заготовки.' };
      const alt = __cq.norm(image.getAttribute('alt')).toLowerCase();
      if (alt !== 'два круга') {
        return { ok: false, message: 'У изображения должен быть <code>alt="Два круга"</code>.' };
      }
      const caption = figure.querySelector('figcaption');
      if (!caption || __cq.norm(caption.textContent).toLowerCase() !== 'наша картинка') {
        return { ok: false, message: 'Добавь <code>&lt;figcaption&gt;Наша картинка&lt;/figcaption&gt;</code>.' };
      }
      return { ok: true, message: 'Изображение получило описание и подпись!' };
    }
  },
  {
    title: 'Секреты и подсказки',
    desc: `Раскрывающиеся блоки помогают спрятать ответ до клика. Для них есть ${inlineCode('<details>')} и ${inlineCode('<summary>')}. Атрибут ${inlineCode('open')} открывает блок сразу.`,
    goals: [
      `Создай три блока ${inlineCode('<details>')}`,
      `В каждом блоке сделай ${inlineCode('<summary>')} с вопросом и ${inlineCode('<p>')} с ответом`,
      `Один из блоков должен быть открыт сразу с помощью атрибута ${inlineCode('open')}`
    ],
    theory: `<p>${inlineCode('<details>')} — контейнер, который умеет сворачиваться. ${inlineCode('<summary>')} — видимая строка-заголовок. Всё остальное содержимое скрыто, пока пользователь не нажмёт на заголовок.</p><p>Атрибут ${inlineCode('open')} делает блок раскрытым по умолчанию. Его удобно использовать для первого вопроса или важной подсказки.</p><p>Этот приём часто применяют в FAQ и подсказках: вопрос виден, ответ — по клику.</p>${snippet('<details>\n  <summary>Вопрос?</summary>\n  <p>Ответ.</p>\n</details>')}`,
    starter: '<!-- Добавь три блока details: вопрос в summary, ответ в p -->\n',
    test: async () => {
      const details = Array.from(document.querySelectorAll('details'));
      if (details.length < 3) return { ok: false, message: `Нужно три блока <code>&lt;details&gt;</code>, сейчас ${details.length}.` };
      const bad = details.find((item) => {
        const summary = item.querySelector('summary');
        const answer = item.querySelector('p');
        return !summary || !__cq.norm(summary.textContent) || !answer || !__cq.norm(answer.textContent);
      });
      if (bad) return { ok: false, message: 'В каждом <code>details</code> нужны непустые <code>summary</code> и <code>p</code>.' };
      if (!details.some((item) => item.hasAttribute('open'))) {
        return { ok: false, message: 'Добавь атрибут <code>open</code> хотя бы одному блоку <code>details</code>.' };
      }
      return { ok: true, message: 'FAQ из трёх раскрывающихся блоков готов!' };
    }
  },
  {
    title: 'План на неделю',
    desc: `Списки можно вкладывать друг в друга. Такой план показывает не только дни, но и дела внутри каждого дня.`,
    goals: [
      `Создай нумерованный список ${inlineCode('<ol>')} с тремя пунктами ${inlineCode('<li>')}`,
      `Внутри каждого пункта добавь вложенный маркированный список ${inlineCode('<ul>')} минимум с двумя ${inlineCode('<li>')}`
    ],
    theory: `<p>${inlineCode('<ol>')} нумерует пункты, ${inlineCode('<ul>')} просто ставит маркеры. Вложенный список всегда находится внутри родительского пункта ${inlineCode('<li>')}.</p><p>Вложенность работает как матрёшка: открыли пункт, внутри него открыли список, добавили пункты, закрыли список, закрыли пункт.</p>${snippet('<ol>\n  <li>Первый день\n    <ul>\n      <li>Дело 1</li>\n      <li>Дело 2</li>\n    </ul>\n  </li>\n</ol>')}`,
    starter: '<!-- Составь план на три дня с вложенными списками -->\n',
    test: async () => {
      const outer = document.querySelector('ol');
      const days = outer ? Array.from(outer.children).filter((child) => child.tagName === 'LI') : [];
      if (!outer || days.length !== 3) {
        return { ok: false, message: 'Нужен <code>&lt;ol&gt;</code> ровно с тремя прямыми пунктами <code>li</code>.' };
      }
      for (let i = 0; i < days.length; i += 1) {
        const nested = Array.from(days[i].children).find((child) => child.tagName === 'UL');
        const tasks = nested ? Array.from(nested.children).filter((child) => child.tagName === 'LI' && __cq.norm(child.textContent)) : [];
        if (!nested || tasks.length < 2) {
          return { ok: false, message: `В пункте ${i + 1} нужен вложенный <code>&lt;ul&gt;</code> минимум с двумя делами.` };
        }
      }
      return { ok: true, message: 'План на неделю с вложенными делами готов!' };
    }
  },
  {
    title: 'Доступная кнопка',
    desc: `Иногда кнопка содержит только иконку или символ. Тогда её смысл нужно передать словами через ${inlineCode('aria-label')}. А ссылка-пропуск помогает быстро перейти к содержанию.`,
    goals: [
      `Добавь ссылку ${inlineCode('<a class="skip-link" href="#content">К содержанию</a>')}`,
      `Создай ${inlineCode('<main id="content">')} с ${inlineCode('<section aria-labelledby="section-title">')} и заголовком ${inlineCode('<h2 id="section-title">Мой раздел</h2>')}`,
      `Добавь кнопку ${inlineCode('<button type="button" id="favorite" aria-label="Добавить в избранное">★</button>')}`
    ],
    theory: `<p>Программы чтения с экрана не видят картинку или символ. ${inlineCode('aria-label')} задаёт словесное имя для элемента, у которого нет понятного текста.</p><p>${inlineCode('aria-labelledby')} связывает раздел с другим элементом по ${inlineCode('id')}: название берётся из этого элемента.</p><p>Ссылка-пропуск в самом начале страницы помогает сразу перейти к ${inlineCode('<main>')} и пропустить повторяющуюся навигацию.</p>${snippet('<a href="#main">К содержанию</a>\n<main id="main">\n  <section aria-labelledby="title">\n    <h2 id="title">Раздел</h2>\n  </section>\n</main>')}`,
    starter: '<!-- Добавь ссылку к содержанию, main, section и доступную кнопку -->\n',
    test: async () => {
      const skip = document.querySelector('a.skip-link');
      if (!skip || skip.getAttribute('href') !== '#content' || !__cq.norm(skip.textContent).toLowerCase().includes('содержанию')) {
        return { ok: false, message: 'Добавь ссылку <code>&lt;a class="skip-link" href="#content"&gt;К содержанию&lt;/a&gt;</code>.' };
      }
      const main = document.querySelector('main#content');
      if (!main) return { ok: false, message: 'Нужен <code>&lt;main id="content"&gt;</code>.' };
      const section = main.querySelector('section[aria-labelledby]');
      if (!section) return { ok: false, message: 'Внутри <code>main</code> нужен <code>section</code> с атрибутом <code>aria-labelledby</code>.' };
      const labelId = section.getAttribute('aria-labelledby');
      const heading = document.getElementById(labelId);
      if (!heading || heading.tagName !== 'H2' || !__cq.norm(heading.textContent)) {
        return { ok: false, message: 'Атрибут <code>aria-labelledby</code> должен ссылаться на непустой <code>h2</code>.' };
      }
      const button = document.querySelector('button#favorite');
      if (!button || button.getAttribute('type') !== 'button' || !__cq.norm(button.getAttribute('aria-label')).toLowerCase().includes('избранное')) {
        return { ok: false, message: 'Добавь кнопку <code>button#favorite</code> с <code>aria-label="Добавить в избранное"</code>.' };
      }
      return { ok: true, message: 'Кнопка и ссылка теперь понятны программам чтения с экрана!' };
    }
  },
  {
    title: 'Мини-страница «Мой кружок»',
    desc: `Собери всё вместе: шапку, навигацию, содержание, таблицу и форму заявки. Это мини-проект по HTML.`,
    goals: [
      `В шапке оставь заголовок ${inlineCode('<h1>Мой кружок</h1>')}`,
      `Добавь в навигацию три ссылки на ${inlineCode('#about')}, ${inlineCode('#schedule')} и ${inlineCode('#join')}`,
      `В разделе ${inlineCode('#about')} напиши абзац о кружке`,
      `В ${inlineCode('#schedule')} добавь таблицу минимум с двумя строками, в каждой минимум две ячейки ${inlineCode('<td>')}`,
      `В ${inlineCode('#join')} добавь форму с полем ввода и кнопкой отправки`,
      `В подвале добавь короткую подпись`
    ],
    theory: `<p>Мини-страница — это не набор случайных тегов, а связная структура. Шапка задаёт тему, навигация помогает перейти к разделам, основная часть раскрывает содержание, а подвал завершает страницу.</p><p>В таблице расписания достаточно строк и ячеек; в форме заявки важны подпись, поле и кнопка. Проверь, что ссылки ведут на существующие ${inlineCode('id')}.</p><p>Не бойся добавлять свой текст и детали. Главное — сохранить структуру и смысл.</p>`,
    starter: `<header>\n  <h1>Мой кружок</h1>\n</header>\n<nav>\n  <!-- Добавь три ссылки -->\n</nav>\n<main>\n  <section id="about">\n    <!-- Расскажи о кружке -->\n  </section>\n  <section id="schedule">\n    <!-- Добавь таблицу -->\n  </section>\n  <section id="join">\n    <!-- Добавь форму -->\n  </section>\n</main>\n<footer>\n  <!-- Добавь подпись -->\n</footer>\n`,
    test: async () => {
      const header = document.querySelector('header');
      const h1 = header ? header.querySelector('h1') : null;
      if (!h1 || __cq.norm(h1.textContent).toLowerCase() !== 'мой кружок') {
        return { ok: false, message: 'В шапке нужен заголовок <code>&lt;h1&gt;Мой кружок&lt;/h1&gt;</code>.' };
      }
      const links = Array.from(document.querySelectorAll('nav a'));
      const hrefs = links.map((link) => link.getAttribute('href'));
      if (!['#about', '#schedule', '#join'].every((href) => hrefs.includes(href))) {
        return { ok: false, message: 'В навигации нужны ссылки на <code>#about</code>, <code>#schedule</code> и <code>#join</code>.' };
      }
      const about = document.querySelector('section#about');
      if (!about || !__cq.norm(about.textContent)) {
        return { ok: false, message: 'В разделе <code>#about</code> нужен текст о кружке.' };
      }
      const schedule = document.querySelector('section#schedule');
      const tableRows = schedule ? Array.from(schedule.querySelectorAll('table tr')) : [];
      if (!schedule || tableRows.length < 2) {
        return { ok: false, message: 'В разделе <code>#schedule</code> нужна таблица минимум с двумя строками.' };
      }
      const badRow = tableRows.find((row) => Array.from(row.querySelectorAll('td')).length < 2);
      if (badRow) {
        return { ok: false, message: 'В каждой строке таблицы нужно минимум две ячейки <code>td</code>.' };
      }
      const join = document.querySelector('section#join');
      const form = join ? join.querySelector('form') : null;
      const input = form ? form.querySelector('input') : null;
      const submit = form ? form.querySelector('button[type="submit"]') : null;
      if (!form || !input || !submit) {
        return { ok: false, message: 'В разделе <code>#join</code> нужна форма с полем ввода и кнопкой отправки.' };
      }
      const footer = document.querySelector('footer');
      if (!footer || !__cq.norm(footer.textContent)) {
        return { ok: false, message: 'Добавь в подвал короткую подпись.' };
      }
      return { ok: true, message: 'Мини-страница кружка собрана! Ты использовал семантику, таблицу и форму.' };
    }
  }
];

const JS_STEP2_TASKS = [
  {
    title: 'Приветствие по имени',
    desc: `Поля ввода хранят текст в свойстве ${inlineCode('value')}. Прочитай значение, убери лишние пробелы и покажи персональное приветствие.`,
    goals: [
      `По клику на ${inlineCode('#helloBtn')} читай значение ${inlineCode('#nameInput')}`,
      `Убирай лишние пробелы через ${inlineCode('trim()')}`,
      `Если имя пустое — выведи в ${inlineCode('#greeting')} текст «Введи имя»`,
      `Иначе выведи «Привет, ИМЯ!» — например, «Привет, Аня!»`
    ],
    theory: `<p>${inlineCode('input.value')} — это строка с текстом поля. Она может содержать пробелы в начале и в конце, поэтому перед проверкой полезно вызвать ${inlineCode('.trim()')}.</p><p>Условие ${inlineCode('if (name)')} сработает для непустой строки. Если имя есть, собери приветствие через шаблонную строку: ${inlineCode('`Привет, ${name}!`')}.</p><p>Обработчик клика подключают через ${inlineCode("addEventListener('click', ...)")}. Он должен читать поле в момент нажатия, а не один раз при загрузке.</p>${snippet("const input = document.getElementById('nick');\nconst button = document.getElementById('send');\nbutton.addEventListener('click', () => {\n  const nick = input.value.trim();\n  console.log(nick ? 'Привет, ' + nick : 'Введи имя');\n});")}`,
    starter: `const nameInput = document.getElementById('nameInput');
const helloBtn = document.getElementById('helloBtn');
const greeting = document.getElementById('greeting');

// 1. Прочитай nameInput.value и убери пробелы через trim().
// 2. Если имя пустое — выведи в greeting «Введи имя».
// 3. Иначе выведи «Привет, ИМЯ!».
`,
    html: `<h1>Знакомство</h1>
<label for="nameInput">Как тебя зовут?</label>
<input id="nameInput" type="text" placeholder="Имя">
<button id="helloBtn" type="button">Поздороваться</button>
<p id="greeting">Здесь появится приветствие.</p>`,
    test: async () => {
      const input = document.querySelector('#nameInput');
      const button = document.querySelector('#helloBtn');
      const greeting = document.querySelector('#greeting');
      if (!input || !button || !greeting) return { ok: false, message: 'Не найдены элементы задания. Верни разметку из заготовки.' };
      __cq.setValue('#nameInput', '  Аня  ');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(greeting.textContent) !== 'Привет, Аня!') {
        return { ok: false, message: `После ввода «Аня» ожидается «Привет, Аня!», а сейчас «${__cq.esc(__cq.norm(greeting.textContent) || 'пусто')}».` };
      }
      __cq.setValue('#nameInput', '   ');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(greeting.textContent) !== 'Введи имя') {
        return { ok: false, message: 'При пустом имени нужно вывести «Введи имя».' };
      }
      __cq.setValue('#nameInput', '  Петя ');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(greeting.textContent) !== 'Привет, Петя!') {
        return { ok: false, message: 'Имя должно обрезаться по краям: для «  Петя » нужен текст «Привет, Петя!».' };
      }
      return { ok: true, message: 'Приветствие работает и аккуратно обрабатывает пробелы!' };
    }
  },
  {
    title: 'Звёздный рейтинг',
    desc: `Один и тот же обработчик можно повесить на группу кнопок. Найди все звёзды через ${inlineCode('querySelectorAll')}, перебери их и научи переключать класс ${inlineCode('active')}.`,
    goals: [
      `Каждой кнопке ${inlineCode('.star')} добавь обработчик клика`,
      `Клик переключает класс ${inlineCode('active')} именно у этой звезды`,
      `После каждого клика обновляй ${inlineCode('#starsCount')}: «Активных звёзд: N»`
    ],
    theory: `<p>${inlineCode('querySelectorAll')} возвращает коллекцию элементов. Её можно перебрать через ${inlineCode('forEach')}. Внутри обработчика ${inlineCode('button')} — это конкретная нажатая звезда.</p><p>Метод ${inlineCode('classList.toggle')} добавляет класс, если его нет, и убирает, если он есть. После этого полезно пересчитать активные звёзды: ${inlineCode("document.querySelectorAll('.star.active').length")}.</p>${snippet("const cards = document.querySelectorAll('.demo-card');\ncards.forEach((card) => {\n  card.addEventListener('click', () => {\n    card.classList.toggle('chosen');\n  });\n});")}`,
    extraCss: `.stars { display: flex; gap: 6px; justify-content: center; margin: 12px 0; }
.stars .star { width: 44px; height: 44px; margin: 0; padding: 0; display: grid; place-items: center; background: #171b36; color: #5b6193; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; font-size: 24px; line-height: 1; box-shadow: none; }
.stars .star.active { color: #ffd166; border-color: #ffd166; background: rgba(255,209,102,.12); transform: scale(1.05); }`,
    starter: `const stars = document.querySelectorAll('.star');
const countText = document.getElementById('starsCount');

// Каждой звезде добавь обработчик клика.
// Он переключает класс active и обновляет текст «Активных звёзд: N».
`,
    html: `<h1>Оцени идею</h1>
<div class="stars" id="starBox">
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
  <button class="star" type="button">★</button>
</div>
<p id="starsCount">Активных звёзд: 0</p>`,
    test: async () => {
      const stars = Array.from(document.querySelectorAll('.star'));
      const count = document.querySelector('#starsCount');
      if (stars.length < 5 || !count) return { ok: false, message: 'Звёзды или счётчик не найдены. Верни разметку из заготовки.' };
      stars[0].click();
      await __cq.wait(20);
      if (!stars[0].classList.contains('active') || __cq.norm(count.textContent) !== 'Активных звёзд: 1') {
        return { ok: false, message: 'После клика по первой звезде она должна стать активной, а счётчик — «Активных звёзд: 1».' };
      }
      stars[2].click();
      stars[4].click();
      await __cq.wait(20);
      if (__cq.norm(count.textContent) !== 'Активных звёзд: 3') {
        return { ok: false, message: 'После трёх активных звёзд счётчик должен показывать 3.' };
      }
      stars[0].click();
      await __cq.wait(20);
      if (stars[0].classList.contains('active') || __cq.norm(count.textContent) !== 'Активных звёзд: 2') {
        return { ok: false, message: 'Повторный клик должен снимать класс active и уменьшать счётчик.' };
      }
      return { ok: true, message: 'Рейтинг переключает звёзды и считает активные!' };
    }
  },
  {
    title: 'Корзина с суммой',
    desc: `Массив может хранить не только строки, но и объекты. У каждого товара есть название и цена. Выведи товары в список и посчитай общую сумму.`,
    goals: [
      `Для каждого товара из массива ${inlineCode('items')} добавь в ${inlineCode('#cartList')} пункт ${inlineCode('<li>')} формата «Название — цена ₽»`,
      `Посчитай сумму всех цен и выведи в ${inlineCode('#cartTotal')}: «Итого: 95 ₽»`,
      `Для создания элементов используй ${inlineCode('document.createElement')} или безопасную сборку DOM`
    ],
    theory: `<p>Объект описывает один предмет: ${inlineCode("{ name: 'Ручка', price: 30 }")}. Массив объектов — это список таких предметов.</p><p>Чтобы получить сумму, заведи переменную ${inlineCode('let total = 0')} до цикла и прибавляй цену каждого товара. Итог выведи после цикла.</p><p>Если собираешь HTML через ${inlineCode('innerHTML')}, будь осторожен с пользовательским текстом. В этом задании данные уже даны, но привычка создавать элементы через ${inlineCode('createElement')} полезнее.</p>${snippet("const items = [{ name: 'Книга', price: 200 }];\nlet sum = 0;\nitems.forEach((item) => {\n  sum += item.price;\n});\nconsole.log('Сумма:', sum);")}`,
    starter: `const items = [
  { name: 'Тетрадь', price: 45 },
  { name: 'Ручка', price: 30 },
  { name: 'Ластик', price: 20 }
];
const list = document.getElementById('cartList');
const totalText = document.getElementById('cartTotal');

// Выведи каждый товар в li в формате: «Название — 45 ₽».
// Посчитай сумму и запиши: «Итого: 95 ₽».
`,
    html: `<h1>Корзина</h1>
<ul id="cartList"></ul>
<p id="cartTotal">Итого: 0 ₽</p>`,
    test: async () => {
      const list = document.querySelector('#cartList');
      const total = document.querySelector('#cartTotal');
      if (!list || !total) return { ok: false, message: 'Список или итог не найдены. Верни разметку из заготовки.' };
      const rows = Array.from(list.querySelectorAll('li'));
      if (rows.length !== 3) return { ok: false, message: `В списке должно быть 3 товара, сейчас ${rows.length}.` };
      const expected = ['Тетрадь — 45 ₽', 'Ручка — 30 ₽', 'Ластик — 20 ₽'];
      for (let i = 0; i < expected.length; i += 1) {
        if (__cq.norm(rows[i].textContent) !== expected[i]) {
          return { ok: false, message: `В${i + 1}-м пункте ожидается «${expected[i]}», а сейчас «${__cq.esc(__cq.norm(rows[i].textContent) || 'пусто')}».` };
        }
      }
      if (__cq.norm(total.textContent) !== 'Итого: 95 ₽') {
        return { ok: false, message: 'Внизу должна быть сумма: «Итого: 95 ₽».' };
      }
      return { ok: true, message: 'Корзина вывела товары и посчитала сумму!' };
    }
  },
  {
    title: 'Код-замок',
    desc: `Условие может не только показать текст, но и изменить оформление. Сделаем замок, который открывается по секретному коду и меняет класс.`,
    goals: [
      `По клику на ${inlineCode('#openBtn')} проверяй ${inlineCode("codeInput.value.trim()")}`,
      `Если код равен ${inlineCode("'2026'")} — добавь замку ${inlineCode('#lock')} класс ${inlineCode('open')}, замени символ на 🔓 и выведи «Доступ разрешён»`,
      `Иначе убери класс ${inlineCode('open')}, верни 🔒 и выведи «Неверный код»`
    ],
    theory: `<p>Сравнение строк чувствительно к лишним пробелам. ${inlineCode('trim()')} уберёт пробелы по краям, но не изменит цифры внутри.</p><p>${inlineCode('classList.add')} и ${inlineCode('classList.remove')} управляют классом, а ${inlineCode('textContent')} меняет видимый текст и символ замка.</p><p>Условие ${inlineCode("if (code === '2026')")} должно сравнивать строки. Если сравнивать число и строку через ${inlineCode('===')}, результат будет предсказуемее после ${inlineCode('Number')} или прямого сравнения строк.</p>${snippet("if (value === 'secret') {\n  box.classList.add('ok');\n} else {\n  box.classList.remove('ok');\n}")}`,
    extraCss: `.lock { width: 84px; height: 84px; margin: 10px auto; display: grid; place-items: center; font-size: 38px; background: #171b36; border: 1px solid rgba(255,255,255,.12); border-radius: 20px; }
.lock.open { background: rgba(52,211,153,.15); border-color: #34d399; box-shadow: 0 0 24px rgba(52,211,153,.3); }`,
    starter: `const codeInput = document.getElementById('codeInput');
const openBtn = document.getElementById('openBtn');
const lock = document.getElementById('lock');
const message = document.getElementById('lockMessage');

// По клику проверь codeInput.value.trim().
// Если код '2026' — добавь замку класс open, поставь символ 🔓 и текст «Доступ разрешён».
// Иначе убери класс open, верни 🔒 и текст «Неверный код».
`,
    html: `<h1>Секретный замок</h1>
<div id="lock" class="lock">🔒</div>
<label for="codeInput">Код</label>
<input id="codeInput" type="text" placeholder="Введи код">
<button id="openBtn" type="button">Открыть</button>
<p id="lockMessage">Введи код и нажми кнопку.</p>`,
    test: async () => {
      const lock = document.querySelector('#lock');
      const input = document.querySelector('#codeInput');
      const button = document.querySelector('#openBtn');
      const message = document.querySelector('#lockMessage');
      if (!lock || !input || !button || !message) return { ok: false, message: 'Элементы замка не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#codeInput', '1111');
      button.click();
      await __cq.wait(20);
      if (__cq.norm(message.textContent) !== 'Неверный код' || lock.classList.contains('open') || !lock.textContent.includes('🔒')) {
        return { ok: false, message: 'Для неверного кода нужны текст «Неверный код», символ 🔒 и отсутствие класса open.' };
      }
      __cq.setValue('#codeInput', ' 2026 ');
      button.click();
      await __cq.wait(20);
      if (__cq.norm(message.textContent) !== 'Доступ разрешён' || !lock.classList.contains('open') || !lock.textContent.includes('🔓')) {
        return { ok: false, message: 'Для кода 2026 нужны текст «Доступ разрешён», символ 🔓 и класс open.' };
      }
      return { ok: true, message: 'Замок открывается по коду и меняет оформление!' };
    }
  },
  {
    title: 'Поиск по списку',
    desc: `Событие ${inlineCode('input')} срабатывает при каждом изменении поля. С его помощью можно фильтровать список: оставлять только подходящие строки.`,
    goals: [
      `Слушай событие ${inlineCode('input')} у поля ${inlineCode('#searchInput')}`,
      `Скрывай строки ${inlineCode('#bookList li')}, в тексте которых нет запроса. Сравнение — без учёта регистра`,
      `Показывай подходящие строки и обновляй ${inlineCode('#searchResult')}: «Найдено: N»`
    ],
    theory: `<p>${inlineCode("searchInput.addEventListener('input', ...)")} реагирует на ввод. Запрос можно привести к нижнему регистру через ${inlineCode('toLowerCase()')}, а затем искать его в названии книги.</p><p>У элемента есть свойство ${inlineCode('hidden')}: ${inlineCode('true')} скрывает его, ${inlineCode('false')} показывает. Также можно менять ${inlineCode('style.display')}.</p><p>${inlineCode('forEach')} удобно использовать, чтобы пройти по всем пунктам и посчитать видимые.</p>${snippet("input.addEventListener('input', () => {\n  const query = input.value.toLowerCase();\n  items.forEach((item) => {\n    item.hidden = !item.textContent.toLowerCase().includes(query);\n  });\n});")}`,
    starter: `const searchInput = document.getElementById('searchInput');
const books = document.querySelectorAll('#bookList li');
const result = document.getElementById('searchResult');

// При событии input ищи книги, в названии которых есть текст запроса.
// Сравнение не должно зависеть от регистра.
// Лишние книги скрывай, подходящие показывай.
// Обновляй: «Найдено: N».
`,
    html: `<h1>Поиск книг</h1>
<label for="searchInput">Название</label>
<input id="searchInput" type="search" placeholder="Например, принц">
<ul id="bookList">
  <li>Гарри Поттер</li>
  <li>Властелин колец</li>
  <li>Приключения Тома Сойера</li>
  <li>Маленький принц</li>
</ul>
<p id="searchResult">Найдено: 4</p>`,
    test: async () => {
      const list = document.querySelector('#bookList');
      const result = document.querySelector('#searchResult');
      if (!list || !result) return { ok: false, message: 'Список или результат поиска не найдены.' };
      const visibleItems = () => Array.from(list.querySelectorAll('li')).filter((item) => !item.hidden && getComputedStyle(item).display !== 'none');
      __cq.setValue('#searchInput', 'ПРИНЦ');
      await __cq.wait(30);
      if (visibleItems().length !== 1 || __cq.norm(result.textContent) !== 'Найдено: 1') {
        return { ok: false, message: 'По запросу «ПРИНЦ» должна остаться одна книга и текст «Найдено: 1».' };
      }
      __cq.setValue('#searchInput', '');
      await __cq.wait(30);
      if (visibleItems().length !== 4 || __cq.norm(result.textContent) !== 'Найдено: 4') {
        return { ok: false, message: 'При пустом запросе нужно снова показать все четыре книги.' };
      }
      __cq.setValue('#searchInput', 'нет такой книги');
      await __cq.wait(30);
      if (visibleItems().length !== 0 || __cq.norm(result.textContent) !== 'Найдено: 0') {
        return { ok: false, message: 'Если совпадений нет, должен остаться пустой список и «Найдено: 0».' };
      }
      return { ok: true, message: 'Поиск фильтрует книги без учёта регистра!' };
    }
  },
  {
    title: 'Средний балл',
    desc: `Функция может принимать значения и возвращать результат. Напиши небольшую функцию для среднего балла и покажи его с одним знаком после запятой.`,
    goals: [
      `Напиши функцию ${inlineCode('getAverage(a, b, c)')}, которая возвращает среднее арифметическое`,
      `По клику на ${inlineCode('#averageBtn')} читай три поля и переводи значения в числа через ${inlineCode('Number')}`,
      `Выведи в ${inlineCode('#averageResult')} строку «Средний балл: 4.7» — с одним знаком после точки`
    ],
    theory: `<p>Функция принимает аргументы и возвращает значение через ${inlineCode('return')}. Её результат можно сохранить в переменную.</p><p>${inlineCode('Number(value)')} превращает строку из поля в число. ${inlineCode('toFixed(1)')} возвращает строку с одним знаком после точки; для оценки 4 получится «4.0».</p><p>Проверь, что среднее считается по трём значениям, а не только по первым двум.</p>${snippet("function average(a, b) {\n  return (a + b) / 2;\n}\nconst value = Number(field.value);\nresult.textContent = value.toFixed(1);")}`,
    starter: `const averageBtn = document.getElementById('averageBtn');
const result = document.getElementById('averageResult');

// Напиши функцию getAverage(a, b, c).
// По клику прочитай поля mark1, mark2, mark3 и переведи их в числа.
// Выведи «Средний балл: 4.7».
`,
    html: `<h1>Средний балл</h1>
<label for="mark1">Оценка 1</label>
<input id="mark1" type="number" min="1" max="5" value="4">
<label for="mark2">Оценка 2</label>
<input id="mark2" type="number" min="1" max="5" value="5">
<label for="mark3">Оценка 3</label>
<input id="mark3" type="number" min="1" max="5" value="4">
<button id="averageBtn" type="button">Посчитать</button>
<p id="averageResult">Результат появится здесь.</p>`,
    test: async () => {
      const button = document.querySelector('#averageBtn');
      const result = document.querySelector('#averageResult');
      if (!button || !result) return { ok: false, message: 'Кнопка или поле результата не найдены.' };
      __cq.setValue('#mark1', '5');
      __cq.setValue('#mark2', '4');
      __cq.setValue('#mark3', '5');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(result.textContent) !== 'Средний балл: 4.7') {
        return { ok: false, message: `Для 5, 4 и 5 ожидается «Средний балл: 4.7», а сейчас «${__cq.esc(__cq.norm(result.textContent) || 'пусто')}».` };
      }
      __cq.setValue('#mark1', '3');
      __cq.setValue('#mark2', '3');
      __cq.setValue('#mark3', '3');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(result.textContent) !== 'Средний балл: 3.0') {
        return { ok: false, message: 'Для 3, 3 и 3 нужно вывести «Средний балл: 3.0» — важен один знак после точки.' };
      }
      return { ok: true, message: 'Функция считает средний балл и форматирует результат!' };
    }
  },
  {
    title: 'Колесо фортуны',
    desc: `Случайный выбор — частая задача в играх. ${inlineCode('Math.random()')} даёт число от 0 до 1, а ${inlineCode('Math.floor')} помогает получить индекс массива.`,
    goals: [
      `По клику на ${inlineCode('#wheelBtn')} выбери случайный элемент массива ${inlineCode('choices')}`,
      `Покажи выбор в ${inlineCode('#wheelChoice')} в формате «Сегодня: ...»`,
      `Не используй фиксированное значение — выбор должен быть случайным`
    ],
    theory: `<p>${inlineCode('Math.random()')} возвращает число от 0 включительно до 1 не включительно. Умножь его на ${inlineCode('choices.length')}, затем возьми ${inlineCode('Math.floor')} — получится целый индекс.</p><p>Последовательность ${inlineCode("choices[Math.floor(Math.random() * choices.length)]")} выбирает один элемент. Обработчик клика должен делать это заново при каждом нажатии.</p>${snippet("const items = ['a', 'b', 'c'];\nconst index = Math.floor(Math.random() * items.length);\nconsole.log(items[index]);")}`,
    starter: `const choices = ['пицца', 'кино', 'прогулка', 'настолки', 'мороженое'];
const wheelBtn = document.getElementById('wheelBtn');
const choiceText = document.getElementById('wheelChoice');

// По клику выбери случайный элемент массива.
// Покажи: «Сегодня: ...».
`,
    html: `<h1>Колесо фортуны</h1>
<p id="wheelChoice">Нажми кнопку и узнай, чем заняться.</p>
<button id="wheelBtn" type="button">Крутить</button>`,
    test: async () => {
      const button = document.querySelector('#wheelBtn');
      const output = document.querySelector('#wheelChoice');
      const options = ['пицца', 'кино', 'прогулка', 'настолки', 'мороженое'];
      if (!button || !output) return { ok: false, message: 'Кнопка или поле выбора не найдены.' };
      for (let i = 0; i < 4; i += 1) {
        button.click();
        await __cq.wait(15);
        const text = __cq.norm(output.textContent);
        const prefix = 'Сегодня: ';
        if (!text.startsWith(prefix) || !options.includes(text.slice(prefix.length))) {
          return { ok: false, message: 'Нужно вывести «Сегодня: ...» с одним из вариантов: пицца, кино, прогулка, настолки или мороженое.' };
        }
      }
      return { ok: true, message: 'Колесо выбирает случайный вариант при каждом клике!' };
    }
  },
  {
    title: 'Список дел с удалением',
    desc: `Теперь список умеет не только добавлять элементы, но и удалять их. Тебе понадобятся ${inlineCode('createElement')}, обработчики на кнопках и обновление счётчика.`,
    goals: [
      `По клику на ${inlineCode('#addTaskBtn')} добавь дело из ${inlineCode('#taskInput')}, если поле не пустое`,
      `Новый пункт ${inlineCode('<li>')} содержит текст дела и кнопку ${inlineCode('.remove')} с текстом ${inlineCode('×')}`,
      `Очищай поле после добавления и обновляй ${inlineCode('#taskCount')}: «Дел: N»`,
      `Кнопка ${inlineCode('.remove')} удаляет свой пункт и обновляет счётчик`
    ],
    theory: `<p>${inlineCode('document.createElement')} создаёт новый элемент. Его текст задают через ${inlineCode('textContent')}, затем элемент добавляют в список через ${inlineCode('append')}.</p><p>Если кнопка удаления создаётся вместе с пунктом, обработчик можно повесить сразу на неё. Удаление выполняет ${inlineCode('li.remove()')}.</p><p>Счётчик проще всего пересчитывать по фактическому количеству пунктов: ${inlineCode("list.children.length")}. Так он не разойдётся с интерфейсом.</p>${snippet("const item = document.createElement('li');\nitem.textContent = 'Новое дело';\nlist.append(item);")}`,
    starter: `const input = document.getElementById('taskInput');
const addButton = document.getElementById('addTaskBtn');
const list = document.getElementById('taskList');
const count = document.getElementById('taskCount');

// По клику добавь дело, если поле не пустое.
// Создай li с текстом дела и кнопкой class="remove".
// Очисти поле и обнови «Дел: N».
// Кнопка .remove должна удалять свой li и обновлять счётчик.
`,
    html: `<h1>Список дел</h1>
<label for="taskInput">Новое дело</label>
<input id="taskInput" type="text" placeholder="Например, погулять">
<button id="addTaskBtn" type="button">Добавить</button>
<ul id="taskList"></ul>
<p id="taskCount">Дел: 0</p>`,
    test: async () => {
      const input = document.querySelector('#taskInput');
      const addButton = document.querySelector('#addTaskBtn');
      const list = document.querySelector('#taskList');
      const count = document.querySelector('#taskCount');
      if (!input || !addButton || !list || !count) return { ok: false, message: 'Элементы списка не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#taskInput', 'Сделать уроки');
      addButton.click();
      await __cq.wait(20);
      if (list.children.length !== 1 || __cq.norm(count.textContent) !== 'Дел: 1') {
        return { ok: false, message: 'После добавления «Сделать уроки» должен появиться один пункт и текст «Дел: 1».' };
      }
      if (__cq.norm(input.value) !== '') {
        return { ok: false, message: 'После добавления поле ввода нужно очистить.' };
      }
      __cq.setValue('#taskInput', 'Погулять');
      addButton.click();
      await __cq.wait(20);
      if (list.children.length !== 2 || __cq.norm(count.textContent) !== 'Дел: 2') {
        return { ok: false, message: 'Второе дело должно добавить второй пункт и обновить счётчик до 2.' };
      }
      const removeButton = list.querySelector('.remove');
      if (!removeButton || __cq.norm(removeButton.textContent) !== '×') {
        return { ok: false, message: 'В каждом пункте нужна кнопка <code>.remove</code> с текстом «×».' };
      }
      removeButton.click();
      await __cq.wait(20);
      if (list.children.length !== 1 || __cq.norm(count.textContent) !== 'Дел: 1') {
        return { ok: false, message: 'Кнопка × должна удалять пункт и обновлять счётчик до 1.' };
      }
      if (!__cq.norm(list.children[0].textContent).includes('Погулять')) {
        return { ok: false, message: 'Удаляться должен именно выбранный пункт.' };
      }
      __cq.setValue('#taskInput', '   ');
      addButton.click();
      await __cq.wait(20);
      if (list.children.length !== 1) {
        return { ok: false, message: 'Пустое дело добавлять нельзя.' };
      }
      return { ok: true, message: 'Список добавляет и удаляет дела, счётчик обновляется!' };
    }
  },
  {
    title: 'Таблица умножения',
    desc: `Цикл ${inlineCode('for')} повторяет действие нужное число раз. Соберём таблицу умножения для введённого числа.`,
    goals: [
      `По клику на ${inlineCode('#buildBtn')} прочитай число из ${inlineCode('#numberInput')}`,
      `Очисти ${inlineCode('#multList')} и добавь 10 пунктов: «3 × 1 = 3», …, «3 × 10 = 30»`,
      `Используй цикл ${inlineCode('for')} и символ ${inlineCode('×')}`
    ],
    theory: `<p>${inlineCode('for (let i = 1; i <= 10; i += 1)')} повторит тело цикла десять раз. На каждой итерации создавай новый ${inlineCode('<li>')}.</p><p>Перед новым построением список нужно очистить: ${inlineCode("list.innerHTML = ''")} или удалить старые элементы. Иначе строки будут накапливаться.</p><p>Число из поля переведи через ${inlineCode('Number')}, чтобы умножение работало как арифметика, а не как склейка строк.</p>${snippet("for (let i = 1; i <= 3; i += 1) {\n  const item = document.createElement('li');\n  item.textContent = '2 × ' + i + ' = ' + (2 * i);\n  list.append(item);\n}")}`,
    starter: `const numberInput = document.getElementById('numberInput');
const buildBtn = document.getElementById('buildBtn');
const multList = document.getElementById('multList');

// По клику прочитай число через Number(numberInput.value).
// Очисти список и добавь 10 li в формате «3 × 1 = 3».
`,
    html: `<h1>Таблица умножения</h1>
<label for="numberInput">Число от 1 до 9</label>
<input id="numberInput" type="number" min="1" max="9" value="3">
<button id="buildBtn" type="button">Построить</button>
<ul id="multList"></ul>`,
    test: async () => {
      const input = document.querySelector('#numberInput');
      const button = document.querySelector('#buildBtn');
      const list = document.querySelector('#multList');
      if (!input || !button || !list) return { ok: false, message: 'Поля таблицы умножения не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#numberInput', '7');
      button.click();
      await __cq.wait(30);
      let rows = Array.from(list.querySelectorAll('li'));
      if (rows.length !== 10) return { ok: false, message: `Нужно 10 строк таблицы, сейчас ${rows.length}.` };
      if (__cq.norm(rows[0].textContent) !== '7 × 1 = 7' || __cq.norm(rows[9].textContent) !== '7 × 10 = 70') {
        return { ok: false, message: 'Формат строки должен быть «7 × 1 = 7», а последняя — «7 × 10 = 70».' };
      }
      __cq.setValue('#numberInput', '4');
      button.click();
      await __cq.wait(30);
      rows = Array.from(list.querySelectorAll('li'));
      if (rows.length !== 10 || __cq.norm(rows[0].textContent) !== '4 × 1 = 4' || __cq.norm(rows[9].textContent) !== '4 × 10 = 40') {
        return { ok: false, message: 'При повторном построении список нужно очистить и построить таблицу заново.' };
      }
      return { ok: true, message: 'Таблица умножения строится циклом и очищается перед новым запуском!' };
    }
  },
  {
    title: 'Мини-проект: космическая викторина',
    desc: `Собери викторину из двух вопросов. После ответа кнопки вопроса блокируются, выбранный вариант получает класс, а счётчик считает правильные ответы.`,
    goals: [
      `Для каждого вопроса ${inlineCode('.question')} обработай клики по кнопкам ${inlineCode('.answer')}`,
      `После ответа отключи все кнопки этого вопроса и добавь выбранной ${inlineCode('correct')} или ${inlineCode('wrong')}`,
      `Если у кнопки ${inlineCode('data-correct="true"')}, увеличь счёт и обнови ${inlineCode('#quizScore')}`,
      `Когда отвечено на оба вопроса, выведи в ${inlineCode('#quizFinal')}: «Викторина завершена: N из 2»`,
      `Повторный клик по уже отвеченному вопросу не должен менять счёт`
    ],
    theory: `<p>Викторина — это несколько независимых групп кнопок. Для каждой группы нужен свой признак «уже отвечено», чтобы нельзя было выбрать два варианта.</p><p>Атрибут ${inlineCode('data-correct="true"')} доступен через ${inlineCode("button.dataset.correct")}. Классы ${inlineCode('correct')} и ${inlineCode('wrong')} показывают результат, а ${inlineCode('button.disabled = true')} блокирует остальные кнопки группы.</p><p>Общий счёт храни в переменной. После каждого ответа обновляй текст счёта, а когда все группы закрыты — выводи финальный результат.</p>${snippet("const buttons = question.querySelectorAll('.answer');\nbuttons.forEach((button) => {\n  button.addEventListener('click', () => {\n    button.classList.add('chosen');\n  });\n});")}`,
    extraCss: `.question { margin: 12px 0; padding: 12px; border: 1px solid rgba(255,255,255,.1); border-radius: 12px; background: rgba(255,255,255,.025); }
.question p { margin-bottom: 8px; font-weight: 700; }
.question .answer { display: inline-block; margin: 4px 6px 0 0; padding: 8px 14px; background: #222a58; color: #ffffff; border-radius: 10px; box-shadow: none; font-size: 14px; }
.question .answer.correct { background: #34d399; color: #062a1a; }
.question .answer.wrong { background: #fb7185; color: #2b0710; }
.question .answer:disabled { opacity: .8; cursor: default; transform: none; }`,
    starter: `let score = 0;
const scoreText = document.getElementById('quizScore');
const finalText = document.getElementById('quizFinal');
const questions = document.querySelectorAll('.question');

// Для каждого вопроса найди все .answer и добавь обработчик клика.
// После ответа:
//  - если вопрос уже отвечен — ничего не делай;
//  - отключи все кнопки этого вопроса;
//  - выбранной кнопке добавь класс correct или wrong;
//  - если ответ верный (data-correct="true") — увеличь score;
//  - обнови счёт.
// Когда все вопросы отвечены, покажи «Викторина завершена: N из 2».
`,
    html: `<h1>Космическая викторина</h1>
<div class="question" data-question="1">
  <p>1. Какая планета ближе всего к Солнцу?</p>
  <button class="answer" type="button" data-correct="false">Венера</button>
  <button class="answer" type="button" data-correct="true">Меркурий</button>
  <button class="answer" type="button" data-correct="false">Марс</button>
</div>
<div class="question" data-question="2">
  <p>2. Сколько планет в Солнечной системе?</p>
  <button class="answer" type="button" data-correct="false">7</button>
  <button class="answer" type="button" data-correct="true">8</button>
  <button class="answer" type="button" data-correct="false">9</button>
</div>
<p id="quizScore">Правильных ответов: 0</p>
<p id="quizFinal">Ответь на оба вопроса.</p>`,
    test: async () => {
      const score = document.querySelector('#quizScore');
      const final = document.querySelector('#quizFinal');
      const q1 = document.querySelector('.question[data-question="1"]');
      const q2 = document.querySelector('.question[data-question="2"]');
      if (!score || !final || !q1 || !q2) return { ok: false, message: 'Элементы викторины не найдены. Верни разметку из заготовки.' };
      const q1Wrong = q1.querySelector('.answer[data-correct="false"]');
      const q2Correct = q2.querySelector('.answer[data-correct="true"]');
      if (!q1Wrong || !q2Correct) return { ok: false, message: 'Кнопки ответов не найдены.' };
      q1Wrong.click();
      await __cq.wait(30);
      if (!q1Wrong.classList.contains('wrong')) return { ok: false, message: 'Неверный ответ должен получить класс wrong.' };
      if (Array.from(q1.querySelectorAll('.answer')).some((button) => !button.disabled)) {
        return { ok: false, message: 'После ответа все кнопки этого вопроса должны стать disabled.' };
      }
      if (__cq.norm(score.textContent) !== 'Правильных ответов: 0') {
        return { ok: false, message: 'Неверный ответ не должен увеличивать счёт.' };
      }
      q2Correct.click();
      await __cq.wait(30);
      if (!q2Correct.classList.contains('correct')) return { ok: false, message: 'Верный ответ должен получить класс correct.' };
      if (__cq.norm(score.textContent) !== 'Правильных ответов: 1') {
        return { ok: false, message: 'После одного верного ответа счёт должен быть «Правильных ответов: 1».' };
      }
      if (__cq.norm(final.textContent) !== 'Викторина завершена: 1 из 2') {
        return { ok: false, message: 'После ответов на оба вопроса нужен текст «Викторина завершена: 1 из 2».' };
      }
      const q1Correct = q1.querySelector('.answer[data-correct="true"]');
      q1Correct.click();
      await __cq.wait(20);
      if (__cq.norm(score.textContent) !== 'Правильных ответов: 1') {
        return { ok: false, message: 'Повторный клик по уже отвеченному вопросу не должен менять счёт.' };
      }
      return { ok: true, message: 'Викторина блокирует вопросы, считает очки и показывает результат!' };
    }
  }
];

const CSS_STEP2_TASKS = [
  {
    title: 'Зебра таблицы',
    desc: `Псевдоклассы выбирают элементы по позиции в группе. ${inlineCode(':nth-child(even)')} берёт чётные элементы, а ${inlineCode(':last-child')} — последний. Сделаем таблицу удобнее для чтения.`,
    goals: [
      `Чётным строкам ${inlineCode('tbody tr')} задай фон ${inlineCode('#1b2148')} через ${inlineCode(':nth-child(even)')}`,
      `Последней строке ${inlineCode('tbody tr:last-child')} задай цвет текста ${inlineCode('#ffd166')}`
    ],
    theory: `<p>${inlineCode(':nth-child(1)')} — первый элемент среди братьев, ${inlineCode(':nth-child(even)')} — все чётные, ${inlineCode(':nth-child(2n + 1)')} — нечётные. Счёт начинается с единицы.</p><p>Псевдокласс можно комбинировать с селектором: ${inlineCode('tbody tr:nth-child(even)')} выберет только чётные строки внутри ${inlineCode('tbody')}.</p><p>${inlineCode(':last-child')} удобен для последнего пункта списка или строки. Не забывай, что цвет текста наследуется, а фон — нет.</p>${snippet('.menu li:nth-child(even) {\n  background: #203a6b;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Успеваемость</h1>
<table class="zebra">
  <thead>
    <tr><th>Ученик</th><th>Балл</th></tr>
  </thead>
  <tbody>
    <tr><td>Аня</td><td>5</td></tr>
    <tr><td>Боря</td><td>4</td></tr>
    <tr><td>Вера</td><td>5</td></tr>
    <tr><td>Гоша</td><td>3</td></tr>
    <tr><td>Даша</td><td>4</td></tr>
  </tbody>
</table>`,
    test: async () => {
      const rows = Array.from(document.querySelectorAll('.zebra tbody tr'));
      if (rows.length < 5) return { ok: false, message: 'Строки таблицы не найдены. Верни разметку из заготовки.' };
      const even = rows.filter((_, index) => index % 2 === 1);
      if (!even.every((row) => __cq.rgb(getComputedStyle(row).backgroundColor, 27, 33, 72))) {
        return { ok: false, message: 'Фон чётных строк должен быть <code>#1b2148</code>. Используй <code>tbody tr:nth-child(even)</code>.' };
      }
      if (__cq.rgb(getComputedStyle(rows[0]).backgroundColor, 27, 33, 72)) {
        return { ok: false, message: 'Фон должен быть только у чётных строк, а не у всех подряд.' };
      }
      if (!__cq.rgb(getComputedStyle(rows[rows.length - 1]).color, 255, 209, 102)) {
        return { ok: false, message: 'Последняя строка должна получить цвет текста <code>#ffd166</code> через <code>:last-child</code>.' };
      }
      return { ok: true, message: 'Таблица-зебра готова, последняя строка выделена!' };
    }
  },
  {
    title: 'Hover и transition',
    desc: `Сайт кажется живым, когда реагирует на курсор. За состояние при наведении отвечает ${inlineCode(':hover')}, а плавность даёт ${inlineCode('transition')}.`,
    goals: [
      `Для ${inlineCode('.magic-btn')} задай фон ${inlineCode('#8b7bff')}, цвет текста ${inlineCode('#0b0f22')}, ${inlineCode('padding: 14px 26px')}, ${inlineCode('border-radius: 16px')} и ${inlineCode('transition: transform .25s ease, background-color .25s ease')}`,
      `Для ${inlineCode('.magic-btn:hover')} задай ${inlineCode('transform: translateY(-4px)')} и фон ${inlineCode('#22d3ee')}`
    ],
    theory: `<p>Псевдокласс ${inlineCode(':hover')} работает, пока курсор находится над элементом. Правило ${inlineCode('.magic-btn:hover')} действует только в этом состоянии.</p><p>${inlineCode('transition')} указывает, какие свойства менять плавно, сколько времени длится переход и с какой скоростью. Например, ${inlineCode('transition: transform .25s ease')}.</p><p>${inlineCode('transform')} не меняет место элемента в потоке, но визуально двигает его. ${inlineCode('translateY(-4px)')} поднимает кнопку вверх. Не забудь про ${inlineCode(':focus-visible')} для пользователей клавиатуры.</p>${snippet('.demo-btn {\n  transition: transform .2s ease, background-color .2s ease;\n}\n.demo-btn:hover {\n  transform: translateY(-3px);\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Волшебная кнопка</h1>
<button class="magic-btn" type="button">Нажми меня</button>
<p class="hint-text">Наведи курсор и посмотри на эффект.</p>`,
    test: async () => {
      const button = document.querySelector('.magic-btn');
      if (!button) return { ok: false, message: 'Кнопка не найдена. Верни разметку из заготовки.' };
      const cs = getComputedStyle(button);
      if (!__cq.rgb(cs.backgroundColor, 139, 123, 255)) return { ok: false, message: 'Фон <code>.magic-btn</code> должен быть <code>#8b7bff</code>.' };
      if (!__cq.rgb(cs.color, 11, 15, 34)) return { ok: false, message: 'Цвет текста <code>.magic-btn</code> должен быть <code>#0b0f22</code>.' };
      if (cs.paddingTop !== '14px' || cs.paddingLeft !== '26px') return { ok: false, message: 'Для кнопки нужны отступы <code>padding: 14px 26px</code>.' };
      if (cs.borderTopLeftRadius !== '16px') return { ok: false, message: 'Скругление кнопки должно быть <code>16px</code>.' };
      if (!/transform/.test(cs.transitionProperty) || !/background-color/.test(cs.transitionProperty) || !/0\.25s/.test(cs.transitionDuration)) {
        return { ok: false, message: 'Добавь <code>transition: transform .25s ease, background-color .25s ease</code>.' };
      }
      const rules = __cq.rules();
      const hover = rules.find((rule) => rule.selector === '.magic-btn:hover');
      if (!hover || !/translateY\(-4px\)/.test(hover.style) || !/(?:#22d3ee|rgb\(34,\s*211,\s*238\))/i.test(hover.style)) {
        return { ok: false, message: 'В правиле <code>.magic-btn:hover</code> нужны <code>translateY(-4px)</code> и фон <code>#22d3ee</code>.' };
      }
      return { ok: true, message: 'Кнопка плавно поднимается и меняет цвет при наведении!' };
    }
  },
  {
    title: 'CSS-переменные',
    desc: `CSS-переменные хранят повторяющиеся значения. Объяви их в ${inlineCode(':root')} и используй через ${inlineCode('var(--name)')}, чтобы менять тему в одном месте.`,
    goals: [
      `В ${inlineCode(':root')} объяви ${inlineCode('--accent: #ffd166')} и ${inlineCode('--panel: #20294f')}`,
      `Для ${inlineCode('.theme-card')} задай фон ${inlineCode('var(--panel)')} и рамку ${inlineCode('1px solid var(--accent)')}`,
      `Для ${inlineCode('.price')} задай цвет ${inlineCode('var(--accent)')}`,
      `Для ${inlineCode('.badge')} задай фон ${inlineCode('var(--accent)')}, цвет ${inlineCode('#20294f')} и скругление ${inlineCode('999px')}`
    ],
    theory: `<p>Своя переменная начинается с двух дефисов: ${inlineCode('--accent')}. Значение задают в правиле, чаще всего в ${inlineCode(':root')} — это корень документа.</p><p>Использование выглядит так: ${inlineCode('color: var(--accent);')}. Если завтра понадобится другой акцент, достаточно изменить одну переменную.</p><p>Переменные участвуют в наследовании и каскаде. Их можно переопределить внутри конкретного компонента, не меняя всю страницу.</p>${snippet(':root {\n  --brand: #ff9f1c;\n}\n.panel {\n  border: 1px solid var(--brand);\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Витрина</h1>
<div class="theme-card">
  <span class="badge">Хит</span>
  <h2>Набор художника</h2>
  <p class="price">1 200 ₽</p>
</div>`,
    test: async () => {
      const card = document.querySelector('.theme-card');
      const price = document.querySelector('.price');
      const badge = document.querySelector('.badge');
      if (!card || !price || !badge) return { ok: false, message: 'Элементы карточки не найдены. Верни разметку из заготовки.' };
      const rules = __cq.rules();
      const rootRule = rules.find((rule) => rule.selector === ':root' && /--accent/.test(rule.style) && /--panel/.test(rule.style));
      if (!rootRule) return { ok: false, message: 'Объяви <code>--accent</code> и <code>--panel</code> в правиле <code>:root</code>.' };
      if (!/var\(--panel/i.test(card.getAttribute('style') || '') && !rules.some((rule) => rule.selector === '.theme-card' && /var\(--panel/i.test(rule.style))) {
        return { ok: false, message: 'Фон <code>.theme-card</code> нужно задать через <code>var(--panel)</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(card).backgroundColor, 32, 41, 79)) {
        return { ok: false, message: 'Фон карточки должен получиться <code>#20294f</code> из переменной <code>--panel</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(card).borderTopColor, 255, 209, 102)) {
        return { ok: false, message: 'Рамка карточки должна быть цветом <code>var(--accent)</code>.' };
      }
      const priceRule = rules.find((rule) => rule.selector === '.price');
      if (!priceRule || !/var\(--accent/i.test(priceRule.style)) {
        return { ok: false, message: 'Цвет <code>.price</code> должен задаваться через <code>var(--accent)</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(price).color, 255, 209, 102)) {
        return { ok: false, message: 'Цена должна стать цветом <code>#ffd166</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(badge).backgroundColor, 255, 209, 102) || getComputedStyle(badge).borderTopLeftRadius !== '999px') {
        return { ok: false, message: 'У <code>.badge</code> нужен фон <code>var(--accent)</code> и скругление <code>999px</code>.' };
      }
      return { ok: true, message: 'Цвета темы управляются переменными в :root!' };
    }
  },
  {
    title: 'Псевдоэлементы',
    desc: `Псевдоэлементы ${inlineCode('::before')} и ${inlineCode('::after')} добавляют содержимое до или после элемента без новых тегов в HTML.`,
    goals: [
      `Для ${inlineCode('.award')} задай фон ${inlineCode('#1b2148')}, внутренний отступ ${inlineCode('16px')} и скругление ${inlineCode('14px')}`,
      `Для ${inlineCode('.award::before')} задай ${inlineCode('content: "★ "')} и цвет ${inlineCode('#ffd166')}`,
      `Для ${inlineCode('.award::after')} задай ${inlineCode('content: " ✨"')} и цвет ${inlineCode('#22d3ee')}`
    ],
    theory: `<p>Псевдоэлемент создаёт часть элемента, которой нет в разметке. Обязательное свойство — ${inlineCode('content')}: без него псевдоэлемент не появится.</p><p>${inlineCode('::before')} вставляется в начало элемента, ${inlineCode('::after')} — в конец. Это удобно для декоративных звёзд, стрелок и разделителей.</p><p>Не путай псевдокласс ${inlineCode(':hover')} (состояние) и псевдоэлемент ${inlineCode('::before')} (новая часть элемента).</p>${snippet('.note::before {\n  content: "→ ";\n  color: #ffd166;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Награда</h1>
<div class="award">Лучший проект недели</div>`,
    test: async () => {
      const award = document.querySelector('.award');
      if (!award) return { ok: false, message: 'Элемент награды не найден. Верни разметку из заготовки.' };
      const cs = getComputedStyle(award);
      if (!__cq.rgb(cs.backgroundColor, 27, 33, 72)) return { ok: false, message: 'Фон <code>.award</code> должен быть <code>#1b2148</code>.' };
      if (cs.paddingTop !== '16px' || cs.borderTopLeftRadius !== '14px') return { ok: false, message: 'У <code>.award</code> нужны отступ <code>16px</code> и скругление <code>14px</code>.' };
      const before = getComputedStyle(award, '::before');
      const after = getComputedStyle(award, '::after');
      if (!String(before.content).includes('★') || !__cq.rgb(before.color, 255, 209, 102)) {
        return { ok: false, message: 'Псевдоэлемент <code>::before</code> должен содержать «★» и иметь цвет <code>#ffd166</code>.' };
      }
      if (!String(after.content).includes('✨') || !__cq.rgb(after.color, 34, 211, 238)) {
        return { ok: false, message: 'Псевдоэлемент <code>::after</code> должен содержать «✨» и иметь цвет <code>#22d3ee</code>.' };
      }
      return { ok: true, message: 'Награда получила звёзды и блеск через псевдоэлементы!' };
    }
  },
  {
    title: 'Flexbox с переносом',
    desc: `Когда элементов много, они должны переноситься на новую строку. За это отвечает ${inlineCode('flex-wrap: wrap')}, а ${inlineCode('justify-content')} распределяет их по строке.`,
    goals: [
      `Для ${inlineCode('.flex-row')} задай ${inlineCode('display: flex')}, ${inlineCode('flex-wrap: wrap')}, ${inlineCode('justify-content: space-between')} и ${inlineCode('gap: 12px')}`,
      `Для ${inlineCode('.tag')} задай фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('10px')} и ${inlineCode('padding: 8px 12px')}`
    ],
    theory: `<p>Флекс-контейнер по умолчанию выстраивает детей в одну строку. ${inlineCode('flex-wrap: wrap')} разрешает переносить элементы, если им не хватает места.</p><p>${inlineCode('justify-content')} управляет расположением вдоль главной оси: ${inlineCode('flex-start')}, ${inlineCode('center')}, ${inlineCode('space-between')} и другие.</p><p>${inlineCode('gap')} задаёт расстояние между элементами и не добавляет лишний отступ по краям контейнера.</p>${snippet('.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Навыки</h1>
<div class="flex-row">
  <span class="tag">HTML</span>
  <span class="tag">CSS</span>
  <span class="tag">JavaScript</span>
  <span class="tag">Flexbox</span>
  <span class="tag">Grid</span>
  <span class="tag">DOM</span>
</div>`,
    test: async () => {
      const row = document.querySelector('.flex-row');
      const tag = document.querySelector('.tag');
      if (!row || !tag) return { ok: false, message: 'Элементы демонстрации не найдены. Верни разметку из заготовки.' };
      const cs = getComputedStyle(row);
      if (cs.display !== 'flex') return { ok: false, message: 'Для <code>.flex-row</code> нужно <code>display: flex</code>.' };
      if (cs.flexWrap !== 'wrap') return { ok: false, message: 'Добавь <code>flex-wrap: wrap</code>, чтобы элементы переносились.' };
      if (cs.justifyContent !== 'space-between') return { ok: false, message: 'Нужно распределение <code>justify-content: space-between</code>.' };
      if (cs.columnGap !== '12px' && cs.gap !== '12px') return { ok: false, message: 'Между элементами нужен промежуток <code>gap: 12px</code>.' };
      const tagStyle = getComputedStyle(tag);
      if (!__cq.rgb(tagStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(tagStyle.borderTopColor, 139, 123, 255) || tagStyle.borderTopLeftRadius !== '10px' || tagStyle.paddingTop !== '8px') {
        return { ok: false, message: 'У <code>.tag</code> проверь фон, рамку, скругление и отступы из цели.' };
      }
      return { ok: true, message: 'Flexbox переносит карточки и распределяет их по строкам!' };
    }
  },
  {
    title: 'CSS Grid 2×2',
    desc: `Grid — это двумерная сетка: она управляет и строками, и столбцами. Сделаем доску из четырёх карточек в два столбца.`,
    goals: [
      `Для ${inlineCode('.grid-board')} задай ${inlineCode('display: grid')}, ${inlineCode('grid-template-columns: repeat(2, 1fr)')} и ${inlineCode('gap: 12px')}`,
      `Для ${inlineCode('.grid-card')} задай фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('12px')}, ${inlineCode('padding: 16px')} и выравнивание текста по центру`
    ],
    theory: `<p>${inlineCode('display: grid')} включает сетку. ${inlineCode('grid-template-columns: repeat(2, 1fr)')} создаёт два столбца одинаковой ширины: ${inlineCode('1fr')} — одна доля свободного места.</p><p>${inlineCode('gap')} задаёт расстояние между ячейками по обеим осям. Если нужно разное расстояние, есть ${inlineCode('row-gap')} и ${inlineCode('column-gap')}.</p><p>Grid удобен для карточек, галерей и раскладок. Flex лучше подходит для одной строки или колонки, Grid — когда важны обе оси.</p>${snippet('.layout {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Доска проектов</h1>
<div class="grid-board">
  <div class="grid-card">Робот</div>
  <div class="grid-card">Сайт</div>
  <div class="grid-card">Игра</div>
  <div class="grid-card">Мультфильм</div>
</div>`,
    test: async () => {
      const board = document.querySelector('.grid-board');
      const card = document.querySelector('.grid-card');
      if (!board || !card) return { ok: false, message: 'Элементы доски не найдены. Верни разметку из заготовки.' };
      const cs = getComputedStyle(board);
      if (cs.display !== 'grid') return { ok: false, message: 'Для <code>.grid-board</code> нужно <code>display: grid</code>.' };
      const columns = cs.gridTemplateColumns.split(/\s+/).filter(Boolean);
      if (columns.length !== 2) return { ok: false, message: 'В сетке должно быть два столбца: <code>grid-template-columns: repeat(2, 1fr)</code>.' };
      if (cs.columnGap !== '12px' && cs.gap !== '12px') return { ok: false, message: 'Между карточками нужен <code>gap: 12px</code>.' };
      const cardStyle = getComputedStyle(card);
      if (!__cq.rgb(cardStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(cardStyle.borderTopColor, 139, 123, 255) || cardStyle.borderTopLeftRadius !== '12px' || cardStyle.paddingTop !== '16px') {
        return { ok: false, message: 'Проверь у <code>.grid-card</code> фон, рамку, скругление и отступы из цели.' };
      }
      if (cardStyle.textAlign !== 'center') return { ok: false, message: 'Текст внутри <code>.grid-card</code> должен быть по центру.' };
      return { ok: true, message: 'Сетка 2×2 из карточек собрана!' };
    }
  },
  {
    title: 'Липкий заголовок',
    desc: `${inlineCode('position: sticky')} удерживает элемент в видимой области, пока пользователь прокручивает контейнер. Это удобно для заголовков и оглавлений.`,
    goals: [
      `Для ${inlineCode('.scroll-box')} задай ${inlineCode('max-height: 180px')}, ${inlineCode('overflow-y: auto')}, рамку ${inlineCode('1px solid #8b7bff')} и скругление ${inlineCode('12px')}`,
      `Для ${inlineCode('.sticky-title')} задай ${inlineCode('position: sticky')}, ${inlineCode('top: 0')}, фон ${inlineCode('#171b36')}, ${inlineCode('margin: 0')}, ${inlineCode('padding: 10px 0')} и ${inlineCode('z-index: 1')}`
    ],
    theory: `<p>${inlineCode('position: static')} — обычное положение элемента. ${inlineCode('relative')} сдвигает его относительно себя, ${inlineCode('absolute')} вынимает из потока и позиционирует относительно ближайшего позиционированного предка.</p><p>${inlineCode('position: sticky')} ведёт себя как обычный элемент, пока не достигнет указанной границы (например, ${inlineCode('top: 0')}) внутри прокручиваемого родителя. После этого он «прилипает».</p><p>Для sticky нужен прокручиваемый контейнер: ${inlineCode('overflow-y: auto')} и ограничение высоты. ${inlineCode('z-index')} помогает заголовку перекрывать текст при прокрутке.</p>${snippet('.feed {\n  max-height: 200px;\n  overflow-y: auto;\n}\n.feed-title {\n  position: sticky;\n  top: 0;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Липкий заголовок</h1>
<div class="scroll-box">
  <h2 class="sticky-title">Важные объявления</h2>
  <p>Сегодня в 15:00 начнётся турнир по настольным играм.</p>
  <p>Не забудь принести сменную обувь и хорошее настроение.</p>
  <p>В пятницу мы собираем команду для школьной олимпиады.</p>
  <p>Кабинет 204 открыт после уроков до 17:00.</p>
  <p>Новичкам тоже можно: мы всё объясним и поможем.</p>
  <p>Приходи, будет интересно и совсем не страшно!</p>
  <p>Следи за объявлениями: скоро добавим новые события.</p>
  <p>Хорошей недели и удачных проектов!</p>
</div>`,
    test: async () => {
      const box = document.querySelector('.scroll-box');
      const title = document.querySelector('.sticky-title');
      if (!box || !title) return { ok: false, message: 'Блок с объявлениями не найден. Верни разметку из заготовки.' };
      const boxStyle = getComputedStyle(box);
      const titleStyle = getComputedStyle(title);
      if (boxStyle.overflowY !== 'auto' || boxStyle.maxHeight !== '180px') {
        return { ok: false, message: 'Для <code>.scroll-box</code> нужны <code>max-height: 180px</code> и <code>overflow-y: auto</code>.' };
      }
      if (titleStyle.position !== 'sticky' || titleStyle.top !== '0px' || titleStyle.zIndex !== '1') {
        return { ok: false, message: 'Заголовок должен иметь <code>position: sticky</code>, <code>top: 0</code> и <code>z-index: 1</code>.' };
      }
      if (!__cq.rgb(titleStyle.backgroundColor, 23, 27, 54) || titleStyle.paddingTop !== '10px') {
        return { ok: false, message: 'У <code>.sticky-title</code> проверь фон <code>#171b36</code> и отступ <code>padding: 10px 0</code>.' };
      }
      const before = title.getBoundingClientRect().top;
      box.scrollTop = 120;
      await __cq.wait(30);
      const after = title.getBoundingClientRect().top;
      if (box.scrollTop < 1 || Math.abs(after - before) > 10) {
        return { ok: false, message: 'Заголовок должен оставаться на месте при прокрутке <code>.scroll-box</code>.' };
      }
      return { ok: true, message: 'Заголовок прилипает к верху и не уезжает при прокрутке!' };
    }
  },
  {
    title: 'Адаптивная сетка',
    desc: `Медиазапрос меняет стили в зависимости от ширины экрана. Сделаем сетку из двух колонок на широком экране и из одной — на узком.`,
    goals: [
      `Для ${inlineCode('.responsive-grid')} задай ${inlineCode('display: grid')}, ${inlineCode('grid-template-columns: repeat(2, 1fr)')} и ${inlineCode('gap: 12px')}`,
      `Для ${inlineCode('.responsive-card')} задай фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('12px')} и ${inlineCode('padding: 16px')}`,
      `Добавь ${inlineCode('@media (max-width: 520px)')}, внутри которого ${inlineCode('.responsive-grid')} получает ${inlineCode('grid-template-columns: 1fr')}`
    ],
    theory: `<p>Адаптивная вёрстка подстраивается под ширину окна. ${inlineCode('@media (max-width: 520px)')} применяет правила только на экранах шириной до 520 пикселей.</p><p>Часто сначала пишут стили для широкого экрана, а в медиазапросе перестраивают сетку для узкого. Проверь, что контент не вылезает за пределы экрана.</p><p>Попробуй сузить окно предпросмотра или открыть страницу на телефоне.</p>${snippet('@media (max-width: 600px) {\n  .columns {\n    grid-template-columns: 1fr;\n  }\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Мои проекты</h1>
<div class="responsive-grid">
  <div class="responsive-card">Космический сайт</div>
  <div class="responsive-card">Игра про кота</div>
  <div class="responsive-card">Генератор паролей</div>
  <div class="responsive-card">Викторина</div>
</div>`,
    test: async () => {
      const grid = document.querySelector('.responsive-grid');
      const card = document.querySelector('.responsive-card');
      if (!grid || !card) return { ok: false, message: 'Элементы адаптивной сетки не найдены. Верни разметку из заготовки.' };
      const rules = __cq.rules();
      const base = rules.find((rule) => rule.selector === '.responsive-grid' && !rule.media);
      const media = rules.find((rule) => rule.selector === '.responsive-grid' && /max-width/.test(rule.media) && /520px/.test(rule.media));
      if (!base || !/display:\s*grid/i.test(base.style) || !/grid-template-columns/i.test(base.style)) {
        return { ok: false, message: 'Нужна базовая Grid-раскладка для <code>.responsive-grid</code>.' };
      }
      if (!/(?:repeat\(\s*2|1fr\s+1fr)/i.test(base.style)) {
        return { ok: false, message: 'На широком экране в сетке должно быть два столбца.' };
      }
      if (!media || !/grid-template-columns/i.test(media.style)) {
        return { ok: false, message: 'Добавь <code>@media (max-width: 520px)</code> с правилом для <code>.responsive-grid</code>.' };
      }
      const cs = getComputedStyle(grid);
      const narrow = window.matchMedia('(max-width: 520px)').matches;
      const columns = cs.gridTemplateColumns.split(/\s+/).filter(Boolean);
      if (narrow && columns.length !== 1) return { ok: false, message: 'На узком экране сетка должна быть в одну колонку.' };
      if (!narrow && columns.length !== 2) return { ok: false, message: 'На широком экране сетка должна быть в две колонки.' };
      const cardStyle = getComputedStyle(card);
      if (!__cq.rgb(cardStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(cardStyle.borderTopColor, 139, 123, 255) || cardStyle.borderTopLeftRadius !== '12px' || cardStyle.paddingTop !== '16px') {
        return { ok: false, message: 'Проверь у <code>.responsive-card</code> фон, рамку, скругление и padding.' };
      }
      return { ok: true, message: 'Сетка перестраивается на узком экране!' };
    }
  },
  {
    title: 'Неоновая карточка',
    desc: `Градиент, рамка и тень создают атмосферу. ${inlineCode('linear-gradient')} рисует плавный переход цветов, а ${inlineCode('box-shadow')} — свечение.`,
    goals: [
      `Для ${inlineCode('.neon-card')} задай градиент ${inlineCode('linear-gradient(135deg, #1b2148, #3a1f6b)')} и цвет текста ${inlineCode('#ffffff')}`,
      `Добавь рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('20px')} и ${inlineCode('padding: 24px')}`,
      `Добавь свечение ${inlineCode('box-shadow: 0 0 28px rgba(139, 123, 255, .45)')}`,
      `Для ${inlineCode('.neon-card h2')} задай цвет ${inlineCode('#ffd166')}`
    ],
    theory: `<p>${inlineCode('background: linear-gradient(135deg, #1b2148, #3a1f6b)')} создаёт градиент вместо однотонного фона. Угол задаёт направление перехода.</p><p>${inlineCode('box-shadow')} рисует тень или свечение вокруг рамки. Четыре значения — сдвиг по X, сдвиг по Y, размытие и цвет.</p><p>Для читаемости следи за контрастом: светлый текст на тёмном фоне, заметная рамка и не слишком яркое свечение.</p>${snippet('.hero {\n  background: linear-gradient(135deg, #1b2148, #3a1f6b);\n  box-shadow: 0 0 24px rgba(139, 123, 255, .4);\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Неон</h1>
<div class="neon-card">
  <h2>Космическая станция</h2>
  <p>Добро пожаловать на борт! Здесь начинаются приключения.</p>
</div>`,
    test: async () => {
      const card = document.querySelector('.neon-card');
      const title = document.querySelector('.neon-card h2');
      if (!card || !title) return { ok: false, message: 'Карточка не найдена. Верни разметку из заготовки.' };
      const cs = getComputedStyle(card);
      if (!/linear-gradient/i.test(cs.backgroundImage)) return { ok: false, message: 'Фон карточки должен быть градиентом <code>linear-gradient(...)</code>.' };
      if (!__cq.rgb(cs.borderTopColor, 139, 123, 255) || cs.borderTopLeftRadius !== '20px' || cs.paddingTop !== '24px') {
        return { ok: false, message: 'Проверь рамку, скругление и <code>padding: 24px</code> у карточки.' };
      }
      if (cs.boxShadow === 'none' || !/28px/.test(cs.boxShadow)) {
        return { ok: false, message: 'Добавь свечение <code>box-shadow: 0 0 28px rgba(139, 123, 255, .45)</code>.' };
      }
      if (!__cq.rgb(getComputedStyle(title).color, 255, 209, 102)) {
        return { ok: false, message: 'Заголовок внутри карточки должен стать цветом <code>#ffd166</code>.' };
      }
      return { ok: true, message: 'Неоновая карточка светится, заголовок читается!' };
    }
  },
  {
    title: 'Мини-проект: карточка профиля',
    desc: `Собери карточку профиля со всеми изученными приёмами: позиционирование, flexbox, переменные стиля не нужны — используй цвета напрямую, hover и transition.`,
    goals: [
      `Для ${inlineCode('.profile-card')} задай ${inlineCode('position: relative')}, фон ${inlineCode('#1b2148')}, рамку ${inlineCode('1px solid #8b7bff')}, скругление ${inlineCode('20px')}, ${inlineCode('padding: 24px')} и ${inlineCode('transition: transform .2s ease, border-color .2s ease')}`,
      `Для ${inlineCode('.profile-card:hover')} задай ${inlineCode('transform: translateY(-4px)')} и цвет рамки ${inlineCode('#ffd166')}`,
      `Для ${inlineCode('.profile-badge')} задай ${inlineCode('position: absolute')}, ${inlineCode('top: 14px')}, ${inlineCode('right: 14px')}, фон ${inlineCode('#34d399')}, цвет ${inlineCode('#062a1a')} и ${inlineCode('border-radius: 999px')}`,
      `Для ${inlineCode('.profile-avatar')} задай ${inlineCode('width: 72px')}, ${inlineCode('height: 72px')}, ${inlineCode('margin: 0 auto 10px')}, ${inlineCode('border-radius: 50%')}, ${inlineCode('background: #2a3160')} и ${inlineCode('font-size: 34px')}`,
      `Для ${inlineCode('.profile-actions')} задай ${inlineCode('display: flex')}, ${inlineCode('justify-content: center')}, ${inlineCode('gap: 10px')} и ${inlineCode('margin-top: 16px')}`,
      `Для кнопок ${inlineCode('.btn-follow')} и ${inlineCode('.btn-like')} убери внешние отступы, а кнопке лайка задай ${inlineCode('width: 44px')} и ${inlineCode('height: 44px')}`
    ],
    theory: `<p>Карточка профиля — это композиция из нескольких блоков: контейнер, аватар, бейдж, текст и кнопки. Сначала расположи крупные части, затем добавь детали.</p><p>${inlineCode('position: relative')} у карточки делает её системой координат для абсолютного бейджа. ${inlineCode('position: absolute')} с ${inlineCode('top')} и ${inlineCode('right')} прижимает бейдж к углу.</p><p>Flexbox выравнивает кнопки в ряд, а ${inlineCode('hover')} и ${inlineCode('transition')} добавляют отклик. Проверь, что кнопки не вылезают за карточку и не прыгают при наведении.</p>${snippet('.demo-card {\n  position: relative;\n  padding: 24px;\n}\n.demo-badge {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n}')}`,
    starter: '/* Напиши свои CSS-правила здесь */\n',
    html: `<h1>Профиль</h1>
<div class="profile-card">
  <span class="profile-badge">ONLINE</span>
  <div class="profile-avatar" aria-hidden="true">🐱</div>
  <h2>Мурзик</h2>
  <p class="profile-role">Космический исследователь</p>
  <div class="profile-actions">
    <button class="btn-follow" type="button">Подписаться</button>
    <button class="btn-like" type="button" aria-label="Нравится">♥</button>
  </div>
</div>`,
    test: async () => {
      const card = document.querySelector('.profile-card');
      const badge = document.querySelector('.profile-badge');
      const avatar = document.querySelector('.profile-avatar');
      const actions = document.querySelector('.profile-actions');
      const follow = document.querySelector('.btn-follow');
      const like = document.querySelector('.btn-like');
      if (!card || !badge || !avatar || !actions || !follow || !like) {
        return { ok: false, message: 'Элементы карточки профиля не найдены. Верни разметку из заготовки.' };
      }
      const cardStyle = getComputedStyle(card);
      if (cardStyle.position !== 'relative' || !__cq.rgb(cardStyle.backgroundColor, 27, 33, 72) || !__cq.rgb(cardStyle.borderTopColor, 139, 123, 255) || cardStyle.borderTopLeftRadius !== '20px' || cardStyle.paddingTop !== '24px') {
        return { ok: false, message: 'Проверь <code>position</code>, фон, рамку, скругление и отступы карточки.' };
      }
      const cardRules = __cq.rules();
      if (!/transform/.test(cardStyle.transitionProperty) || !/border-color/.test(cardStyle.transitionProperty) || cardStyle.transitionDuration === '0s') {
        return { ok: false, message: 'Добавь плавность: <code>transition: transform .2s ease, border-color .2s ease</code>.' };
      }
      const hover = cardRules.find((rule) => rule.selector === '.profile-card:hover');
      if (!hover || !/translateY\(-4px\)/.test(hover.style) || !/(?:#ffd166|rgb\(255,\s*209,\s*102\))/i.test(hover.style)) {
        return { ok: false, message: 'Для <code>.profile-card:hover</code> нужны <code>transform: translateY(-4px)</code> и рамка <code>#ffd166</code>.' };
      }
      const badgeStyle = getComputedStyle(badge);
      if (badgeStyle.position !== 'absolute' || badgeStyle.top !== '14px' || badgeStyle.right !== '14px' || !__cq.rgb(badgeStyle.backgroundColor, 52, 211, 153) || badgeStyle.borderTopLeftRadius !== '999px' || !__cq.rgb(badgeStyle.color, 6, 42, 26)) {
        return { ok: false, message: 'Проверь у бейджа позицию, фон <code>#34d399</code>, цвет <code>#062a1a</code> и скругление <code>999px</code>.' };
      }
      const avatarStyle = getComputedStyle(avatar);
      if (avatarStyle.width !== '72px' || avatarStyle.height !== '72px' || avatarStyle.borderTopLeftRadius !== '50%' || !__cq.rgb(avatarStyle.backgroundColor, 42, 49, 96) || avatarStyle.fontSize !== '34px') {
        return { ok: false, message: 'Проверь размеры, скругление, фон и размер эмодзи у <code>.profile-avatar</code>.' };
      }
      const avatarRule = cardRules.find((rule) => rule.selector === '.profile-avatar');
      if (!avatarRule || !/auto/i.test(avatarRule.style)) {
        return { ok: false, message: 'Аватар должен быть по центру: <code>margin: 0 auto 10px</code>.' };
      }
      const actionsStyle = getComputedStyle(actions);
      if (actionsStyle.display !== 'flex' || actionsStyle.justifyContent !== 'center' || actionsStyle.columnGap !== '10px' || actionsStyle.marginTop !== '16px') {
        return { ok: false, message: 'Кнопки должны стоять в ряд по центру с промежутком <code>gap: 10px</code> и отступом <code>margin-top: 16px</code>.' };
      }
      const followStyle = getComputedStyle(follow);
      const likeStyle = getComputedStyle(like);
      if (followStyle.marginTop !== '0px' || likeStyle.marginTop !== '0px' || likeStyle.width !== '44px' || likeStyle.height !== '44px') {
        return { ok: false, message: 'У кнопок убери внешние отступы, а лайку задай размеры <code>44px × 44px</code>.' };
      }
      if (!__cq.rgb(followStyle.backgroundColor, 255, 209, 102) || !__cq.rgb(likeStyle.backgroundColor, 251, 113, 133)) {
        return { ok: false, message: 'У кнопки подписки фон <code>#ffd166</code>, у лайка — <code>#fb7185</code>.' };
      }
      return { ok: true, message: 'Карточка профиля собрана и реагирует на наведение!' };
    }
  }
];

const PRO_STEP2_TASKS = [
  {
    kind: 'project',
    title: 'Мини-проект: кот-кликер',
    desc: `Собери маленькую игру: клик по коту приносит рыбку, а после пяти рыбок кот довольно мурчит. Разметка и стили уже готовы — добавь логику.`,
    goals: [
      `По клику на ${inlineCode('#catBtn')} увеличивай счёт рыбок на 1 и обновляй ${inlineCode('#fishCount')}`,
      `Если рыбок 5 или больше, показывай в ${inlineCode('#catMessage')} текст «Кот довольно мурчит!», иначе — «Кот ждёт тебя»`,
      `Кнопка ${inlineCode('#catResetBtn')} возвращает счёт к 0 и начальное сообщение`
    ],
    theory: `<p>Игра начинается с состояния: ${inlineCode('let fish = 0')}. Каждый клик меняет состояние, а затем интерфейс обновляется по этому состоянию.</p><p>Не забудь обновлять сообщение после каждого клика, а не только один раз. Условие ${inlineCode('if (fish >= 5)')} выбирает текст.</p><p>Сброс — это ещё один обработчик, который возвращает переменную и текст к начальным значениям.</p>${snippet("let score = 0;\nbutton.addEventListener('click', () => {\n  score += 1;\n  scoreText.textContent = String(score);\n});")}`,
    starter: `<style>
  .cat-app { text-align: center; }
  .cat-hint { margin-bottom: 10px; color: #9f9bc8; font-size: 13px; }
  .cat-btn { display: inline-flex; align-items: center; gap: 10px; margin: 4px auto; padding: 12px 22px; background: #2a3160; color: #fff; border: 1px solid rgba(255,255,255,.16); border-radius: 18px; font-size: 18px; box-shadow: none; }
  .cat-btn:hover { transform: translateY(-2px); background: #343c7a; }
  .cat-emoji { font-size: 42px; line-height: 1; }
  .cat-score { margin: 14px 0 6px; font-size: 16px; }
  .cat-score strong { color: #ffd166; font-size: 22px; }
  .cat-message { min-height: 22px; color: #8fe9ff; font-weight: 700; }
  .cat-reset { margin: 8px auto 0; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="cat-app">
  <h1>Кот-кликер</h1>
  <p class="cat-hint">Кликай по коту и собирай рыбок!</p>
  <button id="catBtn" class="cat-btn" type="button" aria-label="Погладить кота">
    <span class="cat-emoji" aria-hidden="true">🐱</span>
    <span>Погладить</span>
  </button>
  <p class="cat-score">Рыбок: <strong id="fishCount">0</strong></p>
  <p id="catMessage" class="cat-message">Кот ждёт тебя</p>
  <button id="catResetBtn" class="cat-reset" type="button">Сбросить</button>
</div>
<script>
  let fish = 0;
  const fishCount = document.getElementById('fishCount');
  const catMessage = document.getElementById('catMessage');
  const catBtn = document.getElementById('catBtn');
  const catResetBtn = document.getElementById('catResetBtn');

  // По клику на кота:
  //  - увеличь fish на 1;
  //  - обнови fishCount;
  //  - если fish >= 5, покажи «Кот довольно мурчит!», иначе «Кот ждёт тебя».
  // Кнопка сброса возвращает fish = 0 и начальные тексты.
<\/script>`,
    test: async () => {
      const catBtn = document.querySelector('#catBtn');
      const resetBtn = document.querySelector('#catResetBtn');
      const fishCount = document.querySelector('#fishCount');
      const message = document.querySelector('#catMessage');
      if (!catBtn || !resetBtn || !fishCount || !message) return { ok: false, message: 'Элементы кота не найдены. Верни разметку из заготовки.' };
      if (__cq.norm(fishCount.textContent) !== '0' || __cq.norm(message.textContent) !== 'Кот ждёт тебя') {
        return { ok: false, message: 'Начальные значения должны быть: 0 рыбок и сообщение «Кот ждёт тебя».' };
      }
      for (let i = 0; i < 4; i += 1) catBtn.click();
      await __cq.wait(20);
      if (__cq.norm(fishCount.textContent) !== '4' || __cq.norm(message.textContent) !== 'Кот ждёт тебя') {
        return { ok: false, message: 'После четырёх кликов должно быть 4 рыбки и сообщение «Кот ждёт тебя».' };
      }
      catBtn.click();
      await __cq.wait(20);
      if (__cq.norm(fishCount.textContent) !== '5' || __cq.norm(message.textContent) !== 'Кот довольно мурчит!') {
        return { ok: false, message: 'На пятой рыбке кот должен довольно мурчать!' };
      }
      resetBtn.click();
      await __cq.wait(20);
      if (__cq.norm(fishCount.textContent) !== '0' || __cq.norm(message.textContent) !== 'Кот ждёт тебя') {
        return { ok: false, message: 'Сброс должен вернуть 0 рыбок и сообщение «Кот ждёт тебя».' };
      }
      return { ok: true, message: 'Кот-кликер работает: рыбки считаются, сообщение меняется!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: счётчик очков',
    desc: `Сделай счётчик для настольной игры на двух игроков. Кнопки добавляют очки, а при 10 очках игрок побеждает.`,
    goals: [
      `Кнопки ${inlineCode('.score-add')} добавляют игроку из ${inlineCode('data-player')} количество очков из ${inlineCode('data-delta')}`,
      `Кнопки ${inlineCode('.score-reset')} сбрасывают счёт указанного игрока, а ${inlineCode('#resetAllScores')} — оба счёта`,
      `Когда игрок набирает 10 очков, выведи в ${inlineCode('#scoreWinner')} «Побеждает Игрок N!» и отключи кнопки добавления`,
      `После победы счёт не меняется до сброса; сброс снова включает игру`
    ],
    theory: `<p>Кнопки можно обработать одной функцией, если у них есть ${inlineCode('data-*')} атрибуты. У нажатой кнопки их читают через ${inlineCode('button.dataset.player')} и ${inlineCode('button.dataset.delta')}.</p><p>Счёт храни в объекте или двух переменных. После любого действия обновляй оба числа на странице и проверяй победное условие.</p><p>Кнопки добавления отключают свойством ${inlineCode('disabled = true')}. Сброс снимает это свойство и обнуляет счёт.</p>${snippet("buttons.forEach((button) => {\n  button.addEventListener('click', () => {\n    const player = button.dataset.player;\n    console.log('Игрок', player);\n  });\n});")}`,
    starter: `<style>
  .score-app { text-align: center; }
  .score-hint { margin-bottom: 10px; color: #9f9bc8; font-size: 13px; }
  .players { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; }
  .player { padding: 14px; border: 1px solid rgba(255,255,255,.12); border-radius: 16px; background: #171b36; }
  .player h2 { margin: 0 0 6px; font-size: 18px; }
  .player-score { margin: 0; font-size: 36px; font-weight: 800; color: #ffd166; line-height: 1.1; }
  .score-buttons { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 10px; }
  .score-add, .score-reset { margin: 0; padding: 6px 10px; font-size: 12px; border-radius: 9px; background: #2a3160; color: #fff; box-shadow: none; }
  .score-add:hover, .score-reset:hover { transform: translateY(-1px); }
  .score-win { min-height: 22px; color: #34d399; font-weight: 800; }
  .score-reset-all { margin-top: 10px; background: transparent; border: 1px solid rgba(255,255,255,.16); color: #bdbbe0; box-shadow: none; font-size: 13px; }
</style>
<div class="score-app">
  <h1>Счёт для игры</h1>
  <p class="score-hint">Играем до 10 очков!</p>
  <div class="players">
    <div class="player" data-player="1">
      <h2>Игрок 1</h2>
      <p class="player-score" id="score1">0</p>
      <div class="score-buttons">
        <button class="score-add" type="button" data-player="1" data-delta="1">+1</button>
        <button class="score-add" type="button" data-player="1" data-delta="5">+5</button>
        <button class="score-reset" type="button" data-player="1">Сброс</button>
      </div>
    </div>
    <div class="player" data-player="2">
      <h2>Игрок 2</h2>
      <p class="player-score" id="score2">0</p>
      <div class="score-buttons">
        <button class="score-add" type="button" data-player="2" data-delta="1">+1</button>
        <button class="score-add" type="button" data-player="2" data-delta="5">+5</button>
        <button class="score-reset" type="button" data-player="2">Сброс</button>
      </div>
    </div>
  </div>
  <p id="scoreWinner" class="score-win"></p>
  <button id="resetAllScores" class="score-reset-all" type="button">Сбросить всё</button>
</div>
<script>
  const scores = { 1: 0, 2: 0 };
  const score1 = document.getElementById('score1');
  const score2 = document.getElementById('score2');
  const winner = document.getElementById('scoreWinner');
  const addButtons = document.querySelectorAll('.score-add');
  const resetButtons = document.querySelectorAll('.score-reset');
  const resetAll = document.getElementById('resetAllScores');

  // Доработай игру до 10 очков.
  // Кнопки .score-add добавляют очки из data-delta игроку из data-player.
  // После победы покажи «Побеждает Игрок N!» и отключи .score-add.
  // Сброс игрока или общий сброс возвращают игру в рабочее состояние.
<\/script>`,
    test: async () => {
      const score1 = document.querySelector('#score1');
      const score2 = document.querySelector('#score2');
      const winner = document.querySelector('#scoreWinner');
      const addButtons = Array.from(document.querySelectorAll('.score-add'));
      const p1Five = document.querySelectorAll('.score-add[data-player="1"][data-delta="5"]');
      const p2Five = document.querySelectorAll('.score-add[data-player="2"][data-delta="5"]');
      const resetAll = document.querySelector('#resetAllScores');
      if (!score1 || !score2 || !winner || addButtons.length < 4 || !resetAll) return { ok: false, message: 'Элементы счётчика не найдены. Верни разметку из заготовки.' };
      p1Five[0].click();
      p1Five[0].click();
      await __cq.wait(20);
      if (__cq.norm(score1.textContent) !== '10' || __cq.norm(winner.textContent) !== 'Побеждает Игрок 1!') {
        return { ok: false, message: 'Два нажатия +5 должны дать игроку 1 победу с текстом «Побеждает Игрок 1!».' };
      }
      if (addButtons.some((button) => !button.disabled)) {
        return { ok: false, message: 'После победы кнопки добавления должны быть отключены.' };
      }
      p1Five[0].click();
      await __cq.wait(20);
      if (__cq.norm(score1.textContent) !== '10') {
        return { ok: false, message: 'После победы счёт не должен меняться до сброса.' };
      }
      resetAll.click();
      await __cq.wait(20);
      if (__cq.norm(score1.textContent) !== '0' || __cq.norm(score2.textContent) !== '0' || __cq.norm(winner.textContent) !== '' || addButtons.some((button) => button.disabled)) {
        return { ok: false, message: 'Общий сброс должен обнулить счёт, очистить победителя и включить кнопки.' };
      }
      p2Five[0].click();
      p2Five[0].click();
      await __cq.wait(20);
      if (__cq.norm(winner.textContent) !== 'Побеждает Игрок 2!') {
        return { ok: false, message: 'После набора 10 очков вторым игроком нужен текст «Побеждает Игрок 2!».' };
      }
      return { ok: true, message: 'Счётчик очков считает, объявляет победителя и сбрасывается!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: питомец Феликс',
    desc: `Заботься о питомце: корми, играй и укладывай спать. Три шкалы показывают сытость, радость и энергию.`,
    goals: [
      `Кнопка ${inlineCode('#feedBtn')} увеличивает сытость на 10 (не выше 100) и пишет «Феликс наелся!»`,
      `Кнопка ${inlineCode('#playBtn')} увеличивает радость на 10 (не выше 100), уменьшает энергию на 10 (не ниже 0) и пишет «Феликс наигрался!»`,
      `Кнопка ${inlineCode('#sleepBtn')} увеличивает энергию на 20 (не выше 100), уменьшает сытость на 5 (не ниже 0) и пишет «Феликс выспался!»`,
      `Обновляй все три числа на странице, а ${inlineCode('#petResetBtn')} возвращает 50/50/50 и сообщение «Феликс хочет заботы.»`
    ],
    theory: `<p>У питомца несколько показателей, поэтому храни их в отдельных переменных. После каждого действия обновляй все три элемента на странице.</p><p>Чтобы не выйти за пределы, используй ${inlineCode('Math.min(100, value)')} и ${inlineCode('Math.max(0, value)')}.</p><p>Каждая кнопка отвечает за одно действие. Не обязательно писать три одинаковые функции — можно вынести обновление интерфейса в функцию ${inlineCode('render()')}.</p>${snippet("let hunger = 50;\nfunction render() {\n  hungerText.textContent = hunger;\n}")}`,
    starter: `<style>
  .pet-app { text-align: center; }
  .pet-hint { margin-bottom: 8px; color: #9f9bc8; font-size: 13px; }
  .pet-face { width: 100px; height: 100px; margin: 6px auto; display: grid; place-items: center; font-size: 58px; line-height: 1; border-radius: 28px; background: #171b36; border: 1px solid rgba(255,255,255,.12); }
  .pet-mood { min-height: 22px; color: #8fe9ff; font-weight: 700; }
  .pet-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; }
  .pet-stat { padding: 8px 4px; border-radius: 10px; background: rgba(255,255,255,.04); font-size: 12px; color: #bdbbe0; }
  .pet-stat strong { display: block; margin-top: 2px; font-size: 20px; color: #ffd166; }
  .pet-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .pet-actions button { margin: 0; padding: 8px 4px; font-size: 12px; background: #2a3160; color: #fff; box-shadow: none; border-radius: 10px; }
  .pet-actions button:hover { transform: translateY(-1px); }
  .pet-reset { margin-top: 10px; background: transparent; border: 1px solid rgba(255,255,255,.16); color: #bdbbe0; box-shadow: none; font-size: 12px; }
</style>
<div class="pet-app">
  <h1>Питомец Феликс</h1>
  <p class="pet-hint">Ухаживай за Феликсом: корми, играй и давай отдыхать.</p>
  <div class="pet-face" aria-hidden="true">🐣</div>
  <p id="petMood" class="pet-mood">Феликс хочет заботы.</p>
  <div class="pet-stats">
    <div class="pet-stat">Сытость <strong id="hunger">50</strong></div>
    <div class="pet-stat">Радость <strong id="joy">50</strong></div>
    <div class="pet-stat">Энергия <strong id="energy">50</strong></div>
  </div>
  <div class="pet-actions">
    <button id="feedBtn" type="button">🍎 Кормить</button>
    <button id="playBtn" type="button">🎾 Играть</button>
    <button id="sleepBtn" type="button">🌙 Спать</button>
  </div>
  <button id="petResetBtn" class="pet-reset" type="button">Начать заново</button>
</div>
<script>
  let hunger = 50;
  let joy = 50;
  let energy = 50;
  const hungerText = document.getElementById('hunger');
  const joyText = document.getElementById('joy');
  const energyText = document.getElementById('energy');
  const mood = document.getElementById('petMood');
  const feedBtn = document.getElementById('feedBtn');
  const playBtn = document.getElementById('playBtn');
  const sleepBtn = document.getElementById('sleepBtn');
  const petResetBtn = document.getElementById('petResetBtn');

  // Напиши обработчики кнопок и обновление трёх шкал.
  // Следи за пределами: значения не меньше 0 и не больше 100.
<\/script>`,
    test: async () => {
      const hunger = document.querySelector('#hunger');
      const joy = document.querySelector('#joy');
      const energy = document.querySelector('#energy');
      const mood = document.querySelector('#petMood');
      const feedBtn = document.querySelector('#feedBtn');
      const playBtn = document.querySelector('#playBtn');
      const sleepBtn = document.querySelector('#sleepBtn');
      const resetBtn = document.querySelector('#petResetBtn');
      if (!hunger || !joy || !energy || !mood || !feedBtn || !playBtn || !sleepBtn || !resetBtn) {
        return { ok: false, message: 'Элементы питомца не найдены. Верни разметку из заготовки.' };
      }
      const stats = () => [__cq.norm(hunger.textContent), __cq.norm(joy.textContent), __cq.norm(energy.textContent)].join('/');
      if (stats() !== '50/50/50' || __cq.norm(mood.textContent) !== 'Феликс хочет заботы.') {
        return { ok: false, message: 'Начальные значения должны быть 50/50/50 и сообщение «Феликс хочет заботы.».' };
      }
      feedBtn.click();
      await __cq.wait(20);
      if (__cq.norm(hunger.textContent) !== '60' || __cq.norm(mood.textContent) !== 'Феликс наелся!') {
        return { ok: false, message: 'Кормление должно увеличить сытость до 60 и написать «Феликс наелся!».' };
      }
      playBtn.click();
      await __cq.wait(20);
      if (__cq.norm(joy.textContent) !== '60' || __cq.norm(energy.textContent) !== '40' || __cq.norm(mood.textContent) !== 'Феликс наигрался!') {
        return { ok: false, message: 'Игра увеличивает радость до 60, уменьшает энергию до 40 и меняет сообщение.' };
      }
      sleepBtn.click();
      await __cq.wait(20);
      if (__cq.norm(energy.textContent) !== '60' || __cq.norm(hunger.textContent) !== '55' || __cq.norm(mood.textContent) !== 'Феликс выспался!') {
        return { ok: false, message: 'Сон увеличивает энергию до 60, уменьшает сытость до 55 и меняет сообщение.' };
      }
      for (let i = 0; i < 6; i += 1) feedBtn.click();
      await __cq.wait(20);
      if (__cq.norm(hunger.textContent) !== '100') {
        return { ok: false, message: 'Сытость не должна превышать 100.' };
      }
      resetBtn.click();
      await __cq.wait(20);
      if (stats() !== '50/50/50' || __cq.norm(mood.textContent) !== 'Феликс хочет заботы.') {
        return { ok: false, message: 'Сброс должен вернуть 50/50/50 и начальное сообщение.' };
      }
      return { ok: true, message: 'Феликс сыт, доволен и выспался — показатели считаются!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: конструктор пиццы',
    desc: `Собери пиццу из начинок. Каждая начинка добавляет к стоимости, а кнопка «Заказать» проверяет выбор.`,
    goals: [
      `Базовая цена пиццы — 100 ₽. При загрузке и каждом изменении ${inlineCode('.topping')} считай ${inlineCode('100 + цены выбранных начинок')} и обновляй ${inlineCode('#pizzaTotal')}`,
      `По клику ${inlineCode('#orderBtn')}: если ничего не выбрано — выведи «Добавь хотя бы одну начинку!»`,
      `Если начинки выбраны — выведи «Пицца готова: Названия — N ₽» (названия через запятую)`
    ],
    theory: `<p>У чекбокса есть свойство ${inlineCode('checked')}. На каждое изменение навешивают событие ${inlineCode("'change'")}.</p><p>Собери выбранные начинки в массив: сначала очисти его, затем добавляй названия из ${inlineCode('data-name')} для отмеченных чекбоксов. Сумму удобно считать в том же цикле.</p><p>Проверь случай без начинок: заказ должен попросить выбрать хотя бы одну, а не показывать пустую пиццу.</p>${snippet("checkboxes.forEach((box) => {\n  box.addEventListener('change', () => {\n    const chosen = box.checked;\n  });\n});")}`,
    starter: `<style>
  .pizza-app { text-align: center; }
  .pizza-hint { margin-bottom: 10px; color: #9f9bc8; font-size: 13px; }
  .pizza-options { display: grid; gap: 6px; margin: 10px 0; text-align: left; }
  .pizza-options label { display: flex; align-items: center; gap: 8px; margin: 0; padding: 8px 10px; border: 1px solid rgba(255,255,255,.1); border-radius: 10px; background: rgba(255,255,255,.03); font-size: 14px; color: #e7e3ff; }
  .pizza-options input[type="checkbox"] { display: inline-block; width: auto; margin: 0; padding: 0; accent-color: #8b7bff; }
  .pizza-total { font-size: 18px; margin: 10px 0 4px; }
  .pizza-total strong { color: #ffd166; font-size: 24px; }
  .pizza-order { min-height: 24px; color: #8fe9ff; font-weight: 700; font-size: 13px; }
  .pizza-order-btn { margin: 6px auto 0; padding: 10px 20px; background: #ffd166; color: #14122b; border-radius: 12px; box-shadow: none; font-size: 14px; }
</style>
<div class="pizza-app">
  <h1>Пицца-конструктор</h1>
  <p class="pizza-hint">База: тесто и соус — 100 ₽. Выбери начинки!</p>
  <div class="pizza-options">
    <label><input class="topping" type="checkbox" value="20" data-name="Сыр"> Сыр — +20 ₽</label>
    <label><input class="topping" type="checkbox" value="30" data-name="Грибы"> Грибы — +30 ₽</label>
    <label><input class="topping" type="checkbox" value="40" data-name="Пепперони"> Пепперони — +40 ₽</label>
    <label><input class="topping" type="checkbox" value="15" data-name="Оливки"> Оливки — +15 ₽</label>
  </div>
  <p class="pizza-total">Итого: <strong id="pizzaTotal">0</strong> ₽</p>
  <p id="pizzaOrder" class="pizza-order">Выбери начинку.</p>
  <button id="orderBtn" class="pizza-order-btn" type="button">Заказать</button>
</div>
<script>
  const BASE_PRICE = 100;
  const toppings = document.querySelectorAll('.topping');
  const totalText = document.getElementById('pizzaTotal');
  const orderText = document.getElementById('pizzaOrder');
  const orderBtn = document.getElementById('orderBtn');

  // 1. Сразу при загрузке покажи базовую цену 100.
  // 2. При изменении чекбоксов пересчитывай сумму и названия.
  // 3. По кнопке «Заказать» выводи готовый заказ или просьбу выбрать начинку.
<\/script>`,
    test: async () => {
      const total = document.querySelector('#pizzaTotal');
      const order = document.querySelector('#pizzaOrder');
      const orderBtn = document.querySelector('#orderBtn');
      if (!total || !order || !orderBtn) return { ok: false, message: 'Элементы пиццы не найдены. Верни разметку из заготовки.' };
      if (__cq.norm(total.textContent) !== '100') return { ok: false, message: 'Сразу при загрузке итог должен быть 100 ₽.' };
      const cheese = document.querySelector('.topping[data-name="Сыр"]');
      const mushrooms = document.querySelector('.topping[data-name="Грибы"]');
      const setChecked = (box, value) => {
        box.checked = value;
        box.dispatchEvent(new Event('change', { bubbles: true }));
      };
      setChecked(cheese, true);
      setChecked(mushrooms, true);
      await __cq.wait(30);
      if (__cq.norm(total.textContent) !== '150') return { ok: false, message: 'Сыр и грибы должны дать итог 150 ₽.' };
      orderBtn.click();
      await __cq.wait(20);
      const orderText = __cq.norm(order.textContent);
      if (!orderText.includes('Сыр') || !orderText.includes('Грибы') || !orderText.includes('150')) {
        return { ok: false, message: 'В заказе должны быть названия выбранных начинок и итог 150 ₽.' };
      }
      toppings.forEach((box) => setChecked(box, false));
      await __cq.wait(30);
      if (__cq.norm(total.textContent) !== '100') return { ok: false, message: 'Без начинок итог должен вернуться к 100 ₽.' };
      orderBtn.click();
      await __cq.wait(20);
      if (__cq.norm(order.textContent) !== 'Добавь хотя бы одну начинку!') {
        return { ok: false, message: 'Если начинок нет, нужен текст «Добавь хотя бы одну начинку!».' };
      }
      return { ok: true, message: 'Пицца считается, заказ собирается, пустой выбор обрабатывается!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: мем-генератор',
    desc: `Придумай мем: выбери эмодзи, впиши подпись или доверься случайному выбору.`,
    goals: [
      `Кнопка ${inlineCode('#memeApplyBtn')} ставит в ${inlineCode('#memeEmoji')} эмодзи из ${inlineCode('#memeEmojiSelect')}, а в ${inlineCode('#memeBottom')} — текст из ${inlineCode('#memeTextInput')}`,
      `Если поле подписи пустое, поставь многоточие «...»`,
      `Кнопка ${inlineCode('#memeRandomBtn')} выбирает случайный эмодзи из вариантов списка и случайную фразу из массива ${inlineCode('phrases')}, обновляет картинку, список и поле ввода`
    ],
    theory: `<p>У выпадающего списка значение читают через ${inlineCode('select.value')}. Его можно записать обратно, чтобы показать выбранный вариант.</p><p>Для случайного мема пригодится ${inlineCode('Math.floor(Math.random() * options.length)')}. Массив фраз дан в заготовке.</p><p>Кнопка «Применить» берёт данные из полей, а «Случайный мем» сам выбирает данные. Это два разных сценария, но обновление картинки можно вынести в функцию.</p>${snippet("const options = ['😹', '😎', '🤯'];\nconst pick = options[Math.floor(Math.random() * options.length)];")}`,
    starter: `<style>
  .meme-app { text-align: center; }
  .meme-preview { margin: 10px auto 14px; padding: 12px; max-width: 340px; border-radius: 16px; background: #10142d; border: 1px solid rgba(255,255,255,.12); }
  .meme-top { color: #ffd166; font-weight: 800; font-size: 14px; letter-spacing: .04em; }
  .meme-emoji { font-size: 74px; line-height: 1.1; margin: 4px 0; }
  .meme-bottom { color: #ffffff; font-weight: 800; font-size: 17px; min-height: 22px; }
  .meme-app label { margin-top: 8px; }
  .meme-app select { display: block; width: 100%; margin-bottom: 6px; padding: 9px 10px; border: 1px solid rgba(255,255,255,.16); border-radius: 10px; background: #0a0e20; color: #fff; font: inherit; }
  .meme-buttons { display: flex; gap: 8px; justify-content: center; margin-top: 8px; }
  .meme-buttons button { margin: 0; padding: 9px 14px; font-size: 13px; border-radius: 11px; box-shadow: none; }
  .meme-apply { background: #ffd166; color: #14122b; }
  .meme-random { background: #8b7bff; color: #fff; }
</style>
<div class="meme-app">
  <h1>Мем-генератор</h1>
  <div class="meme-preview">
    <div class="meme-top">КОГДА</div>
    <div id="memeEmoji" class="meme-emoji">😹</div>
    <div id="memeBottom" class="meme-bottom">СДАЛ ПРОЕКТ</div>
  </div>
  <label for="memeEmojiSelect">Эмодзи</label>
  <select id="memeEmojiSelect">
    <option value="😹">😹</option>
    <option value="😎">😎</option>
    <option value="🤯">🤯</option>
    <option value="🐱">🐱</option>
  </select>
  <label for="memeTextInput">Подпись</label>
  <input id="memeTextInput" type="text" placeholder="СДАЛ ПРОЕКТ" maxlength="40">
  <div class="meme-buttons">
    <button id="memeApplyBtn" class="meme-apply" type="button">Применить</button>
    <button id="memeRandomBtn" class="meme-random" type="button">Случайный мем</button>
  </div>
</div>
<script>
  const phrases = ['СДАЛ ПРОЕКТ', 'НАШЁЛ БАГ', 'УРОК ЗАКОНЧИЛСЯ', 'СКАЧАЛ ИГРУ'];
  const emojiSelect = document.getElementById('memeEmojiSelect');
  const textInput = document.getElementById('memeTextInput');
  const emojiView = document.getElementById('memeEmoji');
  const bottomView = document.getElementById('memeBottom');
  const applyBtn = document.getElementById('memeApplyBtn');
  const randomBtn = document.getElementById('memeRandomBtn');

  // Применить: взять значения из select и input, обновить картинку.
  // Если подпись пустая — поставить «...».
  // Случайный мем: выбрать случайный эмодзи и случайную фразу, обновить картинку и поля.
<\/script>`,
    test: async () => {
      const select = document.querySelector('#memeEmojiSelect');
      const input = document.querySelector('#memeTextInput');
      const emoji = document.querySelector('#memeEmoji');
      const bottom = document.querySelector('#memeBottom');
      const applyBtn = document.querySelector('#memeApplyBtn');
      const randomBtn = document.querySelector('#memeRandomBtn');
      if (!select || !input || !emoji || !bottom || !applyBtn || !randomBtn) return { ok: false, message: 'Элементы мем-генератора не найдены. Верни разметку из заготовки.' };
      __cq.setValue('#memeEmojiSelect', '😎');
      __cq.setValue('#memeTextInput', 'СДАЛ ПРОЕКТ');
      applyBtn.click();
      await __cq.wait(20);
      if (__cq.norm(emoji.textContent) !== '😎' || __cq.norm(bottom.textContent) !== 'СДАЛ ПРОЕКТ') {
        return { ok: false, message: 'Кнопка «Применить» должна поставить выбранный эмодзи и подпись.' };
      }
      __cq.setValue('#memeTextInput', '   ');
      applyBtn.click();
      await __cq.wait(20);
      if (__cq.norm(bottom.textContent) !== '...') {
        return { ok: false, message: 'При пустой подписи должно появиться «...».' };
      }
      const options = Array.from(select.options).map((option) => option.value);
      const phrases = ['СДАЛ ПРОЕКТ', 'НАШЁЛ БАГ', 'УРОК ЗАКОНЧИЛСЯ', 'СКАЧАЛ ИГРУ'];
      for (let i = 0; i < 3; i += 1) {
        randomBtn.click();
        await __cq.wait(20);
        const currentEmoji = __cq.norm(emoji.textContent);
        const currentBottom = __cq.norm(bottom.textContent);
        if (!options.includes(currentEmoji) || !phrases.includes(currentBottom)) {
          return { ok: false, message: 'Случайный мем должен выбирать эмодзи из списка и фразу из массива phrases.' };
        }
        if (select.value !== currentEmoji || input.value !== currentBottom) {
          return { ok: false, message: 'После случайного мема обнови и список эмодзи, и поле подписи.' };
        }
      }
      return { ok: true, message: 'Мем-генератор работает в ручном и случайном режиме!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: генератор паролей',
    desc: `Сделай полезный инструмент: пароль из случайных латинских букв и цифр нужной длины.`,
    goals: [
      `По клику ${inlineCode('#generateBtn')} прочитай длину из ${inlineCode('#passwordLength')}`,
      `Если длина меньше 6 — используй 6, если больше 16 — используй 16`,
      `Сгенерируй случайный пароль из латинских букв и цифр, выведи его в ${inlineCode('#passwordOutput')}`,
      `При каждом нажатии должен получаться новый пароль`
    ],
    theory: `<p>Случайный символ получают по индексу: ${inlineCode('alphabet[Math.floor(Math.random() * alphabet.length)]')}. Повтори это нужное число раз.</p><p>Длину из поля переведи через ${inlineCode('Number')}, а затем ограничь: ${inlineCode('Math.min(16, Math.max(6, length))')}. Не забывай, что пустое значение даст ${inlineCode('0')} после преобразования.</p><p>Собранный пароль выведи в отдельный блок. Для длинных паролей пригодится перенос строки в CSS.</p>${snippet("let password = '';\nfor (let i = 0; i < length; i += 1) {\n  password += alphabet[Math.floor(Math.random() * alphabet.length)];\n}")}`,
    starter: `<style>
  .password-app { text-align: center; }
  .password-hint { margin-bottom: 8px; color: #9f9bc8; font-size: 13px; }
  .password-row { display: flex; align-items: center; gap: 10px; margin: 10px 0 12px; text-align: left; }
  .password-row label { flex: 1; margin: 0; }
  .password-row input { width: 90px; margin: 0; text-align: center; }
  .password-output { min-height: 50px; display: grid; place-items: center; padding: 10px; border: 1px solid rgba(139,123,255,.35); border-radius: 12px; background: #0a0e20; color: #ffd166; font-family: Consolas, monospace; font-size: 18px; letter-spacing: .06em; overflow-wrap: anywhere; }
  .password-btn { margin: 12px auto 0; padding: 10px 22px; background: #ffd166; color: #14122b; border-radius: 12px; box-shadow: none; font-size: 14px; }
</style>
<div class="password-app">
  <h1>Генератор паролей</h1>
  <p class="password-hint">От 6 до 16 символов: латинские буквы и цифры.</p>
  <div class="password-row">
    <label for="passwordLength">Длина пароля</label>
    <input id="passwordLength" type="number" min="6" max="16" value="10">
  </div>
  <div id="passwordOutput" class="password-output" aria-live="polite">Нажми «Сгенерировать»</div>
  <button id="generateBtn" class="password-btn" type="button">Сгенерировать</button>
</div>
<script>
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const lengthInput = document.getElementById('passwordLength');
  const output = document.getElementById('passwordOutput');
  const generateBtn = document.getElementById('generateBtn');

  // По клику прочитай длину, ограничь её диапазоном 6–16,
  // сгенерируй случайный пароль и выведи его в output.
<\/script>`,
    test: async () => {
      const lengthInput = document.querySelector('#passwordLength');
      const output = document.querySelector('#passwordOutput');
      const button = document.querySelector('#generateBtn');
      if (!lengthInput || !output || !button) return { ok: false, message: 'Элементы генератора не найдены. Верни разметку из заготовки.' };
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      __cq.setValue('#passwordLength', '8');
      button.click();
      await __cq.wait(20);
      let value = String(output.textContent || '').trim();
      if (value.length !== 8 || Array.from(value).some((ch) => !alphabet.includes(ch))) {
        return { ok: false, message: 'Для длины 8 должен получиться пароль из 8 латинских букв и цифр.' };
      }
      __cq.setValue('#passwordLength', '99');
      button.click();
      await __cq.wait(20);
      if (String(output.textContent || '').trim().length !== 16) {
        return { ok: false, message: 'Слишком большая длина должна ограничиваться 16 символами.' };
      }
      __cq.setValue('#passwordLength', '3');
      button.click();
      await __cq.wait(20);
      if (String(output.textContent || '').trim().length !== 6) {
        return { ok: false, message: 'Слишком маленькая длина должна ограничиваться 6 символами.' };
      }
      __cq.setValue('#passwordLength', '12');
      button.click();
      await __cq.wait(20);
      const first = String(output.textContent || '').trim();
      button.click();
      await __cq.wait(20);
      const second = String(output.textContent || '').trim();
      if (first.length !== 12 || second.length !== 12 || first === second) {
        return { ok: false, message: 'При каждом нажатии должен получаться новый пароль длины 12.' };
      }
      return { ok: true, message: 'Генератор паролей ограничивает длину и создаёт случайные пароли!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: генератор команд',
    desc: `Помоги разделить класс на две команды. Введи имена через запятую, а программа перемешает их и раздаст по командам.`,
    goals: [
      `По клику ${inlineCode('#splitBtn')} прочитай имена из ${inlineCode('#namesInput')}: раздели по запятой, убери лишние пробелы и пустые элементы`,
      `Если имён меньше двух — выведи в ${inlineCode('#teamMessage')} «Добавь хотя бы два имени» и очисти обе команды`,
      `Иначе перемешай имена и раздели на две команды с разницей в размере не больше одного`,
      `Выведи участников как ${inlineCode('<li>')} в ${inlineCode('#team1')} и ${inlineCode('#team2')}, а в сообщении — «Команды готовы!»`
    ],
    theory: `<p>Строку удобно разделить методом ${inlineCode("input.value.split(',')")}. Затем каждый элемент очищают через ${inlineCode('trim()')}, а пустые отбрасывают с помощью ${inlineCode('filter(Boolean)')}.</p><p>Чтобы перемешать массив, можно пройти по нему и поменять текущий элемент со случайным: используй ${inlineCode('Math.random()')} и ${inlineCode('Math.floor')}.</p><p>После перемешивания раздели массив на две части. Если имён нечётное число, в одной команде будет на одного участника больше — это допустимо.</p>${snippet("const names = input.value.split(',').map((name) => name.trim()).filter(Boolean);\nconst shuffled = names.slice().sort(() => Math.random() - 0.5);")}`,
    starter: `<style>
  .teams-app { text-align: left; }
  .teams-hint { margin-bottom: 4px; color: #9f9bc8; font-size: 13px; }
  .teams-input { display: block; width: 100%; margin-bottom: 8px; padding: 10px 12px; border: 1px solid rgba(255,255,255,.16); border-radius: 10px; background: #0a0e20; color: #fff; font: inherit; font-size: 15px; outline: 0; resize: vertical; }
  .teams-input:focus { border-color: #8b7bff; box-shadow: 0 0 0 3px rgba(124,92,255,.18); }
  .teams-button { margin: 0 auto; padding: 10px 20px; background: #ffd166; color: #14122b; border-radius: 12px; box-shadow: none; font-size: 14px; }
  .teams-message { min-height: 22px; color: #8fe9ff; font-weight: 700; font-size: 13px; text-align: center; }
  .teams-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
  .team { padding: 12px; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; background: #171b36; }
  .team h2 { margin: 0 0 6px; font-size: 16px; }
  .team ul { margin: 0; padding-left: 18px; }
  .team li { margin: 3px 0; color: #fff; }
</style>
<div class="teams-app">
  <h1>Генератор команд</h1>
  <p class="teams-hint">Имена через запятую — например, Аня, Боря, Вера, Гоша.</p>
  <label for="namesInput">Список имён</label>
  <textarea id="namesInput" class="teams-input" rows="3">Аня, Боря, Вера, Гоша</textarea>
  <button id="splitBtn" class="teams-button" type="button">Разделить</button>
  <p id="teamMessage" class="teams-message">Введи имена и нажми кнопку.</p>
  <div class="teams-grid">
    <div class="team"><h2>Команда 1</h2><ul id="team1"></ul></div>
    <div class="team"><h2>Команда 2</h2><ul id="team2"></ul></div>
  </div>
</div>
<script>
  const namesInput = document.getElementById('namesInput');
  const splitBtn = document.getElementById('splitBtn');
  const message = document.getElementById('teamMessage');
  const team1 = document.getElementById('team1');
  const team2 = document.getElementById('team2');

  // Прочитай имена, очисти и раздели на две команды.
  // Если имён меньше двух — покажи сообщение и очисти списки.
  // Иначе перемешай имена и выведи li в team1 и team2.
<\/script>`,
    test: async () => {
      const input = document.querySelector('#namesInput');
      const button = document.querySelector('#splitBtn');
      const message = document.querySelector('#teamMessage');
      const team1 = document.querySelector('#team1');
      const team2 = document.querySelector('#team2');
      if (!input || !button || !message || !team1 || !team2) return { ok: false, message: 'Элементы генератора команд не найдены. Верни разметку из заготовки.' };
      const getTeam = (list) => Array.from(list.querySelectorAll('li')).map((li) => __cq.norm(li.textContent));
      __cq.setValue('#namesInput', 'Аня, Боря, Вера, Гоша');
      button.click();
      await __cq.wait(30);
      const names = ['Аня', 'Боря', 'Вера', 'Гоша'];
      const t1 = getTeam(team1);
      const t2 = getTeam(team2);
      if (t1.length !== 2 || t2.length !== 2) return { ok: false, message: 'Четыре имени должны разделиться на две команды по два участника.' };
      const all = t1.concat(t2).sort();
      if (JSON.stringify(all) !== JSON.stringify(names.slice().sort())) {
        return { ok: false, message: 'В командах должны оказаться все четыре имени, без потерь и повторов.' };
      }
      if (__cq.norm(message.textContent) !== 'Команды готовы!') return { ok: false, message: 'После успешного разделения нужно сообщение «Команды готовы!».' };
      __cq.setValue('#namesInput', 'Аня, Боря, Вера');
      button.click();
      await __cq.wait(30);
      const odd1 = getTeam(team1);
      const odd2 = getTeam(team2);
      if (Math.abs(odd1.length - odd2.length) > 1) return { ok: false, message: 'Для трёх имён команды должны отличаться по размеру максимум на одного участника.' };
      __cq.setValue('#namesInput', 'Аня');
      button.click();
      await __cq.wait(30);
      if (__cq.norm(message.textContent) !== 'Добавь хотя бы два имени' || getTeam(team1).length !== 0 || getTeam(team2).length !== 0) {
        return { ok: false, message: 'При одном имени нужно сообщение «Добавь хотя бы два имени» и пустые команды.' };
      }
      return { ok: true, message: 'Команды случайно разделяются, а малое число имён обрабатывается!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: пиксельный холст',
    desc: `Создай поле 4×4 из кнопок и научи их рисовать: клик по клетке включает и выключает цвет.`,
    goals: [
      `Создай в ${inlineCode('#pixelGrid')} 16 кнопок ${inlineCode('.pixel')} с ${inlineCode('type="button"')}`,
      `Клик по клетке переключает у неё класс ${inlineCode('painted')}`,
      `Кнопка ${inlineCode('#clearPixelsBtn')} снимает класс ${inlineCode('painted')} со всех клеток`
    ],
    theory: `<p>Сетку можно создать циклом: на каждой итерации создавай кнопку, добавляй класс ${inlineCode('pixel')} и вставляй в контейнер.</p><p>${inlineCode('classList.toggle')} включает и выключает рисование. Чтобы очистить все клетки сразу, найди их через ${inlineCode("grid.querySelectorAll('.pixel')")} и пройди по ним.</p><p>Размеры и расположение клеток уже заданы в CSS — сосредоточься на JavaScript.</p>${snippet("for (let i = 0; i < 9; i += 1) {\n  const cell = document.createElement('button');\n  grid.append(cell);\n}")}`,
    starter: `<style>
  .pixel-app { text-align: center; }
  .pixel-hint { margin-bottom: 6px; color: #9f9bc8; font-size: 13px; }
  .pixel-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 14px auto; max-width: 296px; }
  .pixel { width: 100%; aspect-ratio: 1; margin: 0; padding: 0; border: 1px solid rgba(255,255,255,.14); border-radius: 8px; background: #111633; box-shadow: none; cursor: pointer; }
  .pixel:hover { background: #1b2450; transform: none; }
  .pixel.painted { background: #8b7bff; border-color: #22d3ee; box-shadow: 0 0 12px rgba(139,123,255,.5); }
  .pixel-clear { margin: 0 auto; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="pixel-app">
  <h1>Пиксельный холст</h1>
  <p class="pixel-hint">Нажимай на клетки, чтобы рисовать.</p>
  <div id="pixelGrid" class="pixel-grid" aria-label="Холст 4 на 4"></div>
  <button id="clearPixelsBtn" class="pixel-clear" type="button">Очистить</button>
</div>
<script>
  const grid = document.getElementById('pixelGrid');
  const clearBtn = document.getElementById('clearPixelsBtn');

  // Создай 16 кнопок .pixel внутри grid.
  // Клик по клетке переключает класс painted.
  // Кнопка «Очистить» снимает painted со всех клеток.
<\/script>`,
    test: async () => {
      const grid = document.querySelector('#pixelGrid');
      const clearBtn = document.querySelector('#clearPixelsBtn');
      if (!grid || !clearBtn) return { ok: false, message: 'Элементы холста не найдены. Верни разметку из заготовки.' };
      let cells = Array.from(grid.querySelectorAll('.pixel'));
      if (cells.length !== 16) return { ok: false, message: `В холсте должно быть 16 клеток .pixel, сейчас ${cells.length}.` };
      if (cells.some((cell) => cell.tagName !== 'BUTTON' || cell.getAttribute('type') !== 'button')) {
        return { ok: false, message: 'Каждая клетка должна быть кнопкой <code>&lt;button type="button"&gt;</code>.' };
      }
      cells[0].click();
      cells[5].click();
      await __cq.wait(20);
      if (!cells[0].classList.contains('painted') || !cells[5].classList.contains('painted')) {
        return { ok: false, message: 'Клик по клетке должен включать класс painted.' };
      }
      cells[0].click();
      await __cq.wait(20);
      if (cells[0].classList.contains('painted') || grid.querySelectorAll('.pixel.painted').length !== 1) {
        return { ok: false, message: 'Повторный клик должен выключать painted у этой клетки.' };
      }
      clearBtn.click();
      await __cq.wait(20);
      if (grid.querySelectorAll('.pixel.painted').length !== 0) {
        return { ok: false, message: 'Кнопка «Очистить» должна снять painted со всех клеток.' };
      }
      return { ok: true, message: 'Пиксельный холст создаёт сетку и позволяет рисовать!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: космический квест',
    desc: `Собери интерактивную историю. Игрок выбирает путь, а сцены меняются по данным из объекта story.`,
    goals: [
      `При загрузке и после выбора показывай сцену ${inlineCode('story[current]')}: эмодзи в ${inlineCode('#questScene')}, текст в ${inlineCode('#questText')}, кнопки выборов в ${inlineCode('#questChoices')}`,
      `Клик по выбору открывает сцену ${inlineCode('choice.next')}`,
      `Если выборов нет, список кнопок должен быть пустым`,
      `Кнопка ${inlineCode('#questResetBtn')} возвращает в сцену ${inlineCode('start')}`
    ],
    theory: `<p>История хранится в объекте: у каждой сцены есть эмодзи, текст и массив выборов. Текущая сцена — это ключ, например ${inlineCode("'start'")}.</p><p>Функция ${inlineCode('render()')} читает сцену по ключу и перерисовывает интерфейс. Перед добавлением кнопок очисти контейнер: ${inlineCode("choices.innerHTML = ''")}.</p><p>Для каждого выбора создай кнопку и повесь обработчик, который меняет ${inlineCode('current')} и снова вызывает ${inlineCode('render()')}.</p>${snippet("let current = 'start';\nfunction render() {\n  const scene = story[current];\n  sceneText.textContent = scene.text;\n}")}`,
    starter: `<style>
  .quest-app { text-align: center; }
  .quest-hint { margin: 0 0 4px; color: #9f9bc8; font-size: 13px; }
  .quest-scene { font-size: 58px; line-height: 1; margin: 8px 0; }
  .quest-text { min-height: 52px; font-size: 16px; font-weight: 600; color: #f4f1ff; }
  .quest-choices { display: flex; flex-direction: column; gap: 8px; margin: 12px 0; }
  .quest-choice { margin: 0; padding: 10px 14px; border: 1px solid rgba(255,255,255,.16); border-radius: 12px; background: #202a58; color: #fff; box-shadow: none; font-size: 14px; }
  .quest-choice:hover { background: #2b376f; transform: translateY(-1px); }
  .quest-reset { margin: 0 auto; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="quest-app">
  <h1>Космический квест</h1>
  <p class="quest-hint">Выбирай путь и посмотри, куда он приведёт.</p>
  <div id="questScene" class="quest-scene">🚀</div>
  <p id="questText" class="quest-text">Ты на старте. Куда полетим?</p>
  <div id="questChoices" class="quest-choices"></div>
  <button id="questResetBtn" class="quest-reset" type="button">Начать заново</button>
</div>
<script>
  const story = {
    start: { emoji: '🚀', text: 'Ты на старте. Куда полетим?', choices: [{ label: 'На Марс', next: 'mars' }, { label: 'На Венеру', next: 'venus' }] },
    mars: { emoji: '🔴', text: 'Марс красный и пыльный. Впереди база и кратер.', choices: [{ label: 'К базе', next: 'base' }, { label: 'К кратеру', next: 'crater' }] },
    venus: { emoji: '🟠', text: 'Венера окутана облаками. Слышен сигнал.', choices: [{ label: 'К сигналу', next: 'signal' }, { label: 'Назад', next: 'start' }] },
    base: { emoji: '🏠', text: 'Ты нашёл базу. Внутри ждёт карта сокровищ!', choices: [] },
    crater: { emoji: '💎', text: 'В кратере спрятан кристалл. Ты стал героем!', choices: [] },
    signal: { emoji: '📡', text: 'Сигнал привёл к спутнику. Ты восстановил связь!', choices: [] }
  };
  const sceneEl = document.getElementById('questScene');
  const textEl = document.getElementById('questText');
  const choicesEl = document.getElementById('questChoices');
  const resetBtn = document.getElementById('questResetBtn');
  let current = 'start';

  // Напиши функции render и обработчики выбора сцены.
  // При загрузке должна открыться сцена start.
<\/script>`,
    test: async () => {
      const scene = document.querySelector('#questScene');
      const text = document.querySelector('#questText');
      const choices = document.querySelector('#questChoices');
      const resetBtn = document.querySelector('#questResetBtn');
      if (!scene || !text || !choices || !resetBtn) return { ok: false, message: 'Элементы квеста не найдены. Верни разметку из заготовки.' };
      const labels = () => Array.from(choices.querySelectorAll('button')).map((button) => __cq.norm(button.textContent));
      const clickLabel = (label) => {
        const button = Array.from(choices.querySelectorAll('button')).find((item) => __cq.norm(item.textContent) === label);
        if (button) button.click();
      };
      if (__cq.norm(text.textContent) !== 'Ты на старте. Куда полетим?' || __cq.norm(scene.textContent) !== '🚀' || !labels().includes('На Марс') || !labels().includes('На Венеру')) {
        return { ok: false, message: 'На старте должны быть сцена 🚀, текст и две кнопки выбора.' };
      }
      clickLabel('На Марс');
      await __cq.wait(20);
      if (__cq.norm(scene.textContent) !== '🔴' || !labels().includes('К базе') || !labels().includes('К кратеру')) {
        return { ok: false, message: 'Выбор «На Марс» должен открыть сцену Марса с её вариантами.' };
      }
      clickLabel('К базе');
      await __cq.wait(20);
      if (__cq.norm(scene.textContent) !== '🏠' || labels().length !== 0) {
        return { ok: false, message: 'Конечная сцена должна показывать эмодзи 🏠 и не иметь кнопок выбора.' };
      }
      resetBtn.click();
      await __cq.wait(20);
      if (__cq.norm(text.textContent) !== 'Ты на старте. Куда полетим?' || !labels().includes('На Венеру')) {
        return { ok: false, message: 'Кнопка «Начать заново» должна вернуть сцену start.' };
      }
      return { ok: true, message: 'Квест переходит между сценами и умеет начинаться заново!' };
    }
  },
  {
    kind: 'project',
    title: 'Мини-проект: крестики-нолики',
    desc: `Собери игру для двоих: поле 3×3, по очереди ставят X и O, а программа определяет победителя или ничью.`,
    goals: [
      `Создай в ${inlineCode('#ticBoard')} 9 кнопок ${inlineCode('.tic-cell')}`,
      `По клику на пустую клетку ставь текущий символ и передавай ход`,
      `В занятую клетку ходить нельзя; после окончания игры поле не меняется`,
      `После каждого хода проверяй восемь линий: при победе выведи «Победил X!» или «Победил O!»`,
      `Если все клетки заняты без победителя — выведи «Ничья!»`,
      `Кнопка ${inlineCode('#ticResetBtn')} начинает новую игру`
    ],
    theory: `<p>Игровое поле — это девять клеток. Состояние поля удобно хранить как массив из девяти строк, а отображение обновлять по нему.</p><p>Восемь выигрышных линий — это тройки индексов. Проверь, что все три клетки линии совпадают и не пусты.</p><p>Не забудь про занятые клетки и завершённую игру: после победы клики не должны менять поле. Кнопка новой игры обнуляет поле, ход и результат.</p>${snippet("const lines = [[0,1,2],[3,4,5],[6,7,8]];\nconst winner = lines.some((line) => {\n  return board[line[0]] && board[line[0]] === board[line[1]] && board[line[1]] === board[line[2]];\n});")}`,
    starter: `<style>
  .tic-app { text-align: center; }
  .tic-hint { margin-bottom: 4px; color: #9f9bc8; font-size: 13px; }
  .tic-turn { margin: 6px 0 10px; font-size: 15px; font-weight: 700; color: #ffd166; }
  .tic-board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: min(100%, 240px); margin: 0 auto; }
  .tic-cell { width: 100%; aspect-ratio: 1; margin: 0; padding: 0; display: grid; place-items: center; background: #171b36; color: #fff; border: 1px solid rgba(255,255,255,.14); border-radius: 12px; font-size: 34px; font-weight: 800; box-shadow: none; cursor: pointer; }
  .tic-cell:hover { background: #202a58; transform: none; }
  .tic-result { min-height: 24px; margin: 12px 0 4px; font-size: 17px; font-weight: 800; color: #34d399; }
  .tic-reset { margin: 0 auto; padding: 8px 16px; background: transparent; color: #bdbbe0; border: 1px solid rgba(255,255,255,.16); box-shadow: none; font-size: 13px; }
</style>
<div class="tic-app">
  <h1>Крестики-нолики</h1>
  <p class="tic-hint">Игра для двоих: X ходит первым.</p>
  <p id="ticTurn" class="tic-turn">Ходит X</p>
  <div id="ticBoard" class="tic-board" role="grid" aria-label="Игровое поле 3 на 3"></div>
  <p id="ticResult" class="tic-result"></p>
  <button id="ticResetBtn" class="tic-reset" type="button">Новая игра</button>
</div>
<script>
  const boardEl = document.getElementById('ticBoard');
  const turnLabel = document.getElementById('ticTurn');
  const result = document.getElementById('ticResult');
  const resetBtn = document.getElementById('ticResetBtn');
  let board = Array(9).fill('');
  let currentPlayer = 'X';
  let gameOver = false;

  // Создай 9 клеток и научи игру ходам X и O.
  // Проверяй победителя и ничью, блокируй поле после окончания.
<\/script>`,
    test: async () => {
      const boardEl = document.querySelector('#ticBoard');
      const turnLabel = document.querySelector('#ticTurn');
      const result = document.querySelector('#ticResult');
      const resetBtn = document.querySelector('#ticResetBtn');
      if (!boardEl || !turnLabel || !result || !resetBtn) return { ok: false, message: 'Элементы игры не найдены. Верни разметку из заготовки.' };
      let cells = Array.from(boardEl.querySelectorAll('.tic-cell'));
      if (cells.length !== 9) return { ok: false, message: `Нужно 9 клеток .tic-cell, сейчас ${cells.length}.` };
      if (__cq.norm(turnLabel.textContent) !== 'Ходит X' || __cq.norm(result.textContent) !== '') {
        return { ok: false, message: 'Начальное состояние: «Ходит X» и пустой результат.' };
      }
      cells[0].click();
      cells[0].click();
      await __cq.wait(20);
      if (__cq.norm(cells[0].textContent) !== 'X' || __cq.norm(turnLabel.textContent) !== 'Ходит O') {
        return { ok: false, message: 'В занятую клетку повторно ходить нельзя, после первого хода должен быть ход O.' };
      }
      cells[3].click();
      cells[1].click();
      cells[4].click();
      cells[2].click();
      await __cq.wait(20);
      if (__cq.norm(result.textContent) !== 'Победил X!') {
        return { ok: false, message: 'После линии 0–1–2 должен победить X!' };
      }
      cells[5].click();
      await __cq.wait(20);
      if (__cq.norm(cells[5].textContent) !== '') {
        return { ok: false, message: 'После окончания игры поле не должно меняться.' };
      }
      resetBtn.click();
      await __cq.wait(20);
      cells = Array.from(boardEl.querySelectorAll('.tic-cell'));
      if (cells.some((cell) => __cq.norm(cell.textContent) !== '') || __cq.norm(turnLabel.textContent) !== 'Ходит X' || __cq.norm(result.textContent) !== '') {
        return { ok: false, message: 'Новая игра должна очистить поле, ход и результат.' };
      }
      const drawMoves = [0, 1, 2, 4, 3, 5, 7, 6, 8];
      drawMoves.forEach((index) => cells[index].click());
      await __cq.wait(20);
      if (__cq.norm(result.textContent) !== 'Ничья!') {
        return { ok: false, message: 'При заполненном поле без победителя должна быть «Ничья!».' };
      }
      return { ok: true, message: 'Крестики-нолики определяют победу, ничью и сбрасывают игру!' };
    }
  }
];

const STEP_INFO = {
  html: [
    {
      title: 'Шаг 1',
      subtitle: 'Основа',
      description: 'Теги, абзацы, списки, ссылки, кнопки и первые атрибуты.',
      guide: `<p><strong>HTML — это структура страницы.</strong> Браузер читает теги и строит из них дерево элементов — DOM. Это дерево можно увидеть в DevTools: правый клик по элементу → «Просмотреть код».</p>
<p><strong>Как устроен элемент.</strong> Обычно у него есть открывающий тег, содержимое и закрывающий тег. Например, <code>&lt;p&gt;Текст&lt;/p&gt;</code>. У некоторых элементов закрывающего тега нет.</p>
<h4>Что важно помнить</h4>
<ul>
<li><code>&lt;h1&gt;…&lt;h6&gt;</code> — заголовки разных уровней; <code>h1</code> обычно один на странице.</li>
<li><code>&lt;p&gt;</code> — абзац, <code>&lt;ul&gt;/&lt;ol&gt;</code> — списки, <code>&lt;li&gt;</code> — их пункты.</li>
<li><code>&lt;a href="..."&gt;</code> — ссылка, <code>&lt;button&gt;</code> — кнопка.</li>
<li><code>id</code> уникален на странице, а <code>class</code> можно повторять.</li>
</ul>
${snippet('<section id="start">\n  <h2>Заголовок</h2>\n  <p>Текст с <strong>важным</strong> словом.</p>\n  <a href="#start">Ссылка</a>\n</section>')}
<p>Хорошая разметка понятна даже без стилей. Если текст на странице выглядит как один сплошной кусок, проверь, не забыл ли ты абзацы и списки.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'Структура',
      description: 'Семантика, таблицы, формы, изображения, вложенные списки и доступность.',
      guide: `<p>На втором шаге разметка становится серьёзнее. Странице нужны не только теги, но и <strong>смысл</strong>: где шапка, где навигация, где основное содержание.</p>
<h4>Семантика</h4>
<p><code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code> и <code>&lt;footer&gt;</code> объясняют роль блока. Они помогают поисковикам и программам чтения с экрана.</p>
<h4>Таблицы</h4>
<p><code>&lt;table&gt;</code> состоит из строк <code>&lt;tr&gt;</code> и ячеек <code>&lt;th&gt;</code>/<code>&lt;td&gt;</code>. Для смысловых частей есть <code>&lt;caption&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code> и <code>&lt;tfoot&gt;</code>. Объединение ячеек делают атрибутом <code>colspan</code>.</p>
<h4>Формы и доступность</h4>
<p>У поля должна быть подпись <code>&lt;label for="..."&gt;</code>, связанная с полем через одинаковый <code>id</code>. Для email используй <code>type="email"</code>, для обязательного поля — <code>required</code>. Кнопка отправки — <code>&lt;button type="submit"&gt;</code>.</p>
${snippet('<label for="nick">Ник</label>\n<input id="nick" name="nick" type="text" required>')}
<p>У изображения обязателен <code>alt</code> — короткое описание. Если нужна подпись, оберни картинку в <code>&lt;figure&gt;</code> и добавь <code>&lt;figcaption&gt;</code>. Для раскрывающихся ответов пригодятся <code>&lt;details&gt;</code> и <code>&lt;summary&gt;</code>.</p>
<p>Ссылки внутри страницы работают через якоря: ссылка ведёт на <code>#id</code>, а у нужного раздела должен быть такой же <code>id</code>.</p>`
    }
  ],
  js: [
    {
      title: 'Шаг 1',
      subtitle: 'Основа',
      description: 'DOM, переменные, условия, функции и события.',
      guide: `<p><strong>JavaScript оживляет страницу.</strong> Он находит элементы, читает их содержимое и меняет его после действий пользователя.</p>
<p>Элемент находят через <code>document.getElementById(...)</code> или <code>document.querySelector(...)</code>. Затем меняют <code>textContent</code>, <code>style</code> или <code>value</code>.</p>
<h4>База языка</h4>
<ul>
<li><code>const</code> и <code>let</code> — переменные; <code>let</code> можно менять.</li>
<li>Числа, строки, <code>true/false</code> — основные типы значений.</li>
<li><code>if/else</code> выбирает действие, функция возвращает результат.</li>
<li><code>addEventListener('click', ...)</code> ждёт действие пользователя.</li>
</ul>
${snippet("const button = document.querySelector('#demo');\nlet clicks = 0;\nbutton.addEventListener('click', () => {\n  clicks = clicks + 1;\n  console.log('Кликов:', clicks);\n});")}
<p>Если что-то не работает, открой консоль DevTools. Красная ошибка показывает, в какой строке проблема. Часто помогает <code>console.log</code> перед действием.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'DOM и логика',
      description: 'Значения, коллекции, классы, массивы, создание элементов и состояние.',
      guide: `<p>Второй шаг — про настоящие мини-приложения. Здесь важно не просто найти кнопку, а хранить состояние и обновлять сразу несколько частей интерфейса.</p>
<h4>Значения из полей</h4>
<p>У поля ввода значение лежит в <code>input.value</code>. Это всегда строка, поэтому для чисел используй <code>Number(...)</code>. Лишние пробелы убирает <code>trim()</code>.</p>
<h4>Несколько элементов</h4>
<p><code>querySelectorAll(...)</code> возвращает коллекцию. Её перебирают через <code>forEach</code>. Массивы умеют <code>push</code>, <code>map</code> и <code>filter</code>; элементы массива могут быть объектами.</p>
${snippet("const buttons = document.querySelectorAll('.demo-btn');\nbuttons.forEach((button) => {\n  button.addEventListener('click', () => {\n    button.classList.toggle('active');\n  });\n});")}
<h4>Классы, данные и элементы</h4>
<ul>
<li><code>element.classList.add/remove/toggle</code> — управление классами.</li>
<li><code>element.dataset</code> — доступ к <code>data-*</code> атрибутам.</li>
<li><code>document.createElement</code>, <code>append</code> и <code>remove</code> — создание и удаление элементов.</li>
<li><code>disabled = true</code> запрещает повторное нажатие.</li>
</ul>
<p>Планируй состояние: что хранить в переменных, а что брать из DOM. Если логика стала запутанной, вынеси её в маленькую функцию и проверяй каждый шаг через <code>console.log</code>.</p>`
    }
  ],
  css: [
    {
      title: 'Шаг 1',
      subtitle: 'Основа',
      description: 'Селекторы, цвета, отступы, рамки и базовый flexbox.',
      guide: `<p><strong>CSS описывает внешний вид.</strong> Правило состоит из селектора и списка свойств в фигурных скобках.</p>
<h4>Селекторы</h4>
<ul>
<li><code>h1</code> — все заголовки h1.</li>
<li><code>.card</code> — все элементы с классом <code>card</code>.</li>
<li><code>#main</code> — элемент с <code>id</code>.</li>
</ul>
<p>Если два правила одинаковы по силе, работает то, что написано ниже. Более конкретный селектор обычно важнее.</p>
${snippet('.panel {\n  color: #ff9f1c;\n  padding: 16px;\n  border: 1px solid #8b7bff;\n  border-radius: 12px;\n}')}
<h4>Блочная модель</h4>
<p>Размер блока складывается из содержимого, <code>padding</code>, <code>border</code> и <code>margin</code>. <code>padding</code> — внутри рамки, <code>margin</code> — снаружи.</p>
<p><code>display: flex</code> превращает контейнер в гибкую строку. <code>justify-content</code> выравнивает элементы по горизонтали, <code>gap</code> задаёт расстояние между ними.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'Стиль и сетка',
      description: 'Псевдоклассы, переходы, переменные, Grid, позиционирование и медиазапросы.',
      guide: `<p>На втором шаге ты управляешь не только отдельным элементом, но и его состояниями, сеткой и поведением на разных экранах.</p>
<h4>Псевдоклассы и псевдоэлементы</h4>
<p><code>:hover</code>, <code>:focus</code>, <code>:nth-child(...)</code> и <code>:last-child</code> выбирают элемент в особом состоянии или по позиции. <code>::before</code> и <code>::after</code> добавляют содержимое до и после элемента.</p>
${snippet('.hint::before {\n  content: "★ ";\n  color: #ffd166;\n}')}
<h4>Плавность и переменные</h4>
<p><code>transition</code> делает изменение плавным, а <code>transform</code> двигает или масштабирует элемент. Свойства <code>--name</code> и <code>var(--name)</code> помогают менять цвет в одном месте.</p>
<h4>Раскладка</h4>
<ul>
<li><code>flex-wrap: wrap</code> переносит элементы на новую строку.</li>
<li><code>display: grid</code> и <code>grid-template-columns</code> создают сетку.</li>
<li><code>position: relative/absolute/sticky</code> управляет положением.</li>
<li><code>@media (max-width: ...)</code> меняет стили на узком экране.</li>
</ul>
<p>Проверяй, как выглядит карточка с разной длиной текста и на узком экране. Хороший стиль не ломает раскладку.</p>`
    }
  ],
  pro: [
    {
      title: 'Шаг 1',
      subtitle: 'Практика',
      description: 'Сложные селекторы, таблицы, формы, циклы и работа с DOM.',
      guide: `<p>Здесь ты соединяешь HTML, CSS и JavaScript в одном задании. Главный навык — разбивать большую задачу на маленькие проверяемые шаги.</p>
<h4>Как действовать</h4>
<ul>
<li>Сначала пойми, какие элементы уже есть в заготовке.</li>
<li>Затем реши, какое состояние хранить в переменных.</li>
<li>После этого по одному добавляй обработчики событий.</li>
<li>Проверяй результат после каждого изменения.</li>
</ul>
${snippet("const button = document.querySelector('#action');\nbutton.addEventListener('click', () => {\n  console.log('Кнопка нажата');\n});")}
<p>Если ошибка непонятна, смотри консоль и дерево элементов. Проверяй не только «работает ли при клике», но и пустой ввод, повторные нажатия и крайние случаи.</p>`
    },
    {
      title: 'Шаг 2',
      subtitle: 'Мини-проекты',
      description: 'Идеи небольших приложений: игры, помощники и интерактивные истории.',
      guide: `<p>Мини-проект — это маленькое приложение, которое можно показать друзьям. В одном файле у тебя есть разметка, стили и скрипт.</p>
<h4>План работы</h4>
<ol>
<li>Собери HTML-каркас: заголовок, кнопки, поля и место для результата.</li>
<li>Добавь стили, чтобы было понятно, куда нажимать.</li>
<li>Храни состояние в переменных: счёт, список элементов, текущий вопрос.</li>
<li>Опиши события: что происходит при клике, вводе или отправке формы.</li>
<li>Проверь пустой ввод, повторный клик и завершение игры.</li>
</ol>
${snippet("const state = { score: 0 };\nconst scoreText = document.querySelector('#score');\n\nfunction render() {\n  scoreText.textContent = 'Очки: ' + state.score;\n}")}
<h4>Как выбрать проект</h4>
<p>Начни с того, во что тебе интересно играть самому: кот-кликер, счётчик очков, питомец, конструктор пиццы, мем-генератор, генератор паролей, генератор команд, пиксельный холст, космический квест или крестики-нолики.</p>
<p>Сначала сделай минимальную рабочую версию. Затем добавь одну-две детали: анимацию, звук, новую кнопку или правило. Не пытайся написать всё сразу — маленькие шаги надёжнее.</p>`
    }
  ]
};

const RAW_BLOCKS = [HTML_BLOCK, JS_BLOCK, CSS_BLOCK, PRO_BLOCK];
const STEP2_TASKS_BY_ID = {
  html: HTML_STEP2_TASKS,
  js: JS_STEP2_TASKS,
  css: CSS_STEP2_TASKS,
  pro: PRO_STEP2_TASKS
};

const BLOCKS = RAW_BLOCKS.map(function (block) {
  const stepDefs = STEP_INFO[block.id] || [];
  const stepTaskLists = [block.tasks, STEP2_TASKS_BY_ID[block.id] || []];
  const allTasks = [];
  const steps = stepTaskLists.map(function (tasks, stepIndex) {
    const startIndex = allTasks.length;
    const stepTasks = tasks.map(function (task) {
      const stepTask = Object.assign({}, task, { step: stepIndex });
      allTasks.push(stepTask);
      return stepTask;
    });
    const meta = stepDefs[stepIndex] || {};
    return {
      index: stepIndex,
      title: meta.title || ('Шаг ' + (stepIndex + 1)),
      subtitle: meta.subtitle || '',
      description: meta.description || '',
      guide: meta.guide || '',
      startIndex: startIndex,
      tasks: stepTasks
    };
  });
  return Object.assign({}, block, { steps: steps, tasks: allTasks });
});

const $ = (selector, root) => (root || document).querySelector(selector);
const STORAGE_KEY = 'codequest-course-v1';
const CLOSE_SCRIPT_TAG = '<' + '/script>';
const TOTAL_TASKS = BLOCKS.reduce(function (sum, block) { return sum + block.tasks.length; }, 0);
const EDITOR_META = {
  html: { fileName: 'index.html', langTag: 'HTML' },
  js: { fileName: 'script.js', langTag: 'JS' },
  css: { fileName: 'style.css', langTag: 'CSS' },
  project: { fileName: 'project.html', langTag: 'HTML + CSS + JS' }
};

const BASE_PREVIEW_CSS = `
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 26px 16px;
    font-family: "Segoe UI", system-ui, -apple-system, "Noto Sans", Roboto, Arial, sans-serif;
    color: #e7e6ff;
    background:
      radial-gradient(560px 340px at 10% 0%, rgba(124, 92, 255, .34), transparent 65%),
      radial-gradient(540px 340px at 100% 100%, rgba(34, 211, 238, .2), transparent 60%),
      #0c1024;
  }
  .card {
    width: min(100%, 460px);
    margin: auto 0;
    padding: 26px 26px 24px;
    color: #bdbbe0;
    background: #171b36;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 22px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, .45), inset 0 1px 0 rgba(255, 255, 255, .06);
    text-align: left;
  }
  h1 { margin: 0 0 12px; font-size: 30px; line-height: 1.15; color: #ffffff; letter-spacing: -.01em; }
  h2 { margin: 18px 0 8px; font-size: 22px; line-height: 1.2; color: #ffffff; }
  h3 { margin: 14px 0 6px; font-size: 18px; line-height: 1.25; color: #ffffff; }
  p { margin: 0 0 14px; font-size: 16px; line-height: 1.55; color: #bdbbe0; }
  p:last-child { margin-bottom: 0; }
  ul, ol { margin: 8px 0 16px; padding-left: 22px; }
  li { margin: 5px 0; font-size: 16px; line-height: 1.5; color: #cfccec; }
  a { color: #8fe9ff; text-decoration: underline; text-underline-offset: 2px; }
  strong { color: #ffffff; font-weight: 800; }
  em { color: #d7cbff; font-style: italic; }
  button {
    display: block;
    margin: 14px auto 0;
    padding: 12px 22px;
    border: 0;
    border-radius: 14px;
    background: #ffd166;
    color: #14122b;
    font: inherit;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 8px 22px rgba(255, 193, 84, .22);
    transition: transform .15s ease, filter .15s ease;
  }
  button:hover { transform: translateY(-2px); filter: brightness(1.04); }
  button:active { transform: translateY(1px); }
  label { display: block; margin-bottom: 6px; font-size: 14px; color: #cfccec; }
  input {
    display: block;
    width: 100%;
    margin-bottom: 4px;
    padding: 10px 12px;
    border: 1px solid rgba(255, 255, 255, .16);
    border-radius: 10px;
    background: #0a0e20;
    color: #ffffff;
    font: inherit;
    font-size: 15px;
    outline: 0;
  }
  input:focus { border-color: #8b7bff; box-shadow: 0 0 0 3px rgba(124, 92, 255, .18); }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 16px; }
  th, td { padding: 8px 10px; border: 1px solid rgba(255, 255, 255, .14); text-align: left; font-size: 14px; }
  th { background: rgba(255, 255, 255, .06); color: #ffffff; font-weight: 700; }
  .lamp-wrap { display: flex; justify-content: center; margin: 16px 0 18px; }
  .lamp {
    width: 92px;
    height: 92px;
    border-radius: 50%;
    background: #2a3160;
    border: 4px solid #3a4180;
    box-shadow: inset 0 0 20px rgba(0, 0, 0, .3);
    transition: background .2s ease, box-shadow .2s ease, border-color .2s ease;
  }
  .lamp.on {
    background: #ffd166;
    border-color: #ffe3a1;
    box-shadow: 0 0 42px rgba(255, 209, 102, .55);
  }
  .box {
    padding: 0;
    margin: 0;
    background: #0f1530;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 12px;
    color: #e7e6ff;
    line-height: 1.55;
  }
  .row { display: block; }
  .member {
    padding: 14px 12px;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 12px;
    background: #1b2148;
    color: #e7e6ff;
    text-align: center;
    font-weight: 700;
  }
  .cq-empty {
    padding: 26px 18px;
    border: 1px dashed rgba(255, 255, 255, .22);
    border-radius: 16px;
    color: #9b96c6;
    font-size: 14px;
    line-height: 1.5;
    text-align: center;
  }
`;

/* ── Ссылки на элементы ─────────────────────────────── */
const blocksNav = $('#blocksNav');
const scoreBox = $('#scoreBox');
const scoreStar = $('#scoreStar');
const scoreText = $('#scoreText');
const resetAllBtn = $('#resetAllBtn');
const mapTitle = $('#mapTitle');
const mapCount = $('#mapCount');
const stepTabs = $('#stepTabs');
const levelRail = $('#levelRail');
const stepGuide = $('#stepGuide');
const stepGuideTitle = $('#stepGuideTitle');
const stepGuideBody = $('#stepGuideBody');
const taskPanel = document.querySelector('.task-panel');
const taskBadge = $('#taskBadge');
const taskTag = $('#taskTag');
const taskTitle = $('#taskTitle');
const taskDesc = $('#taskDesc');
const taskGoals = $('#taskGoals');
const taskTheory = $('#taskTheory');
const taskTheoryBody = $('#taskTheoryBody');
const editorPanel = $('#editorPanel');
const fileName = $('#fileName');
const langTag = $('#langTag');
const editor = $('#editor');
const checkBtn = $('#checkBtn');
const restoreBtn = $('#restoreBtn');
const feedback = $('#feedback');
const preview = $('#preview');
const confirmModal = $('#confirmModal');
const confirmResetBtn = $('#confirmResetBtn');
const confirmCancelBtn = $('#confirmCancelBtn');
const finishModal = $('#finishModal');
const confetti = $('#confetti');
const finishCloseX = $('#finishCloseX');
const finishTrophy = $('#finishTrophy');
const finishTitle = $('#finishTitle');
const finishLead = $('#finishLead');
const finishList = $('#finishList');
const finishActions = $('#finishActions');

/* ── Состояние ──────────────────────────────────────── */
let state = loadState();
let currentRid = 0;
let previewTimer = null;
let pendingCheck = null;
let lastGuideKey = null;

function currentBlock() {
  return BLOCKS[state.block];
}

function currentTaskIndex() {
  return state.blocks[state.block].lastTask;
}

function currentTask() {
  return currentBlock().tasks[currentTaskIndex()];
}

function currentStepIndex() {
  return currentTask().step;
}

function currentStep() {
  return currentBlock().steps[currentStepIndex()];
}

function allPassedCount() {
  return state.blocks.reduce(function (sum, blockState) {
    return sum + blockState.passed.filter(Boolean).length;
  }, 0);
}

function freshState() {
  return {
    block: 0,
    blocks: BLOCKS.map(function (block) {
      return {
        lastTask: 0,
        stepLast: block.steps.map(function (step) { return step.startIndex; }),
        passed: block.tasks.map(function () { return false; }),
        codes: block.tasks.map(function (task) { return task.starter; })
      };
    })
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    const fresh = freshState();
    if (saved && Number.isInteger(saved.block) && saved.block >= 0 && saved.block < BLOCKS.length) {
      fresh.block = saved.block;
    }
    if (saved && Array.isArray(saved.blocks)) {
      BLOCKS.forEach(function (block, blockIndex) {
        const savedBlock = saved.blocks[blockIndex];
        if (!savedBlock || typeof savedBlock !== 'object') return;
        const freshBlock = fresh.blocks[blockIndex];
        if (Number.isInteger(savedBlock.lastTask)) {
          freshBlock.lastTask = Math.min(Math.max(savedBlock.lastTask, 0), block.tasks.length - 1);
        }
        if (Array.isArray(savedBlock.passed)) {
          freshBlock.passed = block.tasks.map(function (_, taskIndex) {
            return !!savedBlock.passed[taskIndex];
          });
        }
        if (Array.isArray(savedBlock.codes)) {
          freshBlock.codes = block.tasks.map(function (task, taskIndex) {
            return typeof savedBlock.codes[taskIndex] === 'string' ? savedBlock.codes[taskIndex] : task.starter;
          });
        }
        if (Array.isArray(savedBlock.stepLast)) {
          freshBlock.stepLast = block.steps.map(function (step, stepIndex) {
            const candidate = savedBlock.stepLast[stepIndex];
            if (Number.isInteger(candidate) && candidate >= step.startIndex && candidate < step.startIndex + step.tasks.length) {
              return candidate;
            }
            return step.startIndex;
          });
        }
        const savedCurrentTask = block.tasks[freshBlock.lastTask];
        if (savedCurrentTask) {
          freshBlock.stepLast[savedCurrentTask.step] = freshBlock.lastTask;
        }
      });
    }
    return fresh;
  } catch (error) {
    return freshState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    /* localStorage может быть недоступен — игра продолжит работать */
  }
}

/* ── Предпросмотр и проверки ────────────────────────── */
function escapeInlineScript(text) {
  return String(text == null ? '' : text).replace(/<\/script/gi, '<\\/script');
}

function normalizeCssSource(text) {
  return String(text == null ? '' : text)
    .replace(/[\u00A0\u1680\u180E\u2000-\u200A\u202F\u205F\u3000]/g, ' ')
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, '');
}

function buildHarnessScript(rid, task, code) {
  const source = JSON.stringify(String(code || '')).replace(/</g, '\\u003c');
  const testSource = escapeInlineScript(Function.prototype.toString.call(task.test));
  return String.raw`<script>
(function () {
  var RID = ${rid};
  var pageError = null;
  window.addEventListener('error', function (event) {
    try { pageError = event.message || 'Ошибка в JavaScript'; } catch (err) {}
  });
  window.__cqSource = ${source};
  window.__cq = {
    text: function (element) {
      return element ? String(element.textContent || '').replace(/\s+/g, ' ').trim() : '';
    },
    norm: function (value) {
      return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
    },
    esc: function (value) {
      return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
      });
    },
    rgb: function (actual, r, g, b) {
      var match = String(actual == null ? '' : actual).match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s\/]+([\d.]+))?\s*\)/i);
      if (!match) return false;
      var alphaOk = match[4] === undefined || Number(match[4]) === 1;
      return alphaOk && Number(match[1]) === r && Number(match[2]) === g && Number(match[3]) === b;
    },
    style: function (selector, prop) {
      var element = document.querySelector(selector);
      return element ? getComputedStyle(element)[prop] : null;
    },
    wait: function (ms) {
      return new Promise(function (resolve) { setTimeout(resolve, ms); });
    },
    setValue: function (selector, value) {
      var element = document.querySelector(selector);
      if (!element) return false;
      element.value = value;
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    },
    rules: function () {
      var found = [];
      function visit(rules, media) {
        for (var i = 0; i < rules.length; i += 1) {
          var rule = rules[i];
          if (rule.selectorText && rule.style) {
            found.push({ selector: rule.selectorText, style: rule.style.cssText, media: media || '' });
          }
          if (rule.cssRules) {
            var condition = rule.conditionText || (rule.media && rule.media.mediaText) || media || '';
            visit(rule.cssRules, condition);
          }
        }
      }
      for (var s = 0; s < document.styleSheets.length; s += 1) {
        try {
          visit(document.styleSheets[s].cssRules || [], '');
        } catch (error) {}
      }
      return found;
    }
  };
  window.__cqTest = ${testSource};
  function send(phase, extra) {
    var payload = { __codequest: 1, rid: RID, phase: phase };
    if (extra) {
      for (var key in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, key)) payload[key] = extra[key];
      }
    }
    try { parent.postMessage(payload, '*'); } catch (err) {}
  }
  window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () { send('ready'); }, 80);
  });
  window.addEventListener('message', async function (event) {
    var data = event.data;
    if (!data || data.__codequestCmd !== 'test' || data.rid !== RID) return;
    var result;
    try {
      var value = await window.__cqTest();
      result = (value && typeof value === 'object') ? value : { ok: false, message: 'Проверка не вернула результат.' };
    } catch (err) {
      result = { ok: false, message: 'Не получилось выполнить проверку: ' + window.__cq.esc(err && err.message ? err.message : err) };
    }
    send('result', {
      ok: !!result.ok,
      message: String(result.message || ''),
      pageError: pageError
    });
  });
})();
` + CLOSE_SCRIPT_TAG;
}

function taskKind(block, task) {
  return task.kind || block.id;
}

function buildPreviewDocument(rid, block, task, code) {
  const harness = buildHarnessScript(rid, task, code);
  const extraCss = task.extraCss ? '\n' + task.extraCss : '';
  const kind = taskKind(block, task);
  let inner;
  let css = BASE_PREVIEW_CSS + extraCss;
  let studentJs = '';

  if (kind === 'html' || kind === 'project') {
    const raw = code || '';
    const visible = raw.replace(/<!--[\s\S]*?-->/g, '').trim();
    inner = visible ? raw : '<div class="cq-empty">Здесь появится твоя разметка</div>';
  } else if (kind === 'js') {
    inner = task.html || '';
    studentJs = escapeInlineScript(code || '');
  } else {
    inner = task.html || '';
    css += '\n' + normalizeCssSource(code || '');
  }

  let documentHtml = '<!DOCTYPE html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + harness
    + '\n<style>' + css + '</style>\n</head>\n<body>\n<div class="card">\n' + inner + '\n</div>\n';
  if (studentJs) {
    documentHtml += '<script>' + studentJs + CLOSE_SCRIPT_TAG + '\n';
  }
  documentHtml += '</body>\n</html>';
  return documentHtml;
}

function clearPendingCheck() {
  if (pendingCheck && pendingCheck.timeoutId) clearTimeout(pendingCheck.timeoutId);
  pendingCheck = null;
}

function renderPreviewNow() {
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  clearPendingCheck();
  currentRid += 1;
  preview.srcdoc = buildPreviewDocument(currentRid, currentBlock(), currentTask(), state.blocks[state.block].codes[currentTaskIndex()]);
}

function schedulePreview() {
  if (previewTimer) clearTimeout(previewTimer);
  previewTimer = setTimeout(function () {
    previewTimer = null;
    clearPendingCheck();
    currentRid += 1;
    preview.srcdoc = buildPreviewDocument(currentRid, currentBlock(), currentTask(), state.blocks[state.block].codes[currentTaskIndex()]);
  }, 280);
}

function startCheck() {
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  clearPendingCheck();
  hideFeedback();
  const blockIndex = state.block;
  const taskIndex = state.blocks[blockIndex].lastTask;
  state.blocks[blockIndex].codes[taskIndex] = editor.value;
  saveState();
  currentRid += 1;
  const rid = currentRid;
  const timeoutId = setTimeout(function () {
    if (!pendingCheck || pendingCheck.rid !== rid) return;
    pendingCheck = null;
    showFeedback('error', 'Страница не ответила. Проверь, нет ли в коде ошибок, и попробуй ещё раз.');
  }, 4500);
  pendingCheck = {
    block: blockIndex,
    taskIndex: taskIndex,
    rid: rid,
    timeoutId: timeoutId
  };
  preview.srcdoc = buildPreviewDocument(rid, BLOCKS[blockIndex], BLOCKS[blockIndex].tasks[taskIndex], state.blocks[blockIndex].codes[taskIndex]);
}

function finishCheck(blockIndex, taskIndex, result) {
  clearPendingCheck();
  const block = BLOCKS[blockIndex];
  const blockState = state.blocks[blockIndex];
  const wasTaskPassed = blockState.passed[taskIndex];
  const wasBlockComplete = blockState.passed.every(Boolean);
  const wasAllComplete = allPassedCount() === TOTAL_TASKS;

  let completedStep = null;
  let nextStep = null;
  if (result.ok && !wasTaskPassed) {
    blockState.passed[taskIndex] = true;
    saveState();
    const task = block.tasks[taskIndex];
    const step = block.steps[task.step];
    const stepDone = step.tasks.every(function (_, localIndex) {
      return blockState.passed[step.startIndex + localIndex];
    });
    if (stepDone && task.step < block.steps.length - 1) {
      completedStep = step;
      nextStep = block.steps[task.step + 1];
    }
  }

  renderBlockTabs();
  renderMap();
  renderScore();

  let message = result.message || (result.ok ? 'Задание выполнено!' : 'Пока не получилось. Попробуй ещё раз.');
  if (!result.ok && result.pageError) {
    message += '<br><span class="fb-note">Ошибка в JavaScript: <code>' + esc(String(result.pageError).slice(0, 180)) + '</code></span>';
  }
  if (completedStep && nextStep) {
    message += '<br><span class="fb-note">Шаг «' + esc(completedStep.subtitle || completedStep.title) + '» пройден! Дальше — шаг «' + esc(nextStep.subtitle || nextStep.title) + '».</span>';
  }
  const hasNext = result.ok && taskIndex < block.tasks.length - 1;
  showFeedback(result.ok ? 'success' : 'error', message, { next: hasNext });

  if (result.ok && !wasTaskPassed) {
    const blockComplete = blockState.passed.every(Boolean);
    const allComplete = allPassedCount() === TOTAL_TASKS;
    if (allComplete && !wasAllComplete) {
      openFinishModal('all');
    } else if (blockComplete && !wasBlockComplete) {
      openFinishModal('block', blockIndex);
    }
  }
}

/* ── Обратная связь ─────────────────────────────────── */
function hideFeedback() {
  feedback.hidden = true;
  feedback.className = 'feedback';
  feedback.innerHTML = '';
}

function showFeedback(type, html, options) {
  const opts = options || {};
  const icons = { success: '✓', error: '!', info: 'i' };
  feedback.hidden = false;
  feedback.className = 'feedback ' + type;
  feedback.innerHTML = '<div class="fb-icon" aria-hidden="true">' + (icons[type] || 'i') + '</div>'
    + '<div class="fb-body"><div class="fb-text">' + html + '</div></div>';
  const body = feedback.querySelector('.fb-body');
  const actions = document.createElement('div');
  actions.className = 'fb-actions';
  const buttons = [];
  if (opts.next) {
    buttons.push({ label: 'Дальше →', className: 'btn btn-next', onClick: goToNextTask });
  }
  if (Array.isArray(opts.buttons)) {
    opts.buttons.forEach(function (button) { buttons.push(button); });
  }
  buttons.forEach(function (spec) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = spec.className || 'btn btn-ghost';
    button.textContent = spec.label;
    button.addEventListener('click', spec.onClick);
    actions.appendChild(button);
  });
  if (actions.children.length) {
    body.appendChild(actions);
  }
}

function goToNextTask() {
  const blockIndex = state.block;
  const next = state.blocks[blockIndex].lastTask + 1;
  if (next < BLOCKS[blockIndex].tasks.length) {
    selectTask(next);
  }
}

/* ── Отрисовка ──────────────────────────────────────── */
function renderBlockTabs() {
  blocksNav.innerHTML = '';
  BLOCKS.forEach(function (block, blockIndex) {
    const blockState = state.blocks[blockIndex];
    const passed = blockState.passed.filter(Boolean).length;
    const complete = passed === block.tasks.length;
    const active = state.block === blockIndex;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'block-tab' + (active ? ' active' : '') + (complete ? ' complete' : '');
    button.dataset.kind = block.id;
    button.dataset.block = String(blockIndex);
    button.title = block.name + ' — ' + passed + ' из ' + block.tasks.length;
    button.setAttribute('aria-current', active ? 'true' : 'false');
    const prefix = block.tabPrefix === undefined ? 'База ' : block.tabPrefix;
    button.innerHTML = '<span class="block-ico" aria-hidden="true">' + esc(block.icon) + '</span>'
      + '<span class="block-name"><span class="block-base">' + esc(prefix) + '</span>' + esc(block.short) + '</span>'
      + '<span class="block-count">' + passed + '/' + block.tasks.length + '</span>';
    button.addEventListener('click', function () { selectBlock(blockIndex); });
    blocksNav.appendChild(button);
  });
}

function renderStepTabs(block, blockState, activeStepIndex) {
  stepTabs.innerHTML = '';
  block.steps.forEach(function (step, stepIndex) {
    const stepPassed = step.tasks.reduce(function (sum, _, localIndex) {
      return sum + (blockState.passed[step.startIndex + localIndex] ? 1 : 0);
    }, 0);
    const complete = stepPassed === step.tasks.length;
    const active = stepIndex === activeStepIndex;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-tab' + (active ? ' active' : '') + (complete ? ' complete' : '');
    button.dataset.step = String(stepIndex);
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', active ? 'true' : 'false');
    button.title = step.title + (step.subtitle ? ' · ' + step.subtitle : '') + (step.description ? ' — ' + step.description : '');
    button.innerHTML = '<span class="step-label"><span class="step-title">' + esc(step.title) + '</span>'
      + '<span class="step-subtitle">' + esc(step.subtitle) + '</span></span>'
      + '<span class="step-count">' + stepPassed + '/' + step.tasks.length + '</span>';
    button.addEventListener('click', function () { selectStep(stepIndex); });
    stepTabs.appendChild(button);
  });
}

function renderMap() {
  const block = currentBlock();
  const blockState = state.blocks[state.block];
  const taskIndex = blockState.lastTask;
  const step = currentStep();
  mapTitle.textContent = block.name;
  mapTitle.dataset.kind = block.id;
  const stepPassed = step.tasks.reduce(function (sum, _, localIndex) {
    return sum + (blockState.passed[step.startIndex + localIndex] ? 1 : 0);
  }, 0);
  mapCount.textContent = stepPassed + ' / ' + step.tasks.length;
  renderStepTabs(block, blockState, step.index);
  levelRail.innerHTML = '';
  step.tasks.forEach(function (task, localIndex) {
    const index = step.startIndex + localIndex;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'level-btn' + (index === taskIndex ? ' active' : '') + (blockState.passed[index] ? ' done' : '');
    button.textContent = String(localIndex + 1);
    button.title = 'Задание ' + (localIndex + 1) + ' из ' + step.tasks.length + ': ' + task.title;
    button.setAttribute('aria-label', 'Задание ' + (localIndex + 1) + ' из ' + step.tasks.length + ': ' + task.title);
    if (index === taskIndex) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', function () { selectTask(index); });
    levelRail.appendChild(button);
  });
}

function renderStepGuide() {
  const step = currentStep();
  if (!step || !step.guide) {
    stepGuide.hidden = true;
    stepGuideBody.innerHTML = '';
    lastGuideKey = null;
    return;
  }
  const key = state.block + ':' + step.index;
  if (key === lastGuideKey) return;
  lastGuideKey = key;
  stepGuide.hidden = false;
  stepGuideTitle.textContent = 'Материал шага' + (step.subtitle ? ': ' + step.subtitle : '');
  stepGuideBody.innerHTML = step.guide;
  stepGuide.open = false;
}

function renderTask() {
  const block = currentBlock();
  const blockState = state.blocks[state.block];
  const taskIndex = blockState.lastTask;
  const task = block.tasks[taskIndex];
  const kind = taskKind(block, task);
  const meta = EDITOR_META[kind] || EDITOR_META.html;
  const step = block.steps[task.step];
  const localTaskIndex = taskIndex - step.startIndex + 1;
  taskBadge.textContent = step.title + ' · задание ' + localTaskIndex + ' из ' + step.tasks.length;
  taskTag.textContent = meta.langTag;
  taskTitle.textContent = task.title;
  taskDesc.innerHTML = task.desc;
  taskGoals.innerHTML = task.goals.map(function (goal) { return '<li>' + goal + '</li>'; }).join('');
  taskTheoryBody.innerHTML = task.theory || '';
  taskTheory.hidden = !task.theory;
  taskTheory.open = true;
  editorPanel.dataset.kind = kind;
  fileName.textContent = meta.fileName;
  langTag.textContent = meta.langTag;
  editor.value = blockState.codes[taskIndex];
  editor.scrollTop = 0;
  editor.scrollLeft = 0;
  taskPanel.scrollTop = 0;
  renderStepGuide();
}

function renderScore() {
  const passed = allPassedCount();
  scoreText.textContent = passed + ' / ' + TOTAL_TASKS;
  scoreStar.textContent = passed === TOTAL_TASKS ? '🏆' : '★';
  scoreBox.classList.toggle('complete', passed === TOTAL_TASKS);
  scoreBox.title = 'Пройдено заданий: ' + passed + ' из ' + TOTAL_TASKS;
}

function renderAll() {
  renderBlockTabs();
  renderMap();
  renderTask();
  renderScore();
  renderPreviewNow();
}

function selectBlock(blockIndex) {
  if (!Number.isInteger(blockIndex) || blockIndex < 0 || blockIndex >= BLOCKS.length) return;
  if (state.block === blockIndex) return;
  state.block = blockIndex;
  saveState();
  hideFeedback();
  renderAll();
}

function selectTask(taskIndex) {
  const blockIndex = state.block;
  const block = BLOCKS[blockIndex];
  if (!Number.isInteger(taskIndex) || taskIndex < 0 || taskIndex >= block.tasks.length) return;
  if (state.blocks[blockIndex].lastTask === taskIndex) return;
  state.blocks[blockIndex].lastTask = taskIndex;
  state.blocks[blockIndex].stepLast[block.tasks[taskIndex].step] = taskIndex;
  saveState();
  hideFeedback();
  renderAll();
}

function selectStep(stepIndex) {
  const blockIndex = state.block;
  const block = BLOCKS[blockIndex];
  const blockState = state.blocks[blockIndex];
  if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= block.steps.length) return;
  if (currentStepIndex() === stepIndex) return;
  const step = block.steps[stepIndex];
  let target = blockState.stepLast[stepIndex];
  if (!Number.isInteger(target) || target < step.startIndex || target >= step.startIndex + step.tasks.length) {
    target = step.startIndex;
  }
  blockState.lastTask = target;
  blockState.stepLast[stepIndex] = target;
  saveState();
  hideFeedback();
  renderAll();
}

/* ── Редактор ───────────────────────────────────────── */
function onEditorInput() {
  const blockState = state.blocks[state.block];
  blockState.codes[blockState.lastTask] = editor.value;
  saveState();
  clearPendingCheck();
  if (!feedback.hidden && (feedback.classList.contains('error') || feedback.classList.contains('info'))) {
    hideFeedback();
  }
  schedulePreview();
}

function restoreStarter() {
  const blockIndex = state.block;
  const blockState = state.blocks[blockIndex];
  const taskIndex = blockState.lastTask;
  const task = BLOCKS[blockIndex].tasks[taskIndex];
  const previous = blockState.codes[taskIndex];
  if (previous === task.starter) {
    showFeedback('info', 'Код уже совпадает с началом задания.');
    return;
  }
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  blockState.codes[taskIndex] = task.starter;
  editor.value = task.starter;
  editor.scrollTop = 0;
  editor.scrollLeft = 0;
  saveState();
  renderPreviewNow();
  showFeedback('info', 'Код возвращён к началу задания.', {
    buttons: [{
      label: 'Отменить',
      className: 'btn btn-ghost',
      onClick: function () {
        if (state.block !== blockIndex || state.blocks[blockIndex].lastTask !== taskIndex) return;
        if (state.blocks[blockIndex].codes[taskIndex] !== task.starter) return;
        state.blocks[blockIndex].codes[taskIndex] = previous;
        editor.value = previous;
        editor.scrollTop = 0;
        editor.scrollLeft = 0;
        saveState();
        hideFeedback();
        renderPreviewNow();
      }
    }]
  });
}

/* ── Модальные окна ─────────────────────────────────── */
function updateModalLock() {
  document.body.classList.toggle('modal-open', !finishModal.hidden || !confirmModal.hidden);
}

function launchConfetti() {
  confetti.innerHTML = '';
  const colors = ['#ffd166', '#8b7bff', '#22d3ee', '#34d399', '#fb7185', '#f472b6'];
  for (let i = 0; i < 70; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const size = 6 + Math.random() * 8;
    piece.style.left = (Math.random() * 100) + '%';
    piece.style.width = size + 'px';
    piece.style.height = (size * (0.6 + Math.random() * 0.8)) + 'px';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = (2.4 + Math.random() * 1.6) + 's';
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    piece.style.setProperty('--dx', (Math.random() * 180 - 90) + 'px');
    confetti.appendChild(piece);
  }
}

function addFinishAction(label, className, handler) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.addEventListener('click', handler);
  finishActions.appendChild(button);
}

function findNextIncompleteBlock(fromIndex) {
  for (let offset = 1; offset <= BLOCKS.length; offset += 1) {
    const index = (fromIndex + offset) % BLOCKS.length;
    if (!state.blocks[index].passed.every(Boolean)) {
      return index;
    }
  }
  return -1;
}

function openFinishModal(kind, blockIndex) {
  finishActions.innerHTML = '';
  finishList.innerHTML = '';
  finishTrophy.textContent = kind === 'all' ? '🏆' : '🎉';
  if (kind === 'all') {
    finishTitle.textContent = 'Курс веб-разработки пройден!';
    finishLead.textContent = 'Ты выполнил все ' + TOTAL_TASKS + ' заданий: HTML, JavaScript, CSS и 10 мини-проектов. Теперь ты умеешь собирать страницу, оживлять её, оформлять и доводить идею до готового приложения.';
    BLOCKS.forEach(function (block) {
      const item = document.createElement('li');
      item.innerHTML = '<span class="vic-tag">' + esc(block.short) + '</span><div>' + esc(block.finalText || block.summary[0]) + '</div>';
      finishList.appendChild(item);
    });
    addFinishAction('Посмотреть страницу', 'btn btn-primary', closeFinishModal);
    addFinishAction('Пройти заново', 'btn btn-ghost', function () {
      closeFinishModal();
      openConfirmModal();
    });
  } else {
    const block = BLOCKS[blockIndex];
    const nextIndex = findNextIncompleteBlock(blockIndex);
    finishTitle.textContent = 'Блок «' + block.name + '» пройден!';
    finishLead.textContent = 'Ты выполнил все ' + block.tasks.length + ' заданий блока «' + block.name + '». Вот что теперь умеешь:';
    block.summary.forEach(function (line) {
      const item = document.createElement('li');
      item.innerHTML = '<span class="summary-check" aria-hidden="true">✓</span><div>' + esc(line) + '</div>';
      finishList.appendChild(item);
    });
    if (nextIndex >= 0) {
      addFinishAction('К блоку «' + BLOCKS[nextIndex].name + '»', 'btn btn-primary', function () {
        closeFinishModal();
        selectBlock(nextIndex);
      });
    } else {
      addFinishAction('Продолжить', 'btn btn-primary', closeFinishModal);
    }
    addFinishAction('Остаться', 'btn btn-ghost', closeFinishModal);
  }
  finishModal.hidden = false;
  updateModalLock();
  launchConfetti();
  setTimeout(function () {
    const primary = finishActions.querySelector('.btn-primary');
    if (primary) {
      try { primary.focus(); } catch (error) {}
    }
  }, 60);
}

function closeFinishModal() {
  finishModal.hidden = true;
  confetti.innerHTML = '';
  updateModalLock();
}

function openConfirmModal() {
  clearPendingCheck();
  confirmModal.hidden = false;
  updateModalLock();
  setTimeout(function () {
    try { confirmCancelBtn.focus(); } catch (error) {}
  }, 40);
}

function closeConfirmModal() {
  confirmModal.hidden = true;
  updateModalLock();
}

function resetAll() {
  if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  clearPendingCheck();
  state = freshState();
  try { localStorage.removeItem(STORAGE_KEY); } catch (error) {}
  hideFeedback();
  closeFinishModal();
  closeConfirmModal();
  saveState();
  renderAll();
}

/* ── События ────────────────────────────────────────── */
window.addEventListener('message', function (event) {
  const data = event.data;
  if (!data || data.__codequest !== 1 || typeof data.rid !== 'number') return;
  if (data.rid !== currentRid) return;
  if (data.phase === 'ready') {
    if (!pendingCheck || pendingCheck.rid !== data.rid) return;
    try {
      preview.contentWindow.postMessage({ __codequestCmd: 'test', rid: data.rid }, '*');
    } catch (error) {
      clearPendingCheck();
      showFeedback('error', 'Не удалось запустить проверку. Попробуй ещё раз.');
    }
  } else if (data.phase === 'result') {
    if (!pendingCheck || pendingCheck.rid !== data.rid) return;
    finishCheck(pendingCheck.block, pendingCheck.taskIndex, data);
  }
});

editor.addEventListener('input', onEditorInput);
editor.addEventListener('keydown', function (event) {
  if (event.key === 'Tab' && !event.shiftKey) {
    event.preventDefault();
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    editor.setRangeText('  ', start, end, 'end');
    onEditorInput();
  }
});
checkBtn.addEventListener('click', startCheck);
restoreBtn.addEventListener('click', restoreStarter);

resetAllBtn.addEventListener('click', openConfirmModal);
confirmResetBtn.addEventListener('click', function () {
  closeConfirmModal();
  resetAll();
});
confirmCancelBtn.addEventListener('click', closeConfirmModal);
confirmModal.addEventListener('click', function (event) {
  if (event.target === confirmModal) closeConfirmModal();
});

finishCloseX.addEventListener('click', closeFinishModal);
finishModal.addEventListener('click', function (event) {
  if (event.target === finishModal) closeFinishModal();
});

document.addEventListener('keydown', function (event) {
  if (!confirmModal.hidden) {
    if (event.key === 'Escape') closeConfirmModal();
    return;
  }
  if (!finishModal.hidden) {
    if (event.key === 'Escape') closeFinishModal();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    startCheck();
  }
});

/* ── Старт ──────────────────────────────────────────── */
renderAll();

/*
 * ==========================================================================
 * LEGACY: как было до исправления проверки 5-го задания CSS
 * ==========================================================================
 *
 * Ниже приведены только изменившиеся места из версии 886b77b.
 * Это обычные комментарии: они не выполняются. По ним можно сравнить
 * старое поведение с новым и понять, какая именно часть влияла на результат.
 *
 * 1. startCheck() не синхронизировал editor.value с state.
 *    Проверка могла работать со старым сохранённым кодом.
 *
 * function startCheck() {
 *   if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
 *   clearPendingCheck();
 *   hideFeedback();
 *   const blockIndex = state.block;
 *   const taskIndex = state.blocks[blockIndex].lastTask;
 *   currentRid += 1;
 *   // ...дальше функция не менялась
 * }
 *
 * 2. CSS ученика подставлялся в предпросмотр как есть, без очистки
 *    невидимых символов (неразрывных пробелов, zero-width и т. п.):
 *
 * } else {
 *   inner = task.html || '';
 *   css += '\n' + (code || '');
 * }
 *
 * 3. Проверка 5-го задания смотрела только на вычисленные стили
 *    getComputedStyle и не проверяла само CSS-правило:
 *
 * test: async () => {
 *   const card = document.querySelector('.card');
 *   if (!card) return { ok: false, message: 'Карточка с классом <code>card</code> не найдена.' };
 *   const cs = getComputedStyle(card);
 *   const issues = [];
 *   if (cs.borderTopWidth !== '3px' || cs.borderTopStyle !== 'solid') {
 *     issues.push('Рамка пока не такая. Нужна сплошная рамка толщиной <code>3px</code>: <code>border: 3px solid #8b7bff;</code>.');
 *   } else if (!__cq.rgb(cs.borderTopColor, 139, 123, 255)) {
 *     issues.push('Цвет рамки пока другой. Нужен <code>#8b7bff</code>.');
 *   }
 *   if (cs.borderTopLeftRadius !== '24px') {
 *     issues.push('Углы карточки скруглены не на <code>24px</code>. Добавь <code>border-radius: 24px;</code>.');
 *   }
 *   if (issues.length) return { ok: false, message: issues.join('<br>') };
 *   return { ok: true, message: 'Карточка получила рамку и скруглённые углы!' };
 * }
 *
 * В старой версии проверка уже работала с правильным кодом, но именно эти
 * три места — единственное, что изменилось в логике. Старый полный файл
 * можно посмотреть в Git-коммите 886b77b.
 */


})();
