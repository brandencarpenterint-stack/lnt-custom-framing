/**
 * LnT Custom Picture Framing — Site Configuration
 *
 * Single editable file for owner review.
 * Update service names, draft copy, confirmed contact details, and approved
 * local gallery photos here.
 *
 * IMPORTANT:
 * - Keep optional contact fields (`phone`, `email`, `address`, `hours`) set to
 *   `confirmed: false` until verified by the owner; unconfirmed items are
 *   automatically hidden from the site.
 * - Only keep owner-approved local project photos in `gallery.projects`.
 *   Do NOT add the hero image (`/images/lnt-hero.png`) to the project gallery.
 */

export interface ConfirmableDetail {
  label: string;
  value: string;
  href?: string;
  confirmed: boolean;
}

export interface FramingCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  examples: string[];
}

export interface ProcessStepImage {
  src: string;
  webpSrc?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  exampleLabel: string;
  exampleQuote: string;
  exampleImage?: ProcessStepImage;
}

export interface GalleryProject {
  id: string;
  /** Local image path inside `public/images/gallery/...` */
  src: string;
  /** Optional optimized WebP path */
  webpSrc?: string;
  /** Descriptive alt text explaining the framed piece and frame style */
  alt: string;
  /** Short title / caption displayed beneath the photograph */
  caption: string;
  /** Visual framing notes (profile, mat, layout — no unconfirmed material claims) */
  frameStyle?: string;
  /** Controls aspect ratio framing so portrait and landscape pieces breathe naturally */
  orientation: 'portrait' | 'landscape';
  /** Category label matching a framing category */
  category?: string;
  /** Highlight as a wide panoramic pair in the desktop gallery wall */
  wide?: boolean;
  /** Showcase as a solo panoramic centerpiece across the desktop gallery wall */
  spotlight?: boolean;
  /** Group cleanly in a 4-up square/portrait gallery row on desktop */
  compact?: boolean;
  /** Natural image dimensions (prevents layout shift) */
  width?: number;
  height?: number;
}

export interface InquiryChecklistItem {
  title: string;
  detail: string;
}

export interface SectionNavLink {
  id: string;
  label: string;
  href: string;
}

export interface HeroSpecialtyItem {
  label: string;
  href: string;
  galleryCategory?: string;
}

export type InquiryService = 'general' | 'kids-name-frame';

