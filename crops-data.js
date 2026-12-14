const allCropsData = [
    // ЗЕЛЕНЧУЦИ
    { name: "домати", label: "Домати", icon: "🍅", category: "Зеленчуци" },
    { name: "краставици", label: "Краставици", icon: "🥒", category: "Зеленчуци" },
    { name: "пипер", label: "Пипер", icon: "🌶️", category: "Зеленчуци" },
    { name: "патладжан", label: "Патладжан", icon: "🍆", category: "Зеленчуци" },
    { name: "тиквички", label: "Тиквички", icon: "🥒", category: "Зеленчуци" },
    { name: "тиква", label: "Тиква", icon: "🎃", category: "Зеленчуци" },
    { name: "картофи", label: "Картофи", icon: "🥔", category: "Зеленчуци" },
    { name: "моркови", label: "Моркови", icon: "🥕", category: "Зеленчуци" },
    { name: "цвекло", label: "Цвекло", icon: "🫜", category: "Зеленчуци" },
    { name: "репички", label: "Репички", icon: "🫜", category: "Зеленчуци" },
    { name: "лук", label: "Лук", icon: "🧅", category: "Зеленчуци" },
    { name: "чесън", label: "Чесън", icon: "🧄", category: "Зеленчуци" },
    { name: "праз", label: "Праз", icon: "🥬", category: "Зеленчуци" },
    { name: "зеле", label: "Зеле", icon: "🥬", category: "Зеленчуци" },
    { name: "карфиол", label: "Карфиол", icon: "🥦", category: "Зеленчуци" },
    { name: "броколи", label: "Броколи", icon: "🥦", category: "Зеленчуци" },
    { name: "брюкселско зеле", label: "Брюкселско зеле", icon: "🥬", category: "Зеленчуци" },
    { name: "спанак", label: "Спанак", icon: "🥬", category: "Зеленчуци" },
    { name: "маруля", label: "Маруля", icon: "🥬", category: "Зеленчуци" },
    { name: "рукола", label: "Рукола", icon: "🥬", category: "Зеленчуци" },
    { name: "целина", label: "Целина", icon: "🥬", category: "Зеленчуци" },
    { name: "аспержи", label: "Аспержи", icon: "🌱", category: "Зеленчуци" },
    { name: "артишок", label: "Артишок", icon: "🌱", category: "Зеленчуци" },
    { name: "сладка царевица", label: "Сладка царевица", icon: "🌽", category: "Зеленчуци" },
    { name: "грах", label: "Грах", icon: "🫛", category: "Зеленчуци" },
    { name: "боб", label: "Боб", icon: "🫘", category: "Зеленчуци" },
    { name: "леща", label: "Леща", icon: "🫘", category: "Зеленчуци" },
    { name: "нахут", label: "Нахут", icon: "🫘", category: "Зеленчуци" },
    { name: "соя", label: "Соя", icon: "🫘", category: "Зеленчуци" },
    { name: "печурки", label: "Печурки", icon: "🍄", category: "Зеленчуци" },
    { name: "кладница", label: "Кладница", icon: "🍄", category: "Зеленчуци" },
    { name: "късни домати", label: "Късни домати", icon: "🍅", category: "Зеленчуци" },
    { name: "чери домати", label: "Чери домати", icon: "🍅", category: "Зеленчуци" },
    { name: "домати за консервиране", label: "Домати за консервиране", icon: "🍅", category: "Зеленчуци" },
    { name: "късно зеле", label: "Късно зеле", icon: "🥬", category: "Зеленчуци" },
    { name: "червено зеле", label: "Червено зеле", icon: "🥬", category: "Зеленчуци" },
    { name: "савойско зеле", label: "Савойско зеле", icon: "🥬", category: "Зеленчуци" },
    { name: "китайско зеле", label: "Китайско зеле", icon: "🥬", category: "Зеленчуци" },
    { name: "кейл", label: "Кейл", icon: "🥬", category: "Зеленчуци" },
    { name: "късни репички", label: "Късни репички", icon: "🫜", category: "Зеленчуци" },
    { name: "дайкон", label: "Дайкон", icon: "🫜", category: "Зеленчуци" },
    { name: "ряпа", label: "Ряпа", icon: "🫜", category: "Зеленчуци" },
    { name: "пащърнак", label: "Пащърнак", icon: "🥕", category: "Зеленчуци" },
    { name: "корен магданоз", label: "Корен магданоз", icon: "🥕", category: "Зеленчуци" },
    { name: "корен целина", label: "Корен целина", icon: "🌱", category: "Зеленчуци" },
    { name: "листна целина", label: "Листна целина", icon: "🥬", category: "Зеленчуци" },
    { name: "червен лук", label: "Червен лук", icon: "🧅", category: "Зеленчуци" },
    { name: "зелен лук", label: "Зелен лук", icon: "🧅", category: "Зеленчуци" },
    { name: "шалот", label: "Шалот", icon: "🧅", category: "Зеленчуци" },
    { name: "див лук", label: "Див лук", icon: "🌿", category: "Зеленчуци" },
    { name: "зелен чесън", label: "Зелен чесън", icon: "🧄", category: "Зеленчуци" },
    { name: "корнишони", label: "Корнишони", icon: "🥒", category: "Зеленчуци" },
    { name: "люти чушки", label: "Люти чушки", icon: "🌶️", category: "Зеленчуци" },
    { name: "камби", label: "Камби", icon: "🫑", category: "Зеленчуци" },
    { name: "патисон", label: "Патисон", icon: "🎃", category: "Зеленчуци" },
    { name: "батат", label: "Батат", icon: "🍠", category: "Зеленчуци" },
    { name: "бамя", label: "Бамя", icon: "🌿", category: "Зеленчуци" },
    { name: "бакла", label: "Бакла", icon: "🫛", category: "Зеленчуци" },
    { name: "зелен фасул", label: "Зелен фасул", icon: "🫛", category: "Зеленчуци" },
    { name: "аспержов боб", label: "Аспержов боб", icon: "🫛", category: "Зеленчуци" },
    { name: "резене", label: "Резене", icon: "🌿", category: "Зеленчуци" },
    { name: "ендивия", label: "Ендивия", icon: "🥬", category: "Зеленчуци" },
    { name: "цикория", label: "Цикория", icon: "🥬", category: "Зеленчуци" },
    { name: "манголд", label: "Манголд", icon: "🥬", category: "Зеленчуци" },
    { name: "лапад", label: "Лапад", icon: "🥬", category: "Зеленчуци" },
    { name: "киселец", label: "Киселец", icon: "🥬", category: "Зеленчуци" },
    { name: "късни картофи", label: "Късни картофи", icon: "🥔", category: "Зеленчуци" },
    { name: "късна сладка царевица", label: "Късна сладка царевица", icon: "🌽", category: "Зеленчуци" },
    { name: "ранни картофи", label: "Ранни картофи", icon: "🥔", category: "Зеленчуци" },
    { name: "късни моркови", label: "Късни моркови", icon: "🥕", category: "Зеленчуци" },
    { name: "главеста салата", label: "Главеста салата", icon: "🥬", category: "Зеленчуци" },
    { name: "листна салата", label: "Листна салата", icon: "🥬", category: "Зеленчуци" },
    { name: "салата айсберг", label: "Салата айсберг", icon: "🥬", category: "Зеленчуци" },
    { name: "червена цикория", label: "Червена цикория", icon: "🥬", category: "Зеленчуци" },
    { name: "едамаме", label: "Едамаме (зелена соя)", icon: "🫘", category: "Зеленчуци" },
    { name: "фасул за зърно", label: "Фасул за зърно", icon: "🫘", category: "Зеленчуци" },
    { name: "зимен спанак", label: "Зимен спанак (есенна сеитба)", icon: "🥬", category: "Зеленчуци" },
    { name: "зимна маруля", label: "Зимна маруля (под покритие)", icon: "🥬", category: "Зеленчуци" },
    { name: "полска салата", label: "Полска салата (валериана)", icon: "🥬", category: "Зеленчуци" },
    { name: "пролетен чесън", label: "Чесън (пролетен)", icon: "🧄", category: "Зеленчуци" },
    { name: "есенен лук", label: "Лук (есенен, зимуващ)", icon: "🧅", category: "Зеленчуци" },
    { name: "зимен зелен лук", label: "Зелен лук (зимен)", icon: "🧅", category: "Зеленчуци" },
    { name: "зимна бакла", label: "Зимна бакла (есенна сеитба)", icon: "🫛", category: "Зеленчуци" },
    { name: "зимен праз", label: "Зимен праз", icon: "🥬", category: "Зеленчуци" },
    { name: "зимен кейл", label: "Зимен кейл", icon: "🥬", category: "Зеленчуци" },
    { name: "късен карфиол", label: "Късен карфиол (есенна реколта)", icon: "🥦", category: "Зеленчуци" },
    { name: "късни броколи", label: "Късни броколи (есенна реколта)", icon: "🥦", category: "Зеленчуци" },
    { name: "късни краставици", label: "Късни краставици (за есен)", icon: "🥒", category: "Зеленчуци" },
    { name: "късни тиквички", label: "Късни тиквички (за есен)", icon: "🥒", category: "Зеленчуци" },
    { name: "късен грах", label: "Късен грах (есенен)", icon: "🫛", category: "Зеленчуци" },
    { name: "зимна ряпа", label: "Зимна (черна) ряпа", icon: "🫜", category: "Зеленчуци" },

    // ПЛОДОВЕ
    { name: "ябълка", label: "Ябълка", icon: "🍎", category: "Плодове" },
    { name: "круша", label: "Круша", icon: "🍐", category: "Плодове" },
    { name: "слива", label: "Слива", icon: "🍑", category: "Плодове" },
    { name: "джанка", label: "Джанка", icon: "🍑", category: "Плодове" },
    { name: "кайсия", label: "Кайсия", icon: "🍑", category: "Плодове" },
    { name: "праскова", label: "Праскова", icon: "🍑", category: "Плодове" },
    { name: "нектарина", label: "Нектарина", icon: "🍑", category: "Плодове" },
    { name: "череша", label: "Череша", icon: "🍒", category: "Плодове" },
    { name: "вишна", label: "Вишна", icon: "🍒", category: "Плодове" },
    { name: "дюля", label: "Дюля", icon: "🍐", category: "Плодове" },
    { name: "смокиня", label: "Смокиня", icon: "🌿", category: "Плодове" },
    { name: "нар", label: "Нар", icon: "🍎", category: "Плодове" },
    { name: "диня", label: "Диня", icon: "🍉", category: "Плодове" },
    { name: "пъпеш", label: "Пъпеш", icon: "🍈", category: "Плодове" },
    { name: "ягода", label: "Ягода", icon: "🍓", category: "Плодове" },
    { name: "малина", label: "Малина", icon: "🍓", category: "Плодове" },
    { name: "къпина", label: "Къпина", icon: "🫐", category: "Плодове" },
    { name: "касис", label: "Касис", icon: "🫐", category: "Плодове" },
    { name: "боровинка", label: "Боровинка", icon: "🫐", category: "Плодове" },
    { name: "арония", label: "Арония", icon: "🫐", category: "Плодове" },
    { name: "грозде", label: "Грозде", icon: "🍇", category: "Плодове" },
    { name: "мушмула", label: "Мушмула", icon: "🍐", category: "Плодове" },
    { name: "дренки", label: "Дренки", icon: "🍒", category: "Плодове" },
    { name: "цариградско грозде", label: "Цариградско грозде", icon: "🫐", category: "Плодове" },
    { name: "къпинов хибрид", label: "Къпинов хибрид", icon: "🫐", category: "Плодове" },
    { name: "бъз", label: "Бъз", icon: "🫐", category: "Плодове" },
    { name: "годжи бери", label: "Годжи бери", icon: "🍒", category: "Плодове" },
    { name: "физалис", label: "Физалис", icon: "🍊", category: "Плодове" },
    { name: "актинидия", label: "Актинидия", icon: "🥝", category: "Плодове" },
    { name: "асма", label: "Асма", icon: "🍇", category: "Плодове" },
    { name: "орлови нокти", label: "Орлови нокти", icon: "🫐", category: "Плодове" },
    { name: "шипка", label: "Шипка", icon: "🌹", category: "Плодове" },
    { name: "черница", label: "Черница", icon: "🫐", category: "Плодове" },
    { name: "райска ябълка", label: "Райска ябълка", icon: "🍅", category: "Плодове" },
    { name: "маслина", label: "Маслина", icon: "🫒", category: "Плодове" },
    { name: "френско грозде", label: "Френско грозде", icon: "🫐", category: "Плодове" },

    // ЦИТРУСИ И ЕКЗОТИЧНИ
    { name: "лимон", label: "Лимон", icon: "🍋", category: "Цитруси и екзотични" },
    { name: "портокал", label: "Портокал", icon: "🍊", category: "Цитруси и екзотични" },
    { name: "мандарина", label: "Мандарина", icon: "🍊", category: "Цитруси и екзотични" },
    { name: "грейпфрут", label: "Грейпфрут", icon: "🍊", category: "Цитруси и екзотични" },
    { name: "лайм", label: "Лайм", icon: "🍋", category: "Цитруси и екзотични" },
    { name: "киви", label: "Киви", icon: "🥝", category: "Цитруси и екзотични" },
    { name: "авокадо", label: "Авокадо", icon: "🥑", category: "Цитруси и екзотични" },
    { name: "банан", label: "Банан", icon: "🍌", category: "Цитруси и екзотични" },
    { name: "манго", label: "Манго", icon: "🥭", category: "Цитруси и екзотични" },
    { name: "ананас", label: "Ананас", icon: "🍍", category: "Цитруси и екзотични" },
    { name: "папая", label: "Папая", icon: "🍈", category: "Цитруси и екзотични" },
    { name: "маракуя", label: "Маракуя", icon: "🍈", category: "Цитруси и екзотични" },
    { name: "личи", label: "Личи", icon: "🍒", category: "Цитруси и екзотични" },
    { name: "фейхоа", label: "Фейхоа", icon: "🥝", category: "Цитруси и екзотични" },
    { name: "кумкуат", label: "Кумкуат", icon: "🍊", category: "Цитруси и екзотични" },
    { name: "помело", label: "Помело", icon: "🍊", category: "Цитруси и екзотични" },
    { name: "карамбола", label: "Карамбола", icon: "⭐", category: "Цитруси и екзотични" },
    { name: "драконов плод", label: "Драконов плод", icon: "🍈", category: "Цитруси и екзотични" },
    { name: "тамарило", label: "Тамарило", icon: "🍅", category: "Цитруси и екзотични" },

    // ЗЪРНЕНИ И ТЕХНИЧЕСКИ (Само за Земеделски производител)
    { name: "пшеница", label: "Пшеница", icon: "🌾", category: "Зърнени и технически" },
    { name: "ечемик", label: "Ечемик", icon: "🌾", category: "Зърнени и технически" },
    { name: "ръж", label: "Ръж", icon: "🌾", category: "Зърнени и технически" },
    { name: "овес", label: "Овес", icon: "🌾", category: "Зърнени и технически" },
    { name: "ориз", label: "Ориз", icon: "🌾", category: "Зърнени и технически" },
    { name: "просо", label: "Просо", icon: "🌾", category: "Зърнени и технически" },
    { name: "елда", label: "Елда", icon: "🌾", category: "Зърнени и технически" },
    { name: "слънчоглед", label: "Слънчоглед", icon: "🌻", category: "Зърнени и технически" },
    { name: "рапица", label: "Рапица", icon: "🌼", category: "Зърнени и технически" },
    { name: "царевица", label: "Царевица (полска)", icon: "🌽", category: "Зърнени и технически" },
    { name: "люцерна", label: "Люцерна", icon: "🌿", category: "Зърнени и технически" },
    { name: "фий", label: "Фий", icon: "🌿", category: "Зърнени и технически" },
    { name: "памук", label: "Памук", icon: "☁️", category: "Зърнени и технически" },
    { name: "тютюн", label: "Тютюн", icon: "🍂", category: "Зърнени и технически" },
    { name: "тритикале", label: "Тритикале", icon: "🌾", category: "Зърнени и технически" },
    { name: "сорго", label: "Сорго", icon: "🌾", category: "Зърнени и технически" },
    { name: "сусам", label: "Сусам", icon: "🌱", category: "Зърнени и технически" },
    { name: "лен", label: "Лен", icon: "🌱", category: "Зърнени и технически" },
    { name: "захарно цвекло", label: "Захарно цвекло", icon: "🫜", category: "Зърнени и технически" },
    { name: "фуражна царевица", label: "Фуражна царевица", icon: "🌽", category: "Зърнени и технически" },
    { name: "суданка", label: "Суданка", icon: "🌾", category: "Зърнени и технически" },
    { name: "детелина", label: "Детелина", icon: "🍀", category: "Зърнени и технически" },
    { name: "еспарзета", label: "Еспарзета", icon: "🌿", category: "Зърнени и технически" },
    { name: "пролетна пшеница", label: "Пролетна пшеница", icon: "🌾", category: "Зърнени и технически" },
    { name: "пролетен ечемик", label: "Пролетен ечемик", icon: "🌾", category: "Зърнени и технически" },
    { name: "пролетна рапица", label: "Пролетна рапица", icon: "🌼", category: "Зърнени и технически" },

    // ЯДКИ
    { name: "орех", label: "Орех", icon: "🌰", category: "Ядки" },
    { name: "лешник", label: "Лешник", icon: "🌰", category: "Ядки" },
    { name: "бадем", label: "Бадем", icon: "🌰", category: "Ядки" },
    { name: "кестен", label: "Кестен", icon: "🌰", category: "Ядки" },
    { name: "фъстък", label: "Фъстък", icon: "🥜", category: "Ядки" },
    { name: "шамфъстък", label: "Шамфъстък", icon: "🥜", category: "Ядки" },
    { name: "пекан", label: "Пекан", icon: "🌰", category: "Ядки" },
    { name: "макадамия", label: "Макадамия", icon: "🌰", category: "Ядки" },
    { name: "кашу", label: "Кашу", icon: "🥜", category: "Ядки" },
    { name: "кедрови ядки", label: "Кедрови ядки", icon: "🌲", category: "Ядки" },
    { name: "бразилски орех", label: "Бразилски орех", icon: "🌰", category: "Ядки" },

    // БИЛКИ И ПОДПРАВКИ
    { name: "босилек", label: "Босилек", icon: "🌿", category: "Билки и подправки" },
    { name: "мента", label: "Мента", icon: "🌿", category: "Билки и подправки" },
    { name: "риган", label: "Риган", icon: "🌿", category: "Билки и подправки" },
    { name: "мащерка", label: "Мащерка", icon: "🌿", category: "Билки и подправки" },
    { name: "розмарин", label: "Розмарин", icon: "🌿", category: "Билки и подправки" },
    { name: "салвия", label: "Салвия", icon: "🌿", category: "Билки и подправки" },
    { name: "лавандула", label: "Лавандула", icon: "🪻", category: "Билки и подправки" },
    { name: "кориандър", label: "Кориандър", icon: "🌿", category: "Билки и подправки" },
    { name: "магданоз", label: "Магданоз", icon: "🌿", category: "Билки и подправки" },
    { name: "копър", label: "Копър", icon: "🌿", category: "Билки и подправки" },
    { name: "лимонена мелиса", label: "Лимонена мелиса", icon: "🌿", category: "Билки и подправки" },
    { name: "маточина", label: "Маточина", icon: "🌿", category: "Билки и подправки" },
    { name: "живовлек", label: "Живовлек", icon: "🌿", category: "Билки и подправки" },
    { name: "чубрица", label: "Чубрица", icon: "🌿", category: "Билки и подправки" },
    { name: "естрагон", label: "Естрагон", icon: "🌿", category: "Билки и подправки" },
    { name: "дафинов лист", label: "Дафинов лист", icon: "🍃", category: "Билки и подправки" },
    { name: "лайка", label: "Лайка", icon: "🌼", category: "Билки и подправки" },
    { name: "анасон", label: "Анасон", icon: "🌿", category: "Билки и подправки" },
    { name: "кимион", label: "Кимион", icon: "🌿", category: "Билки и подправки" },
    { name: "черен кимион", label: "Черен кимион", icon: "🌿", category: "Билки и подправки" },
    { name: "куркума", label: "Куркума", icon: "🫚", category: "Билки и подправки" },
    { name: "джинджифил", label: "Джинджифил", icon: "🫚", category: "Билки и подправки" },
    { name: "хрян", label: "Хрян", icon: "🌿", category: "Билки и подправки" },
    { name: "бял равнец", label: "Бял равнец", icon: "🌼", category: "Билки и подправки" },
    { name: "сминдух", label: "Сминдух", icon: "🌿", category: "Билки и подправки" },
    { name: "луков див лук", label: "Луков див лук", icon: "🌿", category: "Билки и подправки" },

    // ЦВЕТЯ
    { name: "роза", label: "Роза", icon: "🌹", category: "Цветя" },
    { name: "лале", label: "Лале", icon: "🌷", category: "Цветя" },
    { name: "маргаритка", label: "Маргаритка", icon: "🌼", category: "Цветя" },
    { name: "слънчоглед декоративен", label: "Слънчоглед (декоративен)", icon: "🌻", category: "Цветя" },
    { name: "лавандула декоративна", label: "Лавандула (декоративна)", icon: "🪻", category: "Цветя" },
    { name: "хибискус", label: "Хибискус", icon: "🌺", category: "Цветя" },
    { name: "лотус", label: "Лотус", icon: "🪷", category: "Цветя" },
    { name: "камелия", label: "Камелия", icon: "🌸", category: "Цветя" },
    { name: "орхидея", label: "Орхидея", icon: "🌸", category: "Цветя" },
    { name: "лилиум", label: "Лилиум", icon: "🌸", category: "Цветя" },
    { name: "ирис", label: "Ирис", icon: "🪻", category: "Цветя" },
    { name: "минзухар", label: "Минзухар", icon: "🌸", category: "Цветя" },
    { name: "карамфил", label: "Карамфил", icon: "🌸", category: "Цветя" },
    { name: "незабравка", label: "Незабравка", icon: "🌸", category: "Цветя" },
    { name: "теменужка", label: "Теменужка", icon: "🪻", category: "Цветя" },
    { name: "циклама", label: "Циклама", icon: "🌸", category: "Цветя" },
    { name: "анемония", label: "Анемония", icon: "🌸", category: "Цветя" },
    { name: "астра", label: "Астра", icon: "🌼", category: "Цветя" },
    { name: "хризантема", label: "Хризантема", icon: "🌼", category: "Цветя" },
    { name: "далия", label: "Далия", icon: "🌺", category: "Цветя" },
    { name: "георгина", label: "Георгина", icon: "🌺", category: "Цветя" },
    { name: "гербер", label: "Гербер", icon: "🌼", category: "Цветя" },
    { name: "калина", label: "Калина", icon: "🌸", category: "Цветя" },
    { name: "магнолия", label: "Магнолия", icon: "🌸", category: "Цветя" },
    { name: "жасмин", label: "Жасмин", icon: "🌸", category: "Цветя" },
    { name: "люляк", label: "Люляк", icon: "🪻", category: "Цветя" },
    { name: "форзиция", label: "Форзиция", icon: "🌼", category: "Цветя" },
    { name: "хортензия", label: "Хортензия", icon: "🌸", category: "Цветя" },
    { name: "божур", label: "Божур", icon: "🌸", category: "Цветя" },
    { name: "нарцис", label: "Нарцис", icon: "🌼", category: "Цветя" },
    { name: "зюмбюл", label: "Зюмбюл", icon: "🪻", category: "Цветя" },
    { name: "кокиче", label: "Кокиче", icon: "🌸", category: "Цветя" },
    { name: "момина сълза", label: "Момина сълза", icon: "🤍", category: "Цветя" },
    { name: "гладиола", label: "Гладиола", icon: "🌺", category: "Цветя" },
    { name: "канна", label: "Канна", icon: "🌺", category: "Цветя" },
    { name: "бегония", label: "Бегония", icon: "🌸", category: "Цветя" },
    { name: "петуния", label: "Петуния", icon: "🌸", category: "Цветя" },
    { name: "тагетес", label: "Тагетес", icon: "🌼", category: "Цветя" },
    { name: "невен", label: "Невен", icon: "🌼", category: "Цветя" },
    { name: "салвия декоративна", label: "Салвия (декоративна)", icon: "🌺", category: "Цветя" },
    { name: "вербена", label: "Вербена", icon: "🪻", category: "Цветя" },
    { name: "алисум", label: "Алисум", icon: "🤍", category: "Цветя" },
    { name: "лобелия", label: "Лобелия", icon: "🪻", category: "Цветя" },
    { name: "кампанула", label: "Кампанула", icon: "🔔", category: "Цветя" },
    { name: "делфиниум", label: "Делфиниум", icon: "🪻", category: "Цветя" },
    { name: "аквилегия", label: "Аквилегия", icon: "🌸", category: "Цветя" },
    { name: "дицентра", label: "Дицентра", icon: "🌸", category: "Цветя" },
    { name: "брунерра", label: "Брунерра", icon: "🌸", category: "Цветя" },
    { name: "хоста", label: "Хоста", icon: "🌿", category: "Цветя" },
    { name: "астилба", label: "Астилба", icon: "🌸", category: "Цветя" },
    { name: "ехинацея", label: "Ехинацея", icon: "🌺", category: "Цветя" },
    { name: "рудбекия", label: "Рудбекия", icon: "🌼", category: "Цветя" },
    { name: "зиния", label: "Зиния", icon: "🌺", category: "Цветя" },
    { name: "космос", label: "Космос", icon: "🌸", category: "Цветя" },
    { name: "салпиглосис", label: "Салпиглосис", icon: "🌺", category: "Цветя" },
    { name: "флокс", label: "Флокс", icon: "🌸", category: "Цветя" },
    { name: "азалия", label: "Азалия", icon: "🌸", category: "Цветя" },
    { name: "рододендрон", label: "Рододендрон", icon: "🌸", category: "Цветя" },
    { name: "верес", label: "Верес", icon: "🪻", category: "Цветя" },
    { name: "ерика", label: "Ерика", icon: "🪻", category: "Цветя" },
    { name: "будлея", label: "Будлея", icon: "🪻", category: "Цветя" },
    { name: "клематис", label: "Клематис", icon: "🌸", category: "Цветя" },
    { name: "катерачна роза", label: "Катерачна роза", icon: "🌹", category: "Цветя" },
    { name: "иберис", label: "Иберис", icon: "🤍", category: "Цветя" },
    { name: "армерия", label: "Армерия", icon: "🌸", category: "Цветя" },
    { name: "гайлардия", label: "Гайлардия", icon: "🌼", category: "Цветя" },
    { name: "лиатрис", label: "Лиатрис", icon: "🪻", category: "Цветя" },
    { name: "мак", label: "Мак", icon: "🌺", category: "Цветя" },
    { name: "лале папагал", label: "Лале папагал", icon: "🌷", category: "Цветя" },
    { name: "ранункулус", label: "Ранункулус", icon: "🌸", category: "Цветя" },
    { name: "фрезия", label: "Фрезия", icon: "🌼", category: "Цветя" },
    { name: "гипсофила", label: "Гипсофила", icon: "🤍", category: "Цветя" },
    { name: "кала", label: "Кала", icon: "🌷", category: "Цветя" },
    { name: "амарилис", label: "Амарилис", icon: "🌺", category: "Цветя" },
    { name: "глициния", label: "Глициния", icon: "🪻", category: "Цветя" },
    { name: "пасифлора", label: "Пасифлора", icon: "🌸", category: "Цветя" },
    { name: "декоративен грах", label: "Декоративен грах", icon: "🫛", category: "Цветя" },
    { name: "ипомея", label: "Ипомея", icon: "🌸", category: "Цветя" },
    { name: "газания", label: "Газания", icon: "🌼", category: "Цветя" },
    { name: "остеоспермум", label: "Остеоспермум", icon: "🌼", category: "Цветя" },
    { name: "кокиче пролетно", label: "Кокиче (пролетно)", icon: "🤍", category: "Цветя" },
    { name: "крокус", label: "Крокус", icon: "🌷", category: "Цветя" },
    { name: "фуксия", label: "Фуксия", icon: "🌺", category: "Цветя" },
    { name: "портулак", label: "Портулак", icon: "🌸", category: "Цветя" },
    { name: "делосперма", label: "Делосперма", icon: "🌸", category: "Цветя" },
    { name: "цинерария", label: "Цинерария", icon: "🌼", category: "Цветя" }
];

