export type Lang = "ua" | "ru" | "pl";
export type SourceMarket = "usa" | "eu" | "kr";
export type DestCountry = "pl" | "ua";
export type EngineCategory = "under2" | "over2" | "hybrid" | "ev";

export interface AgencyBrandConfig {
  slug: string;
  name: string;
  city: string;
  phone: string;
  whatsapp: string;
  telegram: string;
  instagram: string;
  yearsLabel?: string;
  defaultOrigin: SourceMarket;
  defaultDest: DestCountry;
  defaultLang: Lang;
  marketsTag: Record<Lang, string>;
}

export const AGENCY_PRESETS: Record<string, AgencyBrandConfig> = {
  "vsm-auto": {
    slug: "vsm-auto",
    name: "VSM Auto",
    city: "Kraków",
    phone: "+48 696 216 359",
    whatsapp: "48696216359",
    telegram: "vsm_auto",
    instagram: "vsm_auto",
    yearsLabel: "6+",
    defaultOrigin: "usa",
    defaultDest: "pl",
    defaultLang: "ua",
    marketsTag: {
      ua: "США, Європа та Корея до Польщі й України",
      ru: "США, Европа и Корея в Польшу и Украину",
      pl: "USA, Europa i Korea do Polski oraz Ukrainy",
    },
  },
  "das-auto": {
    slug: "das-auto",
    name: "DAS Auto Group",
    city: "Warszawa",
    phone: "+48 500 000 000",
    whatsapp: "48500000000",
    telegram: "das_auto_group",
    instagram: "das.auto.group",
    defaultOrigin: "eu",
    defaultDest: "pl",
    defaultLang: "ru",
    marketsTag: {
      ua: "Підбір та пригон авто з Німеччини, Нідерландів і Польщі",
      ru: "Подбор и пригон авто из Германии, Нидерландов и Польши",
      pl: "Dobór i sprowadzanie aut z Niemiec, Holandii i Polski",
    },
  },
};

export interface CaseVehicle {
  id: string;
  model: string;
  year: number;
  engine: string;
  originCode: "USA" | "DE" | "KR";
  image: string;
  turnkeyEur: number;
  marketPlEur: number;
  spec: Record<Lang, string>;
}

export const CASE_VEHICLES: CaseVehicle[] = [
  {
    id: "bmw-g30",
    model: "BMW 540i xDrive G30",
    year: 2021,
    engine: "3.0 Benzyna, 340 hp",
    originCode: "USA",
    image: "/images/case-bmw-g20.jpg",
    turnkeyEur: 31800,
    marketPlEur: 39500,
    spec: {
      ua: "Аукціон IAAI, мінімальне пошкодження бампера, M-Sport пакет, пробіг 48 тис. км",
      ru: "Аукцион IAAI, минимальное повреждение бампера, M-Sport пакет, пробег 48 тыс. км",
      pl: "Aukcja IAAI, drobna szkoda zderzaka, pakiet M-Sport, przebieg 48 tys. km",
    },
  },
  {
    id: "rr-sport",
    model: "Range Rover Sport 3.0 HSE",
    year: 2020,
    engine: "3.0 Diesel, 306 hp",
    originCode: "DE",
    image: "/images/case-audi-q7.jpg",
    turnkeyEur: 42400,
    marketPlEur: 48900,
    spec: {
      ua: "Дилерський лізинг із Мюнхена, рідна фарба, повна сервісна історія, 3-рівнева діагностика",
      ru: "Дилерский лизинг из Мюнхена, родной окрас, полная сервисная история, 3-уровневая диагностика",
      pl: "Leasing dealerski z Monachium, oryginalny lakier, pełna historia ASO, 3-etapowa inspekcja",
    },
  },
  {
    id: "bmw-m440",
    model: "BMW M440i Coupe G22",
    year: 2022,
    engine: "3.0 Mild-Hybrid, 374 hp",
    originCode: "USA",
    image: "/images/case-audi-a4.jpg",
    turnkeyEur: 38200,
    marketPlEur: 47000,
    spec: {
      ua: "Аукціон Copart, пільговий акциз у Польщі на м'який гібрид, пробіг 31 тис. км",
      ru: "Аукцион Copart, льготный акциз в Польше на мягкий гибрид, пробег 31 тыс. км",
      pl: "Aukcja Copart, obniżona akcyza w Polsce dla miękkiej hybrydy, przebieg 31 tys. km",
    },
  },
  {
    id: "hyundai-avante",
    model: "Hyundai Avante CN7",
    year: 2021,
    engine: "1.6 Benzyna, 123 hp",
    originCode: "KR",
    image: "/images/case-tiguan.jpg",
    turnkeyEur: 14900,
    marketPlEur: 18400,
    spec: {
      ua: "Внутрішній ринок Південної Кореї (Encar), цілий кузов без ДТП, багата комплектація",
      ru: "Внутренний рынок Южной Кореи (Encar), целый кузов без ДТП, богатая комплектация",
      pl: "Rynek wewnętrzny Korei Południowej (Encar), bezwypadkowy egzemplarz, bogate wyposażenie",
    },
  },
];