export const siteConfig = {
  business: {
    name: 'LnT Custom Picture Framing',
    wordmark: 'LnT',
    wordmarkSubtitle: 'Custom Picture Framing',
    cityState: 'Hayward, CA',
    cityStateFull: 'Hayward, California',
    instagramUrl: 'https://www.instagram.com/lntcustomframing/',
    instagramHandle: '@lntcustomframing',
    email: 'lntframing@att.net',
    quoteEmailSubject: 'Framing Quote Request — LnT Custom Picture Framing',
    quoteEmailBody: [
      'Hi LnT Custom Picture Framing,',
      '',
      'I would like to request a quote for a custom framing project. Please reach back out to me with next steps!',
      '',
      'My contact info:',
      '• Name: ',
      '• Phone / Best way to reach me: ',
      '',
      'Project details (optional):',
      '• What I want framed: ',
      '• Approximate size: ',
      '• When I need it: ',
      '',
      'Thank you!',
    ].join('\n'),
    textContactName: 'Toni',
    textPhoneDisplay: '209-597-6662',
    textPhoneE164: '+12095976662',
  },

  header: {
    inquiryCtaLabel: 'Request a Quote',
    inquiryCtaHref: '#contact',
  },

  hero: {
    eyebrow: 'LnT Custom Picture Framing',
    headline: 'Frame Your\nGame Day.',
    supportingCopy:
      'Custom jersey framing, team-color mats, stitched scores and metal nameplates.',
    primaryCtaLabel: 'Request a Quote',
    secondaryCtaLabel: 'Explore Gallery',
    secondaryCtaHref: '#gallery',
    imageSrc: '/images/lnt-hero.png',
    imageWebpSrc: '/images/lnt-hero.webp',
    imageWidth: 1024,
    imageHeight: 576,
    imageAlt:
      'LnT Custom Picture Framing — Frame Your Game Day. Custom jersey framing, team-color mats, stitched scores and metal nameplates. Shows framed shadowboxes featuring a signed Eldridge number 8 Giants jersey with bat and baseball, a signed Tom Brady number 12 jersey, and a Kelce and Mahomes Chiefs photo and card display.',
    specialtyStrip: [
      {
        label: 'Jerseys & Shadow Boxes',
        href: '#gallery',
        galleryCategory: 'Jerseys & Memorabilia',
      },
      {
        label: 'Fine Art & Watercolors',
        href: '#gallery',
        galleryCategory: 'Artwork & Prints',
      },
      {
        label: 'Family Keepsakes',
        href: '#gallery',
        galleryCategory: 'Photos & Family Keepsakes',
      },
      {
        label: 'Kids Name Frames',
        href: '#kids-name-frames',
      },
    ] satisfies HeroSpecialtyItem[],
  },

  /**
   * Draft framing categories & studio process for owner review.
   * Deliberately avoids claims about materials, preservation standards,
   * pricing, or turnaround times until confirmed.
   */
  framing: {
    enabled: true,
    id: 'framing',
    navLabel: 'Framing',
    eyebrow: 'What We Frame',
    heading: 'Thoughtful framing, tailored to the piece',
    intro:
      'Every piece has its own proportions, tones, and story. Share what you want to display and we will help you choose a frame that feels right on your wall.',
    categories: [
      {
        id: 'artwork-prints',
        index: '01',
        title: 'Artwork & Prints',
        description:
          'Original paintings, prints, posters, and works on paper, framed with balanced proportions so the artwork stays the quiet focal point of the room.',
        examples: ['Original artwork', 'Prints & editions', 'Posters & works on paper'],
      },
      {
        id: 'photos-keepsakes',
        index: '02',
        title: 'Photos & Family Keepsakes',
        description:
          'Portraits, wedding photographs, diplomas, and meaningful family pieces finished neatly for everyday walls and thoughtful gifts.',
        examples: ['Family portraits', 'Wedding & milestone photos', 'Flags, medals & keepsakes'],
      },
      {
        id: 'jerseys-memorabilia',
        index: '03',
        title: 'Jerseys & Memorabilia',
        description:
          'Team jerseys, signed collectibles, medals, and dimensional mementos laid out cleanly so favorite memories stay on display.',
        examples: ['Sports jerseys', 'Signed collectibles', 'Multi-opening shadowboxes'],
      },
    ] satisfies FramingCategory[],

    occasions: {
      label: 'Frame It For',
      items: [
        { label: 'Senior Night', service: 'general' as InquiryService },
        { label: 'Graduation', service: 'general' as InquiryService },
        { label: 'Retirement', service: 'general' as InquiryService },
        { label: 'Baby Showers', service: 'kids-name-frame' as InquiryService },
        { label: 'Car Shows', service: 'general' as InquiryService },
        { label: 'Man Cave & Home Office', service: 'general' as InquiryService },
      ],
    },

    kidsNameFrames: {
      id: 'kids-name-frames',
      eyebrow: 'Custom Name Frames for Kids',
      heading: 'A little frame for a big name.',
      body: 'Pick a name, choose your colors, and add a playful detail like butterflies or stars. We’ll cut the letters into the mat to create a personalized frame for a nursery or kid’s room. Add a birth date and a sweet note on the back for a keepsake they can grow up with.',
      image: {
        src: '/images/zora-name-frame.jpg',
        webpSrc: '/images/zora-name-frame.webp',
        alt: 'Teal custom name frame with ZORA cut in pink letters into a warm cream mat, flanked by a yellow butterfly on the left, a purple butterfly on the right, and a small pink flourish in the center.',
        width: 1024,
        height: 420,
      },
      exampleFront: '“On the front: ZORA in pink with butterfly accents.”',
      exampleBack:
        '“On the back: [Birth date] · We loved you before we met you. Love, Mom & Dad.”',
      ctaLabel: 'Request a Custom Name Frame',
      instagramLinkLabel: 'Message Us on Instagram',
      templateHeading: 'Quick message template',
      templateCopyLabel: 'Copy template',
      templateCopiedLabel: 'Copied — ready to paste',
      messageTemplate: [
        'Hi LnT Custom Picture Framing! I’d like to request a Custom Name Frame for Kids:',
        '• Name exactly as it should appear: ',
        '• Preferred frame and mat colors: ',
        '• Favorite theme or accents: ',
        '• Optional birth date & message for the back: ',
        '• Date needed by: ',
      ].join('\n'),
      inquiryChecklist: [
        {
          title: 'Name exactly as it should appear',
          detail: 'Double-check spelling, capitalization, or spacing (for example, ZORA).',
        },
        {
          title: 'Preferred frame and mat colors',
          detail: 'Share favorite room colors or combos like teal, pink, navy, sage, or warm wood.',
        },
        {
          title: 'Favorite theme or accents',
          detail: 'Playful mat cut-outs such as butterflies, stars, flowers, or sports motifs.',
        },
        {
          title: 'Optional birth date and message for the back',
          detail: 'Include a birth date and personal note if you’d like a keepsake message on the back.',
        },
        {
          title: 'Any date you need it by',
          detail: 'Let us know if it’s for a baby shower, birthday, or nursery reveal—or if timing is flexible.',
        },
      ] satisfies InquiryChecklistItem[],
      quoteEmailSubject: 'Custom Name Frame for Kids Inquiry — LnT Custom Picture Framing',
      quoteEmailBody: [
        'Hi LnT Custom Picture Framing,',
        '',
        'I’d like to request a quote for a Custom Name Frame for Kids. Here are my details:',
        '',
        '• Name exactly as it should appear: ',
        '• Preferred frame and mat colors: ',
        '• Favorite theme or accents (butterflies, stars, etc.): ',
        '• Optional birth date and message for the back: ',
        '• Date I need it by: ',
        '• Best way to reach me (phone/email): ',
        '',
        'Thank you!',
      ].join('\n'),
    },

    process: {
      eyebrow: 'How It Works',
      heading: 'A straightforward process from first message to finished frame',
      ctaLabel: 'Message Us on Instagram',
      steps: [
        {
          number: '01',
          title: 'Share your piece',
          description:
            'Send us an Instagram message with what you’d like framed, a photo if you have one, rough dimensions, and any date you’re aiming for.',
          exampleLabel: 'Example message',
          exampleQuote:
            '“Hi! I’d like to frame my daughter’s Castro Valley High basketball jersey with a game photo. It’s about 22 × 28 inches laid flat. Could we have it ready for senior night?”',
        },
        {
          number: '02',
          title: 'Choose the look together',
          description:
            'We’ll help you choose a frame, mat colors, and a layout for your piece.',
          exampleLabel: 'Example design',
          exampleQuote:
            '“A black shadow box with a forest-green mat and gold trim. The jersey is mounted flat to the backing board, with the game photo and a brass nameplate underneath.”',
        },
        {
          number: '03',
          title: 'Finished for your wall',
          description:
            'Once we settle on the design, we frame your piece so it’s ready to hang or give as a gift.',
          exampleLabel: 'Example finished piece',
          exampleQuote:
            '“The jersey, game photo, and engraved nameplate come together in one shadow box for a senior-night gift.”',
        },
      ] satisfies ProcessStep[],
    },
  },

  /**
   * Owner-approved studio gallery pieces (actual LnT Custom Picture Framing work).
   * Supports portrait and landscape photos. When `projects` is empty,
   * the Gallery section renders a single "See more on Instagram" link.
   */
  gallery: {
    enabled: true,
    id: 'gallery',
    navLabel: 'Gallery',
    eyebrow: 'Gallery',
    heading: 'Recent work from the studio',
    intro:
      'Real custom framing projects completed by LnT Custom Picture Framing—tap any piece for a closer look.',
    allFilterLabel: 'All Work',
    initialVisibleCount: 8,
    emptyNote:
      'Owner-approved studio photos are being added here soon. In the meantime, browse finished frames and recent pieces on Instagram.',
    emptyCtaLabel: 'See more on Instagram',
    footerPrompt: 'Want to see more recent pieces and studio updates?',
    projects: [
      /* Row 1 (3-up — Iconic Sports Shadow Boxes, 1.19–1.38 ratio) */
      {
        id: 'purdy-13-signed-jersey',
        src: '/images/gallery/purdy-13-signed-jersey.jpg',
        webpSrc: '/images/gallery/purdy-13-signed-jersey.webp',
        alt: 'Autographed red Brock Purdy number 13 San Francisco 49ers jersey framed in a stepped black shadow box with black backing, notched-corner red and white trim, and an engraved nameplate underneath.',
        caption: 'Signed Brock Purdy #13 49ers jersey',
        frameStyle: 'Black shadow box · crimson & white trim · nameplate',
        orientation: 'landscape',
        category: 'Jerseys & Memorabilia',
        width: 1024,
        height: 845,
      },
      {
        id: 'muhammad-ali-signed-trunks',
        src: '/images/gallery/muhammad-ali-signed-trunks.jpg',
        webpSrc: '/images/gallery/muhammad-ali-signed-trunks.webp',
        alt: 'Autographed white and black Everlast boxing trunks framed in a black shadow box with matte black matting, crisp white inner trim, and three inset Muhammad Ali photographs underneath.',
        caption: 'Signed Muhammad Ali Everlast boxing trunks',
        frameStyle: 'Black shadow box · matte black & white mat · three inset photos',
        orientation: 'landscape',
        category: 'Jerseys & Memorabilia',
        width: 1024,
        height: 859,
      },
      {
        id: 'steve-young-8-signed-jersey',
        src: '/images/gallery/steve-young-8-signed-jersey.jpg',
        webpSrc: '/images/gallery/steve-young-8-signed-jersey.webp',
        alt: 'Autographed red Steve Young number 8 San Francisco 49ers jersey framed in matte black with crimson and gold stepped matting and two action photographs inset in the lower corners.',
        caption: 'Signed Steve Young #8 49ers jersey shadow box',
        frameStyle: 'Black shadow box · crimson & gold mat · dual action photos',
        orientation: 'landscape',
        category: 'Jerseys & Memorabilia',
        width: 1024,
        height: 744,
      },

      /* Row 2 (2-up Wide — Matched Panoramics, 1.83–2.00 ratio) */
      {
        id: 'impala-59-danville-ribbon',
        src: '/images/gallery/impala-59-danville-ribbon.jpg',
        webpSrc: '/images/gallery/impala-59-danville-ribbon.webp',
        alt: 'Framed photograph of a white 1959 Chevrolet Impala convertible alongside a blue and white Danville Car Show Producer’s Choice award ribbon and Batwing Beauty engraved nameplate in white matting with red inner accents and a matte black frame.',
        caption: '“Batwing Beauty” 1959 Impala & car show ribbon',
        frameStyle: 'White mat · crimson accent trim · engraved plaque',
        orientation: 'landscape',
        category: 'Photos & Family Keepsakes',
        wide: true,
        width: 1024,
        height: 560,
      },
      {
        id: 'usf-nursing-graduation-triptych',
        src: '/images/gallery/usf-nursing-graduation-triptych.jpg',
        webpSrc: '/images/gallery/usf-nursing-graduation-triptych.webp',
        alt: 'Three-opening black graduation frame with a warm ivory mat and gold inner fillets displaying two University of San Francisco graduation photographs flanking a Master of Science in Nursing Pinning Ceremony program.',
        caption: 'USF Nursing Pinning Ceremony triptych',
        frameStyle: 'Warm ivory 3-opening mat · gold inner fillets',
        orientation: 'landscape',
        category: 'Photos & Family Keepsakes',
        wide: true,
        width: 1024,
        height: 512,
      },

      /* Row 3 (3-up — Ornate Gold Art, Keepsakes & Landscapes, 1.33–1.45 ratio) */
      {
        id: 'paris-cafe-ornate-gold-frame',
        src: '/images/gallery/paris-cafe-ornate-gold-frame.jpg',
        webpSrc: '/images/gallery/paris-cafe-ornate-gold-frame.webp',
        alt: 'Ornate carved gold baroque frame displaying a glowing twilight painting of Café de Flore in Paris with flower-lined awnings and the Eiffel Tower in the distance.',
        caption: 'Paris Café de Flore painting in ornate gold',
        frameStyle: 'Ornate carved gold baroque frame · classic presentation',
        orientation: 'landscape',
        category: 'Artwork & Prints',
        width: 1024,
        height: 768,
      },
      {
        id: 'rambo-keepsake-shadowbox',
        src: '/images/gallery/rambo-keepsake-shadowbox.jpg',
        webpSrc: '/images/gallery/rambo-keepsake-shadowbox.webp',
        alt: 'Framed sunset photograph of a black horse and dog touching noses in a pasture, mounted in a black shadow box with black double-bevel matting, two horseshoes, and an embroidered Rambo strap below.',
        caption: '“Rambo” horse & dog keepsake shadow box',
        frameStyle: 'Black shadow box · horseshoes & custom strap',
        orientation: 'landscape',
        category: 'Photos & Family Keepsakes',
        width: 1024,
        height: 706,
      },
      {
        id: 'california-poppies-mission-print',
        src: '/images/gallery/california-poppies-mission-print.jpg',
        webpSrc: '/images/gallery/california-poppies-mission-print.webp',
        alt: 'Matte black frame with crisp white matting and a warm tan inner border framing a colorful California landscape painting of bright orange poppies and purple lupines in front of a historic mission.',
        caption: 'California poppies & mission landscape print',
        frameStyle: 'Matte black frame · white mat · warm tan inner border',
        orientation: 'landscape',
        category: 'Artwork & Prints',
        width: 1024,
        height: 768,
      },

      /* Row 4 (2-up Wide — Matched Panoramics, 1.78–1.95 ratio) */
      {
        id: 'full-metal-jacket-shadowbox',
        src: '/images/gallery/full-metal-jacket-shadowbox.jpg',
        webpSrc: '/images/gallery/full-metal-jacket-shadowbox.webp',
        alt: 'Wide matte black shadow box featuring the Full Metal Jacket poster, four movie stills, a signed card, crimson rank chevrons, miniature brass rounds, and an engraved nameplate outlined with notched gold and cream inner trim.',
        caption: 'Signed “Full Metal Jacket” collector shadow box',
        frameStyle: 'Black shadow box · notched gold trim · patches, stills & nameplate',
        orientation: 'landscape',
        category: 'Jerseys & Memorabilia',
        wide: true,
        width: 1024,
        height: 576,
      },
      {
        id: 'coastal-cypress-watercolor',
        src: '/images/gallery/coastal-cypress-watercolor.jpg',
        webpSrc: '/images/gallery/coastal-cypress-watercolor.webp',
        alt: 'Panoramic black frame with crisp white matting and a warm tan inner border accent framing a coastal watercolor of Monterey cypress trees overlooking crashing blue ocean waves.',
        caption: 'California coastal cypress watercolor',
        frameStyle: 'Panoramic black frame · white mat · warm ochre inner accent',
        orientation: 'landscape',
        category: 'Artwork & Prints',
        wide: true,
        width: 1024,
        height: 524,
      },

      /* Row 5 (3-up — Signed Prints, 1.16–1.40 ratio) */
      {
        id: 'joe-namath-bear-bryant-signed',
        src: '/images/gallery/joe-namath-bear-bryant-signed.jpg',
        webpSrc: '/images/gallery/joe-namath-bear-bryant-signed.webp',
        alt: 'Gold-ink autographed selective-color photograph of Joe Namath in his crimson number 12 Alabama uniform speaking with Coach Bear Bryant, framed in matte black with crisp white matting and a crimson inner accent border.',
        caption: 'Signed Joe Namath & Coach Bear Bryant print',
        frameStyle: 'Matte black frame · white mat · crimson inner accent',
        orientation: 'landscape',
        category: 'Artwork & Prints',
        width: 1024,
        height: 734,
      },
      {
        id: 'gabby-williams-valkyries-print',
        src: '/images/gallery/gabby-williams-valkyries-print.jpg',
        webpSrc: '/images/gallery/gabby-williams-valkyries-print.webp',
        alt: 'Gold-ink autographed Gabby Williams number 1 Golden State Valkyries action photograph framed in matte black with a custom decorative-cut violet and white double mat and engraved team nameplate.',
        caption: 'Signed Gabby Williams Valkyries print',
        frameStyle: 'Decorative-cut violet & black mat · nameplate',
        orientation: 'landscape',
        category: 'Jerseys & Memorabilia',
        width: 1024,
        height: 812,
      },
      {
        id: 'ohtani-signed-flag-print',
        src: '/images/gallery/ohtani-signed-flag-print.jpg',
        webpSrc: '/images/gallery/ohtani-signed-flag-print.webp',
        alt: 'Framed Shohei Ohtani Angels photograph in front of an American flag, double-matted in royal blue suede and crimson red with a separate signed autograph window underneath inside a black frame.',
        caption: 'Signed Shohei Ohtani patriotic print',
        frameStyle: 'Royal blue suede & red mat · autograph window',
        orientation: 'landscape',
        category: 'Jerseys & Memorabilia',
        width: 1024,
        height: 885,
      },

      /* Row 6 (4-up — Matched Square Frames, 1.00–1.06 ratio) */
      {
        id: 'man-and-dog-gold-frame',
        src: '/images/gallery/man-and-dog-gold-frame.jpg',
        webpSrc: '/images/gallery/man-and-dog-gold-frame.webp',
        alt: 'Warm satin gold stepped picture frame showcasing a sepia-toned painting of a seated man on a foggy cobblestone street beside a loyal brown dog beneath glowing streetlamps.',
        caption: 'Man & loyal dog painting in satin gold',
        frameStyle: 'Warm satin gold stepped moulding · full-bleed presentation',
        orientation: 'portrait',
        category: 'Artwork & Prints',
        compact: true,
        width: 1024,
        height: 999,
      },
      {
        id: 'kittle-85-signed-action-print',
        src: '/images/gallery/kittle-85-signed-action-print.jpg',
        webpSrc: '/images/gallery/kittle-85-signed-action-print.webp',
        alt: 'Blue-ink autographed George Kittle number 85 San Francisco 49ers action photograph framed in black with crimson red matting, clipped-corner gold double accent trim, and an engraved team nameplate.',
        caption: 'Signed George Kittle #85 49ers print',
        frameStyle: 'Crimson mat · clipped-corner gold trim · nameplate',
        orientation: 'portrait',
        category: 'Jerseys & Memorabilia',
        compact: true,
        width: 1024,
        height: 969,
      },
      {
        id: 'cherub-nursery-illustration',
        src: '/images/gallery/cherub-nursery-illustration.jpg',
        webpSrc: '/images/gallery/cherub-nursery-illustration.webp',
        alt: 'Square matte black frame displaying a blue-and-white illustration of a sleeping cherub resting on a cloud with stars and a scalloped blue decorative border.',
        caption: 'Blue cherub & cloud nursery print',
        frameStyle: 'Square matte black frame · clean full-bleed presentation',
        orientation: 'portrait',
        category: 'Artwork & Prints',
        compact: true,
        width: 1024,
        height: 1024,
      },
      {
        id: 'championship-trophy-signed-print',
        src: '/images/gallery/championship-trophy-signed-print.jpg',
        webpSrc: '/images/gallery/championship-trophy-signed-print.webp',
        alt: 'Gold-ink autographed basketball championship trophy portrait framed in matte black with a custom rounded-top charcoal and violet double mat and matching nameplate opening below.',
        caption: 'Signed Veronica Burton championship print',
        frameStyle: 'Matte black frame · rounded-arch charcoal & violet mat · nameplate',
        orientation: 'portrait',
        category: 'Jerseys & Memorabilia',
        compact: true,
        width: 1024,
        height: 1024,
      },

      /* Row 7 (4-up — Matched Tall Portrait & Specialty Frames, 0.75–0.97 ratio) */
      {
        id: 'coligo-mc-vest-shadowbox',
        src: '/images/gallery/coligo-mc-vest-shadowbox.jpg',
        webpSrc: '/images/gallery/coligo-mc-vest-shadowbox.webp',
        alt: 'Black leather Coligo MC California vest framed in a black shadow box with deep burgundy matting, silver-and-white double trim, red bandana, keepsakes, engraved nameplate, and an inset portrait photo.',
        caption: 'Leather club vest & keepsake shadow box',
        frameStyle: 'Black shadow box · deep burgundy mat · engraved plaque & portrait',
        orientation: 'portrait',
        category: 'Jerseys & Memorabilia',
        compact: true,
        width: 990,
        height: 1024,
      },
      {
        id: 'underwater-swimmers-mahogany-frame',
        src: '/images/gallery/underwater-swimmers-mahogany-frame.jpg',
        webpSrc: '/images/gallery/underwater-swimmers-mahogany-frame.webp',
        alt: 'Rich mahogany wood frame with a wide warm ivory mat and metallic gold inner fillet framing an underwater painting of two swimmers in orange swimwear.',
        caption: 'Underwater swimmers painting in mahogany wood',
        frameStyle: 'Rich mahogany wood frame · warm ivory mat · gold inner fillet',
        orientation: 'portrait',
        category: 'Artwork & Prints',
        compact: true,
        width: 972,
        height: 1024,
      },
      {
        id: 'keanu-reeves-john-wick-signed',
        src: '/images/gallery/keanu-reeves-john-wick-signed.jpg',
        webpSrc: '/images/gallery/keanu-reeves-john-wick-signed.webp',
        alt: 'Framed John Wick movie still with an authenticated Keanu Reeves autograph card and crimson nameplate mounted in custom red-splattered black suede matting with red and cream double borders inside a matte black frame.',
        caption: 'Signed Keanu Reeves “John Wick” display',
        frameStyle: 'Custom accent suede mat · crimson & cream trim',
        orientation: 'portrait',
        category: 'Jerseys & Memorabilia',
        compact: true,
        width: 878,
        height: 1024,
      },
      {
        id: 'lainey-wilson-first-concert',
        src: '/images/gallery/lainey-wilson-first-concert.jpg',
        webpSrc: '/images/gallery/lainey-wilson-first-concert.webp',
        alt: 'Tall matte black frame with white matting, a decorative scalloped cutout around a Lainey Wilson Country’s Cool Again Tour poster, and an inset My First Concert ticket window flanked by two cut-out stars.',
        caption: 'Lainey Wilson “My First Concert” poster & ticket',
        frameStyle: 'Matte black frame · custom scalloped mat · star cut-outs & ticket window',
        orientation: 'portrait',
        category: 'Photos & Family Keepsakes',
        compact: true,
        width: 772,
        height: 1024,
      },
    ] satisfies GalleryProject[],
  },

  contact: {
    enabled: true,
    id: 'contact',
    navLabel: 'Contact',
    eyebrow: 'Request a Quote',
    heading: 'Bring your piece to the wall',
    intro:
      'Ready for a quote or want to talk through framing ideas? Send an email with our preset note, text Toni directly, or message us on Instagram.',
    checklistHeading: 'Helpful details to share',
    checklist: [
      {
        title: 'What you want framed',
        detail: 'A jersey, artwork, family photo, or keepsake—a quick snapshot of the piece helps too.',
      },
      {
        title: 'Approximate size',
        detail: 'Rough width and height in inches so we have a sense of scale.',
      },
      {
        title: 'When you need it',
        detail: 'Share any gift date or event you are working toward, or let us know if your timing is flexible.',
      },
    ] satisfies InquiryChecklistItem[],
    emailCtaLabel: 'Request a Quote by Email',
    textCtaLabel: 'Text Toni: 209-597-6662 for a Quote',
    ctaLabel: 'Message Us on Instagram',
    ctaNote: 'Or reach out directly to lntframing@att.net · Text Toni at 209-597-6662.',
    copyStarterLabel: 'Copy message starter',
    copyStarterSuccess: 'Copied — ready to paste',
    dmStarterTemplate:
      "Hi LnT Custom Picture Framing! I'd like to request a quote.\n• What I'm framing: \n• Approximate size: \n• When I need it: ",

    /**
     * Studio contact details — ONLY items with `confirmed: true` are displayed.
     */
    details: {
      phone: {
        label: 'Text Toni for a Quote',
        value: '209-597-6662',
        href: 'sms:+12095976662',
        confirmed: true,
      } satisfies ConfirmableDetail,
      email: {
        label: 'Email',
        value: 'lntframing@att.net',
        href: 'mailto:lntframing@att.net',
        confirmed: true,
      } satisfies ConfirmableDetail,
      address: {
        label: 'Studio Address',
        value: '',
        confirmed: false,
      } satisfies ConfirmableDetail,
      hours: {
        label: 'Hours',
        value: '',
        confirmed: false,
      } satisfies ConfirmableDetail,
    },
  },
} as const;

