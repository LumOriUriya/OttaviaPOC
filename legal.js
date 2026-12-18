// Accessibility statement and privacy policy in he/en/ru/ar. The page picks its doc from <body data-doc>.
// Contact: an email placeholder, hidden until the restaurant gives a real address.
(function () {
  const CONTACT_EMAIL = "";   // set the real address here; empty = the contact line is hidden
  const D = {
    a11y: {
      en: { title: "Accessibility statement", updated: "Updated 18 December 2026",
        body: [
          ["h2", "Our commitment"], ["p", "Ottavia is a fictional restaurant on a demo site built by Lumou. We built it to be usable by everyone, including people who use a screen reader, a keyboard or magnification."],
          ["h2", "Standard"], ["p", "The site aims to meet Israeli Standard 5568 and WCAG 2.1 at level AA, as required by the Equal Rights for Persons with Disabilities regulations (service accessibility adjustments), 2013."],
          ["h2", "What we did"], ["ul", ["Four languages (Hebrew, English, Russian, Arabic), with right-to-left layout for Hebrew and Arabic.", "Full keyboard use, a skip link and a visible focus ring.", "Text contrast that passes AA on every dish colour.", "A pause button for all motion. With motion off, or with reduced motion set on your device, the turning board becomes a still list of dishes.", "Labelled form fields with clear error messages, and no phone field.", "Images have text alternatives; decorative words are hidden from screen readers."]],
          ["h2", "Known limits"], ["p", "Russian and Arabic texts were written without a native-speaker review yet. Dishes added later by the restaurant may appear in Hebrew until they are translated."],
          ["h2", "Contact"], ["p", "If something on the site is hard to use, please tell us and we will fix it."],
        ] },
      he: { title: "הצהרת נגישות", updated: "עודכן ב־18 בדצמבר 2026",
        body: [
          ["h2", "המחויבות שלנו"], ["p", "אוטביה היא מסעדה בדיונית באתר הדגמה שבנתה Lumou. בנינו אותו כך שכל אחד יוכל להשתמש בו, גם עם קורא מסך, מקלדת או הגדלה."],
          ["h2", "התקן"], ["p", "האתר שואף לעמוד בתקן הישראלי 5568 וב־WCAG 2.1 ברמה AA, כנדרש בתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג־2013."],
          ["h2", "מה עשינו"], ["ul", ["ארבע שפות (עברית, אנגלית, רוסית, ערבית), עם כיוון מימין לשמאל בעברית ובערבית.", "שימוש מלא במקלדת, קישור דילוג לתוכן וטבעת מיקוד גלויה.", "ניגודיות טקסט ברמה AA על כל צבעי המנות.", "כפתור עצירה לכל התנועה. כשהתנועה כבויה, או כשהמכשיר מוגדר לתנועה מופחתת, הלוח המסתובב הופך לרשימת מנות סטטית.", "שדות טופס עם תוויות והודעות שגיאה ברורות, בלי שדה טלפון.", "לתמונות יש טקסט חלופי; מילים דקורטיביות מוסתרות מקוראי מסך."]],
          ["h2", "מגבלות ידועות"], ["p", "הטקסטים ברוסית ובערבית עוד לא עברו בדיקה של דובר שפת אם. מנות שהמסעדה תוסיף בהמשך עשויות להופיע בעברית עד שיתורגמו."],
          ["h2", "יצירת קשר"], ["p", "אם משהו באתר קשה לשימוש, ספרו לנו ונתקן."],
        ] },
      ru: { title: "Заявление о доступности", updated: "Обновлено 18 декабря 2026 г.",
        body: [
          ["h2", "Наше обязательство"], ["p", "Ottavia — вымышленный ресторан на демо-сайте, созданном Lumou. Мы сделали сайт удобным для всех, в том числе для тех, кто пользуется экранным диктором, клавиатурой или увеличением."],
          ["h2", "Стандарт"], ["p", "Сайт стремится соответствовать израильскому стандарту 5568 и WCAG 2.1 уровня AA, как требуют правила о равных правах людей с инвалидностью (адаптация услуг), 2013 г."],
          ["h2", "Что сделано"], ["ul", ["Четыре языка (иврит, английский, русский, арабский), направление справа налево для иврита и арабского.", "Полное управление с клавиатуры, ссылка для перехода к содержанию и видимая рамка фокуса.", "Контраст текста уровня AA на всех цветах блюд.", "Кнопка остановки любой анимации. Без анимации или при настройке «уменьшить движение» вращающаяся доска становится статичным списком блюд.", "Подписанные поля формы с понятными сообщениями об ошибках, без поля телефона.", "У изображений есть текстовые описания; декоративные слова скрыты от экранных дикторов."]],
          ["h2", "Известные ограничения"], ["p", "Русские и арабские тексты ещё не проверены носителем языка. Блюда, добавленные рестораном позже, могут отображаться на иврите до перевода."],
          ["h2", "Связь"], ["p", "Если чем-то на сайте трудно пользоваться, сообщите нам, и мы исправим."],
        ] },
      ar: { title: "بيان إمكانية الوصول", updated: "آخر تحديث 18 ديسمبر 2026",
        body: [
          ["h2", "التزامنا"], ["p", "أوتافيا مطعم خيالي على موقع تجريبي بنته Lumou. صمّمناه ليستخدمه الجميع، بمن فيهم من يستعمل قارئ الشاشة أو لوحة المفاتيح أو التكبير."],
          ["h2", "المعيار"], ["p", "يسعى الموقع إلى استيفاء المعيار الإسرائيلي 5568 وإرشادات WCAG 2.1 بالمستوى AA، وفق أنظمة المساواة في الحقوق للأشخاص ذوي الإعاقة (تسهيلات الوصول إلى الخدمة)، 2013."],
          ["h2", "ما قمنا به"], ["ul", ["أربع لغات (العبرية، الإنجليزية، الروسية، العربية)، مع اتجاه من اليمين إلى اليسار للعبرية والعربية.", "استخدام كامل بلوحة المفاتيح، ورابط للانتقال إلى المحتوى، وإطار تركيز واضح.", "تباين نص بمستوى AA على جميع ألوان الأطباق.", "زر لإيقاف كل الحركة. عند إيقاف الحركة أو ضبط الجهاز على تقليل الحركة، يتحوّل اللوح الدوّار إلى قائمة أطباق ثابتة.", "حقول نموذج بعناوين ورسائل خطأ واضحة، دون حقل هاتف.", "للصور نصوص بديلة؛ والكلمات الزخرفية مخفية عن قارئات الشاشة."]],
          ["h2", "قيود معروفة"], ["p", "لم تُراجع النصوص الروسية والعربية بعد من متحدث أصلي. قد تظهر الأطباق التي يضيفها المطعم لاحقًا بالعبرية حتى تُترجم."],
          ["h2", "التواصل"], ["p", "إذا وجدت صعوبة في استخدام أي جزء من الموقع، أخبرنا وسنصلحه."],
        ] },
    },
    privacy: {
      en: { title: "Privacy policy", updated: "Updated 18 December 2026",
        body: [
          ["h2", "Who we are"], ["p", "Ottavia is a fictional restaurant on a demo site built by Lumou. This policy explains what happens to the details you send through the booking form."],
          ["h2", "What we collect"], ["p", "Only what you type into the booking form: name, email, date, time, number of guests and an optional note. We do not ask for a phone number and we do not use advertising cookies or trackers."],
          ["h2", "Why"], ["p", "To handle your booking and confirm it by email. Nothing else, and never for marketing without your separate consent."],
          ["h2", "Where it is kept"], ["p", "In a secured database (Supabase). Only the restaurant's admin account can read bookings; the public site can only add a new one."],
          ["h2", "How long"], ["p", "Bookings are deleted no later than 12 months after the visit date."],
          ["h2", "Your rights"], ["p", "Under the Israeli Protection of Privacy Law you may ask to see, correct or delete your details."],
          ["h2", "Local storage"], ["p", "The site remembers your language and motion choice in your browser's local storage. This is not sent anywhere."],
        ] },
      he: { title: "מדיניות פרטיות", updated: "עודכן ב־18 בדצמבר 2026",
        body: [
          ["h2", "מי אנחנו"], ["p", "אוטביה היא מסעדה בדיונית באתר הדגמה שבנתה Lumou. המדיניות מסבירה מה קורה לפרטים שאתם שולחים בטופס הזמנת השולחן."],
          ["h2", "מה נאסף"], ["p", "רק מה שאתם מקלידים בטופס: שם, אימייל, תאריך, שעה, מספר סועדים והערה לא חובה. איננו מבקשים מספר טלפון ואיננו משתמשים בעוגיות פרסום או בכלי מעקב."],
          ["h2", "למה"], ["p", "כדי לטפל בהזמנה ולאשר אותה במייל. שום דבר אחר, ולעולם לא לשיווק בלי הסכמה נפרדת שלכם."],
          ["h2", "איפה נשמר"], ["p", "במסד נתונים מאובטח (Supabase). רק חשבון הניהול של המסעדה יכול לקרוא הזמנות; האתר הציבורי יכול רק להוסיף הזמנה חדשה."],
          ["h2", "כמה זמן"], ["p", "ההזמנות נמחקות לא יאוחר מ־12 חודשים אחרי תאריך הביקור."],
          ["h2", "הזכויות שלכם"], ["p", "לפי חוק הגנת הפרטיות אפשר לבקש לעיין בפרטים, לתקן אותם או למחוק אותם."],
          ["h2", "אחסון מקומי"], ["p", "האתר זוכר את השפה ואת בחירת התנועה באחסון המקומי של הדפדפן. המידע הזה לא נשלח לשום מקום."],
        ] },
      ru: { title: "Политика конфиденциальности", updated: "Обновлено 18 декабря 2026 г.",
        body: [
          ["h2", "Кто мы"], ["p", "Ottavia — вымышленный ресторан на демо-сайте, созданном Lumou. Здесь объясняется, что происходит с данными из формы бронирования."],
          ["h2", "Что мы собираем"], ["p", "Только то, что вы вводите в форму: имя, почту, дату, время, число гостей и необязательный комментарий. Мы не просим номер телефона и не используем рекламные cookie и трекеры."],
          ["h2", "Зачем"], ["p", "Чтобы обработать бронь и подтвердить её по почте. Ни для чего другого и никогда для рекламы без вашего отдельного согласия."],
          ["h2", "Где хранится"], ["p", "В защищённой базе данных (Supabase). Читать брони может только администратор ресторана; публичный сайт может лишь добавить новую."],
          ["h2", "Как долго"], ["p", "Брони удаляются не позднее чем через 12 месяцев после даты визита."],
          ["h2", "Ваши права"], ["p", "По израильскому закону о защите частной жизни вы можете попросить показать, исправить или удалить ваши данные."],
          ["h2", "Локальное хранилище"], ["p", "Сайт запоминает язык и настройку анимации в локальном хранилище браузера. Эти данные никуда не отправляются."],
        ] },
      ar: { title: "سياسة الخصوصية", updated: "آخر تحديث 18 ديسمبر 2026",
        body: [
          ["h2", "من نحن"], ["p", "أوتافيا مطعم خيالي على موقع تجريبي بنته Lumou. توضح هذه السياسة ما يحدث للتفاصيل التي ترسلها عبر نموذج الحجز."],
          ["h2", "ما نجمعه"], ["p", "فقط ما تكتبه في نموذج الحجز: الاسم، البريد الإلكتروني، التاريخ، الوقت، عدد الضيوف وملاحظة اختيارية. لا نطلب رقم هاتف ولا نستخدم ملفات تعريف إعلانية أو أدوات تتبّع."],
          ["h2", "لماذا"], ["p", "لمعالجة حجزك وتأكيده عبر البريد الإلكتروني. لا شيء غير ذلك، ولا للتسويق أبدًا دون موافقتك المنفصلة."],
          ["h2", "أين تُحفظ"], ["p", "في قاعدة بيانات مؤمّنة (Supabase). وحده حساب إدارة المطعم يستطيع قراءة الحجوزات؛ أما الموقع العام فيمكنه فقط إضافة حجز جديد."],
          ["h2", "إلى متى"], ["p", "تُحذف الحجوزات في موعد لا يتجاوز 12 شهرًا بعد تاريخ الزيارة."],
          ["h2", "حقوقك"], ["p", "بموجب قانون حماية الخصوصية الإسرائيلي يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها."],
          ["h2", "التخزين المحلي"], ["p", "يتذكّر الموقع لغتك واختيار الحركة في التخزين المحلي لمتصفحك. لا تُرسل هذه المعلومات إلى أي مكان."],
        ] },
    },
  };
  const I = window.I18N, doc = document.body.dataset.doc;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function render() {
    const d = D[doc][I.lang] || D[doc].en;
    document.title = d.title + " · Ottavia";
    document.getElementById("docTitle").textContent = d.title;
    document.getElementById("docUpdated").textContent = d.updated;
    let h = "";
    d.body.forEach(([t, v]) => { h += t === "ul" ? "<ul>" + v.map((x) => `<li>${esc(x)}</li>`).join("") + "</ul>" : `<${t}>${esc(v)}</${t}>`; });
    if (CONTACT_EMAIL) h += `<p><a href="mailto:${esc(CONTACT_EMAIL)}" dir="ltr">${esc(CONTACT_EMAIL)}</a></p>`;
    document.getElementById("docBody").innerHTML = h;
    I.apply();
    const s = document.getElementById("langSel"); s.value = I.lang;
  }
  document.getElementById("langSel").onchange = (e) => I.set(e.target.value);
  document.addEventListener("langchange", render);
  render();
})();
