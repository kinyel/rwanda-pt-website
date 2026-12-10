/**
 * The Christmas and New Year season: every setting and every word of its
 * copy, in both languages, in one place. Ported from the PrimeTrack Nigeria
 * site (December 2026); same mechanism, Rwanda's own dates, number and copy.
 *
 * HOW THE SWITCH WORKS
 * The site is static, so the date is checked in the visitor's browser by a
 * tiny inline script in <head> (components/season/SeasonHead.astro). Before
 * the page paints it sets data-season="christmas" on <html>. Every festive
 * element is already in the HTML, hidden by default, and only CSS keyed to
 * that attribute shows it. No JavaScript, or a script error, means no
 * attribute: the normal site with the normal logo.
 *
 * The date is always read in `timeZone` (Kigali), never the device's own
 * zone, so a visitor abroad sees the same day as Kigali. Nothing here names a
 * year: the window repeats every year by itself.
 *
 * CHANGING THE DATES
 * `start` is the first festive day, from 00:00. `end` is the first ordinary
 * day again, from 00:00, so with { month: 1, day: 2 } New Year's Day is the
 * last festive day. A window that crosses New Year (start later in the year
 * than end) is handled.
 *
 * FORCING IT
 * override: 'auto' follows the dates, 'on' shows the theme all year, 'off'
 * hides it all year. For a one-off check without a rebuild, add to any URL:
 *   ?season=on               theme on
 *   ?season=off              theme off
 *   ?season-date=2026-12-05  pretend it is that date in Kigali (any year)
 *   ?logo-check              (with the theme on) the default logo shows at
 *                            half strength under the Christmas one, to line
 *                            them up; see `logos` below
 *
 * COPY RULES
 * Every greeting says PrimeCARE is on duty; none may suggest a closure. Only
 * features this site already describes. No em dashes, no years. The English
 * greetings are PrimeTrack's own, supplied in December 2026. The Kinyarwanda
 * is a draft awaiting a native speaker (TODO(rw-review)); every string is
 * listed in docs/translation-checklist.md by `npm run i18n:status`.
 */

export type SeasonOverride = 'auto' | 'on' | 'off';
export type SeasonPhase = 'before' | 'christmas' | 'between' | 'newYear';

export interface SeasonLogo {
  /** File name inside src/assets/christmas/. A missing file is fine: the
      default logo stays in that place and the build carries on. */
  file: string;
  /** Position of the Christmas artwork over the default logo's box, so the
      wordmark lands exactly where the default's does and only the hat sticks
      out. Percentages of the default logo's width (width, left) and height
      (top). Negative left/top move it left/up. */
  width: number;
  left: number;
  top: number;
}

export interface SeasonTip {
  /** One of the small icons drawn in FestiveSection.astro. */
  icon: 'pin' | 'fence' | 'gauge' | 'phone';
  title: string;
  body: string;
}

export interface SeasonCopy {
  /** The greetings bar's message, chosen by the date in Kigali.
      before     5 to 24 December (from the start date to Christmas Eve)
      christmas  25 December
      between    26 to 31 December
      newYear    1 January (and any later day, if `end` is moved past it) */
  greetings: Record<SeasonPhase, string>;
  /** The same four, shorter, for phones only, so the bar stays small enough
      to leave the hero's main button on the first screen. Each is cut from
      the full greeting above, not new wording. */
  greetingsShort: Record<SeasonPhase, string>;
  bar: {
    /** The bar's landmark name for screen readers. */
    label: string;
    cta: string;
    /** Screen readers: {phone} is replaced with the number. */
    ctaLabel: string;
    close: string;
  };
  /** The line above the homepage H1, in two parts either side of a dot. */
  kicker: { greeting: string; duty: string };
  /** The homepage section, after the stats. {phone} is the number. */
  section: {
    eyebrow: string;
    title: string;
    lead: string;
    call: string;
    guide: string;
    tips: SeasonTip[];
  };
}