export interface CostBreakdown {
  currencySymbol: "$" | "€";
  inputAmount: number;
  vehicleEur: number;
  auctionFeeEur: number;
  logisticsEur: number;
  customsDutyVatEur: number;
  exciseTaxEur: number;
  agencyFeeEur: number;
  totalEur: number;
  totalDisplay: number;
  totalPln: number;
  estimatedMarketSavingDisplay: number;
  exciseRateLabel: string;
}

const EUR_TO_PLN = 4.28;
const USD_TO_EUR = 0.92;

export function calculateTurnkeyImport(params: {
  inputPrice: number;
  currency: "usd" | "eur";
  origin: SourceMarket;
  dest: DestCountry;
  engine: EngineCategory;
}): CostBreakdown {
  const rawInput = Math.max(0, Math.min(250000, Math.round(params.inputPrice || 0)));
  const effectiveEur =
    params.currency === "usd" ? Math.round(rawInput * USD_TO_EUR) : rawInput;
  const price = Math.max(1000, effectiveEur);
  const toDisplay = (eurVal: number) =>
    params.currency === "usd" ? Math.round(eurVal / USD_TO_EUR) : eurVal;

  // Auction / export documentation fee
  const auctionFeeEur =
    params.origin === "usa"
      ? Math.round(580 + price * 0.035)
      : params.origin === "kr"
        ? 490
        : 220;

  // Sea + inland transport to PL/UA
  const logisticsEur =
    params.origin === "usa"
      ? params.dest === "pl"
        ? 1950
        : 2350
      : params.origin === "kr"
        ? params.dest === "pl"
          ? 2100
          : 2450
        : params.dest === "pl"
          ? 680
          : 1150;

  const cifBase = price + auctionFeeEur + logisticsEur * 0.6;

  let customsDutyVatEur = 0;
  let exciseTaxEur = 0;
  let exciseRateLabel = "3.1%";

  if (params.dest === "pl") {
    // Non-EU imports (USA / Korea) cleared via Bremerhaven (10% duty + 19% DE import VAT) or Rotterdam
    if (params.origin !== "eu") {
      const duty = params.engine === "ev" ? cifBase * 0.1 : cifBase * 0.1;
      const importVat = (cifBase + duty) * 0.19;
      customsDutyVatEur = Math.round(duty + importVat + 350); // + customs broker
    } else {
      // Intra-EU (DE / NL -> PL): 0% customs duty, only translation & technical inspection (~180 EUR)
      customsDutyVatEur = 180;
    }

    // Polish Akcyza rules
    if (params.engine === "ev") {
      exciseTaxEur = 0;
      exciseRateLabel = "0% EV";
    } else if (params.engine === "hybrid") {
      exciseTaxEur = Math.round(price * 0.0155);
      exciseRateLabel = "1.55%";
    } else if (params.engine === "under2") {
      exciseTaxEur = Math.round(price * 0.031);
      exciseRateLabel = "3.1%";
    } else {
      exciseTaxEur = Math.round(price * 0.186);
      exciseRateLabel = "18.6%";
    }
  } else {
    // Destination: Ukraine (10% duty + excise + 20% VAT)
    if (params.engine === "ev") {
      customsDutyVatEur = 250; // broker + pension fund minimal
      exciseTaxEur = 220;
      exciseRateLabel = "EV UA";
    } else {
      const duty = cifBase * 0.1;
      exciseTaxEur =
        params.engine === "under2"
          ? 450
          : params.engine === "hybrid"
            ? 350
            : 1250;
      const vat = (cifBase + duty + exciseTaxEur) * 0.2;
      customsDutyVatEur = Math.round(duty + vat + 300);
      exciseRateLabel = "Мито + ПДВ 20%";
    }
  }

  const agencyFeeEur = params.origin === "eu" ? 750 : 950;
  const totalEur =
    price +
    auctionFeeEur +
    logisticsEur +
    customsDutyVatEur +
    exciseTaxEur +
    agencyFeeEur;

  const totalPln = Math.round(totalEur * EUR_TO_PLN);
  const estimatedMarketSavingEur =
    params.origin === "eu"
      ? Math.round(totalEur * 0.12)
      : Math.round(totalEur * 0.22);

  return {
    currencySymbol: params.currency === "usd" ? "$" : "€",
    inputAmount: rawInput,
    vehicleEur: toDisplay(price),
    auctionFeeEur: toDisplay(auctionFeeEur),
    logisticsEur: toDisplay(logisticsEur),
    customsDutyVatEur: toDisplay(customsDutyVatEur),
    exciseTaxEur: toDisplay(exciseTaxEur),
    agencyFeeEur: toDisplay(agencyFeeEur),
    totalEur,
    totalDisplay: toDisplay(totalEur),
    totalPln,
    estimatedMarketSavingDisplay: toDisplay(estimatedMarketSavingEur),
    exciseRateLabel,
  };
}

