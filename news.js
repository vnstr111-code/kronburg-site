/* ────────────────────────────────────────────────────────────
   Kronburg — News feed data
   This file is updated automatically by the news autopilot.
   Every item MUST have a real, cited source (source.url).
   Loaded as a plain script so it works both on a web host and
   when index.html is opened directly from disk (file://).

   Item shape:
   {
     id:     "2026-07-18-short-slug",     // unique, date-prefixed
     date:   "2026-07-18",                // YYYY-MM-DD (publication date)
     tags:   ["Europe","Prices"],         // from: Europe World Ukraine Prices Solar Wind Policy Grid Investment Markets
     source: { name: "Reuters", url: "https://…" },   // required — no source, no publish
     en:     { title: "…", summary: "…" },
     uk:     { title: "…", summary: "…" }
   }
   Newest items go first.
   Company perspectives are stored separately in comments, keyed by item id.
   ──────────────────────────────────────────────────────────── */
window.KRON_NEWS = {
  enabled: true,
  updated: "2027-01-01",
  items: [
    {
      id: "2027-01-01-kronburg-kyiv-residential-energy",
      date: "2027-01-01",
      tags: [
        "Ukraine",
        "Solar",
        "Grid"
      ],
      source: {
        name: "Kronburg",
        url: "https://kronburg.energy/uk/#contacts"
      },
      en: {
        title: "Kronburg plans a backup power project for residential buildings in Kyiv",
        summary: "Kronburg is preparing a project to help residential buildings in Kyiv keep the power on during outages. The programme covers 20 buildings in one of the city’s districts. The company is carrying it out together with Swiss and German partners. The concept combines rooftop solar panels, battery storage and gas-fired backup generators in a single system. During the day, a building will use solar power and store any surplus in batteries for the evening and for emergencies. If the stored energy runs out, the generators will start. Automated controls will balance the load between sources, while specialists monitor the equipment remotely. Buildings will stay connected to the city grid, and the concept allows for unused electricity to be sold to it. The project is at the preparatory stage. The next steps are technical surveys of the buildings, design, permitting, installation and testing. Equipment capacity for each building will be set after the survey."
      },
      uk: {
        title: "Kronburg планує проєкт автономного енергоживлення житлових будинків у Києві",
        summary: "Kronburg готує проєкт, який має допомогти житловим будинкам Києва залишатися зі світлом під час відключень. Програма розрахована на 20 будинків в одному з районів столиці. Компанія реалізує її спільно зі швейцарськими та німецькими партнерами. Концепція поєднує сонячні панелі на дахах, акумулятори та резервні газові генератори в єдиній системі. Удень будинок споживатиме сонячну електроенергію, а її надлишок накопичуватиметься в акумуляторах для вечірніх годин і аварійних ситуацій. Якщо цього запасу не вистачить, увімкнуться генератори. Автоматика розподілятиме навантаження між джерелами, а фахівці дистанційно стежитимуть за роботою обладнання. Будинки залишаться підключеними до міської мережі, і концепція передбачає можливість продавати в неї невикористану електроенергію. Проєкт перебуває на етапі підготовки. Далі заплановано технічне обстеження будинків, проєктування, отримання дозволів, монтаж і випробування. Потужність обладнання для кожного будинку визначать після обстеження."
      }
    },
    {
      id: "2026-12-28-switzerland-solar-feed-in-prices",
      date: "2026-12-28",
      tags: [
        "Solar",
        "Prices",
        "Europe",
        "Markets"
      ],
      source: {
        name: "ee-news.ch",
        url: "https://ee-news.ch/a/vese-golfkrise-als-retterin-der-solarstromverguetungen-2027"
      },
      en: {
        title: "How Swiss grid operators will pay for solar power in 2027",
        summary: "VESE, an association of independent power producers, surveyed Switzerland’s 30 largest distribution grid operators. From 1 January 2027, about half will pay solar producers the market price at the time of export to the grid, while about a third will keep fixed rates. VESE expects the average payment for guarantees of origin to fall by about 29% in 2027 compared with 2026."
      },
      uk: {
        title: "Як у Швейцарії платитимуть за сонячну електроенергію у 2027 році",
        summary: "Асоціація VESE опитала 30 найбільших операторів систем розподілу електроенергії у Швейцарії. З 1 січня 2027 року близько половини з них платитимуть виробникам за ринковою ціною на момент відпуску електроенергії в мережу, а приблизно третина збереже фіксовану ціну. За оцінкою VESE, середня плата за гарантії походження електроенергії у 2027 році знизиться приблизно на 29% порівняно з 2026 роком."
      }
    },
    {
      id: "2026-12-24-ukraine-nerc-2205-imbalance-costs",
      date: "2026-12-24",
      tags: [
        "Ukraine",
        "Policy",
        "Markets"
      ],
      source: {
        name: "НКРЕКП",
        url: "https://www.nerc.gov.ua/acts/pro-vnesennia-zmin-do-postanovy-nkrekp-vid-26-kvitnia-2019-roku-641"
      },
      en: {
        title: "Ukraine’s energy regulator corrects two formulas for sharing imbalance costs",
        summary: "Resolution 2205 corrects an error in the standard contract for members of the Guaranteed Buyer’s balancing group. When calculating a producer’s share for positive deviations from forecast, both formulas again use the sum of the group members’ positive deviations as the denominator. The correction applies from 1 December 2026, when Resolution 1770 took effect."
      },
      uk: {
        title: "НКРЕКП виправила дві формули розподілу витрат на небаланси",
        summary: "Постановою № 2205 НКРЕКП виправила помилку в типовому договорі для учасників балансуючої групи «Гарантованого покупця». Коли частку виробника розраховують за додатними відхиленнями від прогнозу, у знаменнику обох формул знову використовують суму таких відхилень усіх учасників групи. Зміни застосовують із 1 грудня 2026 року, коли набрала чинності постанова № 1770."
      }
    },
    {
      id: "2026-12-23-germany-grid-charges-reform",
      date: "2026-12-23",
      tags: [
        "Europe",
        "Policy",
        "Grid",
        "Prices"
      ],
      source: {
        name: "pv magazine Global",
        url: "https://www.pv-magazine.com/2026/12/23/germany-finalizes-grid-tariff-reform-keeps-battery-storage-deadline/"
      },
      en: {
        title: "Germany to charge larger power generators for grid feed-in capacity from 2029",
        summary: "Germany's Federal Network Agency has finalised rules under which generation facilities above 30 kW will pay an annual charge on agreed feed-in capacity from 1 January 2029. The agency expects the charge to start at between €4 and €7 per kW a year, while existing installations and projects with substantial investment made before the decision are exempt for 20 years from commissioning. Battery storage projects must reach a final investment decision by 31 December 2026 to qualify for transitional protection."
      },
      uk: {
        title: "Німеччина з 2029 року запровадить плату за потужність подачі струму в мережу",
        summary: "Федеральне мережеве агентство Німеччини остаточно затвердило правила, за якими генерувальні установки потужністю понад 30 кВт з 1 січня 2029 року щороку платитимуть за погоджену потужність подачі електроенергії в мережу. Агентство очікує, що спочатку плата становитиме від 4 до 7 євро за кВт на рік, а наявні установки та проєкти, у які до ухвалення рішення вклали значні кошти, звільнено від неї на 20 років від дати введення в експлуатацію. Щоб отримати перехідний захист, проєкти батарейних накопичувачів мають дійти до остаточного інвестиційного рішення до 31 грудня 2026 року."
      }
    },
    {
      id: "2026-12-21-poland-electricity-levy-aid",
      date: "2026-12-21",
      tags: [
        "Europe",
        "Policy",
        "Prices"
      ],
      source: {
        name: "The Brussels Times",
        url: "https://www.brusselstimes.com/eu-affairs/2459805/eu-backs-e670m-polish-aid-scheme-to-cut-electricity-levy-rates"
      },
      en: {
        title: "EU approves €670 million Polish scheme to cut electricity levies for industry",
        summary: "The European Commission has approved a €670 million Polish state aid scheme for 2026–2036 that cuts electricity levies by 15% or 25% for companies in eligible sectors, depending on their relocation risk. Levies cannot fall below €0.5 per MWh. Recipients must meet at least one condition: implement certain energy audit recommendations, invest at least 50% of the aid in projects that substantially cut greenhouse gas emissions, or cover at least 30% of their electricity consumption from carbon-free sources."
      },
      uk: {
        title: "ЄС схвалив польську програму на 670 млн євро для зниження енергозборів для промисловості",
        summary: "Європейська Комісія схвалила польську програму державної допомоги на 670 млн євро на 2026–2036 роки, яка зменшує збори у складі плати за електроенергію на 15% або 25% для компаній із визначених галузей залежно від ризику перенесення виробництва. Збори не можуть бути нижчими за 0,5 євро за МВт·год. Отримувачі мають виконати щонайменше одну з умов: упровадити певні рекомендації енергоаудиту, вкласти щонайменше 50% допомоги в проєкти, що суттєво скорочують викиди парникових газів, або покривати щонайменше 30% споживання електроенергії з безвуглецевих джерел."
      }
    },
    {
      id: "2026-12-21-enbw-neckarwestheim-battery",
      date: "2026-12-21",
      tags: [
        "Europe",
        "Investment",
        "Grid"
      ],
      source: {
        name: "TaiyangNews",
        url: "https://taiyangnews.info/business/enbw-approves-27-gwh-battery-storage-project-in-germany"
      },
      en: {
        title: "EnBW approves 2.7 GWh battery at former German nuclear plant site",
        summary: "EnBW has taken the final investment decision on a 535 MW battery with a storage capacity of 2.7 GWh at its former Neckarwestheim nuclear plant site in Germany. The company aims to commission it in 2029, but the project still needs a building permit. EnBW says it will be financed through electricity sales without government subsidies."
      },
      uk: {
        title: "EnBW збудує накопичувач на 2,7 ГВт·год на місці колишньої АЕС у Німеччині",
        summary: "EnBW ухвалила остаточне інвестиційне рішення щодо будівництва батарейного накопичувача потужністю 535 МВт і ємністю 2,7 ГВт·год на майданчику колишньої АЕС «Неккарвестгайм» у Німеччині. Компанія планує ввести його в експлуатацію у 2029 році, але проєкт ще потребує дозволу на будівництво. За словами EnBW, його профінансують за рахунок продажу електроенергії, без державних субсидій."
      }
    },
    {
      id: "2026-12-18-ukraine-green-auctions-2027",
      date: "2026-12-18",
      tags: [
        "Ukraine",
        "Policy",
        "Wind",
        "Solar"
      ],
      source: {
        name: "Interfax-Ukraine",
        url: "https://interfax.com.ua/news/economic/1254874.html"
      },
      en: {
        title: "Ukraine schedules 1 GW of renewable energy auctions for February to July 2027",
        summary: "Under a government order dated 16 December 2026, Ukraine plans to auction support for 700 MW of wind in February 2027, 50 MW of solar and 150 MW of other renewables in April, and 100 MW of solar with storage in July. Solar and wind projects may be built only in Kyiv and specified regions. Price caps are 8 euro cents per kWh for wind and solar, and 12 euro cents per kWh for solar with storage and other renewables."
      },
      uk: {
        title: "Україна запланувала аукціони ВДЕ на 1 ГВт на лютий–липень 2027 року",
        summary: "Згідно з розпорядженням уряду від 16 грудня 2026 року, Україна планує розподілити на аукціонах підтримку для 700 МВт вітрової генерації в лютому 2027 року, 50 МВт сонячної та 150 МВт інших видів ВДЕ у квітні, а також 100 МВт СЕС із накопичувачами в липні. Будувати СЕС і ВЕС можна буде лише в Києві та визначених областях. Гранична ціна становить 8 євроцентів за кВт·год для вітру й сонця та 12 євроцентів за кВт·год для СЕС із накопичувачами й інших ВДЕ."
      }
    },
    {
      id: "2026-12-18-entsoe-grid-interconnections",
      date: "2026-12-18",
      tags: [
        "Europe",
        "Grid",
        "Investment",
        "Markets"
      ],
      source: {
        name: "ENTSO-E",
        url: "https://www.entsoe.eu/news/2026/12/18/draft-tyndp-2026-electricity-grid-investment-creates-value-far-beyond-infrastructure/"
      },
      en: {
        title: "New grid links could cut renewable curtailment by up to 61 TWh a year by 2040",
        summary: "ENTSO-E estimates that by 2040, new cross-border power lines could allow Europe to use up to 61 TWh of wind and solar electricity a year that would otherwise be curtailed. Its draft ten-year network plan also projects that by 2040, investing up to an extra €4 billion a year in grids could cut annual European power system costs by up to €8 billion."
      },
      uk: {
        title: "Нові лінії між країнами Європи можуть зменшити обмеження генерації з ВДЕ",
        summary: "За оцінкою ENTSO-E, завдяки новим міждержавним лініям Європа до 2040 року могла б щороку використовувати до 61 ТВт·год електроенергії з вітру й сонця, виробництво якої інакше довелося б обмежити. Згідно з проєктом десятирічного плану розвитку мереж, додаткові інвестиції в електромережі до 4 млрд євро на рік можуть до 2040 року зменшити щорічні витрати енергосистеми Європи на суму до 8 млрд євро."
      }
    },
    {
      id: "2026-12-15-ukraine-new-wind-capacity",
      date: "2026-12-15",
      tags: [
        "Ukraine",
        "Wind",
        "Grid"
      ],
      source: {
        name: "Interfax-Ukraine",
        url: "https://interfax.com.ua/news/press-conference/1252617-amp.html"
      },
      en: {
        title: "Ukraine connects 589.4 MW of new wind capacity in 2026",
        summary: "On 15 December, Andriy Konechenkov, chair of the Ukrainian Wind Energy Association, said Ukraine had connected 589.4 MW of new wind capacity to the grid so far in 2026. He said wind farms with a combined capacity of 394 MW were completed during the previous four years of war."
      },
      uk: {
        title: "В Україні у 2026 році до мережі приєднали 589,4 МВт нових вітрових потужностей",
        summary: "Від початку 2026 року в Україні до мережі приєднали 589,4 МВт нових потужностей ВЕС. Про це 15 грудня повідомив голова правління Української вітроенергетичної асоціації Андрій Конеченков. За його словами, за чотири попередні роки війни в Україні добудували вітроелектростанції загальною потужністю 394 МВт."
      }
    },
    {
      id: "2026-07-14-solar-eu-record",
      date: "2026-07-14",
      tags: [
        "Europe",
        "Solar",
        "Markets",
        "Grid"
      ],
      source: {
        name: "Euronews",
        url: "https://www.euronews.com/2026/07/14/solar-generated-record-25-of-eu-power-in-june-with-germany-spain-and-poland-leading-the-ra"
      },
      en: {
        title: "Solar hits record 25% of EU electricity in June, becoming top source",
        summary: "Solar generated a record 52 TWh in June 2026, accounting for a quarter of EU electricity generation and leading nuclear (21%), gas (15%) and wind (14%). Solar accounted for 36% of generation in Germany and 34% in Spain, according to energy think tank Ember."
      },
      uk: {
        title: "У червні сонячні електростанції стали лідерами в ЄС із рекордною часткою 25%",
        summary: "У червні 2026 року сонячні електростанції виробили рекордні 52 ТВт·год, або чверть усієї електроенергії в ЄС. Вони випередили атомні (21%), газові (15%) та вітрові (14%) електростанції. За даними аналітичного центру Ember, у Німеччині частка сонячної генерації сягнула 36%, а в Іспанії — 34%."
      }
    },
    {
      id: "2026-07-10-poland-offshore-wind",
      date: "2026-07-10",
      tags: [
        "Europe",
        "Wind",
        "Grid",
        "Investment"
      ],
      source: {
        name: "offshoreWIND.biz",
        url: "https://www.offshorewind.biz/2026/07/10/poland-receives-its-first-electricity-from-offshore-wind-as-baltic-power-starts-delivering/"
      },
      en: {
        title: "Poland's first offshore wind farm, Baltic Power, starts delivering to grid",
        summary: "Poland's first offshore wind farm, the 1.2 GW Baltic Power project owned by ORLEN and Northland Power, delivered its first electricity to the national grid on 10 July 2026. Once fully commissioned this autumn, its 76 turbines are expected to generate around 4 TWh a year, covering roughly 3% of Poland's electricity demand."
      },
      uk: {
        title: "Перша морська вітроелектростанція Польщі Baltic Power почала подавати струм у мережу",
        summary: "Перша морська вітроелектростанція Польщі — проєкт Baltic Power потужністю 1,2 ГВт, що належить ORLEN і Northland Power, — 10 липня 2026 року подала перший струм у національну мережу. Після повного введення в експлуатацію цієї осені її 76 турбін мають виробляти близько 4 ТВт·год на рік, покриваючи приблизно 3% попиту Польщі на електроенергію."
      }
    },
    {
      id: "2026-07-06-eu-quarterly-solar-ev",
      date: "2026-07-06",
      tags: [
        "Europe",
        "Solar",
        "Markets",
        "Policy"
      ],
      source: {
        name: "European Commission",
        url: "https://energy.ec.europa.eu/news/quarterly-reports-show-surge-solar-energy-and-e-vehicles-record-highs-2025-2026-07-06_en"
      },
      en: {
        title: "EU quarterly reports: solar and EV sales hit record highs in 2025",
        summary: "The European Commission's latest quarterly energy reports show solar generation rose 18% to 275 TWh in 2025, as the EU added close to 70 GW of new renewable capacity — 56 GW of it solar. EV sales also hit a record 2.89 million (+31%), while the European power benchmark averaged €85/MWh."
      },
      uk: {
        title: "Квартальні звіти ЄС: сонячна генерація та продажі електромобілів досягли рекордів у 2025 році",
        summary: "Останні квартальні енергетичні звіти Європейської Комісії показують, що у 2025 році виробництво сонячної енергії зросло на 18% до 275 ТВт·год, а ЄС ввів майже 70 ГВт нових відновлюваних потужностей, з яких 56 ГВт — сонячні. Продажі електромобілів також сягнули рекордних 2,89 млн (+31%), а європейський ціновий бенчмарк на електроенергію становив у середньому €85/МВт·год."
      }
    },
    {
      id: "2026-06-27-ukraine-energy-deals",
      date: "2026-06-27",
      tags: [
        "Ukraine",
        "Investment",
        "Wind",
        "Policy"
      ],
      source: {
        name: "Ukrainska Pravda",
        url: "https://www.pravda.com.ua/eng/news/2026/06/27/8041378/"
      },
      en: {
        title: "Ukraine signs nearly €2bn in energy deals at Recovery Conference",
        summary: "At the Ukraine Recovery Conference 2026 in Gdańsk, Ukraine signed 28 agreements worth nearly €2 billion to rebuild and expand its energy sector. Deals include €900 million for a 650 MW gas turbine plant, financing for new wind farms, and a €90 million EBRD loan for Ukrenergo substation repairs."
      },
      uk: {
        title: "Україна підписала енергетичні угоди майже на €2 млрд на Конференції з відновлення",
        summary: "На Конференції з відновлення України 2026 у Гданську Україна підписала 28 угод на суму майже €2 млрд для відбудови та розширення енергетичного сектору. Серед домовленостей — €900 млн на газотурбінну електростанцію потужністю 650 МВт, фінансування нових вітропарків і кредит ЄБРР на €90 млн для ремонту підстанцій «Укренерго»."
      }
    }
  ],
  comments: {
    "2026-12-28-switzerland-solar-feed-in-prices": {
      uk: "Підприємству з даховою СЕС варто порівняти економію від власного споживання опівдні з доходом від продажу тієї ж електроенергії.",
      en: "A business with rooftop solar can compare the midday savings from using its own power with what it would earn by exporting it."
    },
    "2026-12-24-ukraine-nerc-2205-imbalance-costs": {
      en: "When checking December charges, producers should look at hours when both their own output and the group’s total output exceeded forecasts.",
      uk: "Під час звірки грудневих нарахувань варто перевірити години, коли і виробник, і група загалом відпустили в мережу більше електроенергії, ніж прогнозували."
    },
    "2026-12-23-germany-grid-charges-reform": {
      en: "Storage developers should keep clear records of their investments, as grid operators will assess each project separately.",
      uk: "Девелоперам накопичувачів варто ретельно документувати інвестиції, адже оператори мереж оцінюватимуть кожен проєкт окремо."
    },
    "2026-12-21-poland-electricity-levy-aid": {
      en: "An industrial consumer can start by checking how much of its hourly demand carbon-free supply could realistically cover.",
      uk: "Промисловому споживачеві варто спершу з’ясувати, яку частку його погодинного попиту реально покрити безвуглецевою електроенергією."
    },
    "2026-12-21-enbw-neckarwestheim-battery": {
      en: "Former power plant sites can suit storage because developers may be able to reuse existing grid infrastructure.",
      uk: "Майданчики колишніх електростанцій можуть підходити для накопичувачів, адже там іноді вдається використати наявну мережеву інфраструктуру."
    },
    "2026-12-18-ukraine-green-auctions-2027": {
      en: "Before preparing a bid, a developer should check that the site is in an eligible region and has a realistic route to grid connection.",
      uk: "Перш ніж готувати заявку, девелоперу варто перевірити, чи розташована ділянка у визначеній області та чи реально там приєднатися до мережі."
    },
    "2026-12-18-entsoe-grid-interconnections": {
      en: "For a solar farm, the practical question is whether the local grid can carry surplus power to the new cross-border line at midday.",
      uk: "Для власника СЕС важливо, чи зможе місцева мережа передати полуденний надлишок електроенергії до нової міждержавної лінії."
    },
    "2026-12-15-ukraine-new-wind-capacity": {
      en: "For us, the key measure is how much electricity the new wind farms supply when Ukraine faces a power shortage.",
      uk: "Для нас ключовий показник — скільки електроенергії нові вітропарки дають Україні саме в години дефіциту."
    },
    "2026-07-14-solar-eu-record": {
      en: "Businesses with on-site solar can compare how much power they use as it is generated with how much is worth storing for the evening.",
      uk: "Підприємству з власною СЕС варто оцінити, яку частку денного виробітку воно може спожити одразу, а яку доцільно зберегти до вечора."
    },
    "2026-07-10-poland-offshore-wind": {
      en: "After the first turbines start delivering power, the timeline for connecting the rest helps buyers plan how much electricity they can count on.",
      uk: "Після запуску перших турбін покупцям електроенергії важливо знати графік підключення решти, щоб планувати обсяги постачання."
    },
    "2026-07-06-eu-quarterly-solar-ev": {
      en: "Businesses with electric fleets can use more of their own solar power by scheduling charging around peak generation.",
      uk: "Підприємство з електричним автопарком може споживати більше енергії власної СЕС, якщо заряджатиме авто в години пікового виробітку."
    },
    "2026-06-27-ukraine-energy-deals": {
      en: "For communities waiting for power infrastructure to be restored, the next milestones are equipment delivery, installation and grid connection.",
      uk: "Для громад, які чекають на відновлення електропостачання, наступні важливі етапи — доставка обладнання, його монтаж і підключення до мережі."
    }
  }
};
