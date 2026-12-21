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
  enabled: true,          // kill switch: set false to pause the public feed
  updated: "2026-12-21",  // last autopilot run (YYYY-MM-DD), set by the pipeline
  items: [
    {
      id: "2026-12-18-entsoe-grid-interconnections",
      date: "2026-12-18",
      tags: ["Europe", "Grid", "Investment", "Markets"],
      source: { name: "ENTSO-E", url: "https://www.entsoe.eu/news/2026/12/18/draft-tyndp-2026-electricity-grid-investment-creates-value-far-beyond-infrastructure/" },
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
      tags: ["Ukraine", "Wind", "Grid"],
      source: { name: "Interfax-Ukraine", url: "https://interfax.com.ua/news/press-conference/1252617-amp.html" },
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
      tags: ["Europe", "Solar", "Markets", "Grid"],
      source: { name: "Euronews", url: "https://www.euronews.com/2026/07/14/solar-generated-record-25-of-eu-power-in-june-with-germany-spain-and-poland-leading-the-ra" },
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
      tags: ["Europe", "Wind", "Grid", "Investment"],
      source: { name: "offshoreWIND.biz", url: "https://www.offshorewind.biz/2026/07/10/poland-receives-its-first-electricity-from-offshore-wind-as-baltic-power-starts-delivering/" },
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
      tags: ["Europe", "Solar", "Markets", "Policy"],
      source: { name: "European Commission", url: "https://energy.ec.europa.eu/news/quarterly-reports-show-surge-solar-energy-and-e-vehicles-record-highs-2025-2026-07-06_en" },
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
      tags: ["Ukraine", "Investment", "Wind", "Policy"],
      source: { name: "Ukrainska Pravda", url: "https://www.pravda.com.ua/eng/news/2026/06/27/8041378/" },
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