export const COPY = {
  ua: {
    navCalc: "Калькулятор",
    navCases: "Привезені авто",
    navSteps: "Етапи роботи",
    navInspect: "Перевірка",
    navCta: "Підібрати авто",
    heroTitle: "Пригон та підбір авто під ключ без прихованих витрат",
    heroSubtitle:
      "Перевіряємо історію й технічний стан до покупки, викуповуємо лот і доставляємо розмитнене авто у ваше місто за договором.",
    heroPrimary: "Розрахувати бюджет під ключ",
    heroSecondary: "Дивитися привезені авто",
    calcHeading: "Онлайн-калькулятор пригону та акцизу",
    calcSub:
      "Оберіть країну викупу, куди доставляємо авто та об'єм двигуна, щоб одразу побачити повний кошторис із митницею й логістикою.",
    originLabel: "Звідки веземо",
    originUsa: "США (Copart / IAAI)",
    originEu: "Європа (DE / NL)",
    originKr: "Корея (Encar)",
    destLabel: "Країна реєстрації",
    destPl: "Польща (Акциз PL)",
    destUa: "Україна (Мито + ПДВ)",
    engineLabel: "Тип та об'єм двигуна",
    engUnder2: "До 2.0 л (бензин / дизель)",
    engOver2: "Понад 2.0 л",
    engHybrid: "Гібрид до 2.0 л",
    engEv: "Електромобіль (EV)",
    lotPriceLabel: "Введіть ціну авто (лот або оголошення)",
    lotPriceHint: "Впишіть точну суму лота з Copart, IAAI, mobile.de або оберіть швидкий бюджет",
    rowLot: "Вартість автомобіля",
    rowAuction: "Аукціонний збір / експортні документи",
    rowLogistics: "Доставка (море / автовоз до міста)",
    rowCustoms: "Митниця, ПДВ та брокер",
    rowExcise: "Акцизний збір",
    rowAgency: "Супровід та 3-рівнева перевірка",
    totalTurnkey: "Орієнтовно під ключ",
    savingBadge: "Вигода відносно місцевого ринку ~",
    sendCalcBtn: "Отримати точний підбір у цей бюджет",
    casesHeading: "Приклади привезених авто та економія",
    casesSub:
      "Реальне порівняння фінальної вартості авто під ключ із цінами аналогічних комплектацій на Otomoto в Польщі.",
    turnkeyLabel: "Під ключ",
    marketLabel: "Ринок Польщі",
    UkrmarketLabel: "Ринок України",
    savedLabel: "Економія",
    stepsHeading: "Як проходить пригон авто за 6 етапів",
    steps: [
      {
        num: "01",
        title: "Заявка та договір",
        text: "Фіксуємо бюджет, комплектацію, допустимий пробіг і підписуємо офіційний договір із прозорою комісією.",
      },
      {
        num: "02",
        title: "3-рівнева перевірка до торгів",
        text: "Звіряємо бази Carfax / AutoDNA, сервісну історію дилера, реальні фото пошкоджень або виїзну діагностику в ЄС.",
      },
      {
        num: "03",
        title: "Викуп без переплат",
        text: "Торгуємося на закритих аукціонах США й Кореї або викуповуємо авто напряму у європейського лізингу за інвойсом.",
      },
      {
        num: "04",
        title: "Застрахована логістика",
        text: "Фотозвіт на кожному етапі навантаження, страхування в дорозі та доставка в порт ЄС або одразу лаветою в Польщу.",
      },
      {
        num: "05",
        title: "Розмитнення та акциз",
        text: "Наш брокер закриває митне оформлення в Бремерхафені / Роттердамі, рахує польський акциз або українське мито.",
      },
      {
        num: "06",
        title: "СТО, сертифікація та видача",
        text: "За потреби відновлюємо авто на партнерському СТО, готуємо документи для реєстрації й передаємо ключі.",
      },
    ],
    inspectHeading: "Що входить у 3-рівневу перевірку перед покупкою",
    inspectPoints: [
      {
        title: "Юридична чистота та Carfax / AutoDNA",
        text: "Перевіряємо кількість власників, страхові випадки, застави, скручені пробіги та приховані тотали чи утоплення.",
      },
      {
        title: "Комп'ютерна та кузовна діагностика",
        text: "Для авто з ЄС виїжджає експерт із товщиноміром та OBD-сканером: відеозвіт двигуна, КПП, підвіски й лакофарбового покриття.",
      },
      {
        title: "Точний кошторис ремонту до ставки",
        text: "Для авто зі США дефектуємо запчастини за каталогом наперед, щоб фінальна сума під ключ не вийшла за рамки вашого бюджету.",
      },
    ],
    leadHeading: "Залиште запит на безкоштовний прорахунок 3 варіантів авто",
    leadSub:
      "Менеджер підбере 3 актуальні лоти під ваш бюджет із повним розрахунком доставки й митниці та надішле у зручний месенджер.",
    fieldName: "Ваше ім'я",
    fieldPhone: "Телефон (WhatsApp або Telegram)",
    fieldModel: "Бажана марка / модель або кузов",
    fieldModelPh: "Наприклад: BMW G30, Audi Q5, кросовер від 2020 р.",
    fieldBudget: "Бюджет під ключ (EUR)",
    fieldBudgetUSD: "Бюджет під ключ (USD)",
    submitLead: "Отримати 3 варіанти авто з розрахунком",
    sentTitle: "Заявку сформовано",
    sentSub:
      "Натисніть кнопку нижче, щоб миттєво надіслати ваші параметри менеджеру у WhatsApp або Telegram.",
    openWa: "Надіслати у WhatsApp",
    openTg: "Надіслати у Telegram",
    footerCredits: "Фотографії ілюстративні via Unsplash",
  },
  ru: {
    navCalc: "Калькулятор",
    navCases: "Привезённые авто",
    navSteps: "Этапы работы",
    navInspect: "Проверка",
    navCta: "Подобрать авто",
    heroTitle: "Пригон и подбор авто под ключ без скрытых переплат",
    heroSubtitle:
      "Проверяем историю и техническое состояние до покупки, выкупаем автомобиль и доставляем растаможенную машину в ваш город по договору.",
    heroPrimary: "Рассчитать бюджет под ключ",
    heroSecondary: "Смотреть привезённые авто",
    calcHeading: "Онлайн-калькулятор пригона и акциза",
    calcSub:
      "Выберите страну выкупа, страну регистрации и объём двигателя, чтобы сразу увидеть полную смету с таможней и логистикой.",
    originLabel: "Откуда везём",
    originUsa: "США (Copart / IAAI)",
    originEu: "Европа (DE / NL)",
    originKr: "Корея (Encar)",
    destLabel: "Страна регистрации",
    destPl: "Польша (Акциз PL)",
    destUa: "Украина (Пошлина + НДС)",
    engineLabel: "Тип и объём двигателя",
    engUnder2: "До 2.0 л (бензин / дизель)",
    engOver2: "Свыше 2.0 л",
    engHybrid: "Гибрид до 2.0 л",
    engEv: "Электромобиль (EV)",
    lotPriceLabel: "Введите цену авто (лот или объявление)",
    lotPriceHint: "Впишите точную сумму лота с Copart, IAAI, mobile.de или выберите быстрый бюджет",
    rowLot: "Стоимость автомобиля",
    rowAuction: "Аукционный сбор / экспортные документы",
    rowLogistics: "Доставка (море / автовоз до города)",
    rowCustoms: "Таможня, НДС и брокер",
    rowExcise: "Акцизный сбор",
    rowAgency: "Сопровождение и 3-уровневая проверка",
    totalTurnkey: "Ориентировочно под ключ",
    savingBadge: "Выгода относительно местного рынка ~",
    sendCalcBtn: "Получить точный подбор в этот бюджет",
    casesHeading: "Примеры привезённых авто и экономия",
    casesSub:
      "Реальное сравнение финальной стоимости авто под ключ с ценами аналогичных комплектаций на Otomoto в Польше.",
    turnkeyLabel: "Под ключ",
    marketLabel: "Рынок Польши",
    UkrmarketLabel: "Рынок Польши",
    savedLabel: "Экономия",
    stepsHeading: "Как проходит пригон авто за 6 этапов",
    steps: [
      {
        num: "01",
        title: "Заявка и договор",
        text: "Фиксируем бюджет, комплектацию, допустимый пробег и подписываем официальный договор с прозрачной комиссией.",
      },
      {
        num: "02",
        title: "3-уровневая проверка до покупки",
        text: "Сверяем базы Carfax / AutoDNA, дилерскую историю, реальные фото повреждений или выездную диагностику в ЕС.",
      },
      {
        num: "03",
        title: "Выкуп без переплат",
        text: "Торгуемся на закрытых аукционах США и Кореи либо выкупаем авто напрямую у европейского лизинга по инвойсу.",
      },
      {
        num: "04",
        title: "Застрахованная логистика",
        text: "Фотоотчёт на каждом этапе погрузки, страховка в пути и доставка в порт ЕС или сразу автовозом в Польшу.",
      },
      {
        num: "05",
        title: "Растаможка и акциз",
        text: "Наш брокер закрывает таможенное оформление в Бремерхафене / Роттердаме, считает польский акциз или украинскую таможню.",
      },
      {
        num: "06",
        title: "СТО, сертификация и выдача",
        text: "При необходимости восстанавливаем авто на партнёрском СТО, готовим пакет документов для регистрации и передаём ключи.",
      },
    ],
    inspectHeading: "Что входит в 3-уровневую проверку перед покупкой",
    inspectPoints: [
      {
        title: "Юридическая чистота и Carfax / AutoDNA",
        text: "Проверяем количество владельцев, страховые случаи, залоги, скрученные пробеги и скрытый тотал или утопление.",
      },
      {
        title: "Компьютерная и кузовная диагностика",
        text: "По машинам в ЕС выезжает эксперт с толщиномером и OBD-сканером: видеоотчёт по двигателю, КПП, подвеске и окрасу.",
      },
      {
        title: "Точная смета ремонта до ставки",
        text: "Для авто из США дефектуем запчасти заранее, чтобы финальная сумма под ключ не вышла за рамки вашего бюджета.",
      },
    ],
    leadHeading: "Оставьте запрос на бесплатный расчёт 3 вариантов авто",
    leadSub:
      "Менеджер подберёт 3 актуальных автомобиля под ваш бюджет с полным расчётом доставки и таможни и пришлёт в удобный мессенджер.",
    fieldName: "Ваше имя",
    fieldPhone: "Телефон (WhatsApp или Telegram)",
    fieldModel: "Желаемая марка / модель или кузов",
    fieldModelPh: "Например: BMW G30, Audi Q5, кроссовер от 2020 г.",
    fieldBudget: "Бюджет под ключ (EUR)",
     fieldBudgetUSD: "Бюджет под ключ (USD)",
    submitLead: "Получить 3 варианта авто с расчётом",
    sentTitle: "Заявка сформирована",
    sentSub:
      "Нажмите кнопку ниже, чтобы мгновенно отправить ваши параметры менеджеру в WhatsApp или Telegram.",
    openWa: "Отправить в WhatsApp",
    openTg: "Отправить в Telegram",
    footerCredits: "Фотографии иллюстративные via Unsplash",
  },
  pl: {
    navCalc: "Kalkulator",
    navCases: "Sprowadzone auta",
    navSteps: "Etapy importu",
    navInspect: "Weryfikacja",
    navCta: "Zamów wycenę",
    heroTitle: "Import i dobór aut pod klucz bez ukrytych kosztów",
    heroSubtitle:
      "Weryfikujemy historię oraz stan techniczny przed zakupem, licytujemy pojazd i dostarczamy opłacone auto pod Twój dom na podstawie umowy.",
    heroPrimary: "Oblicz budżet pod klucz",
    heroSecondary: "Zobacz sprowadzone auta",
    calcHeading: "Kalkulator importu i akcyzy online",
    calcSub:
      "Wybierz rynek zakupu, kraj rejestracji oraz pojemność silnika, aby od razu zobaczyć pełny kosztorys z cłem, akcyzą i transportem.",
    originLabel: "Skąd sprowadzamy",
    originUsa: "USA (Copart / IAAI)",
    originEu: "Europa (DE / NL)",
    originKr: "Korea (Encar)",
    destLabel: "Kraj rejestracji",
    destPl: "Polska (Akcyza PL)",
    destUa: "Ukraina (Cło + VAT)",
    engineLabel: "Rodzaj i pojemność silnika",
    engUnder2: "Do 2.0 l (benzyna / diesel)",
    engOver2: "Powyżej 2.0 l",
    engHybrid: "Hybryda do 2.0 l",
    engEv: "Samochód elektryczny (EV)",
    lotPriceLabel: "Wpisz cenę auta (aukcja lub ogłoszenie)",
    lotPriceHint: "Podaj dokładną kwotę z Copart, IAAI, mobile.de lub wybierz szybki próg",
    rowLot: "Cena zakupu pojazdu",
    rowAuction: "Opłata aukcyjna / dokumenty eksportowe",
    rowLogistics: "Transport (fracht morski / laweta pod dom)",
    rowCustoms: "Odprawa celna, VAT oraz agencja celna",
    rowExcise: "Podatek akcyzowy",
    rowAgency: "Obsługa kompleksowa i 3-etapowa weryfikacja",
    totalTurnkey: "Szacunkowo pod klucz",
    savingBadge: "Oszczędność względem rynku lokalnego ~",
    sendCalcBtn: "Zamów dobór aut w tym budżecie",
    casesHeading: "Przykłady sprowadzonych aut i oszczędność",
    casesSub:
      "Porównanie całkowitego kosztu sprowadzenia auta pod klucz z cenami analogicznych egzemplarzy na Otomoto w Polsce.",
    turnkeyLabel: "Pod klucz",
    marketLabel: "Rynek w Polsce",
    UkrmarketLabel: "Rynek w Polsce",
    savedLabel: "Oszczędzasz",
    stepsHeading: "Jak wygląda import auta w 6 krokach",
    steps: [
      {
        num: "01",
        title: "Konsultacja i umowa",
        text: "Ustalamy budżet, wersję wyposażenia oraz maksymalny przebieg i podpisujemy przejrzystą umowę ze stałą prowizją.",
      },
      {
        num: "02",
        title: "3-etapowa weryfikacja przed zakupem",
        text: "Sprawdzamy raporty Carfax / AutoDNA, historię serwisową ASO, zdjęcia szkód lub wykonujemy oględziny na miejscu w UE.",
      },
      {
        num: "03",
        title: "Bezpieczny zakup bez przepłacania",
        text: "Licytujemy na zamkniętych aukcjach w USA i Korei lub kupujemy auto bezpośrednio z europejskiego leasingu na fakturę.",
      },
      {
        num: "04",
        title: "Ubezpieczony transport",
        text: "Dokumentacja zdjęciowa z załadunku, pełne ubezpieczenie cargo oraz dostawa do portu w UE i lawetą pod wskazany adres.",
      },
      {
        num: "05",
        title: "Odprawa celna i akcyza",
        text: "Nasza agencja celna realizuje odprawę w Bremerhaven / Rotterdamie oraz przygotowuje deklarację akcyzową w Polsce.",
      },
      {
        num: "06",
        title: "Serwis, konwersja EU i wydanie auta",
        text: "W razie potrzeby naprawiamy auto w warsztacie partnerskim, dostosowujemy oświetlenie do norm UE i przekazujemy kluczyki.",
      },
    ],
    inspectHeading: "Co obejmuje 3-etapowa weryfikacja pojazdu",
    inspectPoints: [
      {
        title: "Historia prawna oraz Carfax / AutoDNA",
        text: "Weryfikujemy liczbę właścicieli, historię szkód ubezpieczeniowych, zastawy, korekty licznika oraz szkody powodziowe.",
      },
      {
        title: "Diagnostyka komputerowa i pomiar lakieru",
        text: "Przy autach z UE nasz rzeczoznawca sprawdza powłokę lakierniczą, silnik, skrzynię biegów i zawieszenie z raportem wideo.",
      },
      {
        title: "Kosztorys części przed licytacją",
        text: "Przy imporcie z USA wyceniamy części zamienne jeszcze przed oddaniem oferty, aby utrzymać założony budżet pod klucz.",
      },
    ],
    leadHeading: "Zamów bezpłatną wycenę 3 egzemplarzy w Twoim budżecie",
    leadSub:
      "Opiekun dobierze 3 aktualne oferty z pełnym wyliczeniem transportu, cła i akcyzy oraz wyśle je na WhatsApp lub Telegram.",
    fieldName: "Imię",
    fieldPhone: "Telefon (WhatsApp lub Telegram)",
    fieldModel: "Poszukiwana marka / model lub nadwozie",
    fieldModelPh: "Np. BMW G30, Audi Q5, SUV od 2020 r.",
    fieldBudget: "Budżet pod klucz (EUR)",
    fieldBudgetUSD: "Budżet pod klucz (USD)",
    submitLead: "Otrzymaj 3 propozycje aut z kosztorysem",
    sentTitle: "Zapytanie gotowe do wysyłki",
    sentSub:
      "Kliknij poniżej, aby wysłać wybrane parametry bezpośrednio do opiekuna na WhatsApp lub Telegram.",
    openWa: "Wyślij przez WhatsApp",
    openTg: "Wyślij przez Telegram",
    footerCredits: "Zdjęcia poglądowe via Unsplash",
  },
} as const;