const cropGrowingGuidance = {
    byCategory: {
        "Зеленчуци": { plantingPeriod: "Февруари–май или август–октомври (според вида)", harvestDays: 90 },
        "Плодове": { plantingPeriod: "Есен или ранна пролет", harvestDays: 180 },
        "Цитруси и екзотични": { plantingPeriod: "Пролет, след преминаване на сланите", harvestDays: 180 },
        "Зърнени и технически": { plantingPeriod: "Есен или ранна пролет (според вида)", harvestDays: 240 },
        "Ядки": { plantingPeriod: "Есен или ранна пролет", harvestDays: 365 },
        "Билки и подправки": { plantingPeriod: "Март–май или ранна есен", harvestDays: 75 },
        "Цветя": { plantingPeriod: "Пролет или есен (според вида)", harvestDays: 90 }
    },
    byName: {
        "домати": { plantingPeriod: "Март–април (разсад); май навън", harvestDays: 100 },
        "късни домати": { plantingPeriod: "Март–април (разсад); май навън", harvestDays: 120 },
        "чери домати": { plantingPeriod: "Март–април (разсад); май навън", harvestDays: 90 },
        "домати за консервиране": { plantingPeriod: "Март–април (разсад); май навън", harvestDays: 100 },
        "краставици": { plantingPeriod: "Април–юни", harvestDays: 65 },
        "корнишони": { plantingPeriod: "Април–юни", harvestDays: 60 },
        "пипер": { plantingPeriod: "Февруари–март (разсад); май навън", harvestDays: 110 },
        "люти чушки": { plantingPeriod: "Февруари–март (разсад); май навън", harvestDays: 110 },
        "камби": { plantingPeriod: "Февруари–март (разсад); май навън", harvestDays: 110 },
        "патладжан": { plantingPeriod: "Февруари–март (разсад); май навън", harvestDays: 110 },
        "тиквички": { plantingPeriod: "Април–юни", harvestDays: 55 },
        "патисон": { plantingPeriod: "Април–юни", harvestDays: 60 },
        "тиква": { plantingPeriod: "Април–май", harvestDays: 120 },
        "картофи": { plantingPeriod: "Март–април", harvestDays: 100 },
        "късни картофи": { plantingPeriod: "Юни–юли", harvestDays: 100 },
        "ранни картофи": { plantingPeriod: "Февруари–март (при подходящи почвени условия)", harvestDays: 80 },
        "моркови": { plantingPeriod: "Февруари–април", harvestDays: 80 },
        "късни моркови": { plantingPeriod: "Юли–август", harvestDays: 110 },
        "корен магданоз": { plantingPeriod: "Март–април", harvestDays: 100 },
        "корен целина": { plantingPeriod: "Февруари–март (разсад); май навън", harvestDays: 150 },
        "листна целина": { plantingPeriod: "Март–април (разсад); май навън", harvestDays: 80 },
        "дайкон": { plantingPeriod: "Юли–август", harvestDays: 70 },
        "ряпа": { plantingPeriod: "Март–май или юли–август", harvestDays: 60 },
        "пащърнак": { plantingPeriod: "Февруари–април", harvestDays: 120 },
        "цвекло": { plantingPeriod: "Март–май или август", harvestDays: 70 },
        "репички": { plantingPeriod: "Март–май или август–октомври", harvestDays: 30 },
        "късни репички": { plantingPeriod: "Август–октомври", harvestDays: 40 },
        "лук": { plantingPeriod: "Февруари–април (арпаджик или семена)", harvestDays: 150 },
        "червен лук": { plantingPeriod: "Февруари–април (арпаджик или семена)", harvestDays: 150 },
        "зелен лук": { plantingPeriod: "Февруари–октомври", harvestDays: 60 },
        "шалот": { plantingPeriod: "Февруари–март (пролетно) или октомври–ноември (есенно, реколта юни)", harvestDays: 120 },
        "чесън": { plantingPeriod: "Октомври–ноември (зимен, реколта юни–юли)", harvestDays: 240 },
        "зелен чесън": { plantingPeriod: "Октомври–март", harvestDays: 90 },
        "праз": { plantingPeriod: "Март–април (разсад)", harvestDays: 150 },
        "зеле": { plantingPeriod: "Март–май (според сорта)", harvestDays: 100 },
        "късно зеле": { plantingPeriod: "Май–юни (разсад); юни–юли на постоянно място", harvestDays: 150 },
        "червено зеле": { plantingPeriod: "Март–май или юни (според сорта)", harvestDays: 120 },
        "савойско зеле": { plantingPeriod: "Март–юни (според сорта)", harvestDays: 120 },
        "китайско зеле": { plantingPeriod: "Март–май или юли–август", harvestDays: 70 },
        "кейл": { plantingPeriod: "Март–юни или юли–август", harvestDays: 70 },
        "карфиол": { plantingPeriod: "Март–юни (според сорта)", harvestDays: 90 },
        "броколи": { plantingPeriod: "Март–юни или август", harvestDays: 80 },
        "брюкселско зеле": { plantingPeriod: "Март–май (разсад)", harvestDays: 150 },
        "спанак": { plantingPeriod: "Февруари–април или август–октомври", harvestDays: 45 },
        "маруля": { plantingPeriod: "Февруари–април или август–октомври", harvestDays: 55 },
        "главеста салата": { plantingPeriod: "Февруари–април или август–септември", harvestDays: 65 },
        "листна салата": { plantingPeriod: "Февруари–април или август–октомври", harvestDays: 45 },
        "салата айсберг": { plantingPeriod: "Март–април или август–септември (разсад)", harvestDays: 75 },
        "ендивия": { plantingPeriod: "Март–май или юли–август", harvestDays: 80 },
        "цикория": { plantingPeriod: "Март–май или юли–август", harvestDays: 90 },
        "червена цикория": { plantingPeriod: "Юли–август", harvestDays: 90 },
        "манголд": { plantingPeriod: "Март–юли", harvestDays: 60 },
        "рукола": { plantingPeriod: "Март–май или август–септември", harvestDays: 35 },
        "лапад": { plantingPeriod: "Март–април или септември", harvestDays: 60 },
        "киселец": { plantingPeriod: "Март–април или септември", harvestDays: 60 },
        "сладка царевица": { plantingPeriod: "Април–юни", harvestDays: 85 },
        "късна сладка царевица": { plantingPeriod: "Май–юни", harvestDays: 90 },
        "грах": { plantingPeriod: "Февруари–април", harvestDays: 75 },
        "боб": { plantingPeriod: "Април–юни", harvestDays: 75 },
        "зелен фасул": { plantingPeriod: "Април–юли", harvestDays: 60 },
        "фасул за зърно": { plantingPeriod: "Април–юни", harvestDays: 100 },
        "едамаме": { plantingPeriod: "Май–юни", harvestDays: 90 },
        "бакла": { plantingPeriod: "Февруари–март", harvestDays: 100 },
        "бамя": { plantingPeriod: "Април–юни", harvestDays: 65 },
        "батат": { plantingPeriod: "Май–юни (след преминаване на сланите)", harvestDays: 120 },
        "леща": { plantingPeriod: "Февруари–март", harvestDays: 110 },
        "нахут": { plantingPeriod: "Февруари–март", harvestDays: 110 },
        "соя": { plantingPeriod: "Април–май", harvestDays: 110 },
        "печурки": { plantingPeriod: "Целогодишно на закрито (готов субстрат)", harvestDays: 35 },
        "кладница": { plantingPeriod: "Целогодишно на закрито (готов субстрат)", harvestDays: 35 },
        "аспержи": { plantingPeriod: "Март–април (корони); първа беритба след установяване на растенията", harvestDays: 730 },
        "артишок": { plantingPeriod: "Февруари–март (разсад); май навън", harvestDays: 180 },
        "тритикале": { plantingPeriod: "Октомври–ноември (есенно) или февруари–март (пролетно)", harvestDays: 250 },
        "сорго": { plantingPeriod: "Април–май", harvestDays: 120 },
        "лен": { plantingPeriod: "Март–април", harvestDays: 110 },
        "захарно цвекло": { plantingPeriod: "Март–април", harvestDays: 180 },
        "фуражна царевица": { plantingPeriod: "Април–май", harvestDays: 140 },
        "детелина": { plantingPeriod: "Март–април или август–септември", harvestDays: 90 },
        "диня": { plantingPeriod: "Април–май", harvestDays: 100 },
        "пъпеш": { plantingPeriod: "Април–май", harvestDays: 90 },
        "ягода": { plantingPeriod: "Март–април или август–септември", harvestDays: 120 },
        "малина": { plantingPeriod: "Октомври–ноември или март (плододава следващото лято)", harvestDays: 270 },
        "пшеница": { plantingPeriod: "Октомври–ноември (есенна, зимува; жътва юни–юли)", harvestDays: 250 },
        "ечемик": { plantingPeriod: "Октомври (есенен, зимува; жътва юни)", harvestDays: 230 },
        "ръж": { plantingPeriod: "Септември–октомври", harvestDays: 250 },
        "овес": { plantingPeriod: "Февруари–март", harvestDays: 130 },
        "слънчоглед": { plantingPeriod: "Април–май", harvestDays: 110 },
        "царевица": { plantingPeriod: "Април–май", harvestDays: 130 },
        "босилек": { plantingPeriod: "Април–май (след преминаване на сланите)", harvestDays: 60 },
        "кориандър": { plantingPeriod: "Март–април или август–септември", harvestDays: 55 },
        "мента": { plantingPeriod: "Март–април или септември (чрез разсад или делене)", harvestDays: 90 },
        "чубрица": { plantingPeriod: "Март–април или разсад през май", harvestDays: 75 },
        "естрагон": { plantingPeriod: "Април–май (чрез разсад или делене)", harvestDays: 100 },
        "лайка": { plantingPeriod: "Март–април или септември–октомври", harvestDays: 90 },
        "анасон": { plantingPeriod: "Март–април", harvestDays: 120 },
        "кимион": { plantingPeriod: "Март–април", harvestDays: 120 },
        "сминдух": { plantingPeriod: "Март–април или август–септември", harvestDays: 60 },
        "луков див лук": { plantingPeriod: "Март–април или август–септември", harvestDays: 75 },
        "магданоз": { plantingPeriod: "Март–април или август–септември", harvestDays: 75 },
        "копър": { plantingPeriod: "Март–август", harvestDays: 45 },
        "есенен лук": { plantingPeriod: "Октомври–ноември (зимува в земята; реколта юни–юли)", harvestDays: 240 },
        "пролетен чесън": { plantingPeriod: "Февруари–март, веднага щом почвата се обработва", harvestDays: 150 },
        "зимен спанак": { plantingPeriod: "Септември–октомври (зимува; реколта март–април)", harvestDays: 150 },
        "зимна маруля": { plantingPeriod: "Септември–октомври под покритие (реколта януари–март)", harvestDays: 120 },
        "полска салата": { plantingPeriod: "Август–септември (реколта ноември–март, понася студ)", harvestDays: 75 },
        "зимен зелен лук": { plantingPeriod: "Август–септември (реколта ноември–март)", harvestDays: 90 },
        "зимна бакла": { plantingPeriod: "Октомври–ноември (зимува; реколта май–юни)", harvestDays: 210 },
        "зимен праз": { plantingPeriod: "Юни–юли (разсад); реколта ноември–март", harvestDays: 180 },
        "зимен кейл": { plantingPeriod: "Юли–август (реколта ноември–февруари; сладнее след слана)", harvestDays: 110 },
        "късен карфиол": { plantingPeriod: "Юни–юли (разсад); реколта октомври–ноември", harvestDays: 100 },
        "късни броколи": { plantingPeriod: "Юли–август (разсад); реколта октомври–ноември", harvestDays: 85 },
        "късни краставици": { plantingPeriod: "Юли–август (реколта септември–октомври)", harvestDays: 55 },
        "късни тиквички": { plantingPeriod: "Юли–август (реколта септември–октомври)", harvestDays: 50 },
        "късен грах": { plantingPeriod: "Август–септември (реколта октомври–ноември)", harvestDays: 65 },
        "зимна ряпа": { plantingPeriod: "Юли–август (реколта октомври–ноември; за зимно съхранение)", harvestDays: 90 },
        "целина": { plantingPeriod: "Февруари–март (разсад); май навън", harvestDays: 120 },
        "див лук": { plantingPeriod: "Март–април или август–септември", harvestDays: 75 },
        "аспержов боб": { plantingPeriod: "Май–юли", harvestDays: 70 },
        "резене": { plantingPeriod: "Април–юли (за есенна реколта – юли)", harvestDays: 90 },
        "пролетна пшеница": { plantingPeriod: "Февруари–март", harvestDays: 130 },
        "пролетен ечемик": { plantingPeriod: "Февруари–март", harvestDays: 120 },
        "рапица": { plantingPeriod: "Август–септември (зимна; жътва юли)", harvestDays: 300 },
        "пролетна рапица": { plantingPeriod: "Март–април", harvestDays: 120 },
        "ориз": { plantingPeriod: "Април–май (на заливни площи)", harvestDays: 150 },
        "просо": { plantingPeriod: "Април–май", harvestDays: 100 },
        "елда": { plantingPeriod: "Май–юни", harvestDays: 80 },
        "люцерна": { plantingPeriod: "Март–април или август–септември (първа косидба)", harvestDays: 75 },
        "фий": { plantingPeriod: "Септември–октомври (зимен) или февруари–март", harvestDays: 200 },
        "памук": { plantingPeriod: "Април–май", harvestDays: 170 },
        "тютюн": { plantingPeriod: "Април–май (разсад)", harvestDays: 110 },
        "сусам": { plantingPeriod: "Май (при топла почва)", harvestDays: 110 },
        "суданка": { plantingPeriod: "Май–юни (първа косидба)", harvestDays: 70 },
        "еспарзета": { plantingPeriod: "Март–април или август–септември (първа косидба)", harvestDays: 90 },
        "риган": { plantingPeriod: "Март–април (разсад) или септември", harvestDays: 120 },
        "мащерка": { plantingPeriod: "Март–април (разсад) или септември", harvestDays: 120 },
        "розмарин": { plantingPeriod: "Април–май (разсад; зимува на закрито)", harvestDays: 180 },
        "салвия": { plantingPeriod: "Март–април (разсад) или септември", harvestDays: 120 },
        "лавандула": { plantingPeriod: "Април–май (разсад) или септември; пълен цъфтеж на следващата година", harvestDays: 365 },
        "лимонена мелиса": { plantingPeriod: "Март–април или септември", harvestDays: 90 },
        "маточина": { plantingPeriod: "Март–април или септември", harvestDays: 90 },
        "живовлек": { plantingPeriod: "Март–април или септември", harvestDays: 90 },
        "дафинов лист": { plantingPeriod: "Април–май (в саксия; зимува на закрито)", harvestDays: 1095 },
        "черен кимион": { plantingPeriod: "Март–април", harvestDays: 120 },
        "куркума": { plantingPeriod: "Април–май (коренища; под покритие или в саксия)", harvestDays: 270 },
        "джинджифил": { plantingPeriod: "Април–май (коренища; под покритие или в саксия)", harvestDays: 240 },
        "хрян": { plantingPeriod: "Март–април (коренища); реколта есен", harvestDays: 200 },
        "бял равнец": { plantingPeriod: "Март–април или септември", harvestDays: 120 },
        "ябълка": { plantingPeriod: "Октомври–ноември или март (присадено дръвче)", harvestDays: 1095 },
        "круша": { plantingPeriod: "Октомври–ноември или март (присадено дръвче)", harvestDays: 1460 },
        "слива": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "джанка": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "кайсия": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "праскова": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "нектарина": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "череша": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1460 },
        "вишна": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "дюля": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "смокиня": { plantingPeriod: "Март–април (зимна защита през първите години)", harvestDays: 730 },
        "нар": { plantingPeriod: "Март–април (в студените райони – в саксия)", harvestDays: 1095 },
        "къпина": { plantingPeriod: "Октомври–ноември или март", harvestDays: 400 },
        "къпинов хибрид": { plantingPeriod: "Октомври–ноември или март", harvestDays: 400 },
        "касис": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "боровинка": { plantingPeriod: "Март–април (кисела почва pH 4,5–5,5)", harvestDays: 730 },
        "арония": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "грозде": { plantingPeriod: "Октомври–ноември или март (лози)", harvestDays: 1095 },
        "асма": { plantingPeriod: "Октомври–ноември или март (лози)", harvestDays: 1095 },
        "мушмула": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1460 },
        "дренки": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1460 },
        "цариградско грозде": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "френско грозде": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "бъз": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "годжи бери": { plantingPeriod: "Март–април", harvestDays: 730 },
        "физалис": { plantingPeriod: "Март–април (разсад); май навън", harvestDays: 100 },
        "актинидия": { plantingPeriod: "Март–април (мъжко и женско растение)", harvestDays: 1095 },
        "орлови нокти": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "шипка": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "черница": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "райска ябълка": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "маслина": { plantingPeriod: "Април–май (в студените райони – в саксия)", harvestDays: 1460 },
        "лимон": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1095 },
        "портокал": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1460 },
        "мандарина": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1095 },
        "грейпфрут": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1460 },
        "лайм": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1095 },
        "кумкуат": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1095 },
        "помело": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1825 },
        "карамбола": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1095 },
        "фейхоа": { plantingPeriod: "Април–май в саксия; зимува на светло при 5–12°C", harvestDays: 1095 },
        "киви": { plantingPeriod: "Март–април (мъжко и женско растение)", harvestDays: 1095 },
        "авокадо": { plantingPeriod: "Април–май в саксия; зимува на закрито", harvestDays: 1825 },
        "банан": { plantingPeriod: "Април–май в саксия или оранжерия", harvestDays: 540 },
        "манго": { plantingPeriod: "Април–май в саксия; зимува на закрито", harvestDays: 1825 },
        "ананас": { plantingPeriod: "Април–юни в саксия или оранжерия", harvestDays: 730 },
        "папая": { plantingPeriod: "Април–май в оранжерия", harvestDays: 300 },
        "маракуя": { plantingPeriod: "Април–май (в саксия, с подпора)", harvestDays: 365 },
        "личи": { plantingPeriod: "Април–май в саксия; зимува на закрито", harvestDays: 1825 },
        "драконов плод": { plantingPeriod: "Април–май в саксия; зимува на закрито", harvestDays: 540 },
        "тамарило": { plantingPeriod: "Април–май (разсад)", harvestDays: 300 },
        "орех": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1460 },
        "лешник": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "бадем": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "кестен": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1825 },
        "шамфъстък": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1825 },
        "пекан": { plantingPeriod: "Октомври–ноември или март", harvestDays: 2190 },
        "макадамия": { plantingPeriod: "Октомври–ноември или март", harvestDays: 2190 },
        "кашу": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "кедрови ядки": { plantingPeriod: "Октомври–ноември или март", harvestDays: 2555 },
        "бразилски орех": { plantingPeriod: "Октомври–ноември или март", harvestDays: 3650 },
        "фъстък": { plantingPeriod: "Април–май (при почва над 14°C)", harvestDays: 140 },
        "лале": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 160 },
        "лале папагал": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 165 },
        "нарцис": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 150 },
        "зюмбюл": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 150 },
        "крокус": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 130 },
        "минзухар": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 130 },
        "кокиче": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 100 },
        "кокиче пролетно": { plantingPeriod: "Октомври–ноември (цъфти напролет)", harvestDays: 100 },
        "момина сълза": { plantingPeriod: "Октомври–ноември (коренища; цъфти май)", harvestDays: 190 },
        "ранункулус": { plantingPeriod: "Март–април (грудки)", harvestDays: 100 },
        "анемония": { plantingPeriod: "Март–април (грудки)", harvestDays: 90 },
        "лилиум": { plantingPeriod: "Октомври или март–април", harvestDays: 100 },
        "гладиола": { plantingPeriod: "Април–май (на всеки 2 седмици за продължителен цъфтеж)", harvestDays: 90 },
        "канна": { plantingPeriod: "Май (след слани; коренища)", harvestDays: 100 },
        "далия": { plantingPeriod: "Май (след слани; грудки)", harvestDays: 90 },
        "георгина": { plantingPeriod: "Май (след слани; грудки)", harvestDays: 90 },
        "амарилис": { plantingPeriod: "Септември–октомври (в саксия)", harvestDays: 90 },
        "делосперма": { plantingPeriod: "Май (след слани; прави се и на камениста леха)", harvestDays: 80 },
        "фрезия": { plantingPeriod: "Март–април (луковици)", harvestDays: 100 },
        "кала": { plantingPeriod: "Април–май (грудки)", harvestDays: 90 },
        "бегония": { plantingPeriod: "Май (грудки или разсад)", harvestDays: 80 },
        "петуния": { plantingPeriod: "Април–май (разсад)", harvestDays: 75 },
        "тагетес": { plantingPeriod: "Април–май (разсад)", harvestDays: 60 },
        "невен": { plantingPeriod: "Март–май (директна сеитба)", harvestDays: 60 },
        "астра": { plantingPeriod: "Април–май (разсад)", harvestDays: 90 },
        "зиния": { plantingPeriod: "Май (след слани)", harvestDays: 60 },
        "космос": { plantingPeriod: "Април–май", harvestDays: 70 },
        "вербена": { plantingPeriod: "Април–май (разсад)", harvestDays: 70 },
        "алисум": { plantingPeriod: "Март–май", harvestDays: 45 },
        "лобелия": { plantingPeriod: "Април–май (разсад)", harvestDays: 60 },
        "газания": { plantingPeriod: "Май (разсад)", harvestDays: 80 },
        "мак": { plantingPeriod: "Март–април или октомври", harvestDays: 90 },
        "портулак": { plantingPeriod: "Май–юни", harvestDays: 60 },
        "цинерария": { plantingPeriod: "Април–май (разсад)", harvestDays: 90 },
        "остеоспермум": { plantingPeriod: "Април–май (разсад)", harvestDays: 80 },
        "салпиглосис": { plantingPeriod: "Май (разсад)", harvestDays: 90 },
        "ипомея": { plantingPeriod: "Май (след слани)", harvestDays: 70 },
        "декоративен грах": { plantingPeriod: "Март–април", harvestDays: 80 },
        "слънчоглед декоративен": { plantingPeriod: "Април–май", harvestDays: 80 },
        "гербер": { plantingPeriod: "Април–май (разсад)", harvestDays: 120 },
        "фуксия": { plantingPeriod: "Май (разсад; зимува на закрито)", harvestDays: 90 },
        "маргаритка": { plantingPeriod: "Август–септември (цъфти напролет)", harvestDays: 200 },
        "незабравка": { plantingPeriod: "Август–септември (цъфти напролет)", harvestDays: 210 },
        "теменужка": { plantingPeriod: "Септември–октомври (цъфти напролет)", harvestDays: 180 },
        "циклама": { plantingPeriod: "Август–септември (в саксия; цъфти есен–зима)", harvestDays: 90 },
        "карамфил": { plantingPeriod: "Март–април", harvestDays: 120 },
        "хризантема": { plantingPeriod: "Април–май (цъфти есента)", harvestDays: 150 },
        "ирис": { plantingPeriod: "Юли–септември (цъфти май–юни)", harvestDays: 270 },
        "кампанула": { plantingPeriod: "Април–май", harvestDays: 100 },
        "делфиниум": { plantingPeriod: "Април–май", harvestDays: 110 },
        "аквилегия": { plantingPeriod: "Април–май", harvestDays: 120 },
        "дицентра": { plantingPeriod: "Март–април", harvestDays: 100 },
        "брунерра": { plantingPeriod: "Март–април", harvestDays: 120 },
        "хоста": { plantingPeriod: "Март–април (декоративна листна)", harvestDays: 90 },
        "астилба": { plantingPeriod: "Март–април", harvestDays: 120 },
        "ехинацея": { plantingPeriod: "Април–май", harvestDays: 150 },
        "рудбекия": { plantingPeriod: "Април–май", harvestDays: 120 },
        "флокс": { plantingPeriod: "Април–май", harvestDays: 120 },
        "гипсофила": { plantingPeriod: "Април–май", harvestDays: 100 },
        "гайлардия": { plantingPeriod: "Април–май", harvestDays: 90 },
        "лиатрис": { plantingPeriod: "Април–май", harvestDays: 120 },
        "армерия": { plantingPeriod: "Март–април", harvestDays: 100 },
        "иберис": { plantingPeriod: "Март–април", harvestDays: 90 },
        "салвия декоративна": { plantingPeriod: "Април–май (разсад)", harvestDays: 80 },
        "лавандула декоративна": { plantingPeriod: "Април–май (разсад); пълен цъфтеж на следващата година", harvestDays: 365 },
        "роза": { plantingPeriod: "Март–април или октомври–ноември", harvestDays: 90 },
        "катерачна роза": { plantingPeriod: "Март–април или октомври–ноември (цъфти пълноценно на 2-ра година)", harvestDays: 365 },
        "хибискус": { plantingPeriod: "Май (след слани; зимува на закрито)", harvestDays: 120 },
        "лотус": { plantingPeriod: "Май (в езерце, на дълбочина 20–30 см)", harvestDays: 150 },
        "камелия": { plantingPeriod: "Октомври или март–април (кисела почва)", harvestDays: 365 },
        "орхидея": { plantingPeriod: "Целогодишно (в саксия; цъфти 1–2 пъти годишно)", harvestDays: 180 },
        "калина": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "магнолия": { plantingPeriod: "Октомври–ноември или март", harvestDays: 1095 },
        "жасмин": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "люляк": { plantingPeriod: "Октомври–ноември", harvestDays: 730 },
        "форзиция": { plantingPeriod: "Октомври–ноември или март", harvestDays: 730 },
        "хортензия": { plantingPeriod: "Април–май или есен", harvestDays: 365 },
        "божур": { plantingPeriod: "Септември–октомври (цъфти на 2-ра година)", harvestDays: 600 },
        "азалия": { plantingPeriod: "Април–май или септември (кисела почва)", harvestDays: 365 },
        "рододендрон": { plantingPeriod: "Април–май или септември (кисела почва)", harvestDays: 365 },
        "верес": { plantingPeriod: "Август–септември", harvestDays: 365 },
        "ерика": { plantingPeriod: "Август–септември", harvestDays: 365 },
        "будлея": { plantingPeriod: "Април–май (цъфти същото лято)", harvestDays: 150 },
        "клематис": { plantingPeriod: "Март–април или септември", harvestDays: 365 },
        "глициния": { plantingPeriod: "Март–април или октомври", harvestDays: 1460 },
        "пасифлора": { plantingPeriod: "Май (в саксия; зимува на закрито)", harvestDays: 365 }
    }
};
/* =========================================================
   КАЛЕНДАР НА ЗАСАЖДАНЕ — дневна точност
   Ориентир: умерено-континентален климат, Северна България (последна пролетна слана ~15–25 април,
   първа есенна слана ~15–25 октомври). Прозорците са за ДАТАТА, НА КОЯТО РАСТЕНИЕТО ВЛИЗА В ГРАДИНАТА
   (разсад – засаждане на постоянно място; семена/луковици/грудки – сеитба или засаждане).

   Запис:  s  – сезонен вид (Ранно / Основно / Късно / Зимно / Пролетно / Есенно …)
           w  – прозорци "ММ-ДД:ММ-ДД|бележка" (допуска се преход през Нова година: 10-01:03-31)
           h  – дни до първа реколта при посочения начин (разсад за разсадните култури, иначе сеитба)
           hs – дни до реколта, ако се сее от семена (за разсадните култури: + производство на разсад)
           how – упътване: m метод, d дълбочина, sp разстояние, t условия, tip съвет
   ========================================================= */
