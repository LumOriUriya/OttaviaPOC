// OTTAVIA wording in he/en/ru/ar. Dish copy lives in data.js (and ottavia.dishes).
// Language order: ?lang=, saved siteLang, navigator.languages, then en.
(function () {
  const T = {
    en: {
      allergensBtn: "Ingredients & allergens", ingredientsH: "Ingredients", allergensH: "Allergens", close: "Close", al_gluten: "Gluten (wheat)", al_egg: "Egg", al_milk: "Milk", al_nuts: "Tree nuts", al_none: "None of the main allergens", allergyNote: "Tell us about any allergy in the booking note and the kitchen will guide you.",
      title: "Ottavia, fresh pasta trattoria in Tel Aviv",
      desc: "Six fresh pastas, rolled by hand every morning. A small trattoria in Tel Aviv.",
      skip: "Skip to content", lang: "Language", navLabel: "Main", menu: "Menu", kitchen: "Kitchen", room: "Room",
      book: "Book a table", bookShort: "Book", signin: "Sign in", openMenu: "Open menu", closeMenu: "Close menu",
      motionOff: "Pause motion", motionOn: "Play motion", home: "Ottavia, back to top",
      loading: "Setting the table",
      heroLine: "Six pastas. Made every morning.", hint: "Scroll to turn the board",
      counter: "Dish {i} of 6", boardAlt: "A wooden board seen from above with six bowls of fresh pasta",
      menuTitle: "The menu", menuIntro: "Six pastas, rolled this morning. When a dish runs out, it is gone until tomorrow.",
      veg: "Vegetarian", vat: "Prices include VAT.",
      kitchenTitle: "The kitchen",
      kitchenText: "The dough is rolled by hand every morning at seven. Whatever isn't sold by night isn't served the next day. That is the whole rule.",
      kitchenAlt: "Floured hands rolling pasta dough on a wooden board",
      roomTitle: "The room", roomText: "Warm light, white cloths, a wall of wine. Walk in or book ahead.",
      roomAlt: "The trattoria dining room in the evening, tables set, no guests yet",
      hoursTitle: "Opening hours", city: "Tel Aviv",
      d1: "Sunday to Thursday", d2: "Friday", d3: "Saturday",
      formTitle: "Book a table", formIntro: "Tell us when you are coming. We confirm every booking by email.",
      fName: "Name", fEmail: "Email", fDate: "Date", fTime: "Time", fParty: "Guests", fNote: "Note", fNoteHint: "Allergies, a high chair, a birthday. Optional.",
      fConsent: "I agree that Ottavia uses these details only to handle my booking, as the {privacy} explains.", privacyLink: "privacy policy",
      fSend: "Request a table", fSending: "Sending",
      okTitle: "See you soon, {name}.", okText: "We have your request for {n} on {date} at {time}. A confirmation will reach {email}.",
      okAgain: "Book another table",
      fErr: "We could not send your request just now. Please try again in a few minutes.",
      people: "{n} guests", person: "1 guest",
      footHours: "Hours", footLegal: "A fictional restaurant. Prices include VAT.", demo: "Demo site by Lumou",
      a11y: "Accessibility statement", privacy: "Privacy", back: "Back to Ottavia",
    },
    he: {
      allergensBtn: "רכיבים ואלרגנים", ingredientsH: "רכיבים", allergensH: "אלרגנים", close: "סגירה", al_gluten: "גלוטן (חיטה)", al_egg: "ביצים", al_milk: "חלב", al_nuts: "אגוזים", al_none: "בלי האלרגנים העיקריים", allergyNote: "ספרו לנו על אלרגיה בהערה להזמנה, והמטבח ידריך אתכם.",
      title: "אוטביה, טרטוריה של פסטה טרייה בתל אביב",
      desc: "שש פסטות טריות, מגולגלות ביד כל בוקר. טרטוריה קטנה בתל אביב.",
      skip: "דילוג לתוכן", lang: "שפה", navLabel: "ראשי", menu: "תפריט", kitchen: "המטבח", room: "המקום",
      book: "הזמנת שולחן", bookShort: "הזמנה", signin: "כניסה", openMenu: "פתיחת תפריט", closeMenu: "סגירת תפריט",
      motionOff: "עצירת תנועה", motionOn: "הפעלת תנועה", home: "Ottavia, חזרה למעלה",
      loading: "עורכים את השולחן",
      heroLine: "שש פסטות. נעשות כל בוקר.", hint: "גללו כדי לסובב את הלוח",
      counter: "מנה {i} מתוך 6", boardAlt: "לוח עץ מלמעלה ועליו שש קערות פסטה טרייה",
      menuTitle: "התפריט", menuIntro: "שש פסטות שגולגלו הבוקר. כשמנה נגמרת, היא נגמרת עד מחר.",
      veg: "צמחוני", vat: "המחירים כוללים מע״מ.",
      kitchenTitle: "המטבח",
      kitchenText: "את הבצק מגלגלים ביד כל בוקר בשבע. מה שלא נמכר עד הלילה לא מוגש למחרת. זה כל הכלל.",
      kitchenAlt: "ידיים מקומחות מגלגלות בצק פסטה על לוח עץ",
      roomTitle: "המקום", roomText: "אור חם, מפות לבנות, קיר של יין. אפשר להיכנס או להזמין מראש.",
      roomAlt: "חדר האוכל של הטרטוריה בערב, השולחנות ערוכים, עוד בלי אורחים",
      hoursTitle: "שעות פתיחה", city: "תל אביב",
      d1: "ראשון עד חמישי", d2: "שישי", d3: "שבת",
      formTitle: "הזמנת שולחן", formIntro: "ספרו לנו מתי אתם מגיעים. כל הזמנה מאושרת במייל.",
      fName: "שם", fEmail: "אימייל", fDate: "תאריך", fTime: "שעה", fParty: "סועדים", fNote: "הערה", fNoteHint: "אלרגיות, כיסא תינוק, יום הולדת. לא חובה.",
      fConsent: "אני מסכים/ה שאוטביה תשתמש בפרטים רק לטיפול בהזמנה, כמו שמוסבר ב{privacy}.", privacyLink: "מדיניות הפרטיות",
      fSend: "שליחת בקשה לשולחן", fSending: "שולחים",
      okTitle: "נתראה בקרוב, {name}.", okText: "קיבלנו בקשה ל־{n} בתאריך {date} בשעה {time}. אישור יישלח אל {email}.",
      okAgain: "הזמנת שולחן נוסף",
      fErr: "לא הצלחנו לשלוח את הבקשה כרגע. נסו שוב בעוד כמה דקות.",
      people: "{n} סועדים", person: "סועד אחד",
      footHours: "שעות", footLegal: "מסעדה בדיונית. המחירים כוללים מע״מ.", demo: "אתר הדגמה של Lumou",
      a11y: "הצהרת נגישות", privacy: "פרטיות", back: "חזרה לאוטביה",
    },
    ru: {
      allergensBtn: "Состав и аллергены", ingredientsH: "Состав", allergensH: "Аллергены", close: "Закрыть", al_gluten: "Глютен (пшеница)", al_egg: "Яйца", al_milk: "Молоко", al_nuts: "Орехи", al_none: "Без основных аллергенов", allergyNote: "Напишите об аллергии в комментарии к брони, и кухня подскажет, что выбрать.",
      title: "Ottavia, траттория свежей пасты в Тель-Авиве",
      desc: "Шесть видов свежей пасты, раскатанной вручную каждое утро. Маленькая траттория в Тель-Авиве.",
      skip: "Перейти к содержанию", lang: "Язык", navLabel: "Главное", menu: "Меню", kitchen: "Кухня", room: "Зал",
      book: "Забронировать стол", bookShort: "Бронь", signin: "Войти", openMenu: "Открыть меню", closeMenu: "Закрыть меню",
      motionOff: "Остановить анимацию", motionOn: "Включить анимацию", home: "Ottavia, наверх",
      loading: "Накрываем на стол",
      heroLine: "Шесть видов пасты. Каждое утро.", hint: "Прокрутите, чтобы повернуть доску",
      counter: "Блюдо {i} из 6", boardAlt: "Деревянная доска сверху с шестью тарелками свежей пасты",
      menuTitle: "Меню", menuIntro: "Шесть видов пасты, раскатанных сегодня утром. Если блюдо закончилось, его не будет до завтра.",
      veg: "Вегетарианское", vat: "Цены включают НДС.",
      kitchenTitle: "Кухня",
      kitchenText: "Тесто раскатываем вручную каждое утро в семь. Всё, что не продано к ночи, на следующий день не подаём. Вот и всё правило.",
      kitchenAlt: "Руки в муке раскатывают тесто для пасты на деревянной доске",
      roomTitle: "Зал", roomText: "Тёплый свет, белые скатерти, стена вина. Заходите или бронируйте заранее.",
      roomAlt: "Зал траттории вечером, столы накрыты, гостей ещё нет",
      hoursTitle: "Часы работы", city: "Тель-Авив",
      d1: "Воскресенье – четверг", d2: "Пятница", d3: "Суббота",
      formTitle: "Забронировать стол", formIntro: "Расскажите, когда придёте. Каждую бронь подтверждаем по почте.",
      fName: "Имя", fEmail: "Эл. почта", fDate: "Дата", fTime: "Время", fParty: "Гостей", fNote: "Комментарий", fNoteHint: "Аллергии, детский стул, день рождения. Необязательно.",
      fConsent: "Я согласен(на), что Ottavia использует эти данные только для брони, как описано в {privacy}.", privacyLink: "политике конфиденциальности",
      fSend: "Запросить стол", fSending: "Отправляем",
      okTitle: "До встречи, {name}.", okText: "Запрос на {n}, {date} в {time} получен. Подтверждение придёт на {email}.",
      okAgain: "Забронировать ещё один стол",
      fErr: "Сейчас не получилось отправить запрос. Попробуйте ещё раз через несколько минут.",
      people: "гостей: {n}", person: "1 гость",
      footHours: "Часы", footLegal: "Вымышленный ресторан. Цены включают НДС.", demo: "Демо-сайт от Lumou",
      a11y: "Заявление о доступности", privacy: "Конфиденциальность", back: "Вернуться в Ottavia",
    },
    ar: {
      allergensBtn: "المكونات ومسببات الحساسية", ingredientsH: "المكونات", allergensH: "مسببات الحساسية", close: "إغلاق", al_gluten: "غلوتين (قمح)", al_egg: "بيض", al_milk: "حليب", al_nuts: "مكسرات", al_none: "خالٍ من مسببات الحساسية الرئيسية", allergyNote: "أخبرنا عن أي حساسية في ملاحظة الحجز وسيرشدك المطبخ.",
      title: "أوتافيا، تراتوريا المعكرونة الطازجة في تل أبيب",
      desc: "ستة أطباق معكرونة طازجة تُفرد باليد كل صباح. تراتوريا صغيرة في تل أبيب.",
      skip: "انتقل إلى المحتوى", lang: "اللغة", navLabel: "الرئيسية", menu: "القائمة", kitchen: "المطبخ", room: "المكان",
      book: "احجز طاولة", bookShort: "احجز", signin: "تسجيل الدخول", openMenu: "فتح القائمة", closeMenu: "إغلاق القائمة",
      motionOff: "إيقاف الحركة", motionOn: "تشغيل الحركة", home: "Ottavia، العودة للأعلى",
      loading: "نُجهّز الطاولة",
      heroLine: "ستة أطباق معكرونة. تُحضَّر كل صباح.", hint: "مرّر لتدوير اللوح",
      counter: "الطبق {i} من 6", boardAlt: "لوح خشبي من الأعلى عليه ست أوعية معكرونة طازجة",
      menuTitle: "القائمة", menuIntro: "ستة أطباق معكرونة فُردت هذا الصباح. عندما ينفد طبق، يغيب حتى الغد.",
      veg: "نباتي", vat: "الأسعار تشمل ضريبة القيمة المضافة.",
      kitchenTitle: "المطبخ",
      kitchenText: "نفرد العجين باليد كل صباح في السابعة. ما لا يُباع حتى الليل لا يُقدَّم في اليوم التالي. هذه هي القاعدة كلها.",
      kitchenAlt: "يدان مغطاتان بالطحين تفردان عجينة المعكرونة على لوح خشبي",
      roomTitle: "المكان", roomText: "ضوء دافئ، مفارش بيضاء، وجدار من النبيذ. ادخل مباشرة أو احجز مسبقًا.",
      roomAlt: "صالة التراتوريا في المساء، الطاولات جاهزة ولا ضيوف بعد",
      hoursTitle: "ساعات العمل", city: "تل أبيب",
      d1: "الأحد حتى الخميس", d2: "الجمعة", d3: "السبت",
      formTitle: "احجز طاولة", formIntro: "أخبرنا متى ستأتي. نؤكد كل حجز عبر البريد الإلكتروني.",
      fName: "الاسم", fEmail: "البريد الإلكتروني", fDate: "التاريخ", fTime: "الوقت", fParty: "عدد الضيوف", fNote: "ملاحظة", fNoteHint: "حساسية، كرسي أطفال، عيد ميلاد. اختياري.",
      fConsent: "أوافق على أن تستخدم أوتافيا هذه التفاصيل لمعالجة حجزي فقط، كما توضح {privacy}.", privacyLink: "سياسة الخصوصية",
      fSend: "اطلب طاولة", fSending: "جارٍ الإرسال",
      okTitle: "نراك قريبًا، {name}.", okText: "وصلنا طلبك لـ {n} يوم {date} الساعة {time}. سيصل التأكيد إلى {email}.",
      okAgain: "احجز طاولة أخرى",
      fErr: "تعذّر إرسال طلبك الآن. حاول مرة أخرى بعد بضع دقائق.",
      people: "{n} ضيوف", person: "ضيف واحد",
      footHours: "الساعات", footLegal: "مطعم خيالي. الأسعار تشمل ضريبة القيمة المضافة.", demo: "موقع تجريبي من Lumou",
      a11y: "بيان إمكانية الوصول", privacy: "الخصوصية", back: "العودة إلى أوتافيا",
    },
  };
  const LANGS = ["he", "en", "ru", "ar"];
  function pick() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("siteLang"); if (LANGS.includes(s)) return s; } catch (e) {}
    for (const l of navigator.languages || [navigator.language || "en"]) {
      const k = String(l).slice(0, 2).toLowerCase();
      if (k === "iw") return "he";
      if (LANGS.includes(k)) return k;
    }
    return "en";
  }
  const I18N = {
    T, LANGS, lang: pick(),
    t(k, vars) {
      let s = (T[I18N.lang] && T[I18N.lang][k]) ?? T.en[k] ?? "";
      if (vars) s = s.replace(/\{(\w+)\}/g, (m, v) => (v in vars ? vars[v] : m));
      return s;
    },
    rtl(l) { return (l || I18N.lang) === "he" || (l || I18N.lang) === "ar"; },
    setHtml() {
      const h = document.documentElement;
      h.lang = I18N.lang; h.dir = I18N.rtl() ? "rtl" : "ltr";
    },
    apply(root) {
      (root || document).querySelectorAll("[data-t]").forEach((el) => { el.textContent = I18N.t(el.dataset.t); });
      (root || document).querySelectorAll("[data-ta]").forEach((el) => {
        el.dataset.ta.split(";").forEach((pair) => { const [a, k] = pair.split(":"); if (a && k) el.setAttribute(a.trim(), I18N.t(k.trim())); });
      });
    },
    set(l) {
      if (!LANGS.includes(l)) return;
      I18N.lang = l;
      try { localStorage.setItem("siteLang", l); } catch (e) {}
      const u = new URL(location.href); u.searchParams.delete("lang");
      history.replaceState(null, "", u);
      I18N.setHtml(); I18N.apply();
      document.dispatchEvent(new CustomEvent("langchange"));
    },
    price(n) {
      const v = Number(n).toLocaleString("en-US");
      return I18N.rtl() ? v + " ₪" : "₪" + v;
    },
  };
  window.I18N = I18N;
  I18N.setHtml();
})();
