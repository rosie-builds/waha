export const site = {
  name: { ar: 'واحة للتطوير العقاري', en: 'Waha Developments' },
  nameShort: { ar: 'واحة', en: 'WAHA' },
  tagline: { ar: 'مجتمعات تُبنى لتبقى', en: 'Communities built to last' },
  founded: 2008,
  phone: '+20 100 214 7788',
  phoneHref: '+201002147788',
  whatsapp: '+201002147788',
  email: 'sales@wahadevelopments.example',
  hq: {
    ar: 'برج واحة، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة',
    en: 'Waha Tower, North 90th Street, Fifth Settlement, New Cairo',
  },
  west: {
    ar: 'مكتب بيع سرايا واحة، محور الشيخ زايد، الجيزة',
    en: 'Saraya Waha sales office, Sheikh Zayed axis, Giza',
  },
  hours: { ar: 'السبت – الخميس، ١٠ ص – ٨ م', en: 'Saturday – Thursday, 10am – 8pm' },
};

export const stats = [
  { value: 18, suffix: { ar: '', en: '' }, label: { ar: 'سنة في السوق المصري', en: 'years in the Egyptian market' } },
  { value: 11, label: { ar: 'مجتمعًا تم تسليمه', en: 'communities delivered' } },
  { value: 2400, label: { ar: 'وحدة مسلّمة لعملائها', en: 'homes handed over' } },
  { value: 94, suffix: { ar: '٪', en: '%' }, label: { ar: 'نسبة الاستلام في الموعد', en: 'on-time handover rate' } },
];

export const amenities = [
  { key: 'club', icon: 'club', ar: 'كلوب هاوس', en: 'Clubhouse' },
  { key: 'pools', icon: 'pool', ar: 'حمامات سباحة', en: 'Swimming pools' },
  { key: 'gym', icon: 'gym', ar: 'جيم وصالة رياضية', en: 'Gym & fitness studio' },
  { key: 'kids', icon: 'kids', ar: 'مناطق أطفال آمنة', en: 'Safe children areas' },
  { key: 'track', icon: 'track', ar: 'مسار للمشي والجري', en: 'Walking & jogging track' },
  { key: 'retail', icon: 'retail', ar: 'منطقة تجارية', en: 'Retail strip' },
  { key: 'security', icon: 'security', ar: 'أمن على مدار الساعة', en: '24/7 security' },
  { key: 'gardens', icon: 'garden', ar: 'حدائق ومساحات خضراء', en: 'Gardens & green space' },
];

export const whyBuy = [
  {
    num: '01',
    title: { ar: 'استلام في الموعد', en: 'Delivered on the date we sign' },
    body: {
      ar: '٩٤٪ من الوحدات في المجتمعات الـ١١ التي سلّمناها تم تسليمها في التاريخ التعاقدي، والمتبقي بفروق أيام لا شهور.',
      en: '94% of homes across the 11 communities we delivered were handed over on the contractual date. The rest slipped by days, not months.',
    },
  },
  {
    num: '02',
    title: { ar: 'تقسيط داخلي حتى ٩ سنوات', en: 'In-house installments up to 9 years' },
    body: {
      ar: 'تقسيط مباشر من المطوّر بدون فوائد بنكية، وبمقدم يبدأ من ٥٪، مع إمكانية السداد الربع سنوي.',
      en: 'Direct installments from the developer with no bank interest, down payments from 5%, and an option to pay quarterly.',
    },
  },
  {
    num: '03',
    title: { ar: 'إدارة مجتمع بعد التسليم', en: 'The community is managed after handover' },
    body: {
      ar: 'فريق إدارة مرافق دائم وتطبيق للسكان للصيانة والحجوزات والشكاوى، بدل ما تدير الكمبوند بنفسك.',
      en: 'A permanent facility-management team and a residents app for maintenance, bookings and complaints, so you are not running the compound yourself.',
    },
  },
  {
    num: '04',
    title: { ar: 'مواقع داخل المدن الجديدة', en: 'Inside the new cities, not on their edge' },
    body: {
      ar: 'كل مشروع على محور رئيسي، على ٦ – ١٠ دقائق من المدارس والجامعات والمستشفيات ومنافذ الطريق الدائري.',
      en: 'Every project sits on a main axis, 6 to 10 minutes from schools, universities, hospitals and the Ring Road.',
    },
  },
];

