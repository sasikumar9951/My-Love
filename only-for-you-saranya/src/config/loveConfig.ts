export interface TimelineEvent {
  id: string;
  date: string;
  shortDate: string;
  title: string;
  message: string;
  badge: string;
  highlightNote: string;
}

export interface LoveReason {
  id: string;
  title: string;
  whisper: string;
  tag: string;
}

export interface GalleryPhotoConfig {
  id: string;
  src: string | null; // Put real photo path e.g. "/photos/moment-1.jpg", or keep null to upload from browser
  caption: string;
  dateLabel: string;
  promptHint: string;
  rotation: number;
}

export interface OpenWhenLetter {
  id: string;
  prompt: string;
  emoji: string;
  subtitle: string;
  salutation: string;
  message: string[];
  signOff: string;
}

export const loveConfig = {
  siteTitle: "Only For You, Saranya ❤️",
  couple: {
    boyfriend: "Sasikumar",
    girlfriend: "Saranya",
    initialsLeft: "S",
    initialsRight: "S",
    initialsDisplay: "S & S",
  },
  dates: {
    timezoneOffset: "+05:30", // Indian Standard Time (IST)
    timezoneLabel: "IST (Indian Standard Time)",
    defaultStartTime: "00:00:00", // Midnight default, configurable via UI or here
    proposalDateISO: "2026-11-03",
    acceptanceDateISO: "2026-11-16",
    firstMonthProposalISO: "2026-12-03",
    firstMonthLoveISO: "2026-12-16",
    labels: {
      proposalDate: "03 November 2026",
      acceptanceDate: "16 November 2026",
      firstMonthProposal: "03 December 2026",
      firstMonthLove: "16 December 2026",
    },
  },
  security: {
    // Set `enabled: true` if you want a private passcode gate on the Secret Entry Screen
    enabled: false,
    passcode: "0311",
    hint: "The day I proposed to you (DDMM)",
  },
  audio: {
    // Place an audio file at `public/music/our-song.mp3` and set `src: "/music/our-song.mp3"`
    // Or leave null / upload a song anytime using the Music Player control in the corner
    src: "/music/our-song.mp3",
    songTitle: "Our Love Melody",
    artist: "For Saranya ❤️",
    defaultVolume: 0.45,
    enableAmbientSynthFallback: true,
  },
  entryScreen: {
    greeting: "Hey Saranya! ❤️",
    subtitle: "Indha website ellarukkum illa... En Pondatti-ku mattum dhaan!",
    buttonText: "Un Sasikumar-oda Surprise-ah Open Pannu 💌",
    footerHint: "Crafted with infinite love by Sasikumar",
  },
  cinematicIntro: {
    lines: [
      "Oru ponnu...",
      "Oru paiyan...",
      "Rendu manasu...",
      "Oru azhagana love story...",
    ],
    coupleReveal: "Sasikumar ❤️ Saranya",
    tagline: "Idhu namma story di Thangame!",
  },
  timeline: [
    {
      id: "proposal",
      date: "03 November 2026",
      shortDate: "03.11.2026",
      title: "The Day I Expressed My Love",
      message:
        "En manasula irundha love-ah un kitta sonna naal. En feelings-ah un kitta share panna andha moment enakku eppavume special.",
      badge: "Chapter 01",
      highlightNote: "Heartbeats racing, honesty shining.",
    },
    {
      id: "mutual",
      date: "16 November 2026",
      shortDate: "16.11.2026",
      title: "The Day Our Love Became Mutual",
      message:
        "Unakkum enna pudichirukunu nee sonna naal. Andha oru vaarthai enakku avlo happiness kuduthuchu di!",
      badge: "Chapter 02",
      highlightNote: "Two hearts speaking the same language.",
    },
    {
      id: "one-month",
      date: "03 December 2026",
      shortDate: "03.12.2026",
      title: "One Month of My Proposal",
      message:
        "Innaiku unakku propose panni oru month aagiduchu. Idhu namma azhagana journey-oda beginning mattum dhaan.",
      badge: "Milestone ❤️",
      highlightNote: "One month down, a lifetime to go.",
    },
  ] as TimelineEvent[],
  loveClock: {
    proposedLabel: "Time Since Sasikumar Proposed to Saranya",
    acceptedLabel: "Time Since Saranya Expressed Her Love",
    countdownHeading: "Waiting For Our First Love Anniversary ❤️",
    countdownSubtext: "Counting every heartbeat until 16 December 2026",
    anniversaryReachedText: "Happy First Month Love Anniversary, En Pondatti! ❤️",
  },
  loveLetter: {
    sectionTitle: "A Letter From Your Sasikumar",
    envelopePrompt: "Tap the wax seal to open your letter",
    salutation: "En Anbu Saranya Pondatti-ku,",
    paragraphs: [
      "Innaiku unakku propose panni exactly oru month aagiduchu di! ❤️",
      "November 3 en life-la romba special ana day. Yenna annaiku dhaan en manasula irundha love-ah un kitta sonnen.",
      "Adha vida November 16 enakku romba special. Yenna annaiku dhaan unakkum enna pudichirukunu nee sonna.",
      "Nee enna pudichirukunu sonna andha moment enakku evlo happiness irundhuchunu words-la solla mudiyadhu di.",
      "Un kooda pesura ovvoru nimishamum, un sirippum, un cute kovamum, un care-um enakku romba special.",
      "Namma rendu perukkullayum chinna chinna sandaigal vandhaalum, oruthara oruthar purinjukittu, vittu kuduthu, eppavum happy-ah irukanum.",
      "Un kooda innum neraya memories create pannanum. Un happiness-la naanum, en happiness-la neeyum irukanum.",
      "Unakku propose panna November 3 enakku special.",
      "Unakkum enna pudichirukunu sonna November 16 namakku special.",
      "Aana un kooda irukura ovvoru naalum enakku special dhaan di.",
      "Happy 1st Month Proposal Anniversary, en Saranya Pondatti! ❤️",
      "Love you so much di en Thangame, en Chellame, en Pondatti! 🫂😘",
    ],
    closing: "With Endless Love,",
    signature: "Un Sasikumar ❤️",
  },
  reasonsILoveYou: [
    {
      id: "sirippu",
      title: "Un azhagana sirippu.",
      whisper: "Un sirippa paathale en ellame marandhu pogum di.",
      tag: "Your Smile",
    },
    {
      id: "kovam",
      title: "Un cute kovam.",
      whisper: "Nee kovapadumbodhu kooda evlo azhaga irukka theriyuma!",
      tag: "Cute Anger",
    },
    {
      id: "paasam",
      title: "Un paasam.",
      whisper: "Un anbu enna eppavume romba safe-ah feel panna vaikkudhu.",
      tag: "Pure Affection",
    },
    {
      id: "care",
      title: "Un care.",
      whisper: "En chinna vishayathayum nee kavanikura vidham romba azhagu.",
      tag: "Endless Care",
    },
    {
      id: "pesura-nimisham",
      title: "Un kooda pesura ovvoru nimisham.",
      whisper: "Un kooda pesura time mattum eppadi ivlo seekiram pogudhu?",
      tag: "Every Minute",
    },
    {
      id: "neeyave",
      title: "Nee neeyave irukura vidham.",
      whisper: "Indha world-la nee nee-ah irukuradhu dhaan en favourite.",
      tag: "Purely You",
    },
    {
      id: "life-la",
      title: "En life-la nee irukuradhu.",
      whisper: "En life-oda best blessing neeyum namma love-um dhaan.",
      tag: "My Forever",
    },
  ] as LoveReason[],
  gallery: {
    heading: "Namma Azhagana Ninaivugal ❤️",
    subheading:
      "Every picture holds a heartbeat. Tap any Polaroid to view it full screen, or add even more of our moments anytime.",
    initialSlots: [
      {
        id: "slot-1",
        src: "/photos/memory-1.jpg",
        caption: "Kovil-la namma azhagana moment ❤️",
        dateLabel: "Together Always",
        promptHint: "Temple memory",
        rotation: -2.2,
      },
      {
        id: "slot-2",
        src: "/photos/memory-2.jpg",
        caption: "Un kai pidicha andha feel eppavume special 🫂",
        dateLabel: "Hand In Hand",
        promptHint: "Holding hands",
        rotation: 1.8,
      },
      {
        id: "slot-3",
        src: "/photos/memory-3.jpg",
        caption: "Malli poo vachu sirikkura en Pondatti 😘❤️",
        dateLabel: "En Azhagi",
        promptHint: "Sweet portrait",
        rotation: -1.4,
      },
      {
        id: "slot-4",
        src: "/photos/memory-4.jpg",
        caption: "Night lights-la namma happy smile ✨",
        dateLabel: "Special Night",
        promptHint: "Evening drive",
        rotation: 2.1,
      },
      {
        id: "slot-5",
        src: "/photos/memory-5.png",
        caption: "Un kooda irukura ovvoru second-um magic di ❤️",
        dateLabel: "Candid Love",
        promptHint: "Candid moment",
        rotation: -1.6,
      },
    ] as GalleryPhotoConfig[],
  },
  virtualLoveCorner: {
    heading: "Virtual Love Corner",
    subheading: "Whenever you miss me, tap one of these from anywhere in the world.",
    hug: {
      buttonLabel: "Unakku Oru Hug 🫂",
      message: "En kai kulla vandhu iru di Pondatti... tight-ah oru warm hug!",
    },
    kiss: {
      buttonLabel: "Unakku Oru Kiss 😘",
      message: "Un neththiyila oru sweet kiss, en anbu ellame unakku dhaan 😘❤️",
    },
    surprise: {
      buttonLabel: "Unakku Oru Surprise 🎁",
      revealMessage: "Enakku kedaicha azhagana gift nee dhaan di Saranya!",
    },
  },
  futureTogether: {
    heading: "Our Future Together",
    subheading: "Underneath a million stars, here is everything I dream of with you.",
    wishes: [
      "Neraya memories create pannanum.",
      "Onna travel pannanum.",
      "Orutharukku oruthar support-ah irukanum.",
      "Chinna chinna moments-ah celebrate pannanum.",
      "Life full-ah onna sirichukitte irukanum.",
    ],
    closingLine:
      "En future-ah ninaichu paakumbodhu, adhula neeyum irukanumnu aasai paduren di. ❤️",
  },
  openWhenLetters: {
    heading: "Open When Letters",
    subheading:
      "Six sealed letters kept just for your heart — open the one your soul needs right now.",
    letters: [
      {
        id: "miss-me",
        prompt: "Open when you miss me.",
        emoji: "💌",
        subtitle: "When distance feels heavy",
        salutation: "En Thangame Saranya,",
        message: [
          "Enna romba miss panriya di Pondatti? Kannai moodi oru second ninaichu paaru — en manasu eppavume un pakkathula dhaan iruku.",
          "Naan enga irundhaalum, enna vela paathutu irundhaalum, en heart-oda ovvoru thudippum un pera dhaan solludhu.",
          "Seekiram un kaiya pidichu pesura andha moment varum. Adhu varaikkum indha message-ah padichu oru cute smile kudu di ❤️",
        ],
        signOff: "Eppavum un koodave, Un Sasikumar 🫂",
      },
      {
        id: "angry",
        prompt: "Open when you're angry with me.",
        emoji: "🥺",
        subtitle: "When I made a silly mistake",
        salutation: "En Cute Kovakaari Pondatti,",
        message: [
          "Naan edho thappu pannitten la? Sorry di chellam... Unna hurt pannanum-nu kanavula kooda ninaika maatten.",
          "Nee kovama irukumbodhu kooda enakku un mela paasam adhigam dhaan aagudhu, aana un kannula oru chinna varutham kooda vara koodadhu.",
          "Konjam kovatha kuraichukittu enkitta pesu di... Un cute smile illama en naal full-ah waste-ah pogudhu. Love you di ❤️",
        ],
        signOff: "Un samadhanam kaaga waiting, Un Sasikumar 😘",
      },
      {
        id: "lonely",
        prompt: "Open when you're feeling lonely.",
        emoji: "🌙",
        subtitle: "When the room feels too quiet",
        salutation: "En Uyire Saranya,",
        message: [
          "Nee thaniya irukka-nu oru nimisham kooda feel pannaadha di Pondatti. Unakkaga eppavume irukka oru uyir inga iruku.",
          "Endha neram aanaalum, enna vishayama irundhaalum, enkitta call pannu illa message pannu — naan un kooda pesikitte iruppen.",
          "Indha ulagathula nee eppavume thaniya illa. En kaiya pidichukittu irukura varaikkum naan un pakkathula dhaan iruppen 🫂❤️",
        ],
        signOff: "Unakkaga eppavume, Un Sasikumar ✨",
      },
      {
        id: "sad",
        prompt: "Open when you're sad.",
        emoji: "🫂",
        subtitle: "When tears are close",
        salutation: "En Chellame Saranya,",
        message: [
          "Enna aachu di? Manasu kashtama irukka? Un kannula irundhu oru thuli kanneer kooda keela vizha koodadhu di.",
          "Enna tension, enna problem vandhaalum adha rendu perum serndhu face pannalam. Un baaram ellam en thol-la vachudu.",
          "Indha nimisham naan un pakkathula irundha unna tight-ah hug panni un neththiyila mutham kuduthu ellam sari aagidum-nu solli iruppen ❤️",
        ],
        signOff: "Un kanneer thudaikka, Un Sasikumar 💌",
      },
      {
        id: "hug",
        prompt: "Open when you need a hug.",
        emoji: "🤍",
        subtitle: "When you crave warmth & comfort",
        salutation: "En Pondatti Saranya,",
        message: [
          "Indha letter open panna udane unaku oru tight, warm virtual hug anupuren — feel pannu di! 🫂",
          "Un thalaiya en maarbu mela saachu, ellathayum marandhu konja neram amaithiya iru. Ellame safe-ah iruku.",
          "Unna nerla paakkura next second, unna vidaama oru long hug kuduppen di en Thangame! ❤️",
        ],
        signOff: "Warmest hugs only for you, Un Sasikumar 🫂❤️",
      },
      {
        id: "smile",
        prompt: "Open when you want to smile.",
        emoji: "😊",
        subtitle: "Just to brighten your face",
        salutation: "En Azhagi Saranya,",
        message: [
          "Ippo indha screen-ah paathukitte konjam sirichu kaatu paapom! Un sirippu dhaan en life-oda most beautiful view.",
          "Remember pannu — indha ulagathula unna romba romba adhigama love panra oru paiyan unna ninaichukitte sirichutu irukkaan.",
          "November 3, November 16, indha December 3 — ellame un sirippala dhaan ivlo azhaga maarichu. Keep smiling forever, en Pondatti! 😘❤️",
        ],
        signOff: "Un sirippukku rasigan, Un Sasikumar 💖",
      },
    ] as OpenWhenLetter[],
  },
  hundredReasons: {
    heading: "100 Reasons Why I Love You",
    subheading:
      "Tap the glass jar to pull out a folded love note — every single note is unique, never repeating until you've read all 100.",
    notes: [
      "1. Un azhagana sirippu en ellame marakka vaikkudhu.",
      "2. Nee en pera koopidura andha cute style enakku romba pudikkum.",
      "3. Un kannula irukura andha purity enna eppavume impress pannudhu.",
      "4. Nee chinna vishayathukku kovapadura andha cute face.",
      "5. Enna pathi nee ovvoru vishayathayum kavanikura vidham.",
      "6. November 16 nee 'ennakum unna pudichiruku'-nu sonna andha moment.",
      "7. Un kooda pesura ovvoru nimishamum seconds maari pogudhu.",
      "8. Nee malli poo vachu sirikkumbodhu devadhai maari irukka.",
      "9. Un voice ketta udane en stress ellame parandhu pogudhu.",
      "10. Nee en kaiya pidichukura andha safe-ana feel.",
      "11. En chinna santhoshathayum nee perusa celebrate panra gunam.",
      "12. Un mela irukura paasam naaluku naal adhigam aagitte iruku.",
      "13. Nee en kooda irukumbodhu naan ennaave irukka mudiyudhu.",
      "14. Un chinna chinna expressions ellame romba adorable-ah irukum.",
      "15. Nee saaptiya-nu thappama kekkura un care.",
      "16. Enna purinjukittu nee pesaama irundha kooda feel panna vaikura bond.",
      "17. Un kooda nadakkura ovvoru walk-um enaku magic maari iruku.",
      "18. Nee enaku kedaicha best blessing di Saranya.",
      "19. Un heart evlo soft and kind-ah irukunu paakkumbodhu perumaiya iruku.",
      "20. Nee sirichukitte pesura andha music maari irukura kural.",
      "21. Namma chinna sandaikku apram nee konjama sirichu samadhanam aaguradhu.",
      "22. Un kooda late night pesura andha peaceful moments.",
      "23. Nee enaku kudukkura confidence and strength.",
      "24. Un kannula en mela irukura andha nambikkai.",
      "25. Nee vetkapattu keela paakkura andha azhagana moment.",
      "26. En life-ku oru azhagana meaning kuduthadhe nee dhaan.",
      "27. Un kooda kovil-ku pona andha divine-ana memories.",
      "28. Nee en family-um en future-um pathi nalla yosikkura vidham.",
      "29. Un kutty kutty demands ellame enaku romba pudikkum.",
      "30. Nee 'Pondatti'-nu solla vaikura alavukku en manasula irukka.",
      "31. Un text message notification paathale en face-la automatic smile varudhu.",
      "32. Nee en feelings-ah respect panra andha maturity.",
      "33. Un kooda silence-la irundhaalum andha silence kooda azhaga iruku.",
      "34. Nee thodangi vacha namma 'Us' story-oda ovvoru page-um.",
      "35. Un kaiyila irukura valaiyal satham kooda enaku ishtam.",
      "36. Nee en happiness-ah un happiness-ah paakkura anbu.",
      "37. Un kooda irundha time-eh stop aaganum-nu thonura feel.",
      "38. Nee en mistakes-ah kooda anba thiruthura vidham.",
      "39. Un mela enakku irukura andha endless respect.",
      "40. Nee oru vishayam solli sirikkumbodhu naan unna rasichukitte iruppen.",
      "41. En birthday illa special day illanalum nee ovvoru naalayum special aakkura.",
      "42. Un kooda road trip poga ninaikumbodhe varra excitement.",
      "43. Nee chinna chinna surprises-ku romba santhoshapadura innocence.",
      "44. Un kanna paathu pesumbodhu varra andha goosebumps.",
      "45. Nee 'Thangame'-nu en manasu koopidura alavukku nee precious.",
      "46. Un kooda oru cup tea/coffee kooda 5-star date maari iruku.",
      "47. Nee yaarukagavum maaraama un genuine self-ah irukura vidham.",
      "48. Enaku edhavadhu dull-ah irundha udane nee kandupidichudura sharpness.",
      "49. Un voice-la irukura andha warmth enna calm aakkudhu.",
      "50. Nee enaku kudutha November 16 memory en life-la best day.",
      "51. Un kooda future-la irukka pora ellame ninaikave romba sweet-ah iruku.",
      "52. Nee chinna ponnu maari behave panra andha cute moments.",
      "53. En kooda neraya photos edukka nee ready-ah irukura excitement.",
      "54. Un hair-ah nee kothikittu pesura andha style.",
      "55. Nee enaku kodukkura kutty kutty advices ellame romba useful.",
      "56. Un kooda oru month-la ivlo close aanadhu oru miracle maari iruku.",
      "57. Nee enna nambi un manasa open pannadhu enaku periya gift.",
      "58. Un neththiyila pottu vachu paakkumbodhu romba graceful-ah irukka.",
      "59. Nee enaku 'good morning' and 'good night' solra andha comfort.",
      "60. Un kooda irukumbodhu en worries ellame chinna vishayama theriyudhu.",
      "61. Nee sanda pottalum adhu love-ala dhaan-nu puriyura andha bond.",
      "62. Un kooda pesura topics ellame never-ending-ah pogudhu.",
      "63. Nee enna tease panni sirikkura andha naughty moments.",
      "64. Un hands hold pannumbodhu kedaikura andha electric warmth.",
      "65. Nee enaku mattum dhaan indha maari special-ah irukka-ra feel.",
      "66. Un eyes-la theriyura andha deep affection.",
      "67. Nee chinna chinna details ellam remember vachukura love.",
      "68. En career and dreams-ku nee kudukkura full support.",
      "69. Un kooda rainy evening spend pannanum-nu thonura aasai.",
      "70. Nee romba simplicity-oda irundhaalum avlo classy-ah theriyura.",
      "71. Un kooda irundha naan oru better person-ah maaruren.",
      "72. Nee enna pathi yosikkura ovvoru thought-um.",
      "73. Un smiling eyes enaku kedaicha best scenery.",
      "74. Nee enakku oru friend, lover, and soulmate ellame oruthila irukka.",
      "75. Un kooda phone-la pesaama thookame vara maattengudhu.",
      "76. Nee pattu pudava illa churidar pota andha traditional beauty.",
      "77. Un patience and enna handle panra andha sweet nature.",
      "78. Nee 'take care'-nu sollumbodhu adhu verum words illa, pure love.",
      "79. En heart-ku nee mattum dhaan queen-nu thonura certainty.",
      "80. Un kooda ovvoru festival-um celebrate pannanum-nu irukura dream.",
      "81. Nee kashtapadura time-la kooda enaku smile kudukka try panra heart.",
      "82. Un presence mattume oru room-ah bright aakkidudhu.",
      "83. Nee enaku propose panna November 3 memory-ku value kudukkura vidham.",
      "84. Un kooda 1000 selfies eduthaalum enaku pathaadhu.",
      "85. Nee en name-oda sethu un name-ah paakkumbodhu varra happiness.",
      "86. Un kooda chinna chinna secrets share panra trust.",
      "87. Nee azhaama sirichukitte irukanum-nu enaku irukura prayer.",
      "88. Un kooda irukura indha journey start aana ovvoru step-um.",
      "89. Nee enaku kudukkura kutty kutty compliments.",
      "90. Un kooda silent-ah star-gazing pannanum-nu irukura wish.",
      "91. Nee en world-ah color-ful-ah maathina magic.",
      "92. Un heart-la enakku kudutha andha irreplaceable place.",
      "93. Nee kovama irundhaalum en mela care korayaama irukuradhu.",
      "94. Un kooda old age varaikkum hand-in-hand nadakkanum-nu irukura dream.",
      "95. Nee sirichale en day complete aayidum.",
      "96. Un mela irukura love words-la solla mudiyadha alavu deep.",
      "97. Nee en life-la vandhadhuku apram ellame positive-ah maari iruku.",
      "98. Un kooda create panna pora innum lakshakkanakkana memories.",
      "99. Nee 'En Saranya' — andha oru vaarthaiye podhum enaku.",
      "100. Ellathukkum mela... nee neeya irukura kaaranathala unna uyira love panren di Pondatti! ❤️",
    ],
  },
  holdMyHeart: {
    heading: "Hold My Heart",
    subheading:
      "Press and hold my heart gently for 5 seconds without letting go, Saranya.",
    holdSeconds: 5,
    promptIdle: "Press & Hold for 5 Seconds ❤️",
    promptHolding: "Keep holding, Pondatti... feel my heartbeat",
    promptEarlyRelease: "Konjam kooda hold pannu di! Hold for 5 full seconds ❤️",
    revealMessage:
      "Saranya, indha heart screen-la mattum illa di... En nijamana heart-layum unakku oru special place iruku. ❤️",
  },
  secretMidnightMessage: {
    heading: "A Secret Midnight Message",
    unlockDateISO: "2026-12-16T00:00:00+05:30",
    unlockDisplayDate: "16 December 2026 • 12:00 AM IST",
    waitingMessage: "Innum oru surprise unakkaga wait pannitu iruku di Pondatti!",
    unlockedTitle: "Happy First Month Love Anniversary, En Uyire! 🌙❤️",
    unlockedParagraphs: [
      "It's 12:00 AM IST on December 16, 2026 — exactly one month since the night you told me you loved me back! ✨",
      "Andha oru month-la nee en life-ku kudutha santhosham words-la adangaadhu di Saranya.",
      "Indha midnight-la en heart solra ore vishayam: Enakku nee, unakku naan — forever and always, en Pondatti! ❤️🫂😘",
    ],
  },
  finalSurprise: {
    lines: [
      "Saranya...",
      "Un kooda indha oru month mattum illa...",
      "Innum neraya months, years, beautiful memories ellam create pannanum.",
      "En kooda life full-ah indha maariye happy-ah irupiya di Pondatti? 🥹❤️",
    ],
    buttons: {
      yes: "Yes, My Love ❤️",
      forever: "Forever With You 🫂",
      think: "Let Me Think 😊",
    },
    thinkResponse:
      "Take all the time you want, en Pondatti! Naan eppavum unakkaga wait pannuven, un koodave iruppen. ❤️",
    celebration: {
      coupleTitle: "SASIKUMAR ❤️ SARANYA",
      promise: "Enakku Nee. Unakku Naan.",
      foreverLine: "Love You Forever, En Pondatti!",
    },
  },
  footer: {
    milestones: [
      "03.11.2026 — My Love Begins",
      "16.11.2026 — Our Love Begins",
    ],
    designedBy: "Designed with love by Sasikumar.",
    dedicatedTo: "Dedicated exclusively to Saranya.",
  },
} as const;
