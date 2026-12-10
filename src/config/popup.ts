/**
 * THE TUNGA TAXI POP-UP: every setting and every word, in this one file.
 *
 * Edit here, rebuild, and the pop-up follows. Nothing else in the code needs
 * to change for any of these values. The component is
 * src/components/TungaPopup.astro; it is mounted once, in BaseLayout.
 *
 * Copy rules for anything written here: no em dashes, British spelling, and
 * never "all" or "fully electric" about Tunga Taxi's vehicles (about 98% are
 * electric). Do not name any single supplier. The English copy below is
 * PrimeTrack's own, supplied in December 2026.
 */

type Copy = {
  /** Under the claim badge: the h2. */
  headline: string;
  subtext: string;
  /** Three, at most six words each. */
  benefits: readonly [string, string, string];
  primaryCta: string;
  /** Prefilled WhatsApp message for the primary button. */
  primaryMessage: string;
  secondaryCta: string;
  /** Prefilled WhatsApp message for the secondary link. */
  secondaryMessage: string;
  dismiss: string;
  /** Accessible name of the X button. */
  close: string;
};

export const popupConfig = {
  /** Master switch. false: the pop-up never appears anywhere. */
  enabled: true,

  /** How long after the page has loaded (and gone idle) it appears. */
  delayMs: 1500,

  /**
   * How often it appears. It shows on every visit, to new and returning
   * visitors alike, whether or not they closed it last time, and without
   * waiting for the cookie notice.
   *   true:  once per visit; closed, it stays closed while they browse on.
   *   false: on every page they open, reloads included.
   * false since December 2026: PrimeTrack wants it on every reload.
   */
  oncePerVisit: false,

  /**
   * Pages it never appears on, as site paths. Each is matched in English and
   * in Kinyarwanda (/contactus/ also covers /rw/contactus/).
   */
  excludedPaths: ['/contactus/', '/privacy-policy/', '/terms-of-service/'],

  /**
   * On the Kinyarwanda site (/rw/) too. Turned on in December 2026 at
   * PrimeTrack's request, before the native-speaker review of the copy below
   * (marked TODO(rw-review)). false: English pages only.
   */
  showOnKinyarwanda: true,

  /** International format, digits only (no +, spaces or leading 0). */
  whatsappNumber: '250793017263',

  /**
   * THE CLAIM. Awaiting written approval from LOLC Unguka Finance.
   *
   * Edit the wording here. To switch it off, set this to `false`: the whole
   * pop-up then stays hidden, because its headline and subtext rest on this
   * claim and would make no sense without it.
   */
  partnerClaim: {
    en: 'Official GPS provider for TUNGA TAXI project',
    // TODO(rw-review): live on /rw/; still awaiting a native speaker's review.
    rw: 'Ikigo cyemewe gitanga GPS mu mushinga wa TUNGA TAXI',
  } as { en: string; rw: string } | false,

  /** Rwanda's flag after the claim (drawn, so it shows on Windows too). */
  claimFlag: true,

  /**
   * An optional offer line, shown under the benefits. Leave the text empty to
   * hide it. With an end date (YYYY-MM-DD), it disappears on its own after
   * that day, without a rebuild.
   */
  offer: {
    en: '',
    // TODO(rw-review): translate when an offer is set.
    rw: '',
  },
  offerEndsOn: '',

  copy: {
    en: {
      /* Two sentences; on a wide screen each takes its own line, and the
         second is set in the banner's red. */
      headline:
        'We’re the GPS tracking provider powering TUNGA Taxis nationwide. That power is available to you for the asking.',
      subtext:
        'LOLC Unguka Finance trusts PrimeTrack Telematics with the electric taxis it finances through the novel TUNGA TAXI project. Get the same prime advantages for your fleet of vehicles today for improved productivity, operating cost savings & peace of mind security.',
      benefits: ['Real-time location tracking', 'Remote vehicle immobilisation', 'Movement notifications & analytics'],
      primaryCta: 'Click to chat on WhatsApp or Call us >>',
      primaryMessage:
        'Hello PrimeTrack, I saw the Tunga Taxi message on your website. I would like to talk about GPS tracking.',
      secondaryCta: 'I want PRIME GPS Trackers',
      secondaryMessage: 'Hello PrimeTrack, I saw the Tunga Taxi message on your website. I want PRIME GPS Trackers.',
      dismiss: 'Not now',
      close: 'Close',
    },

    /* TODO(rw-review): every string below is a DRAFT translation of the
       English above. It needs a native speaker's review (live on /rw/ ahead
       of it). */
    rw: {
      headline:
        'Ni twe dutanga GPS ikurikirana tagisi za TUNGA mu gihugu hose. Ubwo bushobozi nawe wabubona, ubisabye gusa.',
      subtext:
        'LOLC Unguka Finance yizera PrimeTrack Telematics ku tagisi z’amashanyarazi itera inkunga binyuze mu mushinga mushya wa TUNGA TAXI. Bona ibyiza nk’ibyo ku binyabiziga byawe uyu munsi: umusaruro wiyongera, kuzigama ku biciro by’imikorere n’umutekano ugutera amahoro yo mu mutima.',
      benefits: ['Gukurikirana aho biri ako kanya', 'Guhagarika ikinyabiziga uri kure', 'Imenyesha ry’ingendo n’isesengura'],
      primaryCta: 'Kanda uganire natwe kuri WhatsApp cyangwa uduhamagare >>',
      primaryMessage:
        'Muraho PrimeTrack, nabonye ubutumwa bwa Tunga Taxi ku rubuga rwanyu. Ndashaka kuganira ku gukurikirana ibinyabiziga hakoreshejwe GPS.',
      secondaryCta: 'Ndashaka ibikoresho bya PRIME GPS',
      secondaryMessage: 'Muraho PrimeTrack, nabonye ubutumwa bwa Tunga Taxi ku rubuga rwanyu. Ndashaka ibikoresho bya PRIME GPS.',
      dismiss: 'Ubu oya',
      close: 'Funga',
    },
  } satisfies Record<'en' | 'rw', Copy>,
};