const en: SeasonCopy = {
  greetings: {
    before:
      'Merry Christmas and Happy New Year in advance from everyone at PrimeTrack. We’re open all season: PrimeCARE is on duty 24/7, including Christmas Day and New Year’s Day.',
    christmas:
      'Merry Christmas from everyone at PrimeTrack. We’re open today and all season: PrimeCARE is on duty 24/7, including New Year’s Day.',
    between:
      'A belated Merry Christmas, and Happy New Year in advance, from everyone at PrimeTrack. We’re open all season: PrimeCARE is on duty 24/7, including New Year’s Day.',
    newYear:
      'A belated Merry Christmas and a Happy New Year from everyone at PrimeTrack. We’re open today and every day: PrimeCARE is on duty 24/7.',
  },
  greetingsShort: {
    before: 'Merry Christmas and Happy New Year in advance from PrimeTrack. PrimeCARE is on duty 24/7.',
    christmas: 'Merry Christmas from PrimeTrack. We’re open today: PrimeCARE is on duty 24/7.',
    between: 'Happy New Year in advance from PrimeTrack. PrimeCARE is on duty 24/7.',
    newYear: 'A Happy New Year from PrimeTrack. We’re open today: PrimeCARE is on duty 24/7.',
  },
  bar: {
    label: 'Season’s greetings',
    cta: 'Call PrimeCARE',
    ctaLabel: 'Call PrimeCARE on {phone}',
    close: 'Close the season’s greetings',
  },
  kicker: { greeting: 'Season’s greetings', duty: 'On duty 24/7 all holiday' },
  section: {
    eyebrow: 'Open all season',
    title: 'While you celebrate, we keep watch',
    lead: 'Thank you for trusting PrimeTrack with your vehicles and fleets this year. Our team stays on duty through Christmas and New Year, so you can travel, rest and celebrate knowing someone is watching.',
    call: 'Call PrimeCARE',
    guide: 'Festive safety guide',
    tips: [
      {
        icon: 'pin',
        title: 'Check every tracker before the trip',
        body: 'Open the PrimeTrack app and make sure each vehicle is reporting its live location before it sets off. If one is not, call PrimeCARE before the journey, not after.',
      },
      {
        icon: 'fence',
        title: 'Set a geofence around parked vehicles',
        body: 'Leaving a vehicle behind while you travel? Set a geofence around where it is parked and get an alert the moment it moves when it should not, with an engine start report if it is started while you are away.',
      },
      {
        icon: 'gauge',
        title: 'Keep an eye on speeding and harsh driving',
        body: 'Long days and busy roads add up. Speeding alerts, and harsh braking and cornering measured for each driver, show who needs a word before a trip goes wrong.',
      },
      {
        icon: 'phone',
        title: 'Save the PrimeCARE number',
        body: 'Put {phone} in your phone and your drivers’ phones. PrimeCARE answers 24/7, including Christmas Day and New Year’s Day.',
      },
    ],
  },
};

/* TODO(rw-review): draft, added December 2026, not yet seen by a native
   speaker. Noheli = Christmas, Ubunani = New Year's Day. */
const rw: SeasonCopy = {
  greetings: {
    before:
      'Twebwe twese muri PrimeTrack tubifurije Noheli nziza n’Umwaka mushya muhire hakiri kare. Dukora iminsi mikuru yose: PrimeCARE iri ku kazi 24/7, harimo ku munsi wa Noheli no ku munsi w’Ubunani.',
    christmas:
      'Twebwe twese muri PrimeTrack tubifurije Noheli nziza. Uyu munsi turakora, kandi dukora iminsi mikuru yose: PrimeCARE iri ku kazi 24/7, harimo ku munsi w’Ubunani.',
    between:
      'Twebwe twese muri PrimeTrack tubifurije Noheli nziza n’ubwo yarenze, n’Umwaka mushya muhire hakiri kare. Dukora iminsi mikuru yose: PrimeCARE iri ku kazi 24/7, harimo ku munsi w’Ubunani.',
    newYear:
      'Twebwe twese muri PrimeTrack tubifurije Noheli nziza n’ubwo yarenze, n’Umwaka mushya muhire. Uyu munsi turakora, kandi dukora buri munsi: PrimeCARE iri ku kazi 24/7.',
  },
  greetingsShort: {
    before: 'PrimeTrack ibifurije Noheli nziza n’Umwaka mushya muhire hakiri kare. PrimeCARE iri ku kazi 24/7.',
    christmas: 'PrimeTrack ibifurije Noheli nziza. Uyu munsi turakora: PrimeCARE iri ku kazi 24/7.',
    between: 'PrimeTrack ibifurije Umwaka mushya muhire hakiri kare. PrimeCARE iri ku kazi 24/7.',
    newYear: 'PrimeTrack ibifurije Umwaka mushya muhire. Uyu munsi turakora: PrimeCARE iri ku kazi 24/7.',
  },
  bar: {
    label: 'Indamutso y’iminsi mikuru',
    cta: 'Hamagara PrimeCARE',
    ctaLabel: 'Hamagara PrimeCARE kuri {phone}',
    close: 'Funga indamutso y’iminsi mikuru',
  },
  kicker: { greeting: 'Iminsi mikuru myiza', duty: 'Turi ku kazi 24/7 mu minsi mikuru yose' },
  section: {
    eyebrow: 'Dukora iminsi mikuru yose',
    title: 'Mu gihe mwizihiza, twe turi maso',
    lead: 'Murakoze kwizera PrimeTrack ku binyabiziga byanyu muri uyu mwaka. Itsinda ryacu rikomeza akazi muri Noheli no mu Bunani, kugira ngo mushobore gukora ingendo, kuruhuka no kwizihiza muzi ko hari ubacungira.',
    call: 'Hamagara PrimeCARE',
    guide: 'Inama z’umutekano mu minsi mikuru',
    tips: [
      {
        icon: 'pin',
        title: 'Genzura buri gikoresho mbere y’urugendo',
        body: 'Fungura porogaramu ya PrimeTrack urebe ko buri kinyabiziga cyerekana aho kiri ako kanya mbere y’uko gihaguruka. Niba hari ikitabikora, hamagara PrimeCARE mbere y’urugendo, aho kuba nyuma yarwo.',
      },
      {
        icon: 'fence',
        title: 'Shyira imbibi ku binyabiziga biparitse',
        body: 'Ugiye gusiga ikinyabiziga mu gihe ugiye mu rugendo? Shyiraho imbibi aho giparitse, ubimenyeshwe ako kanya kigiye kigenda kitagombaga kugenda, kandi ubone raporo y’uko moteri yatswe niba cyatswe utahari.',
      },
      {
        icon: 'gauge',
        title: 'Kurikirana umuvuduko ukabije n’imitwarire mibi',
        body: 'Iminsi miremire n’imihanda yuzuye bigira ingaruka. Integuza z’umuvuduko ukabije, hamwe no gufata feri bitunguranye no gukata nabi bipimwa kuri buri mushoferi, bikwereka uwo ukwiye kuganiriza mbere y’uko urugendo rugenda nabi.',
      },
      {
        icon: 'phone',
        title: 'Bika nimero ya PrimeCARE',
        body: 'Bika {phone} muri telefoni yawe no muri telefoni z’abashoferi bawe. PrimeCARE isubiza 24/7, harimo ku munsi wa Noheli no ku munsi w’Ubunani.',
      },
    ],
  },
};

