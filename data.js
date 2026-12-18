// "LumOU DB" (Supabase). The anon key is public by design; RLS lets the public read
// available dishes and insert reservations only. Everything else is admin-only.
window.DB = {
  url: "https://hjlxuihsfsmnypzvrpwr.supabase.co",
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqbHh1aWhzZnNtbnlwenZycHdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTUwMjMsImV4cCI6MjExMTg5MTAyM30.Y1mDdNGX3MtqXDED7kO2zLrP9juIHU2zxB2YaG1a4V4",
  schema: "ottavia",
};

// The board: r1 measured with tools/measure.py. The wooden disc is not exactly at the
// image centre, so rotation and the clip use the measured centre.
window.BOARD = {
  cx: 0.50019, cy: 0.49314, r: 0.4799, clip: 0.4755,
  // bowl angles, clockwise from 12 o'clock, measured from the disc centre (fitted rim circles)
  angle: { pomodoro: 332.3, pesto: 24.9, cacio: 84.2, beet: 147.4, pumpkin: 212.0, carbonara: 273.3 },
};

// Fallback menu (same columns as ottavia.dishes). Colours are sampled from the top-left
// 200x200 px of each d-image (tools/media.py), so the film and the menu rows match.
window.DISHES = [
  { slug: "pomodoro", allergens: ["gluten", "egg"], sort: 1, img: "d1", italian: "Spaghetti al pomodoro", word: "POMODORO", price: 58, color: "#EC5230", ink: "dark", vegetarian: true, available: true,
    name: { en: "Spaghetti al pomodoro", he: "ספגטי פומודורו", ru: "Спагетти с томатами", ar: "سباغيتي بالطماطم" },
    line: { en: "Tomatoes, basil, patience.", he: "עגבניות, בזיליקום, סבלנות.", ru: "Томаты, базилик, терпение.", ar: "طماطم، ريحان، وصبر." },
    ingredients: { en: "San Marzano tomatoes, garlic, olive oil, fresh basil", he: "עגבניות סן מרצאנו, שום, שמן זית, בזיליקום טרי", ru: "Томаты сан-марцано, чеснок, оливковое масло, свежий базилик", ar: "طماطم سان مارزانو، ثوم، زيت زيتون، ريحان طازج" } },
  { slug: "pesto", allergens: ["gluten", "milk", "nuts"], sort: 2, img: "d2", italian: "Trofie al pesto", word: "PESTO", price: 64, color: "#444C22", ink: "light", vegetarian: true, available: true,
    name: { en: "Trofie al pesto", he: "טרופיה פסטו", ru: "Трофье с песто", ar: "تروفيه بالبيستو" },
    line: { en: "Basil pounded by hand, never blended.", he: "בזיליקום כתוש ביד, אף פעם לא בבלנדר.", ru: "Базилик, растёртый вручную, а не в блендере.", ar: "ريحان مدقوق باليد، لا في الخلاط." },
    ingredients: { en: "Basil, pine nuts, parmesan, pecorino, garlic, olive oil", he: "בזיליקום, צנוברים, פרמזן, פקורינו, שום, שמן זית", ru: "Базилик, кедровые орехи, пармезан, пекорино, чеснок, оливковое масло", ar: "ريحان، صنوبر، بارميزان، بيكورينو، ثوم، زيت زيتون" } },
  { slug: "cacio", allergens: ["gluten", "egg", "milk"], sort: 3, img: "d4", italian: "Tonnarelli cacio e pepe", word: "CACIO E PEPE", price: 62, color: "#E9D6BD", ink: "dark", vegetarian: true, available: true,
    name: { en: "Tonnarelli cacio e pepe", he: "טונרלי קאצ'ו א פפה", ru: "Тоннарелли качо э пепе", ar: "تونّاريلّي كاتشو إي بيبي" },
    line: { en: "Three ingredients. Nowhere to hide.", he: "שלושה מרכיבים. אין איפה להתחבא.", ru: "Три ингредиента. Спрятаться негде.", ar: "ثلاثة مكونات. لا مكان للاختباء." },
    ingredients: { en: "Fresh tonnarelli, pecorino romano, black pepper", he: "טונרלי טרי, פקורינו רומנו, פלפל שחור", ru: "Свежие тоннарелли, пекорино романо, чёрный перец", ar: "تونّاريلّي طازجة، بيكورينو رومانو، فلفل أسود" } },
  { slug: "beet", allergens: ["gluten", "egg", "milk"], sort: 4, img: "d6", italian: "Ravioli di barbabietola", word: "BARBABIETOLA", price: 72, color: "#98283B", ink: "light", vegetarian: true, available: true,
    name: { en: "Beetroot ravioli", he: "רביולי סלק", ru: "Свекольные равиоли", ar: "رافيولي الشمندر" },
    line: { en: "Beetroot dough, ricotta inside, poppy on top.", he: "בצק סלק, ריקוטה בפנים, פרג מלמעלה.", ru: "Свекольное тесто, рикотта внутри, мак сверху.", ar: "عجينة شمندر، ريكوتا في الداخل، وخشخاش فوقها." },
    ingredients: { en: "Beetroot pasta, ricotta, butter, poppy seeds, parmesan", he: "בצק סלק, ריקוטה, חמאה, פרג, פרמזן", ru: "Свекольное тесто, рикотта, сливочное масло, мак, пармезан", ar: "عجينة الشمندر، ريكوتا، زبدة، بذور الخشخاش، بارميزان" } },
  { slug: "pumpkin", allergens: ["gluten", "egg", "milk", "nuts"], sort: 5, img: "d5", italian: "Ravioli di zucca", word: "ZUCCA", price: 68, color: "#F0852B", ink: "dark", vegetarian: true, available: true,
    name: { en: "Pumpkin ravioli", he: "רביולי דלעת", ru: "Равиоли с тыквой", ar: "رافيولي اليقطين" },
    line: { en: "Roasted pumpkin, brown butter, crisp sage.", he: "דלעת צלויה, חמאה שחומה, מרווה פריכה.", ru: "Печёная тыква, ореховое масло, хрустящий шалфей.", ar: "يقطين محمّص، زبدة بنية، ومريمية مقرمشة." },
    ingredients: { en: "Roasted pumpkin, amaretti, brown butter, sage, parmesan", he: "דלעת צלויה, אמרטי, חמאה שחומה, מרווה, פרמזן", ru: "Печёная тыква, амаретти, ореховое масло, шалфей, пармезан", ar: "يقطين محمّص، أماريتي، زبدة بنية، مريمية، بارميزان" } },
  { slug: "carbonara", allergens: ["gluten", "egg", "milk"], sort: 6, img: "d3", italian: "Rigatoni alla carbonara", word: "CARBONARA", price: 66, color: "#E09D2E", ink: "dark", vegetarian: false, available: true,
    name: { en: "Rigatoni carbonara", he: "ריגטוני קרבונרה", ru: "Ригатони карбонара", ar: "ريغاتوني كاربونارا" },
    line: { en: "Yolk, guanciale, pecorino. Never cream.", he: "חלמון, גואנצ'לה, פקורינו. אף פעם לא שמנת.", ru: "Желток, гуанчале, пекорино. Никаких сливок.", ar: "صفار، غوانشالي، بيكورينو. بلا كريمة أبدًا." },
    ingredients: { en: "Rigatoni, egg yolk, guanciale, pecorino romano, black pepper", he: "ריגטוני, חלמון, גואנצ'לה, פקורינו רומנו, פלפל שחור", ru: "Ригатони, желток, гуанчале, пекорино романо, чёрный перец", ar: "ريغاتوني، صفار البيض، غوانشالي، بيكورينو رومانو، فلفل أسود" } },
];
