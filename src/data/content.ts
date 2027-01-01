export type Language = "en" | "sw";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ReflectionItem {
  prompt: string;
  quote: string;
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

export interface AgeGroupSnapshot {
  range: string;
  capturedLabel: string;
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
      reflections: string;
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
      capturedStateNote: string;
      availabilityLabel: string;
      ageGroups: AgeGroupSnapshot[];
    };
    form: {
      heading: string;
      localPreviewBadge: string;
      localPreviewNotice: string;
      fullNameLabel: string;
      ageGroupLabel: string;
      ageGroupOptions: [string, string, string, string, string];
      regionLabel: string;
      contactMethodLabel: string;
      contactMethodOptions: [string, string];
      contactValueLabel: string;
      interestLabel: string;
      interestOptions: [string, string, string, string, string, string];
      websiteLabel: string;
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
      previewCheckedNotice: string;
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
  reflections: {
    eyebrow: string;
    heading: string;
    lead: string;
    buttonLabel: string;
    quoteLabel: string;
    items: [ReflectionItem, ReflectionItem, ReflectionItem];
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
    callLabel: string;
    phoneDisplay: string;
    phoneHref: string;
    emailLabel: string;
    emailDisplay: string;
    emailHref: string;
    socialLabel: string;
    facebookLabel: string;
    facebookHref: string;
    instagramLabel: string;
    instagramHref: string;
    privateCard: {
      eyebrow: string;
      heading: string;
      lead: string;
      smsLabel: string;
      smsHref: string;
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
        sisterhood: "Sisterhood",
        reflections: "Reflections",
        connect: "Connect",
      },
    },
    hero: {
      eyebrow: "✳ A COMMUNITY FOR WOMEN AND YOUNG PEOPLE",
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
        eyebrow: "FOUNDING MEMBERS",
        heading: "Apply to join our first circle",
        intro:
          "50 applications per age group. The initial application is free. Applying does not guarantee membership.",
        openingSchedule:
          "Applications open on 1 January 2027 at midnight (Tanzania time).",
        capturedStateNote:
          "Published reference snapshot: initial circle capacity is 50 per age group. This local frontend preview does not check live availability or whether applications are currently open.",
        availabilityLabel: "Age group availability",
        ageGroups: [
          { range: "18–25", capturedLabel: "50 initial places (not live)" },
          { range: "26–40", capturedLabel: "50 initial places (not live)" },
          { range: "41–60", capturedLabel: "50 initial places (not live)" },
          { range: "61+", capturedLabel: "50 initial places (not live)" },
        ],
      },
      form: {
        heading: "Membership application",
        localPreviewBadge: "Local preview",
        localPreviewNotice:
          "Local preview only. Entries stay in memory on this page and are never sent, saved, or submitted to Women Beyond Limits.",
        fullNameLabel: "Full name",
        ageGroupLabel: "Age group",
        ageGroupOptions: [
          "Choose your age group",
          "18–25",
          "26–40",
          "41–60",
          "61+",
        ],
        regionLabel: "Region / place of residence",
        contactMethodLabel: "Preferred contact method",
        contactMethodOptions: ["Phone / WhatsApp", "Email"],
        contactValueLabel: "Phone number or email",
        interestLabel: "What interests you most? (optional)",
        interestOptions: [
          "Choose if you wish",
          "Sharing experiences",
          "Meditation and reflection",
          "Friendship and connection",
          "Personal growth and learning",
          "All of the above",
        ],
        websiteLabel: "Website",
        eligibilityConsent:
          "I am a woman aged 18 or above and will respect the privacy and dignity of others.",
        storageConsent:
          "I agree that WBL may store my application and contact me about Beyond Sisterhood.",
        privacyNote:
          "Your application is private and will be seen only by the authorised WBL administrator. Please do not share private health information or personal stories in this form.",
        submitLabel: "Submit application",
        validationSummaryError:
          "Please review the highlighted fields before checking this preview form.",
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
        previewCheckedNotice:
          "Local preview check complete: all required fields are filled in, and nothing was sent, saved, or submitted.",
      },
    },
    about: {
      eyebrow: "OUR PURPOSE",
      heading: "A life beyond limits begins with possibility.",
      paragraphs: [
        "Women Beyond Limits is an initiative dedicated to encouraging women and young people to realise their potential through empowerment, learning, connection and personal growth.",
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
      eyebrow: "OUR FEATURED INITIATIVE",
      headingLines: ["You Are", "Not Alone."],
      subtitle: "You don't have to carry everything by yourself.",
      description:
        "We are developing a compassionate space for women to be heard, connect with one another, reflect and find encouragement in life's difficult moments. You are welcome to come as you are.",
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
        "Personal photographs shared by our founder to illustrate the values behind these developing initiatives.",
    },
    programmes: {
      eyebrow: "WAYS WE GROW TOGETHER",
      heading: "Programmes with purpose.",
      lead: "Our developing initiatives connect emotional well-being, practical learning and the courage to begin again.",
      items: [
        {
          symbol: "♡",
          title: "You Are Not Alone",
          description:
            "Connection, listening, meditation and emotional support for women navigating life's challenges.",
          ctaLabel: "Discover the initiative",
          href: "#you-are-not-alone",
        },
        {
          symbol: "✳",
          title: "Women in Motion",
          description:
            "Learning and conversations for young people preparing for new chapters, and women navigating midlife and menopause.",
          ctaLabel: "Stay connected",
          href: "#connect",
        },
        {
          symbol: "◈",
          title: "Peace from Broken Pieces",
          description:
            "A space for stories of faith, healing, resilience and the possibility of rebuilding after difficult seasons.",
          ctaLabel: "Explore reflections",
          href: "#reflections",
        },
      ],
    },
    reflections: {
      eyebrow: "BEYOND THE QUOTE",
      heading: "Pause. Reflect. Take a step.",
      lead: "A moment of inspiration and an invitation to carry its meaning into our everyday lives.",
      buttonLabel: "Another reflection",
      quoteLabel: "BEYOND THE QUOTE",
      items: [
        {
          prompt:
            "What is one small step you can take towards a new beginning today?",
          quote:
            "You are allowed to begin again, even if you are not yet where you hoped to be.",
        },
        {
          prompt: "Who could you reach out to for support this week?",
          quote: "Being strong does not mean carrying everything alone.",
        },
        {
          prompt: "What small achievement can you acknowledge today?",
          quote:
            "Every small step matters, even when progress is difficult to see.",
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
      callLabel: "Call us",
      phoneDisplay: "+255 754 544 587",
      phoneHref: "tel:+255754544587",
      emailLabel: "Email us",
      emailDisplay: "womenbeyondlimits2021@gmail.com",
      emailHref: "mailto:womenbeyondlimits2021@gmail.com",
      socialLabel: "Official social media",
      facebookLabel: "Facebook",
      facebookHref: "https://facebook.com/Womenbeyondlimitstz",
      instagramLabel: "Instagram",
      instagramHref: "https://instagram.com/women_beyond_limits/",
      privateCard: {
        eyebrow: "PRIVATE CONTACT",
        heading: "Would you like someone to listen?",
        lead: "Send us a brief message to share feedback, ask a question or express interest in our upcoming A Shoulder to Lean On listening conversations.",
        smsLabel: "Send a private SMS",
        smsHref: "sms:+255754544587",
        emailLabel: "Send a private email",
        emailHref: "mailto:womenbeyondlimits2021@gmail.com",
        notPublicTitle: "Your message is not posted publicly.",
        notPublicBody:
          "These buttons open your own messaging or email app. Only you decide whether to send. Your message goes to the WBL phone or email inbox, not to a public comment section. Please keep your first message brief and avoid sharing sensitive details by SMS or email.",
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
      copyright: "© 2026 Women Beyond Limits",
      backToTop: "Back to top",
    },
  },
  sw: {
    language: "sw",
    title: "Women Beyond Limits | Grow beyond what holds you back",
    skipToContent: "Ruka kwenda kwenye maudhui",
    header: {
      homeLabel: "Women Beyond Limits home",
      toggleMenuLabel: "Fungua au funga menyu",
      navLabel: "Urambazaji mkuu",
      languageLabel: "Language",
      logo: {
        src: "./assets/wbl-logo.png",
        width: 1582,
        height: 994,
        alt: "Women Beyond Limits (WBL)",
      },
      nav: {
        about: "Kuhusu sisi",
        programmes: "Programu",
        sisterhood: "Sisterhood",
        reflections: "Tafakari",
        connect: "Wasiliana",
      },
    },
    hero: {
      eyebrow: "✳ JUMUIYA YA WANAWAKE NA VIJANA",
      heading: "Vuka mipaka inayokuzuia.",
      lead: "Nafasi ya kuipata sauti yako, kutambua tena nguvu zako na kupiga hatua inayofuata — pamoja.",
      primaryCta: "You Are Not Alone",
      secondaryCta: "Jiunge na Beyond Sisterhood",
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
      heading: "Beyond Sisterhood.",
      subtitle: "Udugu wa wanawake katika kila hatua ya maisha.",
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
        "Meditation na muda wa kupumzika",
        "Uzoefu wa maisha na mazungumzo yenye maana",
        "Urafiki, ukuaji binafsi na kujifunza pamoja",
      ],
      founding: {
        eyebrow: "WANACHAMA WA AWALI",
        heading: "Omba kujiunga na kundi letu la kwanza",
        intro:
          "Maombi 50 kwa kila kundi la umri. Maombi ya awali ni bila malipo. Kutuma maombi hakuhakikishi uanachama.",
        openingSchedule:
          "Maombi yatafunguliwa tarehe 1 Januari 2027 saa sita usiku (saa za Tanzania).",
        capturedStateNote:
          "Nakala ya rejea iliyochapishwa: nafasi za awali ni 50 kwa kila kundi la umri. Hakikisho hili la ndani haliwezi kuthibitisha idadi hai ya nafasi zilizobaki au kama maombi yamefunguliwa kwa sasa.",
        availabilityLabel: "Age group availability",
        ageGroups: [
          { range: "18–25", capturedLabel: "Nafasi 50 za awali (si hai)" },
          { range: "26–40", capturedLabel: "Nafasi 50 za awali (si hai)" },
          { range: "41–60", capturedLabel: "Nafasi 50 za awali (si hai)" },
          { range: "61+", capturedLabel: "Nafasi 50 za awali (si hai)" },
        ],
      },
      form: {
        heading: "Maombi ya uanachama",
        localPreviewBadge: "Hakikisho la ndani",
        localPreviewNotice:
          "Hakikisho la ndani pekee. Taarifa unazoingiza hubaki kwenye kumbukumbu ya ukurasa huu tu na hazitumwi, hazihifadhiwi, wala haziwasilishwi kwa Women Beyond Limits.",
        fullNameLabel: "Jina kamili",
        ageGroupLabel: "Kundi la umri",
        ageGroupOptions: [
          "Chagua kundi lako la umri",
          "18–25",
          "26–40",
          "41–60",
          "61+",
        ],
        regionLabel: "Mkoa / eneo unaloishi",
        contactMethodLabel: "Njia unayopendelea ya mawasiliano",
        contactMethodOptions: ["Simu / WhatsApp", "Barua pepe"],
        contactValueLabel: "Namba ya simu au barua pepe",
        interestLabel: "Ni shughuli gani inakuvutia zaidi? (hiari)",
        interestOptions: [
          "Chagua ukipenda",
          "Kubadilishana uzoefu",
          "Meditation na tafakari",
          "Urafiki na kuungana",
          "Ukuaji binafsi na kujifunza",
          "Yote hapo juu",
        ],
        websiteLabel: "Website",
        eligibilityConsent:
          "Mimi ni mwanamke mwenye miaka 18 au zaidi, na nitaheshimu faragha na utu wa wengine.",
        storageConsent:
          "Nakubali WBL ihifadhi maombi yangu na kuwasiliana nami kuhusu Beyond Sisterhood.",
        privacyNote:
          "Maombi yako ni ya faragha na yataonekana kwa msimamizi wa WBL aliyeidhinishwa tu. Tafadhali usiweke taarifa binafsi za afya au simulizi zako za faragha kwenye fomu hii.",
        submitLabel: "Tuma maombi",
        validationSummaryError:
          "Tafadhali kagua sehemu zilizowekwa alama kabla ya kukagua fomu hii ya hakikisho.",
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
            "Tafadhali thibitisha idhini ya mawasiliano kuhusu Beyond Sisterhood.",
        },
        previewCheckedNotice:
          "Ukaguzi wa hakikisho la ndani umekamilika: sehemu zote muhimu zimejazwa, lakini hakuna taarifa yoyote iliyotumwa, kuhifadhiwa, wala kuwasilishwa.",
      },
    },
    about: {
      eyebrow: "DHAMIRA YETU",
      heading: "Maisha yasiyo na mipaka huanza na fursa.",
      paragraphs: [
        "Women Beyond Limits ni taasisi inayolenga kuwahamasisha wanawake na vijana kutambua uwezo wao kupitia uwezeshaji, elimu, mahusiano na ukuaji binafsi.",
        "Tunaamini kila mtu anastahili kusikilizwa, kuthaminiwa na kusaidiwa anapopitia mabadiliko, changamoto na fursa za maisha.",
      ],
      ctaLabel: "Mfahamu Mwanzilishi na CEO wetu",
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
      eyebrow: "MPANGO WETU MAALUMU",
      headingLines: ["You Are", "Not Alone."],
      subtitle: "Si lazima ubebe kila kitu peke yako.",
      description:
        "Tunaandaa nafasi yenye huruma ambamo wanawake wataweza kusikilizwa, kuungana, kutafakari na kupata moyo katika nyakati ngumu za maisha. Unakaribishwa jinsi ulivyo.",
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
          title: "The Quiet Space",
          description: "Meditation ya hiari, tafakari na muda wa utulivu.",
        },
        {
          symbol: "♡",
          title: "A Shoulder to Lean On",
          description:
            "Mazungumzo ya ana kwa ana yanayopangwa kwa mipaka iliyo wazi na rufaa kwa wataalamu inapohitajika.",
        },
      ],
      statusNote:
        "Shughuli hizi zinaandaliwa. Tarehe na utaratibu wa kushiriki zitatangazwa.",
    },
    spirit: {
      eyebrow: "DHAMIRA YA YOU ARE NOT ALONE",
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
          title: "Udugu wa wanawake",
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
        "Picha binafsi zilizotolewa na mwanzilishi wetu kuonesha maadili ya mipango hii inayoandaliwa.",
    },
    programmes: {
      eyebrow: "NJIA ZA KUKUA PAMOJA",
      heading: "Programu zenye dhamira.",
      lead: "Mipango yetu inayokua inaunganisha ustawi wa kihisia, kujifunza kwa vitendo na ujasiri wa kuanza upya.",
      items: [
        {
          symbol: "♡",
          title: "You Are Not Alone",
          description:
            "Muunganiko, kusikilizana, meditation na msaada wa kihisia kwa wanawake wanaopitia changamoto za maisha.",
          ctaLabel: "Fahamu mpango huu",
          href: "#you-are-not-alone",
        },
        {
          symbol: "✳",
          title: "Women in Motion",
          description:
            "Elimu na mazungumzo kwa vijana wanaojiandaa na hatua mpya za maisha, na wanawake wanaopitia mabadiliko ya umri na ukomo wa hedhi.",
          ctaLabel: "Endelea kuungana nasi",
          href: "#connect",
        },
        {
          symbol: "◈",
          title: "Peace from Broken Pieces",
          description:
            "Nafasi ya simulizi za imani, uponyaji, ustahimilivu na uwezekano wa kujijenga upya baada ya nyakati ngumu.",
          ctaLabel: "Soma tafakari",
          href: "#reflections",
        },
      ],
    },
    reflections: {
      eyebrow: "BEYOND THE QUOTE",
      heading: "Tulia. Tafakari. Piga hatua.",
      lead: "Dakika ya kutia moyo na mwaliko wa kuyatumia mafunzo yake katika maisha yetu ya kila siku.",
      buttonLabel: "Tafakari nyingine",
      quoteLabel: "BEYOND THE QUOTE",
      items: [
        {
          prompt:
            "Leo unaweza kupiga hatua gani ndogo kuelekea mwanzo mpya?",
          quote:
            "Una haki ya kuanza upya, hata kama bado hujafika ulipopata kutamani kufika.",
        },
        {
          prompt: "Wiki hii unaweza kumfikia nani kwa msaada?",
          quote: "Kuwa imara hakumaanishi kubeba kila kitu peke yako.",
        },
        {
          prompt: "Ni mafanikio gani madogo unaweza kuyathamini leo?",
          quote:
            "Kila hatua ndogo ina maana, hata kama maendeleo hayaonekani kwa urahisi.",
        },
      ],
    },
    founder: {
      eyebrow: "UJUMBE KUTOKA KWA MWANZILISHI",
      quote:
        "Sipo hapa kwa sababu nina majibu ya kila changamoto ya maisha. Nipo hapa kwa sababu nami ni msafiri. Tunapopeana nafasi ya kusikilizana, tunaweza kupata nguvu, kujenga matumaini na kupiga hatua pamoja.",
      name: "Alice Florence Mazoko",
      role: "Mwanzilishi na CEO, Women Beyond Limits",
      image: {
        src: "./assets/alice-mazoko.webp",
        width: 1080,
        height: 1092,
        alt: "Alice Florence Mazoko, Mwanzilishi na CEO wa Women Beyond Limits",
      },
    },
    connect: {
      eyebrow: "TUENDELEE KUUNGANA",
      heading: "Kila safari huanza na hatua moja.",
      lead: "Wasiliana na Women Beyond Limits kujifunza zaidi kuhusu programu zetu, ushirikiano na mikutano ijayo ya jumuiya yetu.",
      callLabel: "Tupigie simu",
      phoneDisplay: "+255 754 544 587",
      phoneHref: "tel:+255754544587",
      emailLabel: "Tutumie barua pepe",
      emailDisplay: "womenbeyondlimits2021@gmail.com",
      emailHref: "mailto:womenbeyondlimits2021@gmail.com",
      socialLabel: "Official social media",
      facebookLabel: "Facebook",
      facebookHref: "https://facebook.com/Womenbeyondlimitstz",
      instagramLabel: "Instagram",
      instagramHref: "https://instagram.com/women_beyond_limits/",
      privateCard: {
        eyebrow: "MAWASILIANO YA FARAGHA",
        heading: "Ungependa mtu akusikilize?",
        lead: "Tutumie ujumbe mfupi kutoa maoni, kuuliza swali au kueleza nia ya kushiriki mazungumzo yajayo ya A Shoulder to Lean On.",
        smsLabel: "Tuma SMS ya faragha",
        smsHref: "sms:+255754544587",
        emailLabel: "Tuma barua pepe ya faragha",
        emailHref: "mailto:womenbeyondlimits2021@gmail.com",
        notPublicTitle: "Ujumbe wako hautachapishwa hadharani.",
        notPublicBody:
          "Vitufe hivi vinafungua programu yako ya SMS au barua pepe. Wewe ndiye unayeamua kutuma. Ujumbe wako unakwenda kwenye simu au barua pepe ya WBL, si sehemu ya maoni ya umma. Tafadhali ujumbe wa kwanza uwe mfupi na usiweke taarifa nyeti kupitia SMS au barua pepe.",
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
        alt: "Women Beyond Limits (WBL)",
      },
      tagline: "Vuka mipaka inayokuzuia.",
      mottoLines: [
        "Kila siku ni zawadi, zawadi inayotusaidia kupiga hatua.",
        "Kila hatua ni safari, safari yenye funzo kwetu sote.",
      ],
      navHeading: "Women Beyond Limits",
      contactHeading: "Wasiliana",
      copyright: "© 2026 Women Beyond Limits",
      backToTop: "Rudi juu",
    },
  },
};