export const season = {
  /** Value of data-season on <html> while it is on. */
  id: 'christmas',
  start: { month: 12, day: 5 },
  end: { month: 1, day: 2 },
  timeZone: 'Africa/Kigali',
  override: 'auto' as SeasonOverride,

  /** The bar's dismissal is remembered per season under this prefix plus the
      year the season started, so 1 January still counts as the season that
      began in December, and next year's bar shows again. */
  dismissKeyPrefix: 'pt-xmas-dismissed-',

  /** The festive safety article (src/content/articles and articles-rw), which
      the homepage section links to. It is live all year. */
  guideSlug: 'festive-season-vehicle-and-fleet-safety-in-rwanda',

  /**
   * The Christmas logos, by the surface they sit on. The default logo file
   * (src/assets/images/brand/primetrack-logo.png, a black wordmark) is never
   * touched.
   *
   * onDark   white wordmark, for the header over dark sections and the footer.
   *          The default needs a white plate there; in season the plate goes
   *          clear and this version stands on the dark instead.
   * onLight  black wordmark, for the header over light sections.
   * Both are made from one artwork on black by
   *   node scripts/make-christmas-logos.mjs src/assets/christmas/source/primetrack-christmas-artwork-on-black.webp
   * If either file is missing, the default logo stays on that surface.
   *
   * Fitted by the wordmark: "PrimeTRACK" lands exactly on the default's (its
   * width and the middle of its capitals measured in both files), so only the
   * hat reaches outside the box, 14% to the left and 9% above. A replacement
   * file needs its numbers refitted: open any page with ?season=on&logo-check
   * and adjust width/left/top until the wordmarks cover each other.
   */
  logos: {
    onDark: { file: 'primetrack-logo-christmas.png', width: 113.23, left: -13.81, top: -9.21 },
    onLight: { file: 'primetrack-logo-light-christmas.png', width: 113.23, left: -13.81, top: -9.21 },
  } satisfies Record<'onDark' | 'onLight', SeasonLogo>,

  copy: { en, rw },
};

/** The season copy for a locale, with {phone} filled in. */
export function seasonCopy(locale: 'en' | 'rw', phone: string): SeasonCopy {
  const c = season.copy[locale];
  const fill = (s: string) => s.replaceAll('{phone}', phone);
  return {
    ...c,
    bar: { ...c.bar, ctaLabel: fill(c.bar.ctaLabel) },
    section: { ...c.section, tips: c.section.tips.map((tip) => ({ ...tip, body: fill(tip.body) })) },
  };
}
