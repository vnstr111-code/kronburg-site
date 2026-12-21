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
        title: "ENTSO-E sees scope to cut renewable curtailment by up to 61 TWh a year",
        summary: "ENTSO-E estimates that new cross-border power links could prevent up to 61 TWh of renewable electricity from going unused each year by 2040. Its draft ten-year network plan also projects that up to €4 billion in additional annual grid investment could reduce annual power system costs by up to €8 billion."
      },
      uk: {
        title: "Нові лінії між країнами Європи можуть зменшити обмеження генерації з ВДЕ",
        summary: "Нові міждержавні лінії дадуть змогу рідше обмежувати роботу вітрових і сонячних станцій. За оцінкою ENTSO-E, до 2040 року це може забезпечити споживачам Європи до 61 ТВт·год додаткової електроенергії з відновлюваних джерел на рік. За розрахунками у проєкті десятирічного плану розвитку мереж, додаткові інвестиції до 4 млрд євро на рік можуть зменшити щорічні витрати енергосистеми Європи на суму до 8 млрд євро."
      }
    },
    {
      id: "2026-12-15-ukraine-new-wind-capacity",
      date: "2026-12-15",
      tags: ["Ukraine", "Wind", "Grid"],
      source: { name: "Interfax-Ukraine", url: "https://interfax.com.ua/news/press-conference/1252617-amp.html" },
      en: {
        title: "Ukraine connects 589.4 MW of new wind capacity in 2026",
        summary: "By 15 December, Ukraine had connected 589.4 MW of new wind capacity to the grid in 2026, according to Andriy Konechenkov, chair of the Ukrainian Wind Energy Association. The industry completed 394 MW of wind capacity over the previous four years combined."
      },
      uk: {
        title: "В Україні у 2026 році до мережі приєднали 589,4 МВт нових вітрових потужностей",
        summary: "Від початку року до 15 грудня в Україні приєднали до мережі 589,4 МВт нових потужностей ВЕС, повідомив голова правління Української вітроенергетичної асоціації Андрій Конеченков. За його словами, за чотири попередні роки разом в Україні добудували вітроелектростанції загальною потужністю 394 МВт."
      }
    },
    {
      id: "2026-07-14-solar-eu-record",
      date: "2026-07-14",
      tags: ["Europe", "Solar", "Markets", "Grid"],
      source: { name: "Euronews", url: "https://www.euronews.com/2026/07/14/solar-generated-record-25-of-eu-power-in-june-with-germany-spain-and-poland-leading-the-ra" },
      en: {
        title: "Solar hits record 25% of EU electricity in June, becoming top source",
        summary: "Solar generated a record 52 TWh in June 2026, meeting a quarter of EU electricity demand and becoming the bloc's single largest power source for the first time — ahead of nuclear (21%), gas (15%) and wind (14%). Germany reached a 36% solar share and Spain 34%, according to analysis by climate think tank Ember."
      },
      uk: {
        title: "Сонячна генерація вперше дала рекордні 25% електроенергії ЄС у червні",
        summary: "У червні 2026 року сонячні електростанції виробили рекордні 52 ТВт·год, покривши чверть попиту ЄС на електроенергію та вперше ставши найбільшим окремим джерелом енергії блоку — випередивши атомну (21%), газову (15%) і вітрову (14%) генерацію. За даними аналітичного центру Ember, у Німеччині частка сонячної генерації сягнула 36%, а в Іспанії — 34%."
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
  ]
};