const _H = (m, d, sp, t, tip) => ({ m, d, sp, t, tip });
const _transplant = (d, sp, t, tip) => _H("Разсад", d, sp, t, tip);
const _sow = (d, sp, t, tip) => _H("Директна сеитба", d, sp, t, tip);

const cropPlantingCalendar = {
    /* ---- Плодови зеленчуци ---- */
    "домати": { s: "Основно", w: ["03-20:04-30|под покритие", "05-01:06-15|навън"], h: 80, hs: 130, how: _transplant("дълбоко – до първите листа", "50×40 см (високи сортове 70×50)", "нощем над 10°C, почва над 12°C", "Подпри с колове и премахвай страничните леторасти.") },
    "късни домати": { s: "Късно", w: ["05-10:06-20|навън"], h: 100, hs: 150, how: _transplant("дълбоко – до първите листа", "60×50 см", "нощем над 10°C", "Узряват септември–октомври; преди първата слана откъсни зелените и ги дозрявай на закрито.") },
    "чери домати": { s: "Основно", w: ["03-20:04-30|под покритие", "05-01:06-20|навън"], h: 70, hs: 120, how: _transplant("дълбоко – до първите листа", "60×45 см", "нощем над 10°C, почва над 12°C", "Бери всеки 2–3 дни – презрелите плодове се пукат.") },
    "домати за консервиране": { s: "Основно", w: ["03-25:04-30|под покритие", "05-01:06-10|навън"], h: 85, hs: 135, how: _transplant("дълбоко – до първите листа", "50×40 см", "нощем над 10°C", "Детерминантни сортове узряват дружно – подходящи за преработка.") },
    "краставици": { s: "Основно", w: ["04-01:05-10|под покритие", "05-01:07-10|навън"], h: 55, how: _H("Директна сеитба или разсад", "2–3 см", "100×30 см (на мрежа 60×25)", "почва над 15°C", "Поливай с хладка вода само на корена; бери редовно – стимулира плододаването.") },
    "корнишони": { s: "Основно", w: ["04-01:05-10|под покритие", "05-01:07-10|навън"], h: 50, how: _H("Директна сеитба или разсад", "2–3 см", "80×20 см", "почва над 15°C", "Бери на 6–8 см дължина, всеки ден-два.") },
    "късни краставици": { s: "Късно", w: ["07-01:08-10|навън"], h: 55, how: _sow("2–3 см", "100×30 см", "почва над 18°C", "Сей директно; бери до първите слани (октомври).") },
    "пипер": { s: "Основно", w: ["04-01:05-05|под покритие", "05-05:06-10|навън"], h: 85, hs: 145, how: _transplant("на нивото от контейнера", "50×30 см", "нощем над 12°C, почва над 15°C", "Не засаждай преди да отмине опасността от слана – студът спира растежа за седмици.") },
    "люти чушки": { s: "Основно", w: ["04-01:05-05|под покритие", "05-05:06-10|навън"], h: 90, hs: 150, how: _transplant("на нивото от контейнера", "45×30 см", "нощем над 12°C", "Носи ръкавици при бране; не засаждай близо до сладкия пипер (кръстосва се).") },
    "камби": { s: "Основно", w: ["04-01:05-05|под покритие", "05-05:06-10|навън"], h: 90, hs: 150, how: _transplant("на нивото от контейнера", "50×35 см", "нощем над 12°C", "Подпри високите сортове; бери при пълно оцветяване.") },
    "патладжан": { s: "Основно", w: ["04-10:05-10|под покритие", "05-10:06-10|навън"], h: 85, hs: 145, how: _transplant("на нивото от контейнера", "60×50 см", "нощем над 14°C, почва над 16°C", "Най-топлолюбивата култура – при хладно време изчакай.") },
    "тиквички": { s: "Основно", w: ["04-25:07-10|навън"], h: 50, how: _sow("3–4 см", "100×80 см", "почва над 12°C", "Сей по 2 семена в гнездо; при поникване остави най-силното.") },
    "късни тиквички": { s: "Късно", w: ["07-10:08-10|навън"], h: 50, how: _sow("3–4 см", "100×80 см", "почва над 18°C", "Реколта септември–октомври; полявай обилно в жегата.") },
    "патисон": { s: "Основно", w: ["05-01:06-30|навън"], h: 55, how: _sow("3–4 см", "100×80 см", "почва над 12°C", "Бери младите плодове (5–8 см).") },
    "тиква": { s: "Основно", w: ["05-01:06-15|навън"], h: 110, how: _sow("3–5 см", "150×100 см", "почва над 14°C", "Остави 2–3 плода на растение за по-едри; изреж връхчетата в края на лятото.") },
    "сладка царевица": { s: "Основно", w: ["04-25:06-30|навън"], h: 80, how: _sow("3–5 см", "70×25 см, на блокове", "почва над 10–12°C", "Сей на блокове, не на един ред (опрашва се от вятъра); на 2–3 срока.") },
    "късна сладка царевица": { s: "Късно", w: ["05-25:07-05|навън"], h: 85, how: _sow("3–5 см", "70×25 см", "почва над 14°C", "Реколта септември; поливай при цъфтеж.") },
    "диня": { s: "Основно", w: ["05-01:06-05|навън"], h: 90, how: _H("Директна сеитба или разсад", "3 см", "200×80 см", "почва над 15°C", "Мулчирай с черно фолио; ограничи поливането при узряване за по-сладки плодове.") },
    "пъпеш": { s: "Основно", w: ["05-01:06-05|навън"], h: 85, how: _H("Директна сеитба или разсад", "3 см", "150×60 см", "почва над 15°C", "Подложи плодовете (плочка, слама), за да не гният.") },
    "бамя": { s: "Основно", w: ["05-10:06-20|навън"], h: 60, how: _sow("2–3 см", "60×30 см", "почва над 18°C", "Бери шушулките на 5–8 см – ставате влакнести бързо.") },
    "батат": { s: "Основно", w: ["05-15:06-15|вейки"], h: 120, how: _H("Вейки (разсад)", "10 см", "100×35 см", "почва над 16°C", "Засаждай на хребети; изкопай преди първата слана.") },
    "физалис": { s: "Основно", w: ["05-05:06-10|навън"], h: 90, how: _transplant("на нивото от контейнера", "60×50 см", "нощем над 10°C", "Плодовете се бера, когато обвивката пожълтее и изсъхне.") },

    /* ---- Бобови ---- */
    "грах": { s: "Ранно", w: ["02-15:04-15|навън"], h: 70, how: _sow("3–5 см", "40×5 см", "почва над 4°C", "Осигури подпора; бери младите шушулки.") },
    "късен грах": { s: "Късно", w: ["08-10:09-05|навън"], h: 65, how: _sow("3–5 см", "40×5 см", "почва под 25°C", "Риск от ранна слана – сей в първата половина на периода.") },
    "бакла": { s: "Ранно", w: ["02-15:03-31|навън"], h: 100, how: _sow("5–6 см", "50×10 см", "почва над 3°C", "Прищипи върховете при цъфтеж – ограничава листните въшки.") },
    "зимна бакла": { s: "Зимно", w: ["10-15:11-20|навън"], h: 210, how: _sow("5–6 см", "50×10 см", "понася до −10°C", "Зимува в земята; реколта края на май–юни.") },
    "боб": { s: "Основно", w: ["05-01:06-20|навън"], h: 100, how: _sow("3–4 см", "50×10 см (нисък) / 70×15 см (виещ се)", "почва над 12°C", "Не се полива по листата; бери на сухо.") },
    "зелен фасул": { s: "Основно", w: ["05-01:07-20|навън"], h: 55, how: _sow("3–4 см", "50×8 см (нисък) / 70×15 см (виещ се)", "почва над 12°C", "Сей на 2–3 срока през 2 седмици; бери често.") },
    "фасул за зърно": { s: "Основно", w: ["05-01:06-20|навън"], h: 100, how: _sow("3–4 см", "50×10 см", "почва над 12°C", "Бери, когато шушулките изжълтеят и изсъхнат.") },
    "едамаме": { s: "Основно", w: ["05-05:06-15|навън"], h: 90, how: _sow("3 см", "40×8 см", "почва над 14°C", "Бери зелените шушулки, когато зърната са добре налети.") },
    "соя": { s: "Основно", w: ["05-01:06-10|навън"], h: 105, how: _sow("3–4 см", "45×5 см", "почва над 12°C", "Инокулирай семената при първо отглеждане на парцела.") },
    "аспержов боб": { s: "Основно", w: ["05-10:07-10|навън"], h: 65, how: _sow("2–3 см", "80×15 см", "почва над 18°C", "Расте високо – осигури висока подпора.") },
    "леща": { s: "Пролетно", w: ["03-01:04-10|навън"], h: 105, how: _sow("3–4 см", "20×5 см", "почва над 5°C", "Не понася преовлажняване.") },
    "нахут": { s: "Пролетно", w: ["03-01:04-15|навън"], h: 105, how: _sow("4–6 см", "40×8 см", "почва над 8°C", "Суховит; добре се понася засушаване.") },

    /* ---- Грудкови, кореноплодни ---- */
    "картофи": { s: "Основно", w: ["03-15:04-30|навън"], h: 100, how: _H("Грудки (предварително кълнени)", "8–10 см", "70×30 см", "почва над 8°C", "Загърляй при височина 15–20 см; не засаждай в прясно наторена с оборски тор почва.") },
    "ранни картофи": { s: "Ранно", w: ["02-20:03-25|навън, с прикриване при слана"], h: 80, how: _H("Грудки (предварително кълнени)", "8 см", "60×30 см", "почва над 7°C", "Покрий с агроплат при слана; реколта юни.") },
    "късни картофи": { s: "Късно", w: ["06-10:07-15|навън"], h: 100, how: _H("Грудки (кълнени)", "10–12 см", "70×30 см", "почва под 28°C", "Мулчирай – почвата е гореща; реколта октомври, за зимно съхранение.") },
    "моркови": { s: "Пролетно", w: ["03-01:04-30|навън"], h: 95, how: _sow("1–1,5 см", "25×4 см след прореждане", "почва над 5°C", "Поддържай почвата влажна до поникване (10–20 дни); прореди при 3–4 см.") },
    "късни моркови": { s: "Късно", w: ["07-01:08-05|навън"], h: 105, how: _sow("1–1,5 см", "25×4 см", "почва под 28°C", "За зимно съхранение; полявай често до поникване, засенчи при жега.") },
    "корен магданоз": { s: "Пролетно", w: ["03-10:04-30|навън"], h: 110, how: _sow("1 см", "30×5 см", "почва над 4°C", "Поникването е бавно (3–4 седмици) – бъди търпелив.") },
    "пащърнак": { s: "Пролетно", w: ["03-01:04-30|навън"], h: 130, how: _sow("1–2 см", "40×8 см", "почва над 5°C", "Сей пресни семена – всхожестта пада бързо; вкусът се подобрява след слана.") },
    "цвекло": { s: "Пролет и лято", w: ["04-01:06-15|навън", "07-10:08-10|за зимно съхранение"], h: 65, how: _sow("2–3 см", "30×8 см", "почва над 7°C", "Всяко „семе“ дава няколко кълнове – прореждай.") },
    "репички": { s: "Пролет и есен", w: ["03-01:05-15|навън", "08-15:10-15|навън"], h: 28, how: _sow("1–1,5 см", "10×3 см", "почва над 4°C", "В жегата цъфтят – сей през хладните периоди.") },
    "късни репички": { s: "Късно", w: ["08-10:10-10|навън"], h: 35, how: _sow("1–1,5 см", "10×4 см", "почва под 25°C", "Есенните са по-едри и сочни.") },
    "дайкон": { s: "Късно", w: ["07-15:08-31|навън"], h: 65, how: _sow("1–2 см", "30×15 см", "почва под 25°C", "Не понася пресаждане – сей на постоянно място.") },
    "ряпа": { s: "Пролет и есен", w: ["03-15:05-10|навън", "07-15:09-05|навън"], h: 55, how: _sow("1–2 см", "25×8 см", "почва над 5°C", "Бери дребна – едрата става влакнеста.") },
    "зимна ряпа": { s: "Зимно", w: ["07-10:08-15|навън"], h: 90, how: _sow("1–2 см", "30×15 см", "почва под 25°C", "Реколта октомври–ноември; съхранява се в изба или в пясък.") },
    "корен целина": { s: "Основно", w: ["05-01:06-10|навън"], h: 140, hs: 200, how: _transplant("не зарасявай възела", "50×40 см", "нощем над 8°C", "Не загърляй; поливай обилно и редовно.") },
    "листна целина": { s: "Основно", w: ["05-01:06-30|навън"], h: 80, hs: 130, how: _transplant("на нивото от контейнера", "30×25 см", "нощем над 8°C", "Бери външните листа последователно.") },
    "целина": { s: "Основно", w: ["05-01:06-10|навън"], h: 100, hs: 150, how: _transplant("на нивото от контейнера", "40×30 см", "нощем над 8°C", "Обилно поливане; по желание избелвай стъблата.") },
    "резене": { s: "Лято–есен", w: ["04-15:07-10|навън"], h: 90, how: _sow("1 см", "30×20 см", "почва над 10°C", "За есенна реколта сей през юли; не понася пресаждане.") },
    "аспержи": { s: "Многогодишно", w: ["03-15:04-20|корони", "10-15:11-15|корони"], h: 730, how: _H("Корони", "15–20 см в бразда", "100×40 см", "почва над 8°C", "Не бери през първите 2 години – растенията се установяват.") },
    "артишок": { s: "Основно", w: ["04-20:05-31|навън"], h: 150, hs: 200, how: _transplant("на нивото от контейнера", "100×80 см", "след преминаване на сланите", "Покрий при зимуване; пълна реколта от 2-ра година.") },

    /* ---- Лукови ---- */
    "лук": { s: "Основно", w: ["03-10:04-25|арпаджик"], h: 130, how: _H("Арпаджик", "3 см (върхът над почвата)", "20×8 см", "почва над 5°C", "Спри поливането 2–3 седмици преди изкопаване (юли–август).") },
    "червен лук": { s: "Основно", w: ["03-10:04-25|арпаджик"], h: 130, how: _H("Арпаджик", "3 см (върхът над почвата)", "20×8 см", "почва над 5°C", "Изсуши на сянка 2 седмици преди съхранение.") },
    "есенен лук": { s: "Зимно", w: ["10-10:11-15|арпаджик"], h: 250, how: _H("Арпаджик", "3 см", "20×8 см", "засаждай така, че да не излиза листо преди зимата", "Покрий с мулч; реколта юни–юли.") },
    "шалот": { s: "Пролет и есен", w: ["03-01:04-15|пролетно", "10-15:11-15|есенно"], h: 110, how: _H("Луковици", "2 см (върхът над почвата)", "20×15 см", "почва над 5°C", "Всяка луковица дава 4–8 нови.") },
    "зелен лук": { s: "Пролет и есен", w: ["03-01:09-15|навън"], h: 60, how: _sow("1 см", "20×2 см", "почва над 5°C", "Сей на всеки 2–3 седмици за непрекъсната реколта.") },
    "зимен зелен лук": { s: "Зимно", w: ["08-10:09-20|навън"], h: 90, how: _sow("1 см", "20×3 см", "понася студ", "Зимува в земята; бери листата от ноември до март.") },
    "див лук": { s: "Пролет и есен", w: ["03-10:04-30|навън", "08-20:09-30|навън"], h: 75, how: _H("Семена или луковици", "1–2 см", "25×10 см", "понася студ", "Многогодишен – бери листата и цветовете.") },
    "чесън": { s: "Зимно", w: ["10-01:11-15|зъбчета навън"], h: 250, how: _H("Зъбчета", "5–6 см, острият край нагоре", "20×8 см", "засаждай 3–4 седмици преди замръзване", "Мулчирай със слама; спри поливането 3 седмици преди изкопаване (юни–юли).") },
    "пролетен чесън": { s: "Пролетно", w: ["02-20:03-31|зъбчета навън"], h: 150, how: _H("Зъбчета", "4–5 см", "20×8 см", "засаждай веднага щом почвата се обработва", "Пролетният чесън се съхранява по-кратко.") },
    "зелен чесън": { s: "Есен–пролет", w: ["10-01:03-31|навън или под покритие"], h: 75, how: _H("Зъбчета", "4–5 см", "15×5 см, гъсто", "понася студ", "Бери млади като зелен чесън – листа и мека глава.") },
    "праз": { s: "Основно", w: ["04-10:06-15|разсад навън"], h: 140, hs: 200, how: _transplant("в бразда 15 см; постепенно загърляй", "30×12 см", "почва над 7°C", "Загърлянето избелва стъблото.") },
    "зимен праз": { s: "Зимно", w: ["06-15:07-31|разсад навън"], h: 150, hs: 200, how: _transplant("в бразда 15 см", "30×12 см", "понася до −10°C", "Реколта ноември–март – бери от земята при нужда.") },

    /* ---- Зеле и сродни ---- */
    "ранно зеле": { s: "Ранно", w: ["03-10:04-20|навън, при слана прикрий"], h: 65, hs: 110, how: _transplant("до първите листа", "40×40 см", "понася до −3°C", "Реколта юни; избирай ранни сортове с малки глави.") },
    "зеле": { s: "Средно", w: ["04-25:06-10|навън"], h: 100, hs: 150, how: _transplant("до първите листа", "50×50 см", "почва над 8°C", "Реколта август–септември; поливай равномерно – иначе главите се пукат.") },
    "късно зеле": { s: "Късно", w: ["06-10:07-20|навън"], h: 130, hs: 180, how: _transplant("до първите листа", "60×50 см", "почва под 28°C – полявай и засенчи първите дни", "За зимнина и кисело зеле – бери в края на октомври, преди силните слани.") },
    "червено зеле": { s: "Средно–късно", w: ["04-20:06-30|навън"], h: 110, hs: 160, how: _transplant("до първите листа", "50×50 см", "почва над 8°C", "Мулчирай; понася студ по-добре от бялото.") },
    "савойско зеле": { s: "Средно–късно", w: ["04-20:07-10|навън"], h: 100, hs: 150, how: _transplant("до първите листа", "50×50 см", "почва над 8°C", "Сладнее след първата слана.") },
    "китайско зеле": { s: "Пролет и есен", w: ["03-20:04-30|навън", "07-15:08-31|навън"], h: 65, hs: 90, how: _H("Директна сеитба или разсад", "1 см", "40×30 см", "понася хладно; при дълъг ден цъфти", "Есенната сеитба е по-сигурна – пролетната често отива на цвят.") },
    "брюкселско зеле": { s: "Късно", w: ["05-10:06-30|навън"], h: 150, hs: 200, how: _transplant("дълбоко, до първите листа", "60×50 см", "почва над 8°C", "Прищипи върха в края на август; сладнее след слана.") },
    "кейл": { s: "Пролет и лято", w: ["04-01:06-30|навън", "07-01:08-15|навън"], h: 70, hs: 105, how: _H("Разсад или семена", "1 см", "50×40 см", "понася до −10°C", "Бери долните листа последователно.") },
    "зимен кейл": { s: "Зимно", w: ["07-01:08-15|навън"], h: 120, hs: 155, how: _H("Разсад или семена", "1 см", "50×40 см", "понася до −15°C", "Реколта ноември–февруари; сладнее след слана.") },
    "кольраби": { s: "Пролетно", w: ["03-15:05-15|навън"], h: 55, hs: 95, how: _H("Разсад или семена", "на нивото от контейнера / 1 см", "30×20 см", "понася до −2°C", "Бери при размер на тенис топка – по-едрите дървенеят.") },
    "късни кольраби": { s: "Късно", w: ["07-10:08-15|навън"], h: 65, hs: 105, how: _H("Разсад или семена", "на нивото от контейнера / 1 см", "30×25 см", "почва под 28°C", "Подходящи за съхранение до декември.") },
    "карфиол": { s: "Ранно–средно", w: ["03-25:05-15|навън"], h: 80, hs: 125, how: _transplant("до първите листа", "50×50 см", "понася лек студ; над 25°C не връзва глави", "Заметни главите с листа, за да остане бял.") },
    "късен карфиол": { s: "Късно", w: ["06-15:07-25|навън"], h: 100, hs: 145, how: _transplant("до първите листа", "60×50 см", "почва под 28°C", "Реколта октомври–ноември.") },
    "броколи": { s: "Пролетно", w: ["03-25:05-10|навън"], h: 70, hs: 115, how: _transplant("до първите листа", "50×40 см", "понася лек студ", "След отрязване на главата растат странични издънки.") },
    "късни броколи": { s: "Късно", w: ["07-10:08-15|навън"], h: 80, hs: 125, how: _transplant("до първите листа", "50×40 см", "почва под 28°C", "Реколта октомври–ноември; понасят слана.") },

    /* ---- Листни ---- */
    "спанак": { s: "Пролет и есен", w: ["02-20:04-15|навън", "08-20:10-05|навън"], h: 40, how: _sow("2 см", "20×5 см", "почва над 2°C; над 20°C цъфти", "Не сей през лятото – цъфти.") },
    "зимен спанак": { s: "Зимно", w: ["09-15:10-20|навън"], h: 160, how: _sow("2 см", "20×5 см", "понася до −15°C", "Зимува в земята; първа реколта в края на февруари–март.") },
    "маруля": { s: "Пролет и есен", w: ["03-01:05-15|навън", "08-10:09-30|навън"], h: 55, how: _H("Семена или разсад", "0,5 см (светлочувствителни)", "25×25 см", "почва над 4°C; над 25°C цъфти", "Сей на 2 седмици за непрекъсната реколта.") },
    "главеста салата": { s: "Пролет и есен", w: ["03-01:05-10|навън", "08-10:09-20|навън"], h: 65, how: _H("Разсад", "на нивото от контейнера", "30×30 см", "почва над 4°C", "Не заравяй сърцето.") },
    "листна салата": { s: "Пролет и есен", w: ["03-01:05-20|навън", "08-10:10-05|навън"], h: 45, how: _sow("0,5 см", "20×15 см", "почва над 4°C", "Бери външните листа последователно.") },
    "салата айсберг": { s: "Пролет и есен", w: ["03-25:05-10|разсад", "08-05:09-10|разсад"], h: 70, how: _transplant("на нивото от контейнера", "30×30 см", "над 28°C не връзва глава", "Изискваща – поливай равномерно.") },
    "зимна маруля": { s: "Зимно", w: ["09-20:10-25|под покритие"], h: 120, how: _H("Разсад", "на нивото от контейнера", "20×20 см", "под тунел или в студен парник", "Провятрявай в слънчеви дни; реколта януари–март.") },
    "полска салата": { s: "Зимно", w: ["08-15:09-30|навън"], h: 70, how: _sow("1 см", "15×5 см", "понася до −15°C", "Бери от ноември до март; сей гъсто.") },
    "рукола": { s: "Пролет и есен", w: ["03-01:05-15|навън", "08-20:09-30|навън"], h: 35, how: _sow("1 см", "20×3 см", "почва над 4°C", "В жегата цъфти и горчи.") },
    "манголд": { s: "Основно", w: ["03-25:07-15|навън"], h: 55, how: _sow("2 см", "30×15 см", "почва над 7°C", "Бери външните листа – растението продължава да расте.") },
    "лапад": { s: "Пролет и есен", w: ["03-15:04-30|навън", "09-01:09-30|навън"], h: 55, how: _sow("1 см", "25×10 см", "почва над 5°C", "Многогодишен – може да се остави на едно място 3–4 години.") },
    "киселец": { s: "Пролет и есен", w: ["03-15:04-30|навън", "09-01:09-30|навън"], h: 55, how: _sow("1 см", "25×10 см", "почва над 5°C", "Многогодишен; премахвай цветните стъбла.") },
    "ендивия": { s: "Лято–есен", w: ["03-25:05-20|навън", "07-10:08-20|навън"], h: 80, how: _H("Семена или разсад", "0,5–1 см", "30×30 см", "почва над 7°C", "Завържи листата 2 седмици преди бране за по-нежен вкус.") },
    "цикория": { s: "Лято–есен", w: ["03-25:05-20|навън", "07-10:08-20|навън"], h: 90, how: _sow("1 см", "30×10 см", "почва над 7°C", "Коренът се изкопава през ноември за принуждаване.") },
    "червена цикория": { s: "Късно", w: ["07-01:08-15|навън"], h: 90, how: _sow("1 см", "30×20 см", "почва под 28°C", "Реколта октомври–декември.") },

    /* ---- Билки ---- */
    "босилек": { s: "Основно", w: ["05-05:06-20|навън"], h: 50, hs: 90, how: _H("Разсад или семена", "0,5 см", "30×25 см", "нощем над 12°C", "Прищипвай върховете – не го оставяй да цъфти.") },
    "кориандър": { s: "Пролет и есен", w: ["03-15:04-30|навън", "08-15:09-20|навън"], h: 50, how: _sow("1 см", "20×5 см", "почва над 5°C", "В жегата цъфти – сей през хладните периоди.") },
    "копър": { s: "Основно", w: ["03-20:08-15|навън"], h: 45, how: _sow("1 см", "30×10 см", "почва над 5°C", "Сей на 3 срока за непрекъсната реколта.") },
    "магданоз": { s: "Пролет и есен", w: ["03-15:04-30|навън", "08-10:09-10|навън"], h: 75, how: _sow("0,5–1 см", "30×5 см", "почва над 4°C", "Поникването е бавно (3–4 седмици).") },
    "мента": { s: "Пролет и есен", w: ["03-15:05-15|навън", "09-01:09-30|навън"], h: 75, how: _H("Разсад или делене", "на нивото от контейнера", "40×40 см", "понася студ", "Ограничи корените (саксия/бордюр) – разраства се агресивно.") },
    "риган": { s: "Пролет и есен", w: ["04-01:05-31|разсад", "09-01:09-30|разсад"], h: 120, how: _transplant("на нивото от контейнера", "30×30 см", "слънчево, добре дренирано", "Зимува навън; режи след цъфтеж.") },
    "мащерка": { s: "Пролет и есен", w: ["04-01:05-31|разсад", "09-01:09-30|разсад"], h: 120, how: _transplant("на нивото от контейнера", "25×25 см", "слънчево, добре дренирано", "Не прекалявай с поливането.") },
    "салвия": { s: "Пролет и есен", w: ["04-01:05-31|разсад", "09-01:09-30|разсад"], h: 120, how: _transplant("на нивото от контейнера", "40×40 см", "слънчево, добре дренирано", "Режи на 1/3 през пролетта.") },
    "розмарин": { s: "Основно", w: ["05-01:06-15|разсад"], h: 180, how: _transplant("на нивото от контейнера", "60×60 см", "защитено от студ – в студените райони в саксия", "Зимува на закрито при под −10°C.") },
    "лавандула": { s: "Пролет и есен", w: ["04-15:05-31|разсад", "09-01:09-30|разсад"], h: 365, how: _transplant("на нивото от контейнера", "50×50 см", "слънчево, алкална почва", "Режи след цъфтеж, но не до дървесина.") },
    "ягода": { s: "Пролет и есен", w: ["03-10:04-30|навън", "08-10:09-20|навън"], h: 120, how: _H("Разсад (фриго или стелки)", "кореновата шийка на нивото на почвата", "40×30 см", "почва над 5°C", "Есенното засаждане дава реколта следващата пролет; не заравяй сърцето.") }
};

