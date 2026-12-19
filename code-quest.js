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
    'Строишь структуру страницы с помощью тегов',
    'Используешь заголовки, абзацы, списки, ссылки и кнопки',
    'Добавляешь атрибуты id и class и собираешь мини-страницу'
  ],
  finalText: 'Структура страницы: теги, заголовки, абзацы, списки, ссылки, кнопки и атрибуты.',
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
    'Меняешь текст и стиль страницы через JavaScript',
    'Используешь переменные, условия и функции',
    'Обрабатываешь клики и управляешь состоянием страницы'
  ],
  finalText: 'Поведение страницы: переменные, условия, функции, события и мини-проект «Лампочка».',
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
    'Меняешь цвета, шрифты, отступы, рамки и скругления',
    'Строишь flex-раскладку и оформляешь карточку товара'
  ],
  finalText: 'Оформление страницы: селекторы, цвета, шрифты, отступы, рамки, flexbox и карточка товара.',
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
    'Пишешь циклы, функции и работаешь с DOM'
  ],
  finalText: 'Продвинутая практика: таблицы, формы, селекторы, Grid, позиционирование, циклы, функции и работа с DOM.',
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

const BLOCKS = [HTML_BLOCK, JS_BLOCK, CSS_BLOCK, PRO_BLOCK];
const $ = (selector, root) => (root || document).querySelector(selector);
const STORAGE_KEY = 'codequest-course-v1';
const CLOSE_SCRIPT_TAG = '<' + '/script>';
const TOTAL_TASKS = BLOCKS.reduce(function (sum, block) { return sum + block.tasks.length; }, 0);
const EDITOR_META = {
  html: { fileName: 'index.html', langTag: 'HTML' },
  js: { fileName: 'script.js', langTag: 'JS' },
  css: { fileName: 'style.css', langTag: 'CSS' }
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
const levelRail = $('#levelRail');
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

function currentBlock() {
  return BLOCKS[state.block];
}

function currentTaskIndex() {
  return state.blocks[state.block].lastTask;
}

function currentTask() {
  return currentBlock().tasks[currentTaskIndex()];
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

  if (kind === 'html') {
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

  if (result.ok && !wasTaskPassed) {
    blockState.passed[taskIndex] = true;
    saveState();
  }

  renderBlockTabs();
  renderMap();
  renderScore();

  let message = result.message || (result.ok ? 'Задание выполнено!' : 'Пока не получилось. Попробуй ещё раз.');
  if (!result.ok && result.pageError) {
    message += '<br><span class="fb-note">Ошибка в JavaScript: <code>' + esc(String(result.pageError).slice(0, 180)) + '</code></span>';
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

function renderMap() {
  const block = currentBlock();
  const blockState = state.blocks[state.block];
  const taskIndex = blockState.lastTask;
  mapTitle.textContent = block.name;
  mapTitle.dataset.kind = block.id;
  mapCount.textContent = blockState.passed.filter(Boolean).length + ' / ' + block.tasks.length;
  levelRail.innerHTML = '';
  block.tasks.forEach(function (task, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'level-btn' + (index === taskIndex ? ' active' : '') + (blockState.passed[index] ? ' done' : '');
    button.textContent = String(index + 1);
    button.title = 'Задание ' + (index + 1) + ': ' + task.title;
    button.setAttribute('aria-label', 'Задание ' + (index + 1) + ': ' + task.title);
    if (index === taskIndex) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', function () { selectTask(index); });
    levelRail.appendChild(button);
  });
}

function renderTask() {
  const block = currentBlock();
  const blockState = state.blocks[state.block];
  const taskIndex = blockState.lastTask;
  const task = block.tasks[taskIndex];
  const kind = taskKind(block, task);
  const meta = EDITOR_META[kind] || EDITOR_META.html;
  taskBadge.textContent = 'Задание ' + (taskIndex + 1) + ' из ' + block.tasks.length;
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
    finishLead.textContent = 'Ты выполнил все ' + TOTAL_TASKS + ' заданий: HTML, JavaScript, CSS и продвинутую практику. Теперь ты умеешь собирать страницу, оживлять её, оформлять и решать более сложные задачи.';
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
