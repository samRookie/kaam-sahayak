import type { CheckInWindow, V1LanguageCode } from "./types";

export interface UiStrings {
  appName: string;
  mockBadge: string;
  replay: string;
  back: string;
  continueBtn: string;
  cancel: string;
  save: string;
  keepIt: string;
  deleteBtn: string;
  doneBtn: string;
  laterBtn: string;
  notToday: string;
  yesToday: string;
  // Language & voice
  chooseLanguageTitle: string;
  chooseLanguageSub: string;
  chooseVoiceTitle: string;
  samplePending: string;
  sttOnlyNote: string;
  checkInTimeTitle: string;
  windowLabels: Record<CheckInWindow, string>;
  // Home
  homeTitle: string;
  speakPrompt: string;
  micLabel: string;
  typeLabel: string;
  typePlaceholder: string;
  typeEmptyError: string;
  accessCodeLabel: string;
  accessCodePlaceholder: string;
  invalidAccessCodeError: string;
  agentFallbackNotice: string;
  statusListening: string;
  statusUnderstanding: string;
  statusDone: string;
  sendLabel: string;
  scanBillLabel: string;
  checkInLabel: string;
  settingsLabel: string;
  todayTasksTitle: string;
  noTasksText: string;
  // Confirm
  confirmTitle: string;
  sampleConfirmTitle: string;
  noDueDateSample: string;
  saveSampleBtn: string;
  understoodLabel: string;
  stepsLabel: string;
  dueLabel: string;
  addTaskBtn: string;
  // Task detail
  taskDetailTitle: string;
  overdueBadge: string;
  keptUntilPrefix: string;
  taskDoneNotice: string;
  // Bill photo
  billPhotoTitle: string;
  billGuideText: string;
  takePhotoBtn: string;
  tooDarkTitle: string;
  tooDarkTip: string;
  tooBlurryTitle: string;
  tooBlurryTip: string;
  invalidFileTip: string;
  tryAgainBtn: string;
  // Bill result
  billResultTitle: string;
  amountLabel: string;
  dueDateLabel: string;
  actionLabel: string;
  originalLineLabel: string;
  listenSummaryBtn: string;
  saveBillTaskBtn: string;
  photoDeletedNote: string;
  // Check-in
  checkInTitle: string;
  checkInGreeting: string;
  checkInTopThree: string;
  quietHoursNote: string;
  // Settings
  settingsTitle: string;
  languageSetting: string;
  voiceSetting: string;
  checkInSetting: string;
  weekendsSetting: string;
  onLabel: string;
  offLabel: string;
  billRetentionTitle: string;
  billRetentionText: string;
  spokenFallbackNote: string;
  noVoiceAvailableMsg: string;
  deleteAllBtn: string;
  deleteConfirmTitle: string;
  deleteConfirmText: string;
  deleteConfirmAction: string;
  // Generic error
  genericError: string;
}

export const V1_LANGUAGE_LIST: ReadonlyArray<{
  code: V1LanguageCode;
  nativeName: string;
  englishName: string;
  voices: readonly { id: string; label: string }[];
}> = [
  {
    code: "hi-IN",
    nativeName: "हिन्दी",
    englishName: "Hindi",
    voices: [
      { id: "shubh_hi_customer", label: "आवाज़ 1" },
      { id: "ritu_hi_customer_warm", label: "आवाज़ 2" },
      { id: "simran_hi_assistant", label: "आवाज़ 3" },
    ],
  },
  {
    code: "mr-IN",
    nativeName: "मराठी",
    englishName: "Marathi",
    voices: [
      { id: "ishita_mr_conversational", label: "आवाज 1" },
      { id: "ritu_mr_narration", label: "आवाज 2" },
      { id: "soham_mr_narration", label: "आवाज 3" },
    ],
  },
  {
    code: "od-IN",
    nativeName: "ଓଡ଼ିଆ",
    englishName: "Odia",
    voices: [
      { id: "shubh", label: "ସ୍ୱର 1" },
      { id: "ritu", label: "ସ୍ୱର 2" },
      { id: "priya", label: "ସ୍ୱର 3" },
    ],
  },
  {
    code: "te-IN",
    nativeName: "తెలుగు",
    englishName: "Telugu",
    voices: [
      { id: "kavitha_te_conversation", label: "స్వరం 1" },
      { id: "pooja_te_conversation", label: "స్వరం 2" },
      { id: "tarun_te_narration", label: "స్వరం 3" },
    ],
  },
  {
    code: "en-IN",
    nativeName: "English (India)",
    englishName: "English",
    voices: [
      { id: "shubh_en_narration_gentle", label: "Voice 1" },
      { id: "simran_en_customer", label: "Voice 2" },
      { id: "ishita_en_customer", label: "Voice 3" },
    ],
  },
];