/* Рамки по категории за култури без собствен запис (напр. плодни дръвчета, цветя) */
const cropPlantingHowByCategory = {
    "Плодове": _H("Присадено дръвче / лоза", "корена в яма 60×60×60 см; присадката 5–10 см над почвата", "според вида (4–6 м за дръвчета, 1,5–2 м за храсти)", "без замръзнала почва", "Полей обилно след засаждането и мулчирай; най-добре засаждай есенно (октомври–ноември)."),
    "Ядки": _H("Присадено дръвче", "корена в яма 80×80×80 см", "6–10 м", "без замръзнала почва", "Пази корена от изсъхване; засаждай есенно."),
    "Цитруси и екзотични": _H("Растение в саксия", "на същото ниво като в контейнера", "саксия 30–50 л", "нощем над 10°C навън", "Зимувай на светло при 5–12°C; не преполивай."),
    "Цветя": _H("Според вида (семена, луковици, грудки, разсад)", "луковици – 2–3 височини на луковицата; семена – според размера", "20–40 см", "според вида", "Спазвай сезона – есенните луковици цъфтят напролет."),
    "Зърнени и технически": _H("Директна сеитба", "3–5 см", "ред 12–15 см (зърнени)", "почва над 5°C (пролетни) / около 10–15°C (есенни)", "Сей в оптималния агротехнически срок за зоната."),
    "Билки и подправки": _H("Семена или разсад", "0,5–1 см", "20–40 см", "според вида", "Предпочитат слънце и добре дренирана почва."),
    "Зеленчуци": _H("Според вида", "по размера на семето", "30–50 см", "според вида", "Спазвай препоръчителния период за сорта.")
};

