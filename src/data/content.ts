export type Language = "en" | "sw";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProgrammeItem {
  symbol: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface InitiativePillar {
  symbol: string;
  title: string;
  description: string;
}

export interface GalleryCard {
  image: ImageAsset;
  title: string;
  caption: string;
  objectPosition: string;
}

export interface PageContent {
  language: Language;
  title: string;
  skipToContent: string;
  header: {
    homeLabel: string;
    toggleMenuLabel: string;
    navLabel: string;
    languageLabel: string;
    logo: ImageAsset;
    nav: {
      about: string;
      programmes: string;
      sisterhood: string;
      story: string;
      connect: string;
    };
  };
  hero: {
    eyebrow: string;
    heading: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    rootsNote: string;
    quoteSymbol: string;
    quoteText: string;
    image: ImageAsset;
  };
  sisterhood: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    paragraphs: [string, string];
    image: ImageAsset;
    imageCaption: string;
    highlights: [string, string, string];
    founding: {
      eyebrow: string;
      heading: string;
      intro: string;
      openingSchedule: string;
      availabilityLabel: string;
      perGroupLabel: string;
    };
    form: {
      heading: string;
      intro: string;
      fullNameLabel: string;
      ageGroupLabel: string;
      ageGroupPlaceholder: string;
      regionLabel: string;
      contactMethodLabel: string;
      contactMethodOptions: [string, string];
      contactValueLabel: string;
      eligibilityConsent: string;
      storageConsent: string;
      privacyNote: string;
      submitLabel: string;
      validationSummaryError: string;
      validationErrors: {
        fullName: string;
        ageGroup: string;
        region: string;
        contactValueRequired: string;
        contactValueEmail: string;
        contactValuePhone: string;
        eligibilityConsent: string;
        storageConsent: string;
      };
      successTitle: string;
      successBody: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: [string, string];
    ctaLabel: string;
    image: ImageAsset;
    imageTitle: string;
    imageSubtitle: string;
  };
  youAreNotAlone: {
    eyebrow: string;
    headingLines: [string, string];
    subtitle: string;
    description: string;
    ctaLabel: string;
    pillars: [InitiativePillar, InitiativePillar, InitiativePillar];
    statusNote: string;
  };
  spirit: {
    eyebrow: string;
    heading: string;
    lead: string;
    cards: [GalleryCard, GalleryCard, GalleryCard];
    footnote: string;
  };
  programmes: {
    eyebrow: string;
    heading: string;
    lead: string;
    items: [ProgrammeItem, ProgrammeItem, ProgrammeItem];
  };
  founder: {
    eyebrow: string;
    quote: string;
    name: string;
    role: string;
    image: ImageAsset;
  };
  connect: {
    eyebrow: string;
    heading: string;
    lead: string;
    emailLabel: string;
    emailDisplay: string;
    emailHref: string;
    socialLabel: string;
    privateCard: {
      eyebrow: string;
      heading: string;
      lead: string;
      emailLabel: string;
      emailHref: string;
      notPublicTitle: string;
      notPublicBody: string;
      bookingStatus: string;
      peerSupportSummary: string;
      peerSupportDetails: string;
    };
  };
  footer: {
    logo: ImageAsset;
    tagline: string;
    mottoLines: [string, string];
    navHeading: string;
    contactHeading: string;
    copyright: string;
    backToTop: string;
  };
}

export const SITE_CONTENT: Record<Language, PageContent> = {
  en: {
    language: "en",
    title: "Women Beyond Limits | Grow beyond what holds you back",
    skipToContent: "Skip to content",
    header: {
      homeLabel: "Women Beyond Limits home",
      toggleMenuLabel: "Toggle menu",
      navLabel: "Main navigation",
      languageLabel: "Language",
      logo: {
        src: "./assets/wbl-logo.png",
        width: 1582,
        height: 994,
        alt: "Women Beyond Limits (WBL)",
      },
      nav: {
        about: "About us",
        programmes: "Programmes",
        sisterhood: "Beyond Sisterhood",
        story: "Share your story",
        connect: "Contact",
      },
    },
    hero: {
      eyebrow: "A COMMUNITY FOR WOMEN AND YOUTH",
      heading: "Grow beyond what holds you back.",
      lead: "A space to find your voice, rediscover your strength and take the next step — together.",
      primaryCta: "You Are Not Alone",
      secondaryCta: "Join Beyond Sisterhood",
      rootsNote: "Rooted in Tanzania. Open to every possibility.",
      quoteSymbol: "✳",
      quoteText: "There is strength in walking together.",
      image: {
        src: "./assets/walking-together.webp",
        width: 1080,
        height: 1337,
        alt: "Four women walking arm in arm through a peaceful garden",
      },
    },
    sisterhood: {
      eyebrow: "WOMEN BEYOND LIMITS",
      heading: "Beyond Sisterhood.",
      subtitle: "A sisterhood for every season of life.",
      paragraphs: [
        "The journey of life began when we were born. We are all still learning along the way. None of us has all the answers. We meet to share experiences, listen, reflect, celebrate, rest and grow together.",
        "You do not need to be going through a difficult time to belong. Come as you are, at any stage of your life.",
      ],
      image: {
        src: "./assets/rest-and-reflection.webp",
        width: 1080,
        height: 718,
        alt: "Women enjoying time together outdoors",
      },
      imageCaption: "Connection, reflection, friendship and shared learning.",
      highlights: [
        "Meditation and moments of rest",
        "Life experiences and meaningful conversations",
        "Friendship, personal growth and shared learning",
      ],
      founding: {
        eyebrow: "MEDITATION PROGRAMME",
        heading: "Apply to join our first meditation circle",
        intro:
          "50 applications per age group. The initial application is free. Applying does not guarantee a place.",
        openingSchedule:
          "Applications are open from 1 January 2027.",
        availabilityLabel: "Age groups",
        perGroupLabel: "50 applications",
      },
      form: {
        heading: "Meditation programme application",
        intro: "This form is for the meditation programme only.",
        fullNameLabel: "Full name",
        ageGroupLabel: "Age group",
        ageGroupPlaceholder: "Choose your age group",
        regionLabel: "Region / place of residence",
        contactMethodLabel: "Preferred contact method",
        contactMethodOptions: ["Phone / WhatsApp", "Email"],
        contactValueLabel: "Phone number or email",
        eligibilityConsent:
          "I am aged 18 or above and will respect the privacy and dignity of others.",
        storageConsent:
          "I agree that WBL may store my application and contact me about the meditation programme.",
        privacyNote:
          "Your application is not published. It goes to WBL by email, through an email delivery service. Please do not share private health information or personal stories in this form.",
        submitLabel: "Submit application",
        validationSummaryError:
          "Please review the highlighted fields and try again.",
        validationErrors: {
          fullName: "Please enter your full name.",
          ageGroup: "Please choose your age group.",
          region: "Please enter your region or place of residence.",
          contactValueRequired: "Please enter your phone number or email.",
          contactValueEmail: "Please enter a valid email address.",
          contactValuePhone: "Please enter a valid phone number.",
          eligibilityConsent:
            "Please confirm the age and privacy acknowledgement.",
          storageConsent:
            "Please confirm the application contact acknowledgement.",
        },
        successTitle: "Your application has been sent.",
        successBody:
          "Thank you. WBL will contact you using the details you gave.",
      },
    },
    about: {
      eyebrow: "OUR PURPOSE",
      heading: "A life beyond limits begins with possibility.",
      paragraphs: [
        "Women Beyond Limits is a non-profit making organisation (NGO) dedicated to encouraging women and youth, both young women and young men, to realise their potential through empowerment, learning, connection and personal growth.",
        "We believe each person deserves to be heard, valued and supported as they navigate life's transitions, challenges and opportunities.",
      ],
      ctaLabel: "Meet our Founder & CEO",
      image: {
        src: "./assets/working-together.webp",
        width: 1080,
        height: 737,
        alt: "A group of people standing together in a shared professional moment",
      },
      imageTitle: "Working together",
      imageSubtitle: "Shared purpose. Mutual respect.",
    },
    youAreNotAlone: {
      eyebrow: "OUR FEATURED PROGRAMME",
      headingLines: ["You Are", "Not Alone."],
      subtitle: "You don't have to carry everything by yourself.",
      description:
        "We are developing a compassionate space for women and youth to be heard, connect with one another, reflect and find encouragement in life's difficult moments. You are welcome to come as you are.",
      ctaLabel: "Learn how to connect",
      pillars: [
        {
          symbol: "◎",
          title: "Monthly healing circles",
          description:
            "Supportive gatherings for conversation, shared experiences and mutual encouragement.",
        },
        {
          symbol: "✳",
          title: "The Quiet Space",
          description:
            "Optional guided meditation, gentle reflection and moments of stillness.",
        },
        {
          symbol: "♡",
          title: "A Shoulder to Lean On",
          description:
            "Planned one-to-one listening conversations with clear boundaries and referrals when professional care is needed.",
        },
      ],
      statusNote:
        "These activities are being prepared. Dates and participation details will be announced.",
    },
    spirit: {
      eyebrow: "THE SPIRIT OF YOU ARE NOT ALONE",
      heading: "Make room for connection, rest and joy.",
      lead: "Sometimes, a meaningful conversation, a moment in nature or laughter shared with a friend can remind us that we do not have to walk alone.",
      cards: [
        {
          image: {
            src: "./assets/sisterhood.webp",
            width: 1080,
            height: 1506,
            alt: "Three women smiling and standing close together",
          },
          title: "Sisterhood",
          caption: "Showing up for one another, with kindness and respect.",
          objectPosition: "50% 18%",
        },
        {
          image: {
            src: "./assets/rest-and-reflection.webp",
            width: 1080,
            height: 718,
            alt: "Women dressed in white enjoying an outdoor picnic",
          },
          title: "Rest & reflection",
          caption:
            "Taking time to breathe, slow down and reconnect with ourselves.",
          objectPosition: "50% 35%",
        },
        {
          image: {
            src: "./assets/moments-of-joy.webp",
            width: 1080,
            height: 808,
            alt: "A group of women sharing laughter in a relaxed gathering",
          },
          title: "Moments of joy",
          caption:
            "Making space for laughter and the simple pleasure of being together.",
          objectPosition: "50% 25%",
        },
      ],
      footnote:
        "Personal photographs shared by our founder to illustrate the values behind these developing programmes.",
    },
    programmes: {
      eyebrow: "WAYS WE GROW TOGETHER",
      heading: "Programmes with purpose.",
      lead: "Our developing programmes connect emotional well-being, practical learning and the courage to begin again.",
      items: [
        {
          symbol: "♡",
          title: "You Are Not Alone",
          description:
            "Connection, listening, meditation and emotional support for women and youth navigating life's challenges.",
          ctaLabel: "Discover the programme",
          href: "#you-are-not-alone",
        },
        {
          symbol: "✳",
          title: "Women in Motion",
          description:
            "Learning and conversations for youth, young women and young men, preparing for new chapters, and women navigating midlife and menopause.",
          ctaLabel: "Stay connected",
          href: "#connect",
        },
        {
          symbol: "◈",
          title: "Peace from Broken Pieces",
          description:
            "A space for stories of faith, healing, resilience and the possibility of rebuilding after difficult seasons.",
          ctaLabel: "Share your story",
          href: "#share-your-story",
        },
      ],
    },
    founder: {
      eyebrow: "A MESSAGE FROM OUR FOUNDER",
      quote:
        "I am not here because I have all the answers. I am here because I, too, am on a journey. When we create space for one another, we can find courage, rediscover hope and grow together.",
      name: "Alice Florence Mazoko",
      role: "Founder & CEO, Women Beyond Limits",
      image: {
        src: "./assets/alice-mazoko.webp",
        width: 1080,
        height: 1092,
        alt: "Alice Florence Mazoko, Founder and CEO of Women Beyond Limits",
      },
    },
    connect: {
      eyebrow: "LET'S STAY CONNECTED",
      heading: "Every journey starts with one step.",
      lead: "Contact Women Beyond Limits to learn more about our programmes, collaborations and upcoming community gatherings.",
      emailLabel: "Email us",
      emailDisplay: "womenbeyondlimits2021@gmail.com",
      emailHref: "mailto:womenbeyondlimits2021@gmail.com",
      socialLabel: "Official social media",
      privateCard: {
        eyebrow: "PRIVATE CONTACT",
        heading: "Would you like someone to listen?",
        lead: "Send us a brief message to share feedback, ask a question or express interest in our upcoming A Shoulder to Lean On listening conversations.",
        emailLabel: "Send a private email",
        emailHref: "mailto:womenbeyondlimits2021@gmail.com",
        notPublicTitle: "Your message is not posted publicly.",
        notPublicBody:
          "These buttons open WhatsApp or your own email app. Only you decide whether to send. Your message goes to the WBL WhatsApp or email inbox, not to a public comment section. Please keep your first message brief and avoid sharing sensitive details by WhatsApp or email.",
        bookingStatus:
          "Listening session bookings are not open yet. We will explain privacy and its limits before any session.",
        peerSupportSummary: "What should I know about peer support?",
        peerSupportDetails:
          "Peer support is not therapy, diagnosis or emergency care. When sessions open, we will explain privacy, consent, availability and referral options before a conversation. If you are in immediate danger, contact local emergency services or visit the nearest health facility.",
      },
    },
    footer: {
      logo: {
        src: "./assets/wbl-logo.png",
        width: 1582,
        height: 994,
        alt: "Women Beyond Limits (WBL)",
      },
      tagline: "Grow beyond what holds you back.",
      mottoLines: [
        "Kila siku ni zawadi, zawadi inayotusaidia kupiga hatua.",
        "Kila hatua ni safari, safari yenye funzo kwetu sote.",
      ],
      navHeading: "Women Beyond Limits",
      contactHeading: "Connect",
      copyright: "© 2027 Women Beyond Limits",
      backToTop: "Back to top",
    },
  },
  sw: {
    language: "sw",
    title: "Women Beyond Limits | Vuka mipaka inayokuzuia",
    skipToContent: "Ruka kwenda kwenye maudhui",
    header: {
      homeLabel: "Women Beyond Limits, mwanzo wa ukurasa",
      toggleMenuLabel: "Fungua au funga menyu",
      navLabel: "Urambazaji mkuu",
      languageLabel: "Lugha",
      logo: {
        src: "./assets/wbl-logo.png",
        width: 1582,
        height: 994,
        alt: "Nembo ya Women Beyond Limits (WBL)",
      },
      nav: {
        about: "Kuhusu sisi",
        programmes: "Programu",
        sisterhood: "Zaidi ya Udada",
        story: "Toa shuhuda yako",
        connect: "Wasiliana",
      },
    },
    hero: {
      eyebrow: "JUMUIYA YA WANAWAKE NA VIJANA",
      heading: "Vuka mipaka inayokuzuia.",
      lead: "Nafasi ya kuipata sauti yako, kutambua tena nguvu zako na kupiga hatua inayofuata — pamoja.",
      primaryCta: "Hauko Peke Yako",
      secondaryCta: "Jiunge na Zaidi ya Udada",
      rootsNote: "Tumejikita Tanzania. Tuko wazi kwa kila fursa.",
      quoteSymbol: "✳",
      quoteText: "Kuna nguvu katika kusafiri pamoja.",
      image: {
        src: "./assets/walking-together.webp",
        width: 1080,
        height: 1337,
        alt: "Wanawake wanne wakitembea wakiwa wamekumbatiana katika bustani tulivu",
      },
    },
    sisterhood: {
      eyebrow: "WOMEN BEYOND LIMITS",
      heading: "Zaidi ya Udada.",
      subtitle: "Udada wa kweli katika kila hatua ya maisha.",
      paragraphs: [
        "Safari ya maisha tuliyoianza tulipozaliwa inaendelea. Sote bado tunajifunza njiani. Hakuna mwenye majibu yote. Tunakutana kubadilishana uzoefu, kusikilizana, kutafakari, kusherehekea, kupumzika na kukua pamoja.",
        "Si lazima uwe unapitia changamoto ili uwe sehemu yetu. Karibu jinsi ulivyo, katika hatua yoyote ya maisha.",
      ],
      image: {
        src: "./assets/rest-and-reflection.webp",
        width: 1080,
        height: 718,
        alt: "Wanawake wakifurahia muda pamoja kwenye mazingira ya asili",
      },
      imageCaption: "Ukaribu, tafakari, urafiki na kujifunza pamoja.",
      highlights: [
        "Tafakuri ya utulivu (meditation) na muda wa kupumzika",
        "Uzoefu wa maisha na mazungumzo yenye maana",
        "Urafiki, ukuaji binafsi na kujifunza pamoja",
      ],
      founding: {
        eyebrow: "PROGRAMU YA TAFAKURI YA UTULIVU (MEDITATION)",
        heading: "Omba kujiunga na kundi letu la kwanza la tafakuri",
        intro:
          "Maombi 50 kwa kila kundi la umri. Maombi ya awali ni bila malipo. Kutuma maombi hakuhakikishi nafasi.",
        openingSchedule:
          "Maombi yamefunguliwa kuanzia tarehe 1 Januari 2027.",
        availabilityLabel: "Makundi ya umri",
        perGroupLabel: "Maombi 50",
      },
      form: {
        heading: "Maombi ya programu ya tafakuri ya utulivu",
        intro: "Fomu hii ni ya programu ya tafakuri ya utulivu (meditation) pekee.",
        fullNameLabel: "Jina kamili",
        ageGroupLabel: "Kundi la umri",
        ageGroupPlaceholder: "Chagua kundi lako la umri",
        regionLabel: "Mkoa / eneo unaloishi",
        contactMethodLabel: "Njia unayopendelea ya mawasiliano",
        contactMethodOptions: ["Simu / WhatsApp", "Barua pepe"],
        contactValueLabel: "Namba ya simu au barua pepe",
        eligibilityConsent:
          "Nina miaka 18 au zaidi, na nitaheshimu faragha na utu wa wengine.",
        storageConsent:
          "Nakubali WBL ihifadhi maombi yangu na kuwasiliana nami kuhusu programu ya tafakuri ya utulivu.",
        privacyNote:
          "Maombi yako hayatachapishwa. Yanatumwa kwa WBL kwa barua pepe, kupitia huduma ya kutuma barua pepe. Tafadhali usiweke taarifa binafsi za afya au simulizi zako za faragha kwenye fomu hii.",
        submitLabel: "Tuma maombi",
        validationSummaryError:
          "Tafadhali kagua sehemu zilizowekwa alama kisha ujaribu tena.",
        validationErrors: {
          fullName: "Tafadhali andika jina lako kamili.",
          ageGroup: "Tafadhali chagua kundi lako la umri.",
          region: "Tafadhali andika mkoa au eneo unaloishi.",
          contactValueRequired:
            "Tafadhali andika namba yako ya simu au barua pepe.",
          contactValueEmail: "Tafadhali andika anwani sahihi ya barua pepe.",
          contactValuePhone: "Tafadhali andika namba sahihi ya simu.",
          eligibilityConsent:
            "Tafadhali thibitisha uthibitisho wa umri na heshima ya faragha.",
          storageConsent:
            "Tafadhali thibitisha idhini ya mawasiliano kuhusu programu ya tafakuri ya utulivu.",
        },
        successTitle: "Maombi yako yametumwa.",
        successBody:
          "Asante. WBL itawasiliana nawe kupitia mawasiliano uliyotoa.",
      },
    },
    about: {
      eyebrow: "DHAMIRA YETU",
      heading: "Maisha yasiyo na mipaka huanza na fursa.",
      paragraphs: [
        "Women Beyond Limits ni shirika lisilotengeneza faida (NGO) linalolenga kuwahamasisha wanawake na vijana, wa kike na wa kiume, kutambua uwezo wao kupitia uwezeshaji, elimu, mahusiano na ukuaji binafsi.",
        "Tunaamini kila mtu anastahili kusikilizwa, kuthaminiwa na kusaidiwa anapopitia mabadiliko, changamoto na fursa za maisha.",
      ],
      ctaLabel: "Mfahamu Mwanzilishi na Mkurugenzi Mtendaji wetu",
      image: {
        src: "./assets/working-together.webp",
        width: 1080,
        height: 737,
        alt: "Kundi la watu wakiwa pamoja katika shughuli za kikazi",
      },
      imageTitle: "Kufanya kazi pamoja",
      imageSubtitle: "Dhamira ya pamoja. Kuheshimiana.",
    },
    youAreNotAlone: {
      eyebrow: "PROGRAMU YETU MAALUMU",
      headingLines: ["Hauko", "Peke Yako."],
      subtitle: "Si lazima ubebe kila kitu peke yako.",
      description:
        "Tunaandaa nafasi yenye huruma ambamo wanawake na vijana wataweza kusikilizwa, kuungana, kutafakari na kupata moyo katika nyakati ngumu za maisha. Unakaribishwa jinsi ulivyo.",
      ctaLabel: "Fahamu namna ya kuungana nasi",
      pillars: [
        {
          symbol: "◎",
          title: "Vikundi vya kila mwezi",
          description:
            "Mikutano yenye mazungumzo, kubadilishana uzoefu na kutiana moyo.",
        },
        {
          symbol: "✳",
          title: "Mahali pa Utulivu",
          description: "Tafakuri ya utulivu (meditation) ya hiari, kutafakari na muda wa kutulia.",
        },
        {
          symbol: "♡",
          title: "Bega la Kuegemea",
          description:
            "Mazungumzo ya ana kwa ana yanayopangwa kwa mipaka iliyo wazi na rufaa kwa wataalamu inapohitajika.",
        },
      ],
      statusNote:
        "Shughuli hizi zinaandaliwa. Tarehe na utaratibu wa kushiriki zitatangazwa.",
    },
    spirit: {
      eyebrow: "DHAMIRA YA HAUKO PEKE YAKO",
      heading: "Tupatiane nafasi ya kuungana, kupumzika na kufurahi.",
      lead: "Wakati mwingine, mazungumzo mazuri, muda katika mazingira ya asili au kicheko na rafiki vinaweza kutukumbusha kuwa hatuhitaji kusafiri peke yetu.",
      cards: [
        {
          image: {
            src: "./assets/sisterhood.webp",
            width: 1080,
            height: 1506,
            alt: "Wanawake watatu wakitabasamu na kusimama karibu",
          },
          title: "Udada",
          caption: "Kusimama pamoja kwa wema na heshima.",
          objectPosition: "50% 18%",
        },
        {
          image: {
            src: "./assets/rest-and-reflection.webp",
            width: 1080,
            height: 718,
            alt: "Wanawake waliovaa mavazi meupe wakifurahia muda pamoja katika mazingira ya asili",
          },
          title: "Mapumziko na tafakari",
          caption: "Kutenga muda wa kupumua, kutulia na kujirudia.",
          objectPosition: "50% 35%",
        },
        {
          image: {
            src: "./assets/moments-of-joy.webp",
            width: 1080,
            height: 808,
            alt: "Kundi la wanawake wakicheka pamoja katika mkusanyiko wa utulivu",
          },
          title: "Nyakati za furaha",
          caption: "Kutoa nafasi ya kicheko na furaha ya kuwa pamoja.",
          objectPosition: "50% 25%",
        },
      ],
      footnote:
        "Picha binafsi zilizotolewa na mwanzilishi wetu kuonesha maadili ya programu hizi zinazoandaliwa.",
    },
    programmes: {
      eyebrow: "NJIA ZA KUKUA PAMOJA",
      heading: "Programu zenye dhamira.",
      lead: "Programu zetu zinazokua zinaunganisha ustawi wa kihisia, kujifunza kwa vitendo na ujasiri wa kuanza upya.",
      items: [
        {
          symbol: "♡",
          title: "Hauko Peke Yako",
          description:
            "Muunganiko, kusikilizana, tafakuri ya utulivu na msaada wa kihisia kwa wanawake na vijana wanaopitia changamoto za maisha.",
          ctaLabel: "Fahamu programu hii",
          href: "#you-are-not-alone",
        },
        {
          symbol: "✳",
          title: "Wanawake Wanaosonga Mbele",
          description:
            "Elimu na mazungumzo kwa vijana, wa kike na wa kiume, wanaojiandaa na hatua mpya za maisha, na wanawake wanaopitia mabadiliko ya umri na ukomo wa hedhi.",
          ctaLabel: "Endelea kuungana nasi",
          href: "#connect",
        },
        {
          symbol: "◈",
          title: "Amani Kutoka Vipande Vilivyovunjika",
          description:
            "Nafasi ya simulizi za imani, uponyaji, ustahimilivu na uwezekano wa kujijenga upya baada ya nyakati ngumu.",
          ctaLabel: "Toa shuhuda yako",
          href: "#share-your-story",
        },
      ],
    },
    founder: {
      eyebrow: "UJUMBE KUTOKA KWA MWANZILISHI",
      quote:
        "Sipo hapa kwa sababu nina majibu ya kila changamoto ya maisha. Nipo hapa kwa sababu nami ni msafiri. Tunapopeana nafasi ya kusikilizana, tunaweza kupata nguvu, kujenga matumaini na kupiga hatua pamoja.",
      name: "Alice Florence Mazoko",
      role: "Mwanzilishi na Mkurugenzi Mtendaji, Women Beyond Limits",
      image: {
        src: "./assets/alice-mazoko.webp",
        width: 1080,
        height: 1092,
        alt: "Alice Florence Mazoko, Mwanzilishi na Mkurugenzi Mtendaji wa Women Beyond Limits",
      },
    },
    connect: {
      eyebrow: "TUENDELEE KUUNGANA",
      heading: "Kila safari huanza na hatua moja.",
      lead: "Wasiliana na Women Beyond Limits kujifunza zaidi kuhusu programu zetu, ushirikiano na mikutano ijayo ya jumuiya yetu.",
      emailLabel: "Tutumie barua pepe",
      emailDisplay: "womenbeyondlimits2021@gmail.com",
      emailHref: "mailto:womenbeyondlimits2021@gmail.com",
      socialLabel: "Mitandao yetu rasmi ya kijamii",
      privateCard: {
        eyebrow: "MAWASILIANO YA FARAGHA",
        heading: "Ungependa mtu akusikilize?",
        lead: "Tutumie ujumbe mfupi kutoa maoni, kuuliza swali au kueleza nia ya kushiriki mazungumzo yajayo ya Bega la Kuegemea.",
        emailLabel: "Tuma barua pepe ya faragha",
        emailHref: "mailto:womenbeyondlimits2021@gmail.com",
        notPublicTitle: "Ujumbe wako hautachapishwa hadharani.",
        notPublicBody:
          "Vitufe hivi vinafungua WhatsApp au programu yako ya barua pepe. Wewe ndiye unayeamua kutuma. Ujumbe wako unakwenda kwenye WhatsApp au barua pepe ya WBL, si sehemu ya maoni ya umma. Tafadhali ujumbe wa kwanza uwe mfupi na usiweke taarifa nyeti kupitia WhatsApp au barua pepe.",
        bookingStatus:
          "Nafasi za mazungumzo bado hazijafunguliwa. Tutaeleza faragha na mipaka yake kabla ya kila mazungumzo.",
        peerSupportSummary: "Nifahamu nini kuhusu msaada wa kusikilizana?",
        peerSupportDetails:
          "Msaada wa kusikilizana si tiba, uchunguzi wa ugonjwa wala huduma ya dharura. Mazungumzo yatakapoanza, tutaeleza faragha, ridhaa, muda wa huduma na namna ya kupata rufaa kabla ya mazungumzo. Ikiwa upo katika hatari ya haraka, wasiliana na huduma za dharura au nenda katika kituo cha afya kilicho karibu.",
      },
    },
    footer: {
      logo: {
        src: "./assets/wbl-logo.png",
        width: 1582,
        height: 994,
        alt: "Nembo ya Women Beyond Limits (WBL)",
      },
      tagline: "Vuka mipaka inayokuzuia.",
      mottoLines: [
        "Kila siku ni zawadi, zawadi inayotusaidia kupiga hatua.",
        "Kila hatua ni safari, safari yenye funzo kwetu sote.",
      ],
      navHeading: "Women Beyond Limits",
      contactHeading: "Wasiliana",
      copyright: "© 2027 Women Beyond Limits",
      backToTop: "Rudi juu",
    },
  },
};