export const UI_STRINGS: Record<V1LanguageCode, UiStrings> = {
  "en-IN": {
    appName: "Kaam Sahayak",
    mockBadge: "Demo mode (no live calls)",
    replay: "Listen",
    back: "Back",
    continueBtn: "Continue",
    cancel: "Cancel",
    save: "Save",
    keepIt: "Keep it",
    deleteBtn: "Delete",
    doneBtn: "Done",
    laterBtn: "Later",
    notToday: "Not today",
    yesToday: "Yes, today",
    chooseLanguageTitle: "Choose your language",
    chooseLanguageSub: "You can change this anytime in Settings.",
    chooseVoiceTitle: "Choose a voice",
    samplePending: "Sample pending (no paid audio generated yet)",
    sttOnlyNote: "Text-only for now (voice output not enabled yet).",
    checkInTimeTitle: "When should we check in?",
    windowLabels: {
      morning: "Morning",
      after_lunch: "After lunch",
      evening: "Evening",
    },
    homeTitle: "Today",
    speakPrompt: "Tap the button and tell me your task.",
    micLabel: "Speak task",
    typeLabel: "Type",
    typePlaceholder: "Write your task here...",
    typeEmptyError: "Please write a short task first.",
    accessCodeLabel: "Access code",
    accessCodePlaceholder: "Enter access code",
    invalidAccessCodeError: "The access code is not right. Please try again.",
    agentFallbackNotice: "Could not reach the assistant. Showing a sample instead.",
    statusListening: "Listening…",
    statusUnderstanding: "Understanding…",
    statusDone: "Done",
    sendLabel: "Next",
    scanBillLabel: "Scan bill",
    checkInLabel: "Daily check-in",
    settingsLabel: "Settings",
    todayTasksTitle: "Your tasks",
    noTasksText: "You have no tasks right now.",
    confirmTitle: "Please confirm",
    sampleConfirmTitle: "Sample, not your task",
    noDueDateSample: "No due date: this is a sample.",
    saveSampleBtn: "Save sample",
    understoodLabel: "I understood:",
    stepsLabel: "Steps",
    dueLabel: "Due",
    addTaskBtn: "Add task",
    taskDetailTitle: "Task details",
    overdueBadge: "Overdue",
    keptUntilPrefix: "Kept until",
    taskDoneNotice: "Marked as done.",
    billPhotoTitle: "Scan a bill",
    billGuideText: "Place the bill flat inside the box in good light.",
    takePhotoBtn: "Choose or take photo",
    tooDarkTitle: "This photo is too dark.",
    tooDarkTip: "Move near a window or turn on a light, then try again.",
    tooBlurryTitle: "This photo is blurry.",
    tooBlurryTip: "Hold the phone steady and take the photo again.",
    invalidFileTip: "Please select a clear JPEG or PNG photo.",
    tryAgainBtn: "Try again",
    billResultTitle: "Bill details",
    amountLabel: "Amount",
    dueDateLabel: "Due date",
    actionLabel: "What to do",
    originalLineLabel: "From bill",
    listenSummaryBtn: "Hear summary",
    saveBillTaskBtn: "Save as task",
    photoDeletedNote: "The photo is removed from this device right after reading.",
    checkInTitle: "Daily check-in",
    checkInGreeting: "Namaste. Here are your top tasks for today.",
    checkInTopThree: "Top three tasks",
    quietHoursNote: "No reminders between 9 pm and 7 am.",
    settingsTitle: "Settings & privacy",
    languageSetting: "Language",
    voiceSetting: "Voice",
    checkInSetting: "Check-in time",
    weekendsSetting: "Weekend check-ins",
    onLabel: "On",
    offLabel: "Off",
    billRetentionTitle: "Bill data on this phone",
    billRetentionText:
      "Only extracted bill details are kept on this device for 15 days. Photos are deleted immediately after reading.",
    spokenFallbackNote:
      "Spoken playback uses your phone's voice for now, and may not be available in every language.",
    noVoiceAvailableMsg:
      "No voice is available for this language on your phone right now.",
    deleteAllBtn: "Delete everything",
    deleteConfirmTitle: "Delete everything?",
    deleteConfirmText: "This will remove all tasks and saved bill details from this phone.",
    deleteConfirmAction: "Yes, delete",
    genericError: "Could not complete that step. Please try again.",
  },
  "hi-IN": {
    appName: "काम सहायक",
    mockBadge: "डेमो मोड (कोई लाइव कॉल नहीं)",
    replay: "सुनें",
    back: "पीछे",
    continueBtn: "आगे बढ़ें",
    cancel: "रद्द करें",
    save: "सहेजें",
    keepIt: "रहने दें",
    deleteBtn: "हटाएँ",
    doneBtn: "हो गया",
    laterBtn: "बाद में",
    notToday: "आज नहीं",
    yesToday: "हाँ, आज",
    chooseLanguageTitle: "अपनी भाषा चुनें",
    chooseLanguageSub: "आप इसे कभी भी सेटिंग्स में बदल सकते हैं।",
    chooseVoiceTitle: "अपनी पसंद की आवाज़ चुनें",
    samplePending: "नमूना लंबित है (अभी भुगतान वाला ऑडियो नहीं बना है)",
    sttOnlyNote: "अभी केवल लिखकर उपयोग उपलब्ध है (आवाज़ अभी नहीं)।",
    checkInTimeTitle: "हम कब याद दिलाएँ?",
    windowLabels: {
      morning: "सुबह",
      after_lunch: "दोपहर के बाद",
      evening: "शाम को",
    },
    homeTitle: "आज",
    speakPrompt: "बटन दबाएँ और अपना काम बोलें।",
    micLabel: "काम बोलें",
    typeLabel: "लिखें",
    typePlaceholder: "अपना काम यहाँ लिखें...",
    typeEmptyError: "कृपया पहले छोटा काम लिखें।",
    accessCodeLabel: "एक्सेस कोड",
    accessCodePlaceholder: "एक्सेस कोड लिखें",
    invalidAccessCodeError: "एक्सेस कोड सही नहीं है। कृपया फिर से कोशिश करें।",
    agentFallbackNotice: "सहायक से संपर्क नहीं हो सका। अभी नमूना दिखाया जा रहा है।",
    statusListening: "सुन रही हूँ…",
    statusUnderstanding: "समझ रही हूँ…",
    statusDone: "हो गया",
    sendLabel: "आगे",
    scanBillLabel: "बिल पढ़ें",
    checkInLabel: "आज की बात",
    settingsLabel: "सेटिंग्स",
    todayTasksTitle: "आपके काम",
    noTasksText: "अभी कोई काम नहीं है।",
    confirmTitle: "कृपया पुष्टि करें",
    sampleConfirmTitle: "नमूना, आपका काम नहीं",
    noDueDateSample: "कोई तारीख नहीं: यह केवल नमूना है।",
    saveSampleBtn: "नमूना सहेजें",
    understoodLabel: "मैंने यह समझा:",
    stepsLabel: "कदम",
    dueLabel: "समय",
    addTaskBtn: "काम जोड़ें",
    taskDetailTitle: "काम की जानकारी",
    overdueBadge: "समय बीत गया",
    keptUntilPrefix: "यहाँ तक सहेजा गया:",
    taskDoneNotice: "काम पूरा हुआ।",
    billPhotoTitle: "बिल की फ़ोटो लें",
    billGuideText: "अच्छी रोशनी में बिल को चौकोर बॉक्स के अंदर सीधा रखें।",
    takePhotoBtn: "फ़ोटो लें या चुनें",
    tooDarkTitle: "यह फ़ोटो बहुत अंधेरी है।",
    tooBlurryTitle: "यह फ़ोटो धुँधली है।",
    tooDarkTip: "खिड़की के पास या रोशनी में जाकर दोबारा फ़ोटो लें।",
    tooBlurryTip: "फ़ोन को स्थिर रखकर दोबारा फ़ोटो लें।",
    invalidFileTip: "कृपया साफ JPEG या PNG फ़ोटो चुनें।",
    tryAgainBtn: "दोबारा लें",
    billResultTitle: "बिल की जानकारी",
    amountLabel: "राशि",
    dueDateLabel: "आखिरी तारीख",
    actionLabel: "क्या करना है",
    originalLineLabel: "बिल की पंक्ति",
    listenSummaryBtn: "सारांश सुनें",
    saveBillTaskBtn: "काम में जोड़ें",
    photoDeletedNote: "पढ़ने के बाद फ़ोटो इस फ़ोन से तुरंत हटा दी जाती है।",
    checkInTitle: "आज की जाँच",
    checkInGreeting: "नमस्ते। आज के आपके तीन मुख्य काम ये हैं।",
    checkInTopThree: "मुख्य तीन काम",
    quietHoursNote: "रात 9 बजे से सुबह 7 बजे तक कोई सूचना नहीं।",
    settingsTitle: "सेटिंग्स और गोपनीयता",
    languageSetting: "भाषा",
    voiceSetting: "आवाज़",
    checkInSetting: "याद दिलाने का समय",
    weekendsSetting: "सप्ताहांत जाँच",
    onLabel: "चालू",
    offLabel: "बंद",
    billRetentionTitle: "इस फ़ोन पर बिल की जानकारी",
    billRetentionText:
      "केवल निकाली गई जानकारी 15 दिन तक इस फ़ोन पर रहती है। फ़ोटो तुरंत हटा दी जाती है।",
    spokenFallbackNote:
      "बोलकर सुनाना अभी आपके फ़ोन की आवाज़ का उपयोग करता है, और यह हर भाषा में उपलब्ध नहीं हो सकता।",
    noVoiceAvailableMsg:
      "अभी आपके फ़ोन पर इस भाषा की आवाज़ उपलब्ध नहीं है।",
    deleteAllBtn: "सब कुछ हटाएँ",
    deleteConfirmTitle: "क्या सब कुछ हटा दें?",
    deleteConfirmText: "इससे इस फ़ोन के सभी काम और बिल की जानकारी हट जाएगी।",
    deleteConfirmAction: "हाँ, हटाएँ",
    genericError: "यह काम पूरा नहीं हो सका। कृपया दोबारा प्रयास करें।",
  },
  "mr-IN": {
    appName: "काम सहायक",
    mockBadge: "डेमो मोड (लाइव्ह कॉल नाही)",
    replay: "ऐका",
    back: "मागे",
    continueBtn: "पुढे जा",
    cancel: "रद्द करा",
    save: "जतन करा",
    keepIt: "राहू द्या",
    deleteBtn: "काढून टाका",
    doneBtn: "झाले",
    laterBtn: "नंतर",
    notToday: "आज नाही",
    yesToday: "होय, आज",
    chooseLanguageTitle: "तुमची भाषा निवडा",
    chooseLanguageSub: "तुम्ही हे सेटिंग्जमध्ये कधीही बदलू शकता.",
    chooseVoiceTitle: "तुमच्या आवडीचा आवाज निवडा",
    samplePending: "नमुना बाकी आहे (सध्या ऑडिओ तयार केलेला नाही)",
    sttOnlyNote: "सध्या फक्त मजकुरासाठी उपलब्ध (आवाज अद्याप नाही).",
    checkInTimeTitle: "आम्ही कधी आठवण करून द्यावी?",
    windowLabels: {
      morning: "सकाळी",
      after_lunch: "दुपारनंतर",
      evening: "संध्याकाळी",
    },
    homeTitle: "आज",
    speakPrompt: "बटण दाबा आणि तुमचे काम सांगा.",
    micLabel: "काम बोला",
    typeLabel: "लिहा",
    typePlaceholder: "तुमचे काम इथे लिहा...",
    typeEmptyError: "कृपया आधी छोटे काम लिहा.",
    accessCodeLabel: "अ‍ॅक्सेस कोड",
    accessCodePlaceholder: "अ‍ॅक्सेस कोड लिहा",
    invalidAccessCodeError: "अ‍ॅक्सेस कोड बरोबर नाही. कृपया पुन्हा प्रयत्न करा.",
    agentFallbackNotice: "सहाय्यकाशी संपर्क होऊ शकला नाही. त्याऐवजी नमुना दाखवत आहे.",
    statusListening: "ऐकत आहे…",
    statusUnderstanding: "समजून घेत आहे…",
    statusDone: "झाले",
    sendLabel: "पुढे",
    scanBillLabel: "बिल वाचा",
    checkInLabel: "आजचा आढावा",
    settingsLabel: "सेटिंग्ज",
    todayTasksTitle: "तुमची कामे",
    noTasksText: "सध्या कोणतेही काम नाही.",
    confirmTitle: "कृपया खात्री करा",
    sampleConfirmTitle: "नमुना, तुमचे काम नाही",
    noDueDateSample: "कोणतीही तारीख नाही: हा फक्त नमुना आहे.",
    saveSampleBtn: "नमुना जतन करा",
    understoodLabel: "मला हे समजले:",
    stepsLabel: "पायऱ्या",
    dueLabel: "वेळ",
    addTaskBtn: "काम जोडा",
    taskDetailTitle: "कामाचा तपशील",
    overdueBadge: "मुदत संपली",
    keptUntilPrefix: "या तारखेपर्यंत जतन:",
    taskDoneNotice: "काम पूर्ण झाले.",
    billPhotoTitle: "बिलाचा फोटो घ्या",
    billGuideText: "चांगल्या प्रकाशात बिल चौकटीत सरळ ठेवा.",
    takePhotoBtn: "फोटो घ्या किंवा निवडा",
    tooDarkTitle: "हा फोटो खूप अंधुक आहे.",
    tooDarkTip: "खिडकीजवळ किंवा प्रकाशात जाऊन पुन्हा प्रयत्न करा.",
    tooBlurryTitle: "हा फोटो धूसर आहे.",
    tooBlurryTip: "फोन स्थिर धरून पुन्हा फोटो घ्या.",
    invalidFileTip: "कृपया स्पष्ट JPEG किंवा PNG फोटो निवडा.",
    tryAgainBtn: "पुन्हा प्रयत्न करा",
    billResultTitle: "बिलाचा तपशील",
    amountLabel: "रक्कम",
    dueDateLabel: "शेवटची तारीख",
    actionLabel: "काय करायचे",
    originalLineLabel: "बिलातील ओळ",
    listenSummaryBtn: "सारांश ऐका",
    saveBillTaskBtn: "कामात जोडा",
    photoDeletedNote: "वाचल्यानंतर फोटो लगेच फोनवरून काढला जातो.",
    checkInTitle: "दैनिक आढावा",
    checkInGreeting: "नमस्कार. आजची तुमची तीन मुख्य कामे येथे आहेत.",
    checkInTopThree: "मुख्य तीन कामे",
    quietHoursNote: "रात्री ९ ते सकाळी ७ दरम्यान कोणतीही सूचना नाही.",
    settingsTitle: "सेटिंग्ज आणि गोपनीयता",
    languageSetting: "भाषा",
    voiceSetting: "आवाज",
    checkInSetting: "आढाव्याची वेळ",
    weekendsSetting: "आठवड्याच्या शेवटी आढावा",
    onLabel: "चालू",
    offLabel: "बंद",
    billRetentionTitle: "या फोनवरील बिलाची माहिती",
    billRetentionText:
      "फक्त काढलेला तपशील १५ दिवस या फोनवर राहतो. फोटो लगेच काढला जातो.",
    spokenFallbackNote:
      "बोलून दाखवण्यासाठी सध्या तुमच्या फोनचा आवाज वापरला जातो, आणि तो प्रत्येक भाषेत उपलब्ध नसू शकतो.",
    noVoiceAvailableMsg:
      "सध्या तुमच्या फोनवर या भाषेचा आवाज उपलब्ध नाही.",
    deleteAllBtn: "सर्व काही काढून टाका",
    deleteConfirmTitle: "सर्व काही काढून टाकायचे का?",
    deleteConfirmText: "यामुळे या फोनवरील सर्व कामे आणि बिलाचा तपशील निघून जाईल.",
    deleteConfirmAction: "होय, काढा",
    genericError: "हे पूर्ण होऊ शकले नाही. कृपया पुन्हा प्रयत्न करा.",
  },
  "od-IN": {
    appName: "କାମ ସହାୟକ",
    mockBadge: "ଡେମୋ ମୋଡ୍ (କୌଣସି ଲାଇଭ୍ କଲ୍ ନାହିଁ)",
    replay: "ଶୁଣନ୍ତୁ",
    back: "ପଛକୁ",
    continueBtn: "ଆଗକୁ ଯାଆନ୍ତୁ",
    cancel: "ବାତିଲ୍ କରନ୍ତୁ",
    save: "ସେଭ୍ କରନ୍ତୁ",
    keepIt: "ରଖନ୍ତୁ",
    deleteBtn: "ହଟାନ୍ତୁ",
    doneBtn: "ସରିଲା",
    laterBtn: "ପରେ",
    notToday: "ଆଜି ନୁହେଁ",
    yesToday: "ହଁ, ଆଜି",
    chooseLanguageTitle: "ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ",
    chooseLanguageSub: "ଆପଣ ଏହାକୁ ଯେକୌଣସି ସମୟରେ ସେଟିଂସ୍ ରେ ବଦଳାଇପାରିବେ।",
    chooseVoiceTitle: "ଏକ ସ୍ୱର ବାଛନ୍ତୁ",
    samplePending: "ନମୁନା ବାକି ଅଛି (ଏପର୍ଯ୍ୟନ୍ତ ଅଡିଓ ତିଆରି ହୋଇନାହିଁ)",
    sttOnlyNote: "ଏବେ କେବଳ ଲେଖା ପାଇଁ ଉପଲବ୍ଧ (ସ୍ୱର ନାହିଁ)।",
    checkInTimeTitle: "ଆମେ କେତେବେଳେ ମନେ ପକାଇବୁ?",
    windowLabels: {
      morning: "ସକାଳେ",
      after_lunch: "ମଧ୍ୟାହ୍ନ ଭୋଜନ ପରେ",
      evening: "ସନ୍ଧ୍ୟାରେ",
    },
    homeTitle: "ଆଜି",
    speakPrompt: "ବଟନ୍ ଦବାଇ ଆପଣଙ୍କ କାମ କୁହନ୍ତୁ।",
    micLabel: "କାମ କୁହନ୍ତୁ",
    typeLabel: "ଲେଖନ୍ତୁ",
    typePlaceholder: "ଆପଣଙ୍କ କାମ ଏଠାରେ ଲେଖନ୍ତୁ...",
    typeEmptyError: "ଦୟାକରି ପ୍ରଥମେ ଛୋଟ କାମ ଲେଖନ୍ତୁ।",
    accessCodeLabel: "ଆକ୍ସେସ୍ କୋଡ୍",
    accessCodePlaceholder: "ଆକ୍ସେସ୍ କୋଡ୍ ଲେଖନ୍ତୁ",
    invalidAccessCodeError: "ଆକ୍ସେସ୍ କୋଡ୍ ଠିକ୍ ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
    agentFallbackNotice: "ସହାୟକଙ୍କ ସହ ଯୋଗାଯୋଗ ହୋଇପାରିଲା ନାହିଁ। ଏହାର ବଦଳରେ ନମୁନା ଦେଖାଉଛି।",
    statusListening: "ଶୁଣୁଛି…",
    statusUnderstanding: "ବୁଝୁଛି…",
    statusDone: "ସରିଲା",
    sendLabel: "ଆଗକୁ",
    scanBillLabel: "ବିଲ୍ ପଢ଼ନ୍ତୁ",
    checkInLabel: "ଦୈନିକ ଯାଞ୍ଚ",
    settingsLabel: "ସେଟିଂସ୍",
    todayTasksTitle: "ଆପଣଙ୍କ କାମଗୁଡ଼ିକ",
    noTasksText: "ଏବେ କୌଣସି କାମ ନାହିଁ।",
    confirmTitle: "ଦୟାକରି ନିଶ୍ଚିତ କରନ୍ତୁ",
    sampleConfirmTitle: "ନମୁନା, ଆପଣଙ୍କ କାମ ନୁହେଁ",
    noDueDateSample: "କୌଣସି ତାରିଖ ନାହିଁ: ଏହା ଏକ ନମୁନା।",
    saveSampleBtn: "ନମୁନା ସେଭ୍ କରନ୍ତୁ",
    understoodLabel: "ମୁଁ ଏହା ବୁଝିଲି:",
    stepsLabel: "ପଦକ୍ଷେପ",
    dueLabel: "ସମୟ",
    addTaskBtn: "କାମ ଯୋଡ଼ନ୍ତୁ",
    taskDetailTitle: "କାମ ବିବରଣୀ",
    overdueBadge: "ସମୟ ଅତିକ୍ରାନ୍ତ",
    keptUntilPrefix: "ଏହା ପର୍ଯ୍ୟନ୍ତ ରଖାଯାଇଛି:",
    taskDoneNotice: "କାମ ସରିଲା।",
    billPhotoTitle: "ବିଲ୍ ଫଟୋ ନିଅନ୍ତୁ",
    billGuideText: "ଭଲ ଆଲୋକରେ ବିଲ୍ କୁ ବକ୍ସ ଭିତରେ ସିଧା ରଖନ୍ତୁ।",
    takePhotoBtn: "ଫଟୋ ନିଅନ୍ତୁ କିମ୍ବା ବାଛନ୍ତୁ",
    tooDarkTitle: "ଏହି ଫଟୋ ବହୁତ ଅନ୍ଧାର ଅଛି।",
    tooDarkTip: "ଝରକା ପାଖକୁ କିମ୍ବା ଆଲୋକରେ ଯାଇ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
    tooBlurryTitle: "ଏହି ଫଟୋ ଅସ୍ପଷ୍ଟ ଅଛି।",
    tooBlurryTip: "ଫୋନ୍ ସ୍ଥିର ରଖି ପୁଣି ଫଟୋ ନିଅନ୍ତୁ।",
    invalidFileTip: "ଦୟାକରି ସଫା JPEG କିମ୍ବା PNG ଫଟୋ ବାଛନ୍ତୁ।",
    tryAgainBtn: "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ",
    billResultTitle: "ବିଲ୍ ବିବରଣୀ",
    amountLabel: "ଟଙ୍କା",
    dueDateLabel: "ଶେଷ ତାରିଖ",
    actionLabel: "କଣ କରିବେ",
    originalLineLabel: "ବିଲ୍ ର ଧାଡ଼ି",
    listenSummaryBtn: "ସାରାଂଶ ଶୁଣନ୍ତୁ",
    saveBillTaskBtn: "କାମରେ ଯୋଡ଼ନ୍ତୁ",
    photoDeletedNote: "ପଢ଼ିବା ପରେ ଫଟୋ ତୁରନ୍ତ ଫୋନ୍ ରୁ ହଟାଇ ଦିଆଯାଏ।",
    checkInTitle: "ଦୈନିକ ଯାଞ୍ଚ",
    checkInGreeting: "ନମସ୍କାର। ଆଜିର ଆପଣଙ୍କ ତିନିଟି ମୁଖ୍ୟ କାମ।",
    checkInTopThree: "ମୁଖ୍ୟ ତିନିଟି କାମ",
    quietHoursNote: "ରାତି 9 ଟାରୁ ସକାଳ 7 ଟା ପର୍ଯ୍ୟନ୍ତ କୌଣସି ସୂଚନା ନାହିଁ।",
    settingsTitle: "ସେଟିଂସ୍ ଏବଂ ଗୋପନୀୟତା",
    languageSetting: "ଭାଷା",
    voiceSetting: "ସ୍ୱର",
    checkInSetting: "ସମୟ",
    weekendsSetting: "ସପ୍ତାହାନ୍ତ ଯାଞ୍ଚ",
    onLabel: "ଚାଲୁ",
    offLabel: "ବନ୍ଦ",
    billRetentionTitle: "ଏହି ଫୋନ୍ ରେ ବିଲ୍ ତଥ୍ୟ",
    billRetentionText:
      "କେବଳ ବାହାରିଥିବା ତଥ୍ୟ 15 ଦିନ ପର୍ଯ୍ୟନ୍ତ ରହେ। ଫଟୋ ତୁରନ୍ତ ହଟାଇ ଦିଆଯାଏ।",
    spokenFallbackNote:
      "ଶୁଣାଇବା ପାଇଁ ଏବେ ଆପଣଙ୍କ ଫୋନ୍ ର ସ୍ୱର ବ୍ୟବହାର କରାଯାଏ, ଏବଂ ଏହା ସବୁ ଭାଷାରେ ଉପଲବ୍ଧ ନଥାଇପାରେ।",
    noVoiceAvailableMsg:
      "ଏବେ ଆପଣଙ୍କ ଫୋନ୍ ରେ ଏହି ଭାଷାର ସ୍ୱର ଉପଲବ୍ଧ ନାହିଁ।",
    deleteAllBtn: "ସବୁ କିଛି ହଟାନ୍ତୁ",
    deleteConfirmTitle: "ସବୁ କିଛି ହଟାଇବେ କି?",
    deleteConfirmText: "ଏହା ଦ୍ୱାରା ଏହି ଫୋନ୍ ର ସବୁ କାମ ଓ ବିଲ୍ ତଥ୍ୟ ହଟିଯିବ।",
    deleteConfirmAction: "ହଁ, ହଟାନ୍ତୁ",
    genericError: "ଏହା ସରିପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
  },
  "te-IN": {
    appName: "కామ్ సహాయక్",
    mockBadge: "డెమో మోడ్ (లైవ్ కాల్స్ లేవు)",
    replay: "వినండి",
    back: "వెనుకకు",
    continueBtn: "ముందుకు",
    cancel: "రద్దు చేయండి",
    save: "సేవ్ చేయండి",
    keepIt: "ఉంచండి",
    deleteBtn: "తొలగించండి",
    doneBtn: "పూర్తి",
    laterBtn: "తర్వాత",
    notToday: "ఈరోజు కాదు",
    yesToday: "అవును, ఈరోజు",
    chooseLanguageTitle: "మీ భాషను ఎంచుకోండి",
    chooseLanguageSub: "దీనిని సెట్టింగ్స్‌లో ఎప్పుడైనా మార్చుకోవచ్చు.",
    chooseVoiceTitle: "ఒక స్వరాన్ని ఎంచుకోండి",
    samplePending: "నమూనా పెండింగ్‌లో ఉంది (ఇంకా ఆడియో రూపొందించబడలేదు)",
    sttOnlyNote: "ప్రస్తుతం టెక్స్ట్ మాత్రమే అందుబాటులో ఉంది (స్వరం లేదు).",
    checkInTimeTitle: "మేము ఎప్పుడు గుర్తు చేయాలి?",
    windowLabels: {
      morning: "ఉదయం",
      after_lunch: "మధ్యాహ్నం తర్వాత",
      evening: "సాయంత్రం",
    },
    homeTitle: "ఈరోజు",
    speakPrompt: "బటన్ నొక్కి మీ పనిని చెప్పండి.",
    micLabel: "పని చెప్పండి",
    typeLabel: "రాయండి",
    typePlaceholder: "మీ పనిని ఇక్కడ రాయండి...",
    typeEmptyError: "దయచేసి ముందుగా చిన్న పనిని రాయండి.",
    accessCodeLabel: "యాక్సెస్ కోడ్",
    accessCodePlaceholder: "యాక్సెస్ కోడ్ రాయండి",
    invalidAccessCodeError: "యాక్సెస్ కోడ్ సరైనది కాదు. దయచేసి మళ్లీ ప్రయత్నించండి.",
    agentFallbackNotice: "సహాయకుడిని చేరుకోలేకపోయాము. బదులుగా నమూనా చూపిస్తున్నాము.",
    statusListening: "వింటున్నాను…",
    statusUnderstanding: "అర్థం చేసుకుంటున్నాను…",
    statusDone: "పూర్తి",
    sendLabel: "ముందుకు",
    scanBillLabel: "బిల్లు చదవండి",
    checkInLabel: "రోజువారీ మాట",
    settingsLabel: "సెట్టింగ్స్",
    todayTasksTitle: "మీ పనులు",
    noTasksText: "ప్రస్తుతం పనులు లేవు.",
    confirmTitle: "దయచేసి నిర్ధారించండి",
    sampleConfirmTitle: "నమూనా, మీ పని కాదు",
    noDueDateSample: "గడువు తేదీ లేదు: ఇది ఒక నమూనా మాత్రమే.",
    saveSampleBtn: "నమూనా సేవ్ చేయండి",
    understoodLabel: "నేను అర్థం చేసుకున్నది:",
    stepsLabel: "దశలు",
    dueLabel: "సమయం",
    addTaskBtn: "పని చేర్చండి",
    taskDetailTitle: "పని వివరాలు",
    overdueBadge: "గడువు ముగిసింది",
    keptUntilPrefix: "ఇప్పటి వరకు ఉంటుంది:",
    taskDoneNotice: "పని పూర్తయింది.",
    billPhotoTitle: "బిల్లు ఫోటో తీయండి",
    billGuideText: "మంచి వెలుతురులో బిల్లును పెట్టెలో నేరుగా ఉంచండి.",
    takePhotoBtn: "ఫోటో తీయండి లేదా ఎంచుకోండి",
    tooDarkTitle: "ఈ ఫోటో చాలా చీకటిగా ఉంది.",
    tooDarkTip: "కిటికీ దగ్గర లేదా వెలుతురులో మళ్లీ ప్రయత్నించండి.",
    tooBlurryTitle: "ఈ ఫోటో అస్పష్టంగా ఉంది.",
    tooBlurryTip: "ఫోన్‌ను స్థిరంగా పట్టుకుని మళ్లీ ఫోటో తీయండి.",
    invalidFileTip: "దయచేసి స్పష్టమైన JPEG లేదా PNG ఫోటో ఎంచుకోండి.",
    tryAgainBtn: "మళ్లీ ప్రయత్నించండి",
    billResultTitle: "బిల్లు వివరాలు",
    amountLabel: "మొత్తం",
    dueDateLabel: "చివరి తేదీ",
    actionLabel: "ఏం చేయాలి",
    originalLineLabel: "బిల్లులోని లైన్",
    listenSummaryBtn: "సారాంశం వినండి",
    saveBillTaskBtn: "పనిగా సేవ్ చేయండి",
    photoDeletedNote: "చదివిన వెంటనే ఫోటో ఈ ఫోన్ నుండి తొలగించబడుతుంది.",
    checkInTitle: "రోజువారీ చెక్-ఇన్",
    checkInGreeting: "నమస్కారం. ఈరోజు మీ మూడు ముఖ్యమైన పనులు ఇవి.",
    checkInTopThree: "ముఖ్యమైన మూడు పనులు",
    quietHoursNote: "రాత్రి 9 నుండి ఉదయం 7 వరకు ఎలాంటి నోటిఫికేషన్‌లు ఉండవు.",
    settingsTitle: "సెట్టింగ్స్ మరియు గోప్యత",
    languageSetting: "భాష",
    voiceSetting: "స్వరం",
    checkInSetting: "సమయం",
    weekendsSetting: "వారాంతపు చెక్-ఇన్",
    onLabel: "ఆన్",
    offLabel: "ఆఫ్",
    billRetentionTitle: "ఈ ఫోన్‌లో బిల్లు వివరాలు",
    billRetentionText:
      "సేకరించిన వివరాలు మాత్రమే 15 రోజులు ఈ ఫోన్‌లో ఉంటాయి. ఫోటో వెంటనే తొలగించబడుతుంది.",
    spokenFallbackNote:
      "మాట్లాడి వినిపించడానికి ప్రస్తుతం మీ ఫోన్ స్వరం ఉపయోగించబడుతుంది, ఇది అన్ని భాషలలో అందుబాటులో ఉండకపోవచ్చు.",
    noVoiceAvailableMsg:
      "ప్రస్తుతం మీ ఫోన్‌లో ఈ భాషకు స్వరం అందుబాటులో లేదు.",
    deleteAllBtn: "అన్నీ తొలగించండి",
    deleteConfirmTitle: "అన్నీ తొలగించాలా?",
    deleteConfirmText: "ఇది ఈ ఫోన్‌లోని అన్ని పనులు మరియు బిల్లు వివరాలను తొలగిస్తుంది.",
    deleteConfirmAction: "అవును, తొలగించు",
    genericError: "ఈ పని పూర్తి కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",
  },
};
