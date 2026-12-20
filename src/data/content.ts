import type { Language } from '../types';

export const COUPLE_PORTRAIT_SRC = '/assets/aistudio/couple_phto_a31fc58c.jpeg';

/** Wedding Muhurat: Tuesday, 2 February 2027, 11:54 AM IST */
export const WEDDING_TARGET_ISO = '2027-02-02T11:54:00+05:30';

export const VENUE_ADDRESS_COPY_EN =
  'Swapnapurti Resort, Vanjar Wadi, Karjat (West), Maharashtra';
export const VENUE_ADDRESS_COPY_MR =
  'स्वप्नपुर्ती रीसॉर्ट, वंजार वाडी, कर्जत (पश्चिम), महाराष्ट्र';

export const POOJA_ADDRESS_COPY_EN =
  'Dattavila SRA Cooperative Housing Society, Flat No. 712, C Wing, Dr. S. S. Rao Road, Tawripada, Lalbaug, Mumbai – 400012';
export const POOJA_ADDRESS_COPY_MR =
  'दत्तविला एसआरए को-ऑपरेटिव्ह हाऊसिंग सोसायटी, फ्लॅट नं. ७१२, सी विंग, डॉ. एस. एस. राव रोड, तावडीपाडा, लालबाग, मुंबई – ४०००१२';

export interface CeremonyDetail {
  id: 'haldi' | 'wedding' | 'pooja';
  title: string;
  dayAndDate: string;
  time: string;
  tithi?: string;
  venueLabel?: string;
  venueLine: string;
  note: string;
  copyAddress?: string;
  copyLabel?: string;
  copiedToast?: string;
}

