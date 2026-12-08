/**
 * THE TUNGA TAXI POP-UP: every setting and every word, in this one file.
 *
 * Edit here, rebuild, and the pop-up follows. Nothing else in the code needs
 * to change for any of these values. The component is
 * src/components/TungaPopup.astro; it is mounted once, in BaseLayout.
 *
 * Copy rules for anything written here: no em dashes, British spelling, no
 * features, numbers or testimonials the site does not already state, and
 * never "all" or "fully electric" about Tunga Taxi's vehicles (about 98% are
 * electric). Do not name any single supplier.
 */

type Copy = {
  /** Under the claim badge: the h2. */
  headline: string;
  subtext: string;
  /** Three, at most six words each, taken from features the site describes. */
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
   *   false: on every page they open.
   */
  oncePerVisit: true,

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
    en: 'Official tracking provider for Tunga Taxi',
    // TODO(rw-review): live on /rw/; still awaiting a native speaker's review.
    rw: 'Ikigo cyemewe gikurikirana ibinyabiziga bya Tunga Taxi',
  } as { en: string; rw: string } | false,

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
      headline: 'The tracking behind Tunga Taxi. Now for your vehicle.',
      subtext:
        'LOLC Unguka Finance trusts PrimeTrack to protect the electric taxis it finances through Tunga Taxi. Get the same live tracking for your vehicle or fleet.',
      /* Site sources: "location accuracy within five metres, updated every
         ten seconds" (Fleet Trackers) and the iOS and Android apps
         ("Track on the go"). */
      benefits: ['Live location every 10 seconds', 'Accurate to within five metres', 'Track it from your phone'],
      primaryCta: 'Get my tracker on WhatsApp',
      primaryMessage:
        'Hello PrimeTrack, I saw the Tunga Taxi message on your website. I want a tracker for my vehicle.',
      secondaryCta: 'I run a fleet or finance vehicles',
      secondaryMessage:
        'Hello PrimeTrack, I saw the Tunga Taxi message on your website. I manage a fleet or finance vehicles and want to discuss tracking.',
      dismiss: 'Not now',
      close: 'Close',
    },

    /* TODO(rw-review): every string below is a DRAFT. It needs a native
       speaker's review (now live on /rw/ ahead of it). */
    rw: {
      headline: 'Ikoranabuhanga rikurikirana Tunga Taxi. Ubu no ku kinyabiziga cyawe.',
      subtext:
        'LOLC Unguka Finance yizera PrimeTrack mu kurinda tagisi z’amashanyarazi itera inkunga binyuze muri Tunga Taxi. Bona uburyo bumwe bwo gukurikirana ako kanya ku kinyabiziga cyawe cyangwa ku binyabiziga byawe.',
      benefits: ['Aho kiri buri masegonda 10', 'Ku ntera ya metero eshanu', 'Kurikirana uri kuri telefoni'],
      primaryCta: 'Saba igikoresho kuri WhatsApp',
      primaryMessage:
        'Muraho PrimeTrack, nabonye ubutumwa bwa Tunga Taxi ku rubuga rwanyu. Ndashaka igikoresho cyo gukurikirana ikinyabiziga cyanjye.',
      secondaryCta: 'Ncunga ibinyabiziga byinshi cyangwa ntera inkunga',
      secondaryMessage:
        'Muraho PrimeTrack, nabonye ubutumwa bwa Tunga Taxi ku rubuga rwanyu. Ncunga ibinyabiziga byinshi cyangwa ntera inkunga ibinyabiziga, kandi ndashaka kuganira ku gukurikirana.',
      dismiss: 'Ubu oya',
      close: 'Funga',
    },
  } satisfies Record<'en' | 'rw', Copy>,
};