/* ---------- Помощни функции (дневна точност) ---------- */
const _MONTHS_BG = ["януари", "февруари", "март", "април", "май", "юни", "юли", "август", "септември", "октомври", "ноември", "декември"];
const _MONTHS_SHORT = ["яну", "фев", "мар", "апр", "май", "юни", "юли", "авг", "сеп", "окт", "ное", "дек"];
const _DAYS_IN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function _parseWindow(str) {
    const [range, note] = str.split("|");
    const [a, b] = range.split(":");
    const [fm, fd] = a.split("-").map(Number), [tm, td] = b.split("-").map(Number);
    return { from: [fm, fd], to: [tm, td], note: note || "" };
}

/* Прилага се върху старите текстови периоди („Март–април или септември“) – превръща месеците в прозорци */
function _legacyWindows(period) {
    let text = String(period || "").toLowerCase().replace(/\([^)]*\)/g, " ");
    text = text.split(/(?:реколта|жътва|цъфт|косидба|първа беритба)/)[0];
    if (!text.trim() || /целогодишно/.test(text)) return null;
    const idx = name => _MONTHS_BG.findIndex(m => m === name);
    const found = new Set();
    const rangeRe = /(януари|февруари|март|април|май|юни|юли|август|септември|октомври|ноември|декември)\s*[–-]\s*(януари|февруари|март|април|май|юни|юли|август|септември|октомври|ноември|декември)/g;
    let r; const consumed = [];
    while ((r = rangeRe.exec(text))) {
        let a = idx(r[1]), b = idx(r[2]);
        for (let i = a; ; i = (i + 1) % 12) { found.add(i); if (i === b) break; }
        consumed.push([r.index, rangeRe.lastIndex]);
    }
    const singleRe = /(януари|февруари|март|април|май|юни|юли|август|септември|октомври|ноември|декември)/g;
    let s;
    while ((s = singleRe.exec(text))) { if (!consumed.some(c => s.index >= c[0] && s.index < c[1])) found.add(idx(s[1])); }
    if (!found.size) {
        if (/есен/.test(text)) [8, 9, 10].forEach(i => found.add(i));
        if (/пролет/.test(text)) [2, 3, 4].forEach(i => found.add(i));
    }
    if (!found.size) return null;
    const months = [...found].sort((x, y) => x - y), out = [];
    let start = months[0], prev = months[0];
    for (let i = 1; i <= months.length; i++) {
        const m = months[i];
        if (m === prev + 1) { prev = m; continue; }
        out.push({ from: [start + 1, 1], to: [prev + 1, _DAYS_IN[prev]], note: "" });
        start = m; prev = m;
    }
    return out;
}