/**
 * Builds the pre-filled mailto link so clicking "Request a Quote" opens
 * an email to lntframing@att.net ready to send.
 */
export function getQuoteMailtoHref(service: InquiryService = 'general'): string {
  const { email, quoteEmailSubject, quoteEmailBody } = siteConfig.business;
  const kids = siteConfig.framing.kidsNameFrames;
  const subject =
    service === 'kids-name-frame' ? kids.quoteEmailSubject : quoteEmailSubject;
  const body = service === 'kids-name-frame' ? kids.quoteEmailBody : quoteEmailBody;

  const params = new URLSearchParams({ subject, body });
  // URLSearchParams encodes spaces as '+'; mailto clients expect '%20'
  return `mailto:${email}?${params.toString().replace(/\+/g, '%20')}`;
}

/**
 * Builds an SMS link to text Toni for a quote.
 */
export function getTextQuoteHref(service: InquiryService = 'general'): string {
  const { textPhoneE164 } = siteConfig.business;
  const message =
    service === 'kids-name-frame'
      ? "Hi Toni! I'd like to request a quote for a Custom Name Frame for Kids from LnT Custom Picture Framing."
      : "Hi Toni! I'd like to request a framing quote from LnT Custom Picture Framing.";
  return `sms:${textPhoneE164}?body=${encodeURIComponent(message)}`;
}

/**
 * Returns the navigation links strictly matching sections that are enabled and rendered.
 * Used by both Header and Footer so navigation stays in sync automatically.
 */
export function getVisibleSections(): SectionNavLink[] {
  const sections: SectionNavLink[] = [];

  if (siteConfig.gallery.enabled) {
    sections.push({
      id: siteConfig.gallery.id,
      label: siteConfig.gallery.navLabel,
      href: `#${siteConfig.gallery.id}`,
    });
  }

  if (siteConfig.framing.enabled) {
    sections.push({
      id: siteConfig.framing.id,
      label: siteConfig.framing.navLabel,
      href: `#${siteConfig.framing.id}`,
    });
  }

  if (siteConfig.contact.enabled) {
    sections.push({
      id: siteConfig.contact.id,
      label: siteConfig.contact.navLabel,
      href: `#${siteConfig.contact.id}`,
    });
  }

  return sections;
}

/**
 * Returns only confirmed, non-empty studio contact details.
 */
export function getConfirmedContactDetails(): ConfirmableDetail[] {
  return Object.values(siteConfig.contact.details).filter(
    (detail) => detail.confirmed && detail.value.trim().length > 0
  );
}
