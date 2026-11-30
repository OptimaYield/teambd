
/* =========================================================
   BARABARI CENTRAL TEMPLE — INTERACTIONS & LANGUAGE
========================================================= */

"use strict";

const translations = {
  en: {
    skip: "Skip to content",
    announcement: "A sacred space for devotion, culture and community",
    brandSub: "Lalmonirhat · Bangladesh",
    navHome: "Home", navAbout: "Our Temple", navDeities: "Deities", navWorship: "Worship",
    navFestivals: "Festivals", navGallery: "Gallery", navVisit: "Visit Us",
    heroEyebrow: "A PLACE OF FAITH & HARMONY",
    heroLineOne: "Where devotion", heroLineTwo: "finds its light.",
    heroDescription: "Welcome to Barabari Central Temple. Explore a place shaped by prayer, shared traditions and the spirit of community in Lalmonirhat.",
    discoverButton: "Discover the Temple", worshipButton: "Worship information",
    heroFootnote: "A welcoming place for prayer, reflection and togetherness.",
    artCaption: "AN ARTISTIC VISION OF A SACRED PLACE", heroBottom: "BARABARI · LALMONIRHAT",
    valueOneTitle: "Devotion", valueOneText: "A moment for the soul",
    valueTwoTitle: "Tradition", valueTwoText: "Culture carried forward",
    valueThreeTitle: "Community", valueThreeText: "Together in harmony",
    valueFourTitle: "Peace", valueFourText: "A space to find stillness",
    aboutSideNote: "Faith brings us together.", aboutKicker: "OUR TEMPLE",
    aboutTitle: "Rooted in faith.<br><em>Open to all hearts.</em>",
    aboutLead: "Barabari Central Temple is presented here as a welcoming spiritual and cultural destination in Lalmonirhat.",
    aboutBody: "This website is a digital home for temple information, worship updates and community celebrations. It is designed to help visitors find essential details and stay connected with the temple.",
    aboutNote: "The temple's verified history, founding details and traditions can be added here when confirmed by the temple committee.",
    aboutLink: "Plan your visit", deitiesKicker: "SACRED PRESENCE",
    deitiesTitle: "The divine <em>at the heart.</em>",
    deitiesDescription: "Original symbolic artwork is used here until the temple's actual deities and traditions are confirmed.",
    deityOneTitle: "Presiding Deity", deityOneText: "The official deity name and description will be added after confirmation.",
    deityTwoTitle: "Associated Deities", deityTwoText: "Names and details of other worshipped deities can be added here.",
    deityThreeTitle: "Sacred Symbols", deityThreeText: "A space for the symbols and traditions meaningful to the temple.",
    spacesKicker: "EXPLORE",
    spacesTitle: "A little more about <em>the temple.</em>",
    spacesDescription: "Discover the information and experiences visitors may find useful.",
    spaceOneTitle: "A Place for Prayer", spaceOneText: "A calm setting for reflection, devotion and quiet moments.",
    spaceTwoTitle: "Worship & Aarti", spaceTwoText: "Find confirmed worship timings and special prayer notices.",
    spaceThreeTitle: "Community & Culture", spaceThreeText: "A place to share meaningful occasions and local traditions.",
    worshipKicker: "DAILY WORSHIP", worshipTitle: "Moments of <em>devotion.</em>",
    worshipDescription: "Please check with the temple committee for the latest daily schedule and special worship announcements.",
    scheduleDisclaimer: "The schedule below is a design preview only. Confirm actual timings before publishing.",
    morningTitle: "Morning Prayer", morningText: "Daily worship information",
    middayTitle: "Midday Worship", middayText: "Daily worship information",
    eveningTitle: "Evening Aarti", eveningText: "Daily worship information",
    timeToConfirm: "Time to be confirmed", festivalKicker: "CELEBRATIONS",
    festivalTitle: "Traditions that <em>bring us together.</em>",
    festivalDescription: "Festival dates and event details will be published after confirmation by the temple committee.",
    festivalType: "FESTIVAL", dateToAnnounce: "DATE TO BE ANNOUNCED",
    durgaTitle: "Durga Puja", durgaText: "A time of devotion, celebration and togetherness.",
    kaliTitle: "Kali Puja", kaliText: "A sacred occasion marked by prayer and light.",
    janmashtamiTitle: "Janmashtami", janmashtamiText: "A celebration of faith, joy and devotion.",
    eventUpdates: "Event updates", galleryKicker: "VISUAL JOURNAL",
    galleryTitle: "A glimpse of <em>the sacred.</em>",
    galleryDescription: "Original decorative artwork created for this website. Replace these illustrations with authentic temple photographs whenever they become available.",
    galleryTemple: "Temple silhouette", galleryLamp: "The sacred lamp",
    galleryLights: "Festival of light", galleryMandala: "Sacred geometry",
    galleryNote: "These are original illustrations, not documentary photographs of the temple.",
    mediaKicker: "WATCH & CONNECT", mediaTitle: "Moments worth <em>sharing.</em>",
    mediaDescription: "This section is ready for official temple videos and recorded celebrations. No external video has been invented or embedded.",
    videoContact: "Ask about temple videos", videoComing: "Video collection<br>coming soon",
    videoPreview: "ARTISTIC VIDEO PREVIEW · NOT A RECORDING",
    liveLabel: "LIVE DARSHAN", liveTitle: "Be connected,<br><em>wherever you are.</em>",
    liveDescription: "Live Darshan will become available when the temple has an official stream. This page does not simulate a real broadcast.",
    liveContact: "Contact the temple", streamOffline: "Stream not connected",
    streamMessage: "The official live link will appear here.", donationKicker: "SUPPORT THE TEMPLE",
    donationTitle: "A spirit of giving.<br><em>A stronger community.</em>",
    donationDescription: "Official donation information will be published only after it is verified by the temple committee. Please do not send money to unverified personal accounts.",
    donationButton: "Donation enquiries", donationSafety: "Secure online payment is not enabled on this demo website.",
    visitKicker: "PLAN YOUR VISIT", visitTitle: "We look forward<br>to <em>welcoming you.</em>",
    visitDescription: "For the latest visitor information, worship schedule and event updates, please contact the temple committee.",
    addressLabel: "LOCATION", hoursLabel: "VISITING HOURS", hoursToConfirm: "Please confirm with the temple",
    contactLabel: "CONTACT", contactToAdd: "Official contact details to be added",
    mapButton: "Find the area on Google Maps",
    mapNote: "This opens a search for Barabari, Lalmonirhat. The exact temple pin should be confirmed before publishing.",
    footerQuote: "May every heart find peace, and every path be lit with kindness.",
    backTop: "Back to top", footerDisclaimer: "Website concept · Illustrative content pending temple verification"
  },
  bn: {
    skip: "মূল কনটেন্টে যান",
    announcement: "ভক্তি, সংস্কৃতি ও সম্প্রীতির একটি পবিত্র মিলনস্থল",
    brandSub: "লালমনিরহাট · বাংলাদেশ",
    navHome: "হোম", navAbout: "আমাদের মন্দির", navDeities: "দেবদেবী", navWorship: "পূজা ও আরতি",
    navFestivals: "উৎসব", navGallery: "গ্যালারি", navVisit: "যোগাযোগ",
    heroEyebrow: "বিশ্বাস, ভক্তি ও সম্প্রীতির ঠিকানা",

    heroLineOne: "যেখানে ভক্তি", heroLineTwo: "আলোর পথ দেখায়।",
    heroDescription: "বারাবাড়ী সেন্ট্রাল টেম্পলে আপনাকে স্বাগতম। লালমনিরহাটের এই মন্দিরকে ঘিরে প্রার্থনা, ঐতিহ্য ও সামাজিক সম্প্রীতির নানা তথ্য জানুন।",
    discoverButton: "মন্দির সম্পর্কে জানুন", worshipButton: "পূজা সংক্রান্ত তথ্য",
    heroFootnote: "প্রার্থনা, আত্মিক প্রশান্তি ও মিলনের একটি আন্তরিক পরিসর।",
    artCaption: "একটি পবিত্র স্থানের শৈল্পিক কল্পরূপ", heroBottom: "বারাবাড়ী · লালমনিরহাট",
    valueOneTitle: "ভক্তি", valueOneText: "আত্মার প্রশান্তির মুহূর্ত",
    valueTwoTitle: "ঐতিহ্য", valueTwoText: "সংস্কৃতির ধারাবাহিকতা",
    valueThreeTitle: "সম্প্রীতি", valueThreeText: "একসাথে পথচলা",
    valueFourTitle: "শান্তি", valueFourText: "নিরিবিলি এক প্রশান্ত পরিসর",
    aboutSideNote: "বিশ্বাস আমাদের এক করে।", aboutKicker: "আমাদের মন্দির",
    aboutTitle: "বিশ্বাসে প্রোথিত।<br><em>সবার জন্য উন্মুক্ত।</em>",
    aboutLead: "বারাবাড়ী সেন্ট্রাল টেম্পল লালমনিরহাটের একটি আধ্যাত্মিক ও সাংস্কৃতিক মিলনস্থল হিসেবে এখানে উপস্থাপিত হয়েছে।",
    aboutBody: "এই ওয়েবসাইটে মন্দিরের পরিচিতি, পূজার তথ্য, অনুষ্ঠান এবং সামাজিক আয়োজন তুলে ধরা হবে। দর্শনার্থীরা যেন প্রয়োজনীয় তথ্য সহজে পান এবং মন্দিরের সঙ্গে যুক্ত থাকতে পারেন, সেটিই এই উদ্যোগের লক্ষ্য।",
    aboutNote: "মন্দিরের যাচাইকৃত ইতিহাস, প্রতিষ্ঠার তথ্য ও ঐতিহ্য মন্দির কমিটির অনুমোদনের পর এখানে যুক্ত করা যাবে।",
    aboutLink: "দর্শনের পরিকল্পনা করুন", deitiesKicker: "আরাধ্য দেবদেবী",
    deitiesTitle: "আধ্যাত্মিকতার <em>কেন্দ্রে।</em>",
    deitiesDescription: "মন্দিরের প্রকৃত দেবদেবী ও ঐতিহ্য নিশ্চিত না হওয়া পর্যন্ত এখানে প্রতীকী অলংকারধর্মী চিত্র ব্যবহার করা হয়েছে।",
    deityOneTitle: "প্রধান আরাধ্য দেবতা", deityOneText: "মন্দির কর্তৃপক্ষের কাছ থেকে নিশ্চিত হওয়ার পর দেবতার নাম ও পরিচিতি যুক্ত হবে।",
    deityTwoTitle: "অন্যান্য আরাধ্য দেবদেবী", deityTwoText: "মন্দিরে পূজিত অন্যান্য দেবদেবীর নাম ও পরিচিতি এখানে যুক্ত করা যাবে।",
    deityThreeTitle: "পবিত্র প্রতীক", deityThreeText: "মন্দিরের ঐতিহ্য ও উপাসনার সঙ্গে সম্পর্কিত প্রতীকগুলোর জন্য এই অংশ।",
    spacesKicker: "এক নজরে",
    spacesTitle: "মন্দির সম্পর্কে <em>আরও জানুন।</em>",
    spacesDescription: "দর্শনার্থীদের প্রয়োজনীয় তথ্য ও অভিজ্ঞতার পরিচিতি।",
    spaceOneTitle: "প্রার্থনার পরিসর", spaceOneText: "প্রার্থনা, ভক্তি ও আত্মিক প্রশান্তির একটি শান্ত পরিবেশ।",
    spaceTwoTitle: "পূজা ও আরতি", spaceTwoText: "নিশ্চিত পূজার সময়সূচি ও বিশেষ প্রার্থনার ঘোষণা দেখুন।",
    spaceThreeTitle: "সমাজ ও সংস্কৃতি", spaceThreeText: "গুরুত্বপূর্ণ আয়োজন ও স্থানীয় ঐতিহ্য ভাগ করে নেওয়ার জায়গা।",
    worshipKicker: "দৈনিক উপাসনা", worshipTitle: "ভক্তির <em>বিশেষ মুহূর্ত।</em>",
    worshipDescription: "দৈনিক পূজা ও বিশেষ আয়োজনের সর্বশেষ সময়সূচি জানতে মন্দির কমিটির সঙ্গে যোগাযোগ করুন।",
    scheduleDisclaimer: "নিচের সময়সূচি শুধু ডিজাইনের নমুনা। প্রকাশের আগে প্রকৃত সময় নিশ্চিত করুন।",
    morningTitle: "সকালের প্রার্থনা", morningText: "দৈনিক পূজা সংক্রান্ত তথ্য",
    middayTitle: "মধ্যাহ্ন পূজা", middayText: "দৈনিক পূজা সংক্রান্ত তথ্য",
    eveningTitle: "সন্ধ্যা আরতি", eveningText: "দৈনিক পূজা সংক্রান্ত তথ্য",
    timeToConfirm: "সময় নিশ্চিত করা প্রয়োজন", festivalKicker: "উৎসব ও আয়োজন",
    festivalTitle: "ঐতিহ্য আমাদের <em>একত্র করে।</em>",
    festivalDescription: "মন্দির কমিটির কাছ থেকে নিশ্চিত হওয়ার পর উৎসবের তারিখ ও অনুষ্ঠানের বিস্তারিত প্রকাশ করা হবে।",
    festivalType: "উৎসব", dateToAnnounce: "তারিখ জানানো হবে",
    durgaTitle: "দুর্গাপূজা", durgaText: "ভক্তি, উদযাপন ও মিলনের এক বিশেষ সময়।",
    kaliTitle: "কালীপূজা", kaliText: "প্রার্থনা ও আলোর আবহে পবিত্র আয়োজন।",
    janmashtamiTitle: "জন্মাষ্টমী", janmashtamiText: "বিশ্বাস, আনন্দ ও ভক্তির উদযাপন।",
    eventUpdates: "অনুষ্ঠানের খবর", galleryKicker: "চিত্র-আলেখ্য",
    galleryTitle: "পবিত্রতার <em>শৈল্পিক ঝলক।</em>",
    galleryDescription: "এই ওয়েবসাইটের জন্য তৈরি মৌলিক অলংকারধর্মী চিত্র। প্রকৃত মন্দিরের ছবি পাওয়া গেলে এগুলোর পরিবর্তে সেগুলো ব্যবহার করুন।",
    galleryTemple: "মন্দিরের অবয়ব", galleryLamp: "পবিত্র প্রদীপ",
    galleryLights: "আলোর উৎসব", galleryMandala: "পবিত্র জ্যামিতি",
    galleryNote: "এগুলো মৌলিক অলংকারধর্মী চিত্র; মন্দিরের বাস্তব আলোকচিত্র নয়।",
    mediaKicker: "দেখুন ও যুক্ত থাকুন", mediaTitle: "স্মরণীয় মুহূর্ত <em>ভাগ করে নিন।</em>",
    mediaDescription: "এখানে মন্দিরের অফিসিয়াল ভিডিও ও অনুষ্ঠানের রেকর্ডিং যুক্ত করা যাবে। কোনো বাইরের বা কাল্পনিক ভিডিও এখানে দেখানো হচ্ছে না।",
    videoContact: "ভিডিও সম্পর্কে জানতে যোগাযোগ করুন", videoComing: "ভিডিও সংগ্রহ<br>শিগগিরই আসছে",
    videoPreview: "শৈল্পিক ভিডিও প্রিভিউ · বাস্তব রেকর্ডিং নয়",
    liveLabel: "লাইভ দর্শন", liveTitle: "যেখানেই থাকুন,<br><em>যুক্ত থাকুন।</em>",
    liveDescription: "মন্দিরের অফিসিয়াল লাইভ সম্প্রচার চালু হলে এখানে দেখা যাবে। এই পেজে কোনো ভুয়া সরাসরি সম্প্রচার দেখানো হয় না।",
    liveContact: "মন্দিরে যোগাযোগ করুন", streamOffline: "লাইভ সংযোগ চালু নেই",
    streamMessage: "অফিসিয়াল লাইভ লিংক এখানে যুক্ত হবে।", donationKicker: "মন্দিরের পাশে থাকুন",
    donationTitle: "দানশীলতার চেতনা।<br><em>আরও দৃঢ় সমাজ।</em>",
    donationDescription: "মন্দির কমিটির মাধ্যমে যাচাই করার পরই অনুদানের অফিসিয়াল তথ্য প্রকাশ করা হবে। অনুগ্রহ করে অপরিচিত বা ব্যক্তিগত অ্যাকাউন্টে অর্থ পাঠাবেন না।",
    donationButton: "অনুদান বিষয়ে যোগাযোগ", donationSafety: "এই ডেমো ওয়েবসাইটে নিরাপদ অনলাইন পেমেন্ট চালু নেই।",
    visitKicker: "দর্শনে আসুন", visitTitle: "আপনাকে স্বাগত<br><em>জানাতে অপেক্ষায়।</em>",
    visitDescription: "দর্শনার্থীদের তথ্য, পূজার সময়সূচি ও অনুষ্ঠানের খবর জানতে মন্দির কমিটির সঙ্গে যোগাযোগ করুন।",
    addressLabel: "অবস্থান", hoursLabel: "দর্শনের সময়", hoursToConfirm: "মন্দির কর্তৃপক্ষের কাছ থেকে নিশ্চিত করুন",
    contactLabel: "যোগাযোগ", contactToAdd: "অফিসিয়াল যোগাযোগের তথ্য যোগ করা হবে",
    mapButton: "Google Maps-এ এলাকা দেখুন",
    mapNote: "এটি বারাবাড়ী, লালমনিরহাটের সার্চ খুলবে। প্রকাশের আগে মন্দিরের সুনির্দিষ্ট পিন নিশ্চিত করুন।",
    footerQuote: "প্রতিটি হৃদয়ে থাকুক শান্তি, প্রতিটি পথে জ্বলুক সহমর্মিতার আলো।",
    backTop: "উপরে ফিরে যান", footerDisclaimer: "ওয়েবসাইটের নমুনা · মন্দিরের তথ্য যাচাই সাপেক্ষে"
  }
};