export const developments = [
  {
    slug: 'waha-gardens',
    name: { ar: 'واحة جاردنز', en: 'Waha Gardens' },
    short: { ar: 'كمبوند سكني منخفض الارتفاع حول بحيرة مركزية', en: 'A low-rise gated community around a central lagoon' },
    city: 'new-cairo',
    district: { ar: 'التجمع الخامس، القاهرة الجديدة', en: 'Fifth Settlement, New Cairo' },
    type: 'compound',
    delivery: 2027,
    priceFrom: 8900000,
    land: 42,
    units: 380,
    hero: '/img/dev-gardens.webp',
    gallery: ['/img/dev-gardens.webp', '/img/interior-living.webp', '/img/amenity-pool.webp'],
    intro: {
      ar: '٤٢ فدانًا على محور التسعين الشمالي، مباني منخفضة الارتفاع بحد أقصى ثلاثة أدوار، وبحيرة بطول ٢٠٠ متر في قلب المشروع. ٣٨٠ وحدة فقط، كل واحدة بحديقة أو تراس خاص، ومساحات مبنية لا تتجاوز ٢٢٪ من الأرض.',
      en: 'Forty-two feddan on the North 90th axis: buildings of no more than three floors, a 200-metre lagoon at the centre, and only 380 homes, each with a private garden or terrace. Built-up area stays under 22% of the land.',
    },
    highlights: [
      { ar: 'بحيرة مركزية بطول ٢٠٠ متر وممشى محيط بها', en: '200-metre central lagoon with a looped promenade' },
      { ar: 'مساحات مبنية ٢٢٪ فقط من إجمالي الأرض', en: 'Built-up area of just 22% of the site' },
      { ar: 'كل وحدة بحديقة أو تراس خاص', en: 'Every home has a private garden or terrace' },
      { ar: 'استلام ٢٠٢٧ مع إمكانية المعاينة على الطبيعة', en: 'Handover in 2027, with site visits available now' },
    ],
    unitTypes: [
      { key: 'garden-apartment', name: { ar: 'شقة بحديقة', en: 'Garden apartment' }, beds: 2, areaFrom: 128, areaTo: 145, priceFrom: 8900000, delivery: 2027 },
      { key: 'townhouse', name: { ar: 'تاون هاوس', en: 'Townhouse' }, beds: 3, areaFrom: 210, areaTo: 240, priceFrom: 14500000, delivery: 2027 },
      { key: 'villa', name: { ar: 'فيلا مستقلة', en: 'Standalone villa' }, beds: 4, areaFrom: 320, areaTo: 360, priceFrom: 24800000, delivery: 2027 },
    ],
    plans: [
      { down: 5, years: 8, discount: 0 },
      { down: 10, years: 7, discount: 3 },
      { down: 20, years: 6, discount: 5 },
    ],
    amenities: ['club', 'pools', 'gym', 'kids', 'track', 'retail', 'security', 'gardens'],
    distances: [
      { label: { ar: 'الجامعة الأمريكية بالتجمع', en: 'American University in Cairo' }, minutes: 6 },
      { label: { ar: 'محور التسعين الشمالي', en: 'North 90th Street axis' }, minutes: 2 },
      { label: { ar: 'الطريق الدائري', en: 'Ring Road' }, minutes: 10 },
      { label: { ar: 'مطار القاهرة الدولي', en: 'Cairo International Airport' }, minutes: 18 },
    ],
  },
  {
    slug: 'saraya-waha',
    name: { ar: 'سرايا واحة', en: 'Saraya Waha' },
    short: { ar: 'فلل على أرض مرتفعة في الشيخ زايد', en: 'Villas on raised ground in Sheikh Zayed' },
    city: 'sheikh-zayed',
    district: { ar: 'الشيخ زايد، غرب القاهرة', en: 'Sheikh Zayed, West Cairo' },
    type: 'compound',
    delivery: 2028,
    priceFrom: 12500000,
    land: 68,
    units: 210,
    hero: '/img/dev-saraya.webp',
    gallery: ['/img/dev-saraya.webp', '/img/interior-kitchen.webp', '/img/amenity-garden.webp'],
    intro: {
      ar: '٦٨ فدانًا على أرض مرتفعة تطل على غرب القاهرة، ٢١٠ فيلا فقط بمساحات تبدأ من ٢١٥ مترًا. الشوارع الداخلية ١٢ مترًا كحد أدنى، وممرات مشي منفصلة عن حركة السيارات.',
      en: 'Sixty-eight feddan on raised ground overlooking West Cairo, with only 210 villas from 215 square metres. Internal streets are 12 metres wide at minimum, and pedestrian paths run separately from cars.',
    },
    highlights: [
      { ar: 'أرض مرتفعة بفارق ١٢ مترًا عن المحور', en: 'Raised ground, 12 metres above the main axis' },
      { ar: '٢١٠ فيلا فقط على ٦٨ فدانًا', en: 'Only 210 villas across 68 feddan' },
      { ar: 'شوارع داخلية ١٢ مترًا وممرات مشي منفصلة', en: '12-metre internal streets with separate walking paths' },
      { ar: 'استلام ٢٠٢٨ وتقسيط حتى ٩ سنوات', en: 'Handover 2028, installments up to 9 years' },
    ],
    unitTypes: [
      { key: 'townhouse', name: { ar: 'تاون هاوس', en: 'Townhouse' }, beds: 3, areaFrom: 215, areaTo: 230, priceFrom: 12500000, delivery: 2028 },
      { key: 'twin-house', name: { ar: 'توين هاوس', en: 'Twin house' }, beds: 3, areaFrom: 240, areaTo: 265, priceFrom: 16200000, delivery: 2028 },
      { key: 'villa', name: { ar: 'فيلا مستقلة', en: 'Standalone villa' }, beds: 4, areaFrom: 380, areaTo: 420, priceFrom: 29500000, delivery: 2028 },
    ],
    plans: [
      { down: 10, years: 9, discount: 0 },
      { down: 15, years: 8, discount: 4 },
      { down: 25, years: 6, discount: 7 },
    ],
    amenities: ['club', 'pools', 'gym', 'kids', 'track', 'security', 'gardens'],
    distances: [
      { label: { ar: 'محور الشيخ زايد', en: 'Sheikh Zayed axis' }, minutes: 3 },
      { label: { ar: 'مول العرب', en: 'Mall of Arabia' }, minutes: 12 },
      { label: { ar: 'طريق مصر – إسكندرية الصحراوي', en: 'Cairo–Alexandria desert road' }, minutes: 8 },
      { label: { ar: 'الجامعة الألمانية', en: 'German University in Cairo' }, minutes: 15 },
    ],
  },
  {
    slug: 'waha-heights',
    name: { ar: 'واحة هايتس', en: 'Waha Heights' },
    short: { ar: 'أبراج سكنية في مستقبل سيتي', en: 'Residential towers in Mostakbal City' },
    city: 'new-cairo',
    district: { ar: 'مستقبل سيتي، القاهرة الجديدة', en: 'Mostakbal City, New Cairo' },
    type: 'towers',
    delivery: 2026,
    priceFrom: 5400000,
    land: 14,
    units: 520,
    hero: '/img/dev-heights.webp',
    gallery: ['/img/dev-heights.webp', '/img/interior-living.webp', '/img/amenity-garden.webp'],
    intro: {
      ar: 'ثلاثة أبراج من ١٢ دورًا على ١٤ فدانًا، بوديوم مشترك بحدائق ومسبح، ووحدات تبدأ من ٦٢ مترًا. أول تسليمات المشروع في ٢٠٢٦، وبعض الوحدات جاهزة للاستلام الفوري.',
      en: 'Three twelve-storey towers on 14 feddan, sharing a landscaped podium with a pool. Homes start at 62 square metres, with first handovers in 2026 and a limited number of units ready to move into now.',
    },
    highlights: [
      { ar: 'وحدات جاهزة للاستلام الفوري', en: 'Ready-to-move units available now' },
      { ar: 'بوديوم بحدائق ومسبح مشترك', en: 'Shared podium with gardens and a pool' },
      { ar: 'أسانسيرات سريعة ومولد احتياطي لكل برج', en: 'High-speed lifts and a backup generator in each tower' },
      { ar: 'أصغر وحدة ٦٢ مترًا بمقدم ٥٪', en: 'Smallest unit 62 m², from a 5% down payment' },
    ],
    unitTypes: [
      { key: 'studio', name: { ar: 'استوديو', en: 'Studio' }, beds: 0, areaFrom: 62, areaTo: 68, priceFrom: 5400000, delivery: 2026 },
      { key: 'two-bed', name: { ar: 'شقة غرفتين', en: 'Two-bedroom apartment' }, beds: 2, areaFrom: 108, areaTo: 118, priceFrom: 7100000, delivery: 2026 },
      { key: 'three-bed', name: { ar: 'شقة ٣ غرف', en: 'Three-bedroom apartment' }, beds: 3, areaFrom: 145, areaTo: 160, priceFrom: 9600000, delivery: 2027 },
      { key: 'penthouse', name: { ar: 'بنتهاوس دوبلكس', en: 'Duplex penthouse' }, beds: 4, areaFrom: 220, areaTo: 240, priceFrom: 16400000, delivery: 2027 },
    ],
    plans: [
      { down: 5, years: 7, discount: 0 },
      { down: 10, years: 6, discount: 3 },
      { down: 30, years: 5, discount: 8 },
    ],
    amenities: ['pools', 'gym', 'kids', 'retail', 'security', 'gardens'],
    distances: [
      { label: { ar: 'الجامعة الأمريكية بالتجمع', en: 'American University in Cairo' }, minutes: 9 },
      { label: { ar: 'محور محمد بن زايد', en: 'Mohamed bin Zayed axis' }, minutes: 4 },
      { label: { ar: 'الطريق الدائري الإقليمي', en: 'Regional Ring Road' }, minutes: 11 },
      { label: { ar: 'العاصمة الإدارية', en: 'New Administrative Capital' }, minutes: 20 },
    ],
  },
  {
    slug: 'waha-walk',
    name: { ar: 'واحة ووك', en: 'Waha Walk' },
    short: { ar: 'مشروع مختلط: سكن ومحلات ومكاتب', en: 'Mixed-use: homes, retail and offices' },
    city: 'sheikh-zayed',
    district: { ar: 'الشيخ زايد، غرب القاهرة', en: 'Sheikh Zayed, West Cairo' },
    type: 'mixed-use',
    delivery: 2027,
    priceFrom: 7200000,
    land: 9,
    units: 185,
    hero: '/img/dev-walk.webp',
    gallery: ['/img/dev-walk.webp', '/img/interior-kitchen.webp', '/img/amenity-pool.webp'],
    intro: {
      ar: '٩ أفدنة على محور رئيسي في الشيخ زايد: طابق أرضي تجاري بمحلات ومقاهي، وفوقه شقق ومساحات مكتبية بمساحات مرنة. المشروع مصمم للعمل والخدمات قبل السكن، وده اللي يخلي الشارع حي طول اليوم.',
      en: 'Nine feddan on a main Sheikh Zayed axis: a retail ground floor of shops and cafés, with apartments and flexible office space above. The scheme is planned around services first, which keeps the street alive all day.',
    },
    highlights: [
      { ar: '٤٥ محلًا ومساحات مكتبية بمساحات مرنة', en: '45 retail units and flexible office space' },
      { ar: 'واجهات على محور رئيسي بحركة مباشرة', en: 'Frontage directly on a main axis' },
      { ar: 'مصاعد ومداخل منفصلة للسكن والمكاتب', en: 'Separate lifts and entrances for homes and offices' },
      { ar: 'استلام ٢٠٢٧ وتقسيط حتى ٨ سنوات', en: 'Handover 2027, installments up to 8 years' },
    ],
    unitTypes: [
      { key: 'loft', name: { ar: 'شقة لوفت', en: 'Loft apartment' }, beds: 1, areaFrom: 95, areaTo: 120, priceFrom: 7200000, delivery: 2027 },
      { key: 'office', name: { ar: 'وحدة مكتبية', en: 'Office unit' }, beds: 0, areaFrom: 70, areaTo: 110, priceFrom: 8400000, delivery: 2027 },
      { key: 'retail', name: { ar: 'محل تجاري', en: 'Retail unit' }, beds: 0, areaFrom: 45, areaTo: 90, priceFrom: 9800000, delivery: 2027 },
    ],
    plans: [
      { down: 10, years: 8, discount: 0 },
      { down: 20, years: 7, discount: 5 },
      { down: 35, years: 5, discount: 9 },
    ],
    amenities: ['retail', 'security', 'gardens', 'gym'],
    distances: [
      { label: { ar: 'محور الشيخ زايد', en: 'Sheikh Zayed axis' }, minutes: 2 },
      { label: { ar: 'مول العرب', en: 'Mall of Arabia' }, minutes: 10 },
      { label: { ar: 'الطريق الدائري', en: 'Ring Road' }, minutes: 12 },
      { label: { ar: 'الجامعة الألمانية', en: 'German University in Cairo' }, minutes: 13 },
    ],
  },
  {
    slug: 'waha-terrace',
    name: { ar: 'واحة تراس', en: 'Waha Terrace' },
    short: { ar: 'شقق بتراسات واسعة في التجمع الخامس', en: 'Apartments with wide planted terraces' },
    city: 'new-cairo',
    district: { ar: 'التجمع الخامس، القاهرة الجديدة', en: 'Fifth Settlement, New Cairo' },
    type: 'towers',
    delivery: 2026,
    priceFrom: 6100000,
    land: 11,
    units: 240,
    hero: '/img/dev-terrace.webp',
    gallery: ['/img/dev-terrace.webp', '/img/interior-living.webp', '/img/amenity-garden.webp'],
    intro: {
      ar: 'مبنى متدرج على ١١ فدانًا، كل شقة بتراس بعمق ٢.٥ مترًا على الأقل، والتراسات نفسها هي الواجهة. ٢٤٠ وحدة بين ٧٨ و٢٣٠ مترًا، بموقع على ٥ دقائق من محور التسعين.',
      en: 'A stepped building on 11 feddan where every apartment has a terrace at least 2.5 metres deep, and the terraces themselves form the facade. 240 homes between 78 and 230 square metres, five minutes from the 90th axis.',
    },
    highlights: [
      { ar: 'تراس بعمق ٢.٥ مترًا لكل وحدة', en: 'A terrace of at least 2.5 m depth on every unit' },
      { ar: 'حدائق على السطح لكل سكان المبنى', en: 'A shared roof garden for all residents' },
      { ar: 'وحدات جاهزة ووحدات استلام ٢٠٢٦', en: 'Ready units and 2026 handovers' },
      { ar: 'مقدم من ٥٪ وتقسيط حتى ٨ سنوات', en: 'Down payments from 5%, installments up to 8 years' },
    ],
    unitTypes: [
      { key: 'one-bed', name: { ar: 'شقة غرفة واحدة', en: 'One-bedroom apartment' }, beds: 1, areaFrom: 78, areaTo: 86, priceFrom: 6100000, delivery: 2026 },
      { key: 'two-bed', name: { ar: 'شقة غرفتين', en: 'Two-bedroom apartment' }, beds: 2, areaFrom: 118, areaTo: 132, priceFrom: 8200000, delivery: 2026 },
      { key: 'three-bed', name: { ar: 'شقة ٣ غرف', en: 'Three-bedroom apartment' }, beds: 3, areaFrom: 165, areaTo: 180, priceFrom: 11400000, delivery: 2026 },
      { key: 'garden-duplex', name: { ar: 'دوبلكس بحديقة', en: 'Garden duplex' }, beds: 4, areaFrom: 210, areaTo: 230, priceFrom: 15900000, delivery: 2027 },
    ],
    plans: [
      { down: 5, years: 8, discount: 0 },
      { down: 15, years: 7, discount: 4 },
      { down: 30, years: 5, discount: 9 },
    ],
    amenities: ['club', 'pools', 'gym', 'kids', 'retail', 'security', 'gardens'],
    distances: [
      { label: { ar: 'محور التسعين', en: '90th Street axis' }, minutes: 5 },
      { label: { ar: 'الجامعة الأمريكية بالتجمع', en: 'American University in Cairo' }, minutes: 7 },
      { label: { ar: 'الطريق الدائري', en: 'Ring Road' }, minutes: 11 },
      { label: { ar: 'مطار القاهرة الدولي', en: 'Cairo International Airport' }, minutes: 17 },
    ],
  },
];

export const testimonials = [
  {
    quote: {
      ar: 'حجزت شقة في واحة هايتس على الخريطة، وكنت متوقع تأخير زي أي مشروع تاني. استلمت في الميعاد بالظبط، والفرق اللي دفعته في التشطيب كان أقل من اللي كنت حاططه.',
      en: 'I bought off-plan at Waha Heights expecting the usual delay. The handover came on the exact date in the contract, and finishing cost less than I had budgeted.',
    },
    name: { ar: 'سارة م.', en: 'Sara M.' },
    role: { ar: 'مالكة، واحة هايتس', en: 'Owner, Waha Heights' },
  },
  {
    quote: {
      ar: 'أهم حاجة عندي كانت التقسيط من غير بنك. الفريق حسبلي المقدم والقسط الشهري قبل التعاقد، ومفيش أي رقم اتغير بعد كده.',
      en: 'What mattered to me was installments without a bank. The team worked out the down payment and the monthly figure before I signed, and nothing changed afterwards.',
    },
    name: { ar: 'أحمد ف.', en: 'Ahmed F.' },
    role: { ar: 'مالك، واحة جاردنز', en: 'Owner, Waha Gardens' },
  },
  {
    quote: {
      ar: 'زرنا المشروع مرتين قبل الشراء، والمرة التانية شفنا المباني فعليًا مش رندر. ده اللي خلانا نقرر.',
      en: 'We visited twice before buying. The second time we saw the buildings themselves, not a render. That is what decided it for us.',
    },
    name: { ar: 'منى ع.', en: 'Mona A.' },
    role: { ar: 'مالكة، واحة تراس', en: 'Owner, Waha Terrace' },
  },
];

export const leadership = [
  {
    initials: { ar: 'ه.ع', en: 'HA' },
    name: { ar: 'هشام عبد العال', en: 'Hesham Abdel-Aal' },
    role: { ar: 'الرئيس التنفيذي', en: 'Chief Executive Officer' },
    bio: {
      ar: '٢٢ سنة في التطوير العقاري المصري، منها ١٨ سنة في إدارة مشروعات سكنية داخل القاهرة الجديدة والشيخ زايد.',
      en: 'Twenty-two years in Egyptian real estate, eighteen of them running residential developments in New Cairo and Sheikh Zayed.',
    },
  },
  {
    initials: { ar: 'د.ش', en: 'DS' },
    name: { ar: 'دينا شكري', en: 'Dina Shoukry' },
    role: { ar: 'مديرة التطوير', en: 'Head of Development' },
    bio: {
      ar: 'مهندسة معمارية، مسؤولة عن تصميم المشروعات ومخططاتها العامة واختيار الاستشاريين.',
      en: 'An architect by training, responsible for design, master planning and appointing consultants.',
    },
  },
  {
    initials: { ar: 'ك.م', en: 'KM' },
    name: { ar: 'كريم منصور', en: 'Karim Mansour' },
    role: { ar: 'مدير الإنشاءات', en: 'Construction Director' },
    bio: {
      ar: 'يدير التنفيذ والاستلام، ومسؤول عن جدول التسليمات في كل المشروعات الجارية.',
      en: 'Runs construction and handover, and owns the delivery schedule across every active project.',
    },
  },
];