/* getPlantingInfo(име) → { season, windows[], allYear, days, daysSeed, how, source } */
const _plantingInfoCache = {};
function getPlantingInfo(cropName) {
    const key = String(cropName || "").toLowerCase().trim();
    if (_plantingInfoCache[key]) return _plantingInfoCache[key];
    const crop = allCropsData.find(c => c.name === key);
    const cal = cropPlantingCalendar[key];
    const guide = cropGrowingGuidance.byName[key] || (crop && cropGrowingGuidance.byCategory[crop.category]) || { plantingPeriod: "", harvestDays: 90 };
    let info;
    if (cal) {
        info = { season: cal.s, windows: cal.w.map(_parseWindow), allYear: false, days: cal.h, daysSeed: cal.hs || null, how: cal.how, source: "calendar" };
    } else {
        const legacy = _legacyWindows(guide.plantingPeriod);
        info = { season: "", windows: legacy || [], allYear: !legacy && /целогодишно/i.test(guide.plantingPeriod), days: guide.harvestDays, daysSeed: null,
            how: crop ? cropPlantingHowByCategory[crop.category] : null, source: "legacy", text: guide.plantingPeriod };
    }
    return (_plantingInfoCache[key] = info);
}

const _md = (m, d) => m * 100 + d;
function _inWindow(w, date) {
    const v = _md(date.getMonth() + 1, date.getDate()), a = _md(...w.from), b = _md(...w.to);
    return a <= b ? (v >= a && v <= b) : (v >= a || v <= b);
}
function isPlantingDateOk(cropName, date) {
    const info = getPlantingInfo(cropName);
    if (info.allYear || !info.windows.length) return true;
    return info.windows.some(w => _inWindow(w, date));
}
/* Подходящо ли е засаждане някъде през месеца (за филтъра „Подходящи сега“) */
function isPlantableInMonth(cropName, monthIndex /* 0..11 */, year) {
    const info = getPlantingInfo(cropName);
    if (info.allYear) return true;
    const y = year || new Date().getFullYear(), last = new Date(y, monthIndex + 1, 0).getDate();
    return info.windows.some(w => [1, 10, 20, last].some(d => _inWindow(w, new Date(y, monthIndex, d))));
}
/* Първият ден след `date`, от който започва някой прозорец (null при целогодишно) */
function nextPlantingStart(cropName, date) {
    const info = getPlantingInfo(cropName);
    if (info.allYear || !info.windows.length) return null;
    for (let i = 1; i <= 366; i++) {
        const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() + i);
        if (info.windows.some(w => w.from[0] === d.getMonth() + 1 && w.from[1] === d.getDate())) return d;
    }
    return null;
}
function formatPlantingWindow(w) {
    const f = `${w.from[1]} ${_MONTHS_SHORT[w.from[0] - 1]}`, t = `${w.to[1]} ${_MONTHS_SHORT[w.to[0] - 1]}`;
    return `${f} – ${t}${w.note ? " (" + w.note + ")" : ""}`;
}
function formatPlantingPeriod(cropName) {
    const info = getPlantingInfo(cropName);
    if (info.source === "legacy") return info.text || "Според вида и местния климат";
    return info.windows.map(formatPlantingWindow).join("; ");
}