const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const lightbox = document.getElementById("lightbox");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCopy = document.getElementById("lightboxCopy");
let currentLanguage = "en";
let previousFocus = null;

function applyLanguage(language) {
  const dictionary = translations[language];
  if (!dictionary) return;

  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      // A small number of headings intentionally contain <br> and <em> markup.
      if (["aboutTitle", "deitiesTitle", "spacesTitle", "worshipTitle", "festivalTitle", "mediaTitle", "videoComing", "liveTitle", "donationTitle", "visitTitle"].includes(key)) {
        element.innerHTML = dictionary[key];
      } else {
        element.textContent = dictionary[key];
      }
    }
  });

  languageToggle.textContent = language === "en" ? "বাংলা" : "EN";
  languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Bangla" : "Switch to English");
  document.title = language === "en"
    ? "Barabari Central Temple | Lalmonirhat"
    : "বারাবাড়ী সেন্ট্রাল টেম্পল | লালমনিরহাট";
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "en" ? "bn" : "en");
});

function closeMenu() {
  primaryNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", currentLanguage === "en" ? "Open menu" : "মেনু খুলুন");
}

menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeLightbox();
  }
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

/* Gallery artwork information dialog */
function openLightbox(button) {
  previousFocus = document.activeElement;
  lightboxTitle.textContent = button.dataset.artTitle || "Artwork";
  lightboxCopy.textContent = button.dataset.artCopy || "Original decorative artwork created for this website.";
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("dialog-open");
  lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox.classList.contains("is-open")) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("dialog-open");
  if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
}

document.querySelectorAll(".gallery-item").forEach((button) => {
  button.addEventListener("click", () => openLightbox(button));
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

/* Keep navigation usable when the viewport changes. */
window.addEventListener("resize", () => {
  if (window.innerWidth > 820) closeMenu();
});

/* Initial language: English, with Bangla available from the header. */
applyLanguage("en");