export interface LocalizedContent {
  brand: string;
  nav: {
    date: string;
    celebration: string;
    venue: string;
    saveCalendar: string;
  };
  invocations: {
    left: string;
    center: string;
    right: string;
  };
  envelope: {
    eyebrow: string;
    headline: string;
    dateHint: string;
    openWithMusic: string;
    openQuietly: string;
    openingLabel: string;
    sealText: string;
    replay: string;
  };
  controls: {
    playMusic: string;
    pauseMusic: string;
    musicHint: string;
    musicLabel: string;
    volumeLabel: string;
    musicError: string;
    darkMode: string;
    lightMode: string;
    closeViewer: string;
  };
  hero: {
    eyebrow: string;
    bridePrefix: string;
    brideName: string;
    connector: string;
    groomPrefix: string;
    groomName: string;
    verseLine1: string;
    verseLine2: string;
    invitationNote: string;
    dateSummary: string;
    venueSummary: string;
    primaryCta: string;
    secondaryCta: string;
    portraitCaption: string;
    portraitAlt: string;
  };
  scratch: {
    eyebrow: string;
    sectionSubtitle: string;
    prompt: string;
    revealBtn: string;
    revealedDate: string;
    revealedTime: string;
    revealedSub: string;
  };
  countdown: {
    heading: string;
    subheading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    celebratingToday: string;
    happilyMarried: string;
  };
  events: {
    sectionTitle: string;
    sectionSubtitle: string;
    ceremonies: CeremonyDetail[];
    venueTitle: string;
    venueSubtitle: string;
    venueName: string;
    venueAddress: string;
    copyVenue: string;
    addToCalendar: string;
    venueCopied: string;
    calendarDownloaded: string;
    copyFailed: string;
  };
  footer: {
    line1: string;
    line2: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  en: {
    brand: 'Siddhi & Aman',
    nav: {
      date: 'Date',
      celebration: 'Schedule',
      venue: 'Venue',
      saveCalendar: 'Save Date',
    },
    invocations: {
      left: 'Shri Khandoba Prasanna',
      center: 'Shri Ganeshaya Namah',
      right: 'Shri Tuljabhavani Prasanna',
    },
    envelope: {
      eyebrow: 'Wedding Invitation',
      headline: 'Siddhi & Aman',
      dateHint: '1–2 February 2027 · Karjat',
      openWithMusic: 'Tap Seal to Open',
      openQuietly: 'Open without music',
      openingLabel: 'Opening your invitation…',
      sealText: 'S & A',
      replay: 'Replay Opening',
    },
    controls: {
      playMusic: 'Play Song',
      pauseMusic: 'Pause Song',
      musicHint: 'Wedding Song',
      musicLabel: 'Wedding song playback',
      volumeLabel: 'Song volume',
      musicError: 'Tap Play Song to start the wedding music.',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      closeViewer: 'Close portrait',
    },
    hero: {
      eyebrow: 'Together with your warm blessings',
      bridePrefix: 'Chi. Sau. Kan.',
      brideName: 'Siddhi',
      connector: '&',
      groomPrefix: 'Chi.',
      groomName: 'Aman',
      verseLine1:
        'Just as Parvati held boundless devotion for Lord Shiva, may our journey together unfold with grace and beauty.',
      verseLine2:
        'With faith, loyalty, and hope, we begin a new life—may your warm blessings make this auspicious day bloom.',
      invitationNote:
        'We warmly invite you to grace this joyous occasion and bless Siddhi and Aman as they begin their new journey together.',
      dateSummary: '1–2 February 2027',
      venueSummary: 'Swapnapurti Resort, Karjat (West)',
      primaryCta: 'Save to Calendar',
      secondaryCta: 'View Schedule',
      portraitCaption: 'Siddhi & Aman · 2 February 2027',
      portraitAlt: 'Portrait of Siddhi in a crimson saree and Aman in an ivory embroidered sherwani',
    },
    scratch: {
      eyebrow: 'Save the Date',
      sectionSubtitle: 'Gently brush away the golden foil to reveal our auspicious wedding date.',
      prompt: 'Scratch here to reveal the wedding date',
      revealBtn: 'Reveal date',
      revealedDate: 'Tuesday, 2 February 2027',
      revealedTime: '11:54 AM IST · Shubh Muhurat',
      revealedSub: 'Swapnapurti Resort, Vanjar Wadi, Karjat (West)',
    },
    countdown: {
      heading: 'Counting Down to the Shubh Muhurat',
      subheading: 'Tuesday, 2 February 2027 · 11:54 AM IST · Paush Krushna 11, Shake 1948',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      celebratingToday: 'Today is our auspicious wedding day—thank you for celebrating with us.',
      happilyMarried: 'Happily wed on 2 February 2027—thank you for your love and blessings.',
    },
    events: {
      sectionTitle: 'Celebration Schedule',
      sectionSubtitle: 'Haldi, the Wedding Muhurat, and Pooja blessings across our joyous celebration.',
      ceremonies: [
        {
          id: 'haldi',
          title: 'Haldi Ceremony',
          dayAndDate: 'Monday, 1 February 2027',
          time: '6:00 PM IST',
          venueLine: 'At the wedding venue · Swapnapurti Resort',
          note: 'An evening of turmeric blessings, folk warmth, and joyful celebration.',
        },
        {
          id: 'wedding',
          title: 'Wedding Muhurat',
          dayAndDate: 'Tuesday, 2 February 2027',
          time: '11:54 AM IST',
          tithi: 'Miti Paush Krushna 11, Shake 1948',
          venueLine: 'Swapnapurti Resort, Vanjar Wadi, Karjat (West)',
          note: 'The sacred marriage ceremony at the auspicious hour, followed by lunch and blessings.',
        },
        {
          id: 'pooja',
          title: 'Pooja',
          dayAndDate: 'Thursday, 4 February 2027',
          time: '3:00 PM IST',
          venueLabel: 'Residential Address:',
          venueLine: POOJA_ADDRESS_COPY_EN + '.',
          note: 'Please join us for the auspicious Pooja and blessings.',
          copyAddress: POOJA_ADDRESS_COPY_EN,
          copyLabel: 'Copy Address',
          copiedToast: 'Pooja address copied to clipboard.',
        },
      ],
      venueTitle: 'Wedding Venue',
      venueSubtitle: 'We look forward to welcoming you in the peaceful hills of Karjat.',
      venueName: 'Swapnapurti Resort',
      venueAddress: 'Vanjar Wadi, Karjat (West), Maharashtra',
      copyVenue: 'Copy Venue Address',
      addToCalendar: 'Save to Calendar',
      venueCopied: 'Venue address copied to clipboard.',
      calendarDownloaded: 'Calendar invite downloaded for Haldi, Wedding & Pooja.',
      copyFailed: 'Could not copy automatically—please select the address text.',
    },
    footer: {
      line1: 'Siddhi & Aman · 1–2 February 2027 · Swapnapurti Resort, Karjat (West)',
      line2: 'With love and gratitude as we begin our forever.',
      backToTop: 'Back to top',
    },
  },
  mr: {
    brand: 'सिध्दी आणि अमन',
    nav: {
      date: 'शुभतारीख',
      celebration: 'कार्यक्रम',
      venue: 'विवाहस्थळ',
      saveCalendar: 'जतन करा',
    },
    invocations: {
      left: '।। श्री खंडोबा प्रसन्न ।।',
      center: '।। श्री गणेशाय नमः ।।',
      right: '।। श्री तुळजाभवानी प्रसन्न ।।',
    },
    envelope: {
      eyebrow: 'शुभविवाह निमंत्रण',
      headline: 'सिध्दी आणि अमन',
      dateHint: '०१–०२ फेब्रुवारी २०२७ · कर्जत',
      openWithMusic: 'उघडण्यासाठी शिक्क्यावर क्लिक करा',
      openQuietly: 'संगीताशिवाय उघडा',
      openingLabel: 'निमंत्रण उघडत आहे…',
      sealText: 'सि व अ',
      replay: 'पुन्हा उघडा',
    },
    controls: {
      playMusic: 'गाणे सुरू करा',
      pauseMusic: 'गाणे थांबवा',
      musicHint: 'मंगल विवाह गीत',
      musicLabel: 'विवाह गीत नियंत्रक',
      volumeLabel: 'गाण्याचा आवाज',
      musicError: 'गाणे सुरू करण्यासाठी कृपया बटणावर क्लिक करा.',
      darkMode: 'गडद थीम',
      lightMode: 'प्रकाशमान थीम',
      closeViewer: 'छायाचित्र बंद करा',
    },
    hero: {
      eyebrow: 'सप्रेम नमस्कार वि. वि.',
      bridePrefix: 'चि. सौ. कां.',
      brideName: 'सिध्दी',
      connector: 'आणि',
      groomPrefix: 'चि.',
      groomName: 'अमन',
      verseLine1: 'जशी पार्वतीने साधलं शंकरचरणी प्रेम अपार । तशीच आमुची जीवनयात्रा होवो सुंदर आणि साकार ।।',
      verseLine2: 'भक्ती, निष्ठा, उमेद घेऊनी करतो नवे जीवनारंभ । आपुलकीच्या आशिर्वादाने फुलू दे हा शुभप्रसंग ।।',
      invitationNote:
        'तरी आपण या मंगल समयी उपस्थित राहून सिध्दी आणि अमन यांना शुभाशीर्वाद द्यावे ही नम्र विनंती.',
      dateSummary: '०१–०२ फेब्रुवारी २०२७',
      venueSummary: 'स्वप्नपुर्ती रीसॉर्ट, कर्जत (पश्चिम)',
      primaryCta: 'कॅलेंडरमध्ये जतन करा',
      secondaryCta: 'कार्यक्रम पहा',
      portraitCaption: 'सिध्दी आणि अमन · ०२ फेब्रुवारी २०२७',
      portraitAlt: 'लाल साडीतील सिध्दी आणि क्रीम शेरवानीतील अमन यांचे छायाचित्र',
    },
    scratch: {
      eyebrow: 'शुभतारीख',
      sectionSubtitle: 'शुभविवाहाची तारीख पाहण्यासाठी सुवर्ण आवरण हळूवारपणे स्क्रॅच करा.',
      prompt: 'लग्नाची तारीख पाहण्यासाठी येथे स्क्रॅच करा',
      revealBtn: 'तारीख पहा',
      revealedDate: 'मंगळवार, ०२ फेब्रुवारी २०२७',
      revealedTime: 'सकाळी ११ वा. ५४ मि. · शुभमुहूर्त',
      revealedSub: 'स्वप्नपुर्ती रीसॉर्ट, वंजार वाडी, कर्जत (पश्चिम)',
    },
    countdown: {
      heading: 'शुभमुहूर्ताची उलटगणती',
      subheading: 'मिती पौष कृ. ११ शके १९४८ · मंगळवार दि. ०२ फेब्रुवारी २०२७ · सकाळी ११ वा. ५४ मि.',
      days: 'दिवस',
      hours: 'तास',
      minutes: 'मिनिटे',
      seconds: 'सेकंद',
      celebratingToday: 'आज आमचा शुभविवाह सोहळा आहे — आपल्या उपस्थितीबद्दल मनःपूर्वक आभार.',
      happilyMarried: '०२ फेब्रुवारी २०२७ रोजी शुभविवाह संपन्न — आपल्या शुभाशीर्वादांबद्दल धन्यवाद.',
    },
    events: {
      sectionTitle: 'कार्यक्रम तपशील',
      sectionSubtitle: 'हळद, शुभविवाह मुहूर्त आणि पूजेची वेळ व ठिकाण.',
      ceremonies: [
        {
          id: 'haldi',
          title: 'हळदी समारंभ',
          dayAndDate: 'सोमवार दिनांक ०१ फेब्रुवारी २०२७',
          time: 'सायंकाळी ०६ वा.',
          venueLine: 'विवाहस्थळी · स्वप्नपुर्ती रीसॉर्ट',
          note: 'आनंद, आपुलकी आणि पारंपरिक हळदीचा रंगतदार सायंकाळचा समारंभ.',
        },
        {
          id: 'wedding',
          title: 'शुभविवाह मुहूर्त',
          dayAndDate: 'मंगळवार दिनांक ०२ फेब्रुवारी २०२७',
          time: 'सकाळी ११ वा. ५४ मि.',
          tithi: 'मिती पौष कृ. ११ शके १९४८',
          venueLine: 'स्वप्नपुर्ती रीसॉर्ट, वंजार वाडी, कर्जत (पश्चिम)',
          note: 'शुभमुहूर्तावर अक्षता व सप्तपदी, आणि त्यानंतर स्नेहभोजन व शुभाशीर्वाद.',
        },
        {
          id: 'pooja',
          title: 'पूजा',
          dayAndDate: 'गुरुवार दिनांक ०४ फेब्रुवारी २०२७',
          time: 'दुपारी ०३ वा.',
          venueLabel: 'निवासस्थान पत्ता:',
          venueLine: POOJA_ADDRESS_COPY_MR + '.',
          note: 'शुभ पूजा आणि आशीर्वादासाठी कृपया उपस्थित राहावे.',
          copyAddress: POOJA_ADDRESS_COPY_MR,
          copyLabel: 'पत्ता कॉपी करा',
          copiedToast: 'पूजेचा पत्ता कॉपी झाला.',
        },
      ],
      venueTitle: 'विवाह स्थळ',
      venueSubtitle: 'कर्जतच्या निसर्गरम्य परिसरात आपले मनःपूर्वक स्वागत आहे.',
      venueName: 'स्वप्नपुर्ती रीसॉर्ट',
      venueAddress: 'वंजार वाडी, कर्जत (पश्चिम), महाराष्ट्र',
      copyVenue: 'विवाहस्थळाचा पत्ता कॉपी करा',
      addToCalendar: 'कॅलेंडरमध्ये जतन करा',
      venueCopied: 'विवाहस्थळाचा पत्ता कॉपी झाला.',
      calendarDownloaded: 'हळद, विवाह आणि पूजेचे कॅलेंडर निमंत्रण डाउनलोड झाले.',
      copyFailed: 'पत्ता आपोआप कॉपी झाला नाही — कृपया निवडून कॉपी करा.',
    },
    footer: {
      line1: 'सिध्दी आणि अमन · ०१–०२ फेब्रुवारी २०२७ · स्वप्नपुर्ती रीसॉर्ट, कर्जत (पश्चिम)',
      line2: 'नवीन सहजीवनासाठी आपल्या शुभेच्छा आणि प्रेमाबद्दल धन्यवाद.',
      backToTop: 'वर जा',
    },
  },
};