/* Семейства сортове/сезонни варианти – за да се намират лесно ранните, късните и зимните */
const cropVariantFamilies = [
    ["зеле", "ранно зеле", "късно зеле", "червено зеле", "савойско зеле", "китайско зеле", "брюкселско зеле"],
    ["кейл", "зимен кейл"], ["кольраби", "късни кольраби"], ["карфиол", "късен карфиол"], ["броколи", "късни броколи"],
    ["домати", "късни домати", "чери домати", "домати за консервиране"],
    ["краставици", "корнишони", "късни краставици"], ["тиквички", "късни тиквички", "патисон"],
    ["картофи", "ранни картофи", "късни картофи"], ["моркови", "късни моркови"],
    ["репички", "късни репички", "ряпа", "зимна ряпа", "дайкон"],
    ["лук", "червен лук", "есенен лук", "шалот", "зелен лук", "зимен зелен лук", "див лук"],
    ["чесън", "пролетен чесън", "зелен чесън"], ["праз", "зимен праз"],
    ["спанак", "зимен спанак"], ["маруля", "главеста салата", "листна салата", "салата айсберг", "зимна маруля", "полска салата", "рукола"],
    ["грах", "късен грах"], ["бакла", "зимна бакла"], ["боб", "зелен фасул", "фасул за зърно", "аспержов боб"],
    ["сладка царевица", "късна сладка царевица"], ["цикория", "червена цикория", "ендивия"],
    ["целина", "корен целина", "листна целина"], ["пипер", "люти чушки", "камби"],
    ["лавандула", "лавандула декоративна"], ["салвия", "салвия декоративна"], ["лале", "лале папагал"], ["кокиче", "кокиче пролетно"]
];
function getCropVariants(cropName) {
    const key = String(cropName || "").toLowerCase().trim();
    const fam = cropVariantFamilies.find(f => f.includes(key));
    return fam ? fam.filter(n => n !== key && allCropsData.some(c => c.name === n)) : [];
}

/* ---------- Добавяне на липсващите култури и привеждане на справочника в съответствие ---------- */
[
    { name: "ранно зеле", label: "Ранно зеле", icon: "🥬", category: "Зеленчуци" },
    { name: "кольраби", label: "Кольраби", icon: "🥬", category: "Зеленчуци" },
    { name: "късни кольраби", label: "Късни кольраби", icon: "🥬", category: "Зеленчуци" }
].forEach(c => { if (!allCropsData.some(x => x.name === c.name)) allCropsData.push(c); });

Object.keys(cropPlantingCalendar).forEach(name => {
    const cal = cropPlantingCalendar[name];
    const old = cropGrowingGuidance.byName[name] || {};
    cropGrowingGuidance.byName[name] = Object.assign({}, old, { plantingPeriod: cal.w.map(x => formatPlantingWindow(_parseWindow(x))).join("; "), harvestDays: cal.h, harvestDaysSeed: cal.hs || null });
});