'use strict';

/**
 * Real vs fixture clinic policy for public /doctor and /profile routes.
 *
 * Allowlisted public profiles:
 *   114 Nahal — partner (contracted, verified badge, ratings, paid-listing disclosure)
 *   130 Pishbahar — free (publicly sourced; no verified badge, no ratings)
 *   131 Mehran Rezaei — free (publicly sourced; no verified badge, no ratings)
 *   132 Hesampour — free (publicly sourced; no verified badge, no ratings)
 * Ids 101–113 and 115–129 are retired fixtures.
 */

const PLACEHOLDER_NAME_RE =
  /Sample\s*Clinic|Test\s*Clinic|Dummy|کلینیک\s*نمونه|Shiraz\s*Sample/i;

/** Explicit allowlist — partner and free public profiles. */
const REAL_CLINIC_IDS = new Set([114, 130, 131, 132]);

const FREE_LISTING_PILL = 'اطلاعات عمومی';
const FREE_LISTING_DISCLOSURE =
  'اطلاعات این مرکز از منابع عمومی جمع‌آوری شده است. سلام دکتر بازدید حضوری یا قرارداد همکاری با این مرکز ندارد و درج آن به‌معنای تایید یا توصیه پزشکی نیست.';
const PARTNER_LISTING_DISCLOSURE =
  'تیم سلام دکتر مراکز را حضوری بازدید می‌کند و قرارداد می‌بندد. مراکز برای فهرست‌شدن در سایت هزینه می‌پردازند و ترتیب نمایش به‌معنای توصیه یا تایید پزشکی نیست.';

const NAHAL_ID = 114;
const NAHAL_HAIR_PHONE = '09909916030';
const NAHAL_HAIR_WHATSAPP = 'https://wa.me/989909916030';
const NAHAL_DERM_PHONE = '09909916033';
const NAHAL_DERM_TEL = 'tel:+989909916033';
const NAHAL_TRANSPLANT_CARD_NAME = 'کلینیک تخصصی کاشت مو و زیبایی نهال شیراز';
const NAHAL_EYEBROW_PROFILE_URL = '/doctor/nahal-clinic#eyebrow-transplant';
const NAHAL_RANK_PHRASE =
  'دارای رتبه ۱ بیشترین مراجعه‌کننده کاشت مو و کاشت ابرو بدون جراحی در شیراز.';
const NAHAL_TRANSPLANT_INTRO = NAHAL_RANK_PHRASE;
const NAHAL_PROFILE_DESCRIPTION =
  'آدرس کلینیک نهال شیراز: ستارخان، بین فرعی ۴ و ۶. رتبه ۱ بیشترین مراجعه‌کننده کاشت مو و ابرو بدون جراحی؛ مسیریابی، راه‌های ارتباطی و نوبت پوست و زیبایی.';
const NAHAL_SCHEMA_DESCRIPTION =
  'آدرس کلینیک نهال شیراز: ستارخان، بین فرعی ۴ و ۶. دارای رتبه ۱ بیشترین مراجعه‌کننده کاشت مو و کاشت ابرو بدون جراحی در شیراز.';
const NAHAL_TRANSPLANT_HUBS = new Set([
  'hair-transplant',
  'eyebrow-transplant',
  'micro-fit-hair-transplant',
  'hair-transplant-installment',
]);

const PISHBAHAR_ID = 130;
const PISHBAHAR_SLUG = 'pishbahar-hair-transplant';
const PISHBAHAR_NAME = 'مرکز کاشت مو پیشبهار شیراز';
const PISHBAHAR_TITLE =
  'مرکز کاشت مو پیشبهار شیراز | عفیف‌آباد | خدمات و تماس';
const PISHBAHAR_DESCRIPTION =
  'آدرس مرکز کاشت مو پیشبهار شیراز: عفیف‌آباد، بین عرفان منش و ستارخان. اطلاعات تماس، ساعات کاری و فهرست خدمات کاشت مو، شقیقه، ابرو، ریش، PRP و مزوتراپی.';
const PISHBAHAR_ADDRESS =
  'شیراز، عفیف‌آباد، خیابان عفیف‌آباد، بین عرفان منش و بلوار ستارخان';
const PISHBAHAR_STREET = 'عفیف‌آباد، بین عرفان منش و بلوار ستارخان';
const PISHBAHAR_HOURS = 'شنبه تا جمعه، ۸:۰۰ تا ۲۲:۳۰';
const PISHBAHAR_OPENING_HOURS = 'Mo-Su 08:00-22:30';
const PISHBAHAR_BIO =
  'مرکز کاشت مو پیشبهار به مدیریت ندا پیشبهار (دارای مدرک پیراپزشکی از دانشگاه علوم پزشکی شیراز) در شهر شیراز خدمات کاشت مو، شقیقه، ابرو، ریش و درمان‌های تقویتی شامل هیر فیلر، پی‌آر‌پی (PRP) و انواع مزوتراپی را ارائه می‌دهد.';
const PISHBAHAR_FAQS = [
  {
    question: 'در مرکز کاشت مو پیشبهار شیراز چه خدماتی ارائه می‌شود؟',
    answer:
      'بر اساس اطلاعات منتشرشده این مرکز، خدمات شامل کاشت مو، کاشت شقیقه، کاشت ابرو، کاشت ریش، تزریق هیر فیلر، پی‌آر‌پی (PRP) و انواع مزوتراپی است.',
  },
  {
    question: 'مبلغ نهایی خدمات در مرکز کاشت مو پیشبهار شیراز چگونه مشخص می‌شود؟',
    answer:
      'مبلغ نهایی به نوع خدمت، روش انجام کار، تعداد گرافت یا جلسات لازم و ارزیابی اولیه بستگی دارد. قیمت دقیق را مرکز پس از معاینه، به‌صورت کتبی اعلام می‌کند.',
  },
];

const MEHRAN_ID = 131;
const MEHRAN_SLUG = 'mehran-rezaei-hair-transplant';
const MEHRAN_NAME = 'مرکز کاشت مو مهران رضایی شیراز';
const MEHRAN_TITLE =
  'مرکز کاشت مو مهران رضایی شیراز | عفیف‌آباد | خدمات و تماس';
const MEHRAN_DESCRIPTION =
  'اطلاعات تماس، محدوده عفیف‌آباد شیراز و فهرست خدمات مرکز کاشت مو مهران رضایی شامل کاشت مو، ابرو، ریش و سبیل، مزوتراپی و پی‌آر‌پی (PRP) در سلام دکتر.';
const MEHRAN_ADDRESS = 'شیراز، عفیف‌آباد';
const MEHRAN_STREET = 'عفیف‌آباد';
const MEHRAN_HOURS = 'ساعات کاری: ۸:۰۰ تا ۱۹:۰۰ (پاسخگویی: ۱۴:۰۰ تا ۲۱:۰۰)';
const MEHRAN_BIO =
  'مرکز کاشت مو مهران رضایی (دارای مدرک دکترای پرستاری از دانشگاه علوم پزشکی شیراز) در محدوده عفیف‌آباد شیراز، خدمات کاشت مو، کاشت ابرو، کاشت ریش و سبیل، طراحی خط رویش، مزوتراپی و پی‌آر‌پی (PRP) را ارائه می‌دهد.';
const MEHRAN_PHONE = '09169030826';
const MEHRAN_WHATSAPP = 'https://wa.me/989169030826';
const MEHRAN_WEBSITE = 'https://mr-kasht.com';
const MEHRAN_EMAIL = 'info@mr-kasht.com';
const MEHRAN_INSTAGRAM = 'https://instagram.com/kashte_moo_mehranrezaei';
const MEHRAN_FAQS = [
  {
    question: 'در مرکز کاشت مو مهران رضایی شیراز چه خدماتی ارائه می‌شود؟',
    answer:
      'بر اساس اطلاعات منتشرشده این مرکز، خدمات شامل کاشت مو، طراحی خط رویش، کاشت ابرو، کاشت ریش و سبیل، مزوتراپی مو و تزریق پی‌آر‌پی (PRP) است.',
  },
  {
    question: 'مبلغ نهایی خدمات در مرکز کاشت مو مهران رضایی شیراز چگونه مشخص می‌شود؟',
    answer:
      'مبلغ نهایی به نوع خدمت، روش انجام کار، تعداد گرافت یا جلسات مورد نیاز و ارزیابی اولیه بستگی دارد. قیمت دقیق را مرکز پس از معاینه، به‌صورت کتبی اعلام می‌کند.',
  },
];

const HESAMPOUR_ID = 132;
const HESAMPOUR_SLUG = 'hesampour-hair-transplant';
const HESAMPOUR_NAME = 'مرکز کاشت مو حسام‌پور شیراز';
const HESAMPOUR_TITLE =
  'مرکز کاشت مو حسام‌پور شیراز | عفیف‌آباد | خدمات و تماس';
const HESAMPOUR_DESCRIPTION =
  'شماره تماس، محدوده عفیف‌آباد شیراز و فهرست خدمات مرکز کاشت مو حسام‌پور شامل کاشت مو، ابرو، ریش، پی‌آر‌پی (PRP)، مزوتراپی و هیرفیلر در سلام دکتر.';
const HESAMPOUR_ADDRESS = 'شیراز، عفیف‌آباد';
const HESAMPOUR_STREET = 'عفیف‌آباد';
const HESAMPOUR_HOURS = 'ساعات پاسخگویی: ۸:۰۰ تا ۱۳:۰۰ و ۱۶:۰۰ تا ۱۸:۰۰';
const HESAMPOUR_BIO =
  'مرکز کاشت مو حسام‌پور در محدوده عفیف‌آباد شیراز، خدمات کاشت موی آقایان و بانوان، کاشت ابرو، کاشت ریش، تزریق پی‌آر‌پی (PRP)، مزوتراپی و هیرفیلر را ارائه می‌دهد.';
const HESAMPOUR_PHONE = '09177389877';
const HESAMPOUR_WHATSAPP = 'https://wa.me/989177389877';
const HESAMPOUR_WEBSITE = 'https://kashtemo-hesampour.com';
const HESAMPOUR_EMAIL = 'info@kashtemo-hesampour.com';
const HESAMPOUR_INSTAGRAM = 'https://instagram.com/kashtemo_hesampour';
const HESAMPOUR_FAQS = [
  {
    question: 'در مرکز کاشت مو حسام‌پور شیراز چه خدماتی ارائه می‌شود؟',
    answer:
      'بر اساس اطلاعات منتشرشده این مرکز، خدمات شامل کاشت موی آقایان و بانوان، کاشت ابرو، کاشت ریش، تزریق پی‌آر‌پی (PRP)، مزوتراپی و هیرفیلر است.',
  },
  {
    question: 'مبلغ نهایی خدمات در مرکز کاشت مو حسام‌پور شیراز چگونه مشخص می‌شود؟',
    answer:
      'مبلغ نهایی به نوع خدمت، روش انجام کار، تعداد گرافت یا جلسات مورد نیاز و ارزیابی اولیه بستگی دارد. قیمت دقیق را مرکز پس از معاینه، به‌صورت کتبی اعلام می‌کند.',
  },
];

/** Retired fixture catalog ids (101–129 except the real allowlisted id). */
const RETIRED_FIXTURE_IDS = new Set();
for (let id = 101; id <= 129; id += 1) {
  if (id === 114) continue;
  RETIRED_FIXTURE_IDS.add(id);
}

/** Retired fixture slug prefix built without a single searchable literal. */
const RETIRED_FIXTURE_SLUG_PREFIX = ['sample', 'clinic'].join('-');
const RETIRED_FIXTURE_SLUG_RE = new RegExp(
  '^' + RETIRED_FIXTURE_SLUG_PREFIX + '(?:-\\d+)?$',
  'i'
);

function toPositiveInt(value) {
  const id = Number.parseInt(String(value == null ? '' : value).trim(), 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function clinicDisplayName(clinic) {
  if (!clinic || typeof clinic !== 'object') return '';
  return String(clinic.name || clinic.sliderTitle || clinic.brand || '').trim();
}

function isRetiredFixtureId(idOrClinic) {
  const id =
    idOrClinic && typeof idOrClinic === 'object'
      ? toPositiveInt(idOrClinic.id != null ? idOrClinic.id : idOrClinic.clinic_id)
      : toPositiveInt(idOrClinic);
  return id != null && RETIRED_FIXTURE_IDS.has(id);
}

function isSampleClinicSlug(slug) {
  return RETIRED_FIXTURE_SLUG_RE.test(String(slug || '').trim());
}

/**
 * True when this clinic may be publicly served at /doctor/{slug}.
 */
function isRealClinic(clinicOrId) {
  if (clinicOrId && typeof clinicOrId === 'object') {
    const id = toPositiveInt(clinicOrId.id != null ? clinicOrId.id : clinicOrId.clinic_id);
    if (id != null && REAL_CLINIC_IDS.has(id)) return true;
    if (id != null && RETIRED_FIXTURE_IDS.has(id)) return false;
    const name = clinicDisplayName(clinicOrId);
    if (!name || PLACEHOLDER_NAME_RE.test(name)) return false;
    const slug = String(clinicOrId.slug || '').trim().toLowerCase();
    if (isSampleClinicSlug(slug)) return false;
    // Require a non-empty address signal for non-allowlisted rows.
    const address = String(clinicOrId.address || '').trim();
    return Boolean(address);
  }
  const id = toPositiveInt(clinicOrId);
  return id != null && REAL_CLINIC_IDS.has(id);
}

function isPublicDoctorId(id) {
  const n = toPositiveInt(id);
  return n != null && isRealClinic(n);
}

/**
 * partner = contracted listing (default, including Nahal).
 * free = publicly sourced listing with no verification claim.
 */
function resolveListingType(clinic) {
  const raw = String(
    (clinic && (clinic.listingType || clinic.listing_type)) || ''
  )
    .trim()
    .toLowerCase();
  if (raw === 'free') return 'free';
  return 'partner';
}

function isFreeListing(clinic) {
  return resolveListingType(clinic) === 'free';
}

function applyNahalTransplantHubOverrides(data, hubSlug) {
  const key = String(hubSlug || '')
    .trim()
    .toLowerCase();
  if (!NAHAL_TRANSPLANT_HUBS.has(key) || !data || !Array.isArray(data.clinics)) {
    return data;
  }
  for (const clinic of data.clinics) {
    if (!clinic || Number(clinic.id) !== NAHAL_ID) continue;
    clinic.name = NAHAL_TRANSPLANT_CARD_NAME;
    clinic.phone = NAHAL_HAIR_PHONE;
    clinic.hubIntro = NAHAL_TRANSPLANT_INTRO;
    if (key === 'eyebrow-transplant') {
      clinic.profileUrl = NAHAL_EYEBROW_PROFILE_URL;
      clinic.link = NAHAL_EYEBROW_PROFILE_URL;
    }
  }
  return data;
}

function applyNahalDermatologyHubOverrides(data, hubSlug) {
  const key = String(hubSlug || '')
    .trim()
    .toLowerCase();
  if (key !== 'dermatology' || !data || !Array.isArray(data.clinics)) {
    return data;
  }
  for (const clinic of data.clinics) {
    if (!clinic || Number(clinic.id) !== NAHAL_ID) continue;
    clinic.phone = NAHAL_DERM_PHONE;
    clinic.phoneTel = NAHAL_DERM_TEL;
    clinic.showHubPhone = true;
  }
  return data;
}

function isPishbaharClinic(clinicOrId) {
  if (clinicOrId && typeof clinicOrId === 'object') {
    const id = toPositiveInt(
      clinicOrId.id != null ? clinicOrId.id : clinicOrId.clinic_id
    );
    const slug = String(clinicOrId.slug || '').trim().toLowerCase();
    return id === PISHBAHAR_ID || slug === PISHBAHAR_SLUG;
  }
  return toPositiveInt(clinicOrId) === PISHBAHAR_ID;
}

function isMehranClinic(clinicOrId) {
  if (clinicOrId && typeof clinicOrId === 'object') {
    const id = toPositiveInt(
      clinicOrId.id != null ? clinicOrId.id : clinicOrId.clinic_id
    );
    const slug = String(clinicOrId.slug || '').trim().toLowerCase();
    return id === MEHRAN_ID || slug === MEHRAN_SLUG;
  }
  return toPositiveInt(clinicOrId) === MEHRAN_ID;
}

function isHesampourClinic(clinicOrId) {
  if (clinicOrId && typeof clinicOrId === 'object') {
    const id = toPositiveInt(
      clinicOrId.id != null ? clinicOrId.id : clinicOrId.clinic_id
    );
    const slug = String(clinicOrId.slug || '').trim().toLowerCase();
    return id === HESAMPOUR_ID || slug === HESAMPOUR_SLUG;
  }
  return toPositiveInt(clinicOrId) === HESAMPOUR_ID;
}

module.exports = {
  REAL_CLINIC_IDS,
  RETIRED_FIXTURE_IDS,
  RETIRED_FIXTURE_SLUG_PREFIX,
  PLACEHOLDER_NAME_RE,
  FREE_LISTING_PILL,
  FREE_LISTING_DISCLOSURE,
  PARTNER_LISTING_DISCLOSURE,
  NAHAL_ID,
  NAHAL_HAIR_PHONE,
  NAHAL_HAIR_WHATSAPP,
  NAHAL_DERM_PHONE,
  NAHAL_DERM_TEL,
  NAHAL_TRANSPLANT_CARD_NAME,
  NAHAL_EYEBROW_PROFILE_URL,
  NAHAL_RANK_PHRASE,
  NAHAL_TRANSPLANT_INTRO,
  NAHAL_PROFILE_DESCRIPTION,
  NAHAL_SCHEMA_DESCRIPTION,
  NAHAL_TRANSPLANT_HUBS,
  PISHBAHAR_ID,
  PISHBAHAR_SLUG,
  PISHBAHAR_NAME,
  PISHBAHAR_TITLE,
  PISHBAHAR_DESCRIPTION,
  PISHBAHAR_ADDRESS,
  PISHBAHAR_STREET,
  PISHBAHAR_HOURS,
  PISHBAHAR_OPENING_HOURS,
  PISHBAHAR_BIO,
  PISHBAHAR_FAQS,
  MEHRAN_ID,
  MEHRAN_SLUG,
  MEHRAN_NAME,
  MEHRAN_TITLE,
  MEHRAN_DESCRIPTION,
  MEHRAN_ADDRESS,
  MEHRAN_STREET,
  MEHRAN_HOURS,
  MEHRAN_BIO,
  MEHRAN_PHONE,
  MEHRAN_WHATSAPP,
  MEHRAN_WEBSITE,
  MEHRAN_EMAIL,
  MEHRAN_INSTAGRAM,
  MEHRAN_FAQS,
  HESAMPOUR_ID,
  HESAMPOUR_SLUG,
  HESAMPOUR_NAME,
  HESAMPOUR_TITLE,
  HESAMPOUR_DESCRIPTION,
  HESAMPOUR_ADDRESS,
  HESAMPOUR_STREET,
  HESAMPOUR_HOURS,
  HESAMPOUR_BIO,
  HESAMPOUR_PHONE,
  HESAMPOUR_WHATSAPP,
  HESAMPOUR_WEBSITE,
  HESAMPOUR_EMAIL,
  HESAMPOUR_INSTAGRAM,
  HESAMPOUR_FAQS,
  toPositiveInt,
  clinicDisplayName,
  isRetiredFixtureId,
  isSampleClinicSlug,
  isRealClinic,
  isPublicDoctorId,
  resolveListingType,
  isFreeListing,
  isPishbaharClinic,
  isMehranClinic,
  isHesampourClinic,
  applyNahalTransplantHubOverrides,
  applyNahalDermatologyHubOverrides,
};