export const timeline = [
  { year: 2008, text: { ar: 'تأسيس واحة في القاهرة الجديدة بثلاثة شركاء ومشروع واحد.', en: 'Waha is founded in New Cairo by three partners, with one project.' } },
  { year: 2012, text: { ar: 'تسليم أول مجتمع سكني: ٩٦ وحدة في التجمع الخامس.', en: 'First community delivered: 96 homes in the Fifth Settlement.' } },
  { year: 2016, text: { ar: 'أول مشروع فلل في الشيخ زايد، وبداية برنامج التقسيط الداخلي.', en: 'First villa project in Sheikh Zayed, and the start of the in-house installment programme.' } },
  { year: 2020, text: { ar: 'الوحدة رقم ١٠٠٠ يتم تسليمها.', en: 'The 1,000th home is handed over.' } },
  { year: 2023, text: { ar: 'تشغيل إدارة المرافق الداخلية وبرنامج الكلوب هاوس.', en: 'In-house facility management and the clubhouse programme begin operating.' } },
  { year: 2026, text: { ar: 'خمسة مشروعات جارية في القاهرة الجديدة والشيخ زايد.', en: 'Five active developments across New Cairo and Sheikh Zayed.' } },
];

export const cityLabel = {
  'new-cairo': { ar: 'القاهرة الجديدة', en: 'New Cairo' },
  'sheikh-zayed': { ar: 'الشيخ زايد', en: 'Sheikh Zayed' },
};

export const typeLabel = {
  compound: { ar: 'كمبوند', en: 'Gated community' },
  towers: { ar: 'أبراج سكنية', en: 'Residential towers' },
  'mixed-use': { ar: 'مشروع مختلط', en: 'Mixed-use' },
};

export function allUnitTypes() {
  const rows = [];
  developments.forEach((d) => {
    d.unitTypes.forEach((u) => {
      rows.push({ dev: d, unit: u });
    });
  });
  return rows;
}
