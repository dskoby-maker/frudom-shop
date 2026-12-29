/* Информационные страницы: «Для бизнеса», «О компании», «Возврат», «Вопросы и ответы», «Полезное» и блоки для главной. */
const ART = require('./articles.js');
module.exports = ({ layout, crumbs, esc, I, ORG, ORG_LD, SITE, abs, termsBlock, stepsBlock }) => {
  /* организации, которые указаны на прежнем сайте в разделе «Нам доверяют» */
  const CLIENTS = [['mknc.png', 'Московский клинический научный центр'], ['mgu.png', 'МГУ имени М. В. Ломоносова'], ['moyastudiya.png', 'Моя студия'], ['country-resort.svg', 'Country Resort'], ['zoopark.svg', 'Московский зоопарк']];
  const sm = (ic, n) => ic.replace(/width="\d+" height="\d+"/, 'width="' + n + '" height="' + n + '"');
  const sec = (h, inner, more) => '<section class="sec"><div class="wrap"><div class="sh"><h2 class="rv">' + h + '</h2>' + (more || '') + '</div>' + inner + '</div></section>';

  const clients = () => sec('Нам доверяют', '<ul class="clients rv">' + CLIENTS.map(c => '<li><img src="/assets/img/clients/' + c[0] + '" alt="' + c[1] + '" loading="lazy" width="170" height="70"></li>').join('') + '</ul>');
  const audience = () => '<section class="sec"><div class="wrap aud">' +
    '<a class="au biz rv" href="/dlya-biznesa"><h2>Для бизнеса</h2><p>Ресторанам, отелям, столовым и магазинам: оптовые цены, счёт, УПД и ЭДО, с НДС и без НДС.</p><span>Условия для компаний ' + I.arrow + '</span></a>' +
    '<a class="au dom rv d1" href="/catalog"><h2>Для дома</h2><p>Овощи, фрукты, орехи и сухофрукты от 1 кг. Заказ без регистрации, доставка на следующий день.</p><span>Перейти в каталог ' + I.arrow + '</span></a></div></section>';
  const lead = (h, p) => '<section class="sec" id="zayavka"><div class="wrap"><div class="leadb rv"><div><h2>' + (h || 'Нужна регулярная поставка?') + '</h2><p>' + (p || 'Напишите, какие продукты и в каком объёме нужны. Менеджер свяжется и подготовит предложение.') + '</p>' +
    '<p class="lc"><a href="tel:' + ORG.phoneHref + '" data-goal="phone_click">' + ORG.phone + '</a><a href="mailto:' + ORG.email + '" data-goal="email_click">' + ORG.email + '</a></p></div>' +
    '<form data-lead novalidate><div class="two"><div class="fld"><label for="l_name">Имя или компания</label><input id="l_name" name="name" autocomplete="organization" maxlength="100"></div>' +
    '<div class="fld"><label for="l_phone">Телефон *</label><input id="l_phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="+7" maxlength="40" required></div></div>' +
    '<div class="fld"><label for="l_text">Что нужно</label><textarea id="l_text" name="text" rows="3" maxlength="1000" placeholder="Например: картофель 100 кг и зелень два раза в неделю"></textarea></div>' +
    '<input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" class="hpf"><button type="submit" class="bprimary">Отправить заявку</button>' +
    '<p class="hint">Нажимая кнопку, вы соглашаетесь на обработку персональных данных для ответа на заявку.</p><p class="lres" role="status"></p></form></div></div></section>';
  const artCard = a => '<a class="acard rv" href="/poleznoe/' + a.slug + '"><img src="/img/c/' + a.cat + '.svg" alt="" loading="lazy" width="200" height="150"><span><b>' + esc(a.title) + '</b><small>' + esc(a.lead) + '</small></span></a>';
  const articles = () => sec('Полезное', '<div class="acards">' + ART.slice(0, 3).map(artCard).join('') + '</div>', '<a class="more" href="/poleznoe">Все статьи ' + I.arrow + '</a>');
  const pg = (cr, h1, intro, inner) => '<section class="sec pg"><div class="wrap">' + cr.html + '<h1>' + h1 + '</h1><p class="intro">' + intro + '</p>' + inner + '</div></section>';

  const pageBiz = cat => {
    const path = '/dlya-biznesa', cr = crumbs([{ n: 'Для бизнеса', u: path }]);
    const desc = 'Поставка овощей, фруктов, зелени, орехов и сухофруктов для ресторанов, отелей, столовых и учреждений в Москве и области. Счёт, УПД, ЭДО, с НДС и без НДС.';
    const body = pg(cr, 'Поставка продуктов для ресторанов, отелей и учреждений', 'С ' + ORG.since + ' года поставляем овощи, фрукты, зелень, сухофрукты и орехи по Москве и Московской области. Цены открыты в каталоге, ждать коммерческое предложение не нужно.',
      '<p class="acts"><a class="btnp" href="#zayavka">Оставить заявку</a><a class="btns" href="/catalog?opt=1">Оптовые цены</a></p>' +
      '<div class="terms"><div class="term rv"><h3><i>' + sm(I.doc, 22) + '</i>Документы и оплата</h3><dl><dt>Счёт</dt><dd>с НДС и без НДС</dd><dt>Закрывающие</dt><dd>УПД на бумаге или по ЭДО</dd><dt>Первый заказ</dt><dd>предоплата 100 %</dd><dt>Отсрочка</dt><dd>до 7 дней, возможна со второй поставки</dd><dt>Минимум со счётом</dt><dd>5 000 ₽</dd></dl></div>' +
      '<div class="term rv d1"><h3><i>' + sm(I.truck, 22) + '</i>Поставка</h3><dl><dt>Срок</dt><dd>заказ до 20:00 — завтра</dd><dt>Москва</dt><dd>бесплатно от 30 000 ₽</dd><dt>Московская область</dt><dd>бесплатно от 50 000 ₽</dd><dt>Меньше порога</dt><dd>690 ₽ Москва · 1 290 ₽ МО</dd><dt>Вес</dt><dd>по факту после сборки</dd></dl></div></div>' +
      '<div class="seo-text"><h2>Как начать работать</h2><p>Соберите заказ в <a href="/catalog?opt=1">каталоге</a> и выберите «С НДС» или «Без НДС». Если нужен договор, отсрочка или регулярный график, оставьте заявку ниже.</p><p>Реквизиты и историю заказов удобно хранить в <a href="/account">личном кабинете</a>: прошлый заказ повторяется одной кнопкой.</p><h2>Как посчитать объём</h2><p>Учитывайте отходы при чистке: для картофеля в ноябре это около 30 %. Формула и таблица — в статье <a href="/poleznoe/skolko-ovoshchey-zakazat-dlya-kafe">«Сколько овощей заказать для кафе»</a>.</p></div>') + clients() + lead('Обсудим вашу поставку');
    return layout({ path, title: 'Продукты оптом для ресторанов, кафе и учреждений в Москве | Фруктовый Дом', desc, body,
      ld: [cr.ld, { '@context': 'https://schema.org', '@type': 'Service', name: 'Поставка овощей, фруктов, орехов и сухофруктов для бизнеса', description: desc, areaServed: ['Москва', 'Московская область'], provider: { '@id': SITE + '/#org' }, url: abs(path) }] }, cat);
  };

  const pageAbout = cat => {
    const path = '/o-kompanii', cr = crumbs([{ n: 'О компании', u: path }]);
    return layout({ path, title: 'О компании «Фруктовый Дом» — поставщик продуктов в Москве с ' + ORG.since + ' года', desc: '«Фруктовый Дом» с ' + ORG.since + ' года поставляет овощи, фрукты, зелень, орехи и сухофрукты ресторанам, отелям, учреждениям и частным покупателям в Москве и области.', ld: [cr.ld, ORG_LD],
      body: pg(cr, 'О компании', 'Мы поставляем продукты организациям и частным покупателям в Москве и Московской области с ' + ORG.since + ' года.',
        '<div class="seo-text"><h2>Что мы делаем</h2><p>Продаём овощи, фрукты, зелень, сухофрукты, орехи и замороженные ягоды. Проверяем продукты перед отправкой, взвешиваем и привозим на следующий день.</p><h2>Как устроены цены</h2><p>Цены в каталоге приходят из нашего прайса. В розницу можно купить от 1 кг, а у товаров с оптовой ценой она включается сама — при покупке упаковкой или от указанного веса.</p><h2>Где нас найти</h2><p>' + esc(ORG.addr) + '. ' + esc(ORG.hours) + '. Телефон и карта — на странице <a href="/kontakty">«Контакты»</a>.</p></div>') + clients() + stepsBlock() + lead() }, cat);
  };

  const pageReturn = cat => {
    const path = '/vozvrat', cr = crumbs([{ n: 'Возврат и замена', u: path }]);
    return layout({ path, title: 'Возврат и замена товара | Фруктовый Дом', desc: 'Как вернуть или заменить товар: что делать, если привезли не то или продукт плохого качества, сроки и порядок обращения в «Фруктовый Дом».', ld: [cr.ld],
      body: pg(cr, 'Возврат и замена товара', 'Осмотрите заказ при получении. Если что-то не так, скажите курьеру или позвоните нам в тот же день.',
        '<div class="seo-text"><h2>Когда заменим товар или вернём деньги</h2><ul><li>Привезли не тот товар.</li><li>Продукт ненадлежащего качества.</li></ul><p>Обратитесь в течение 6 дней с момента получения заказа. Свежие продукты портятся быстро, поэтому лучше сообщить сразу.</p><h2>Что сделать</h2><ol><li>Сохраните товар и, если можно, сфотографируйте его.</li><li>Позвоните ' + ORG.phone + ' или напишите на <a href="mailto:' + ORG.email + '">' + ORG.email + '</a>. Укажите номер заказа и причину.</li><li>Мы согласуем замену или возврат денег. Курьерский заказ заберёт курьер, самовывоз — на складе.</li></ol><h2>Отказ до получения</h2><p>До оплаты от заказа или его части можно отказаться без доплат. Просто позвоните нам.</p><p>В остальных случаях действует законодательство РФ, в том числе закон «О защите прав потребителей».</p></div>') }, cat);
  };

  const FAQ = [
    ['Какой минимальный заказ?', 'В розницу — от 1 кг товара. Для заказа со счётом с НДС минимальная сумма — 5 000 ₽.'],
    ['Когда привезёте?', 'Заказы до 20:00 доставляем на следующий день, более поздние — через день. Время подтвердит менеджер.'],
    ['Сколько стоит доставка?', 'По Москве бесплатно от 30 000 ₽, иначе 690 ₽. По Московской области бесплатно от 50 000 ₽, иначе 1 290 ₽.'],
    ['Можно забрать самому?', 'Да, со склада: ' + ORG.addr + '. ' + ORG.hours + '. Перед приездом дождитесь подтверждения заказа.'],
    ['Почему сумма может измениться?', 'Овощи и фрукты продаются на вес. Мы взвешиваем их при сборке и считаем по фактическому весу. Точную сумму пришлём до отправки.'],
    ['Как получить оптовую цену?', 'Она включается сама, если купить товар упаковкой или от веса, указанного на карточке.'],
    ['Как оплатить?', 'После подтверждения менеджер пришлёт ссылку на оплату картой или через СБП. Компаниям выставим счёт.'],
    ['Работаете с НДС?', 'Да, с НДС и без НДС. Вместе с товаром даём УПД, на бумаге или по ЭДО.'],
    ['Есть ли отсрочка?', 'Первый заказ — по предоплате. Постоянным клиентам со второй поставки возможна отсрочка до 7 дней.'],
    ['Что делать, если товар не подошёл по качеству?', 'Позвоните нам и сохраните товар. Мы заменим его или вернём деньги, порядок описан на странице «Возврат».'],
  ];
  const pageFaq = cat => {
    const path = '/voprosy', cr = crumbs([{ n: 'Вопросы и ответы', u: path }]);
    return layout({ path, title: 'Вопросы и ответы о заказе, доставке и оплате | Фруктовый Дом', desc: 'Минимальный заказ, сроки и стоимость доставки, оптовые цены, оплата, НДС, отсрочка и возврат — ответы на частые вопросы покупателей.',
      ld: [cr.ld, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }],
      body: pg(cr, 'Вопросы и ответы', 'Коротко о заказе, доставке и оплате. Не нашли ответ — позвоните ' + ORG.phone + '.', '<div class="faq">' + FAQ.map(q => '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('') + '</div>') + lead('Остался вопрос?', 'Оставьте телефон и напишите, что вас интересует. Менеджер свяжется с вами.') }, cat);
  };

  const pageArticles = cat => {
    const path = '/poleznoe', cr = crumbs([{ n: 'Полезное', u: path }]);
    return layout({ path, title: 'Полезное: как выбирать и хранить овощи, фрукты и орехи | Фруктовый Дом', desc: 'Статьи о выборе и хранении овощей, фруктов, орехов и сухофруктов, сезонности продуктов и расчёте закупки для кафе.',
      ld: [cr.ld, { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: ART.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: abs('/poleznoe/' + a.slug), name: a.title })) }],
      body: pg(cr, 'Полезное', 'Как выбирать, хранить и рассчитывать продукты: для дома и для кухни.', '<div class="acards">' + ART.map(artCard).join('') + '</div>') }, cat);
  };

  const block = b => b.h ? '<h2>' + b.h + '</h2>' : b.p ? '<p>' + b.p + '</p>' : b.ul ? '<ul>' + b.ul.map(x => '<li>' + x + '</li>').join('') + '</ul>' :
    '<div class="tw"><table><thead><tr>' + b.t.head.map(x => '<th scope="col">' + x + '</th>').join('') + '</tr></thead><tbody>' + b.t.rows.map(r => '<tr>' + r.map(x => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const findArticle = slug => ART.find(a => a.slug === slug);
  const pageArticle = (cat, a) => {
    const path = '/poleznoe/' + a.slug, cr = crumbs([{ n: 'Полезное', u: '/poleznoe' }, { n: a.title, u: path }]);
    return layout({ path, ogType: 'article', title: a.title + ' | Фруктовый Дом', desc: a.desc,
      ld: [cr.ld, { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.date, inLanguage: 'ru', image: SITE + '/assets/og.png', mainEntityOfPage: abs(path), author: { '@id': SITE + '/#org' }, publisher: { '@type': 'Organization', '@id': SITE + '/#org', name: ORG.name, logo: SITE + '/assets/logo.png' } }],
      body: pg(cr, esc(a.title), esc(a.lead), '<article class="seo-text art-t">' + a.body.map(block).join('') + '</article><h2 class="grp">Читайте также</h2><div class="acards">' + ART.filter(x => x !== a).slice(0, 3).map(artCard).join('') + '</div>') }, cat);
  };

  const PAGES = { '/dlya-biznesa': pageBiz, '/o-kompanii': pageAbout, '/vozvrat': pageReturn, '/voprosy': pageFaq, '/poleznoe': pageArticles };
  const paths = () => Object.keys(PAGES).concat(ART.map(a => '/poleznoe/' + a.slug));
  const page = (path, cat) => { if (Object.prototype.hasOwnProperty.call(PAGES, path)) return PAGES[path](cat); const m = path.match(/^\/poleznoe\/([a-z0-9-]+)$/), a = m && findArticle(m[1]); return a ? pageArticle(cat, a) : null; };
  return { page, paths, clients, audience, lead, articles };
};
