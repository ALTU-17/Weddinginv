/**
 * ✏️  EDIT YOUR WEDDING DETAILS HERE — every name, date, time, venue and message
 * used anywhere on the website comes from this one file.
 */
export type EventIcon = "moon" | "heart";

export interface EventDinner {
  kicker: string;
  note: string;
  venue: string;
  compliment: string;
  names: string;
  closing: string;
}

export interface WeddingEvent {
  title: string;
  iso: string; // ISO date-time with timezone offset
  time: string; // text shown on the card
  venue: string;
  icon: EventIcon;
  dinner?: EventDinner; // optional "place of dinner" block under the details
}

export const wedding = {
  groom: "Heena Kausar",
  bride: "Shaikh Faisal",
  groomParents: "D/o Syed Aqeel S/o Syed Mushtaq (Late.)", // shown under the first name
  brideParents: "S/o Shaikh Qaiser Sahab", // shown under the second name
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",

  timeZone: "Asia/Kolkata",
  weddingISO: "2026-12-27T19:30:00+05:30", // main date + countdown target
  weddingTimeText: "InshaAllah After Namaz-e-Asar at Meraj Masjid, Nizamganj Colony, Aurangabad", // text shown on the card
  tagline: "An evening of love, duas and togetherness.",

  events: [
    {
      title: "NIKAH CEREMONY",
      iso: "2026-12-27T19:30:00+05:30",
      time: "4:45 PM",
      venue: "After Namaz-e-Asar at Meraj Masjid, Nizamganj Colony",
      icon: "moon",
      dinner: {
        kicker: "PLACE OF DINNER",
        note: "Insha Allah after Namaz-e-Maghrib, at",
        venue: "Fatema Lawns, Jinsi, Aurangabad.",
        compliment: "With Best Compliment",
        names: "Syed Fayyaz, Syed Kaleem, Syed Aslam,",
        closing: "All Relatives & Friends.",
      },
    },
    // { title: "WALIMA CELEBRATION", iso: "2026-12-21T20:00:00+05:30", time: "7:00 PM", venue: "Grand Imperial Garden", icon: "heart" },
  ] as WeddingEvent[],

  venue: {
    name: "Fatema Lawans",
    address: "InshaAllah After Namz-e-Magrib, at Fatema Lawans,Jinsi, Aurangabad, Maharashtra",
    mapsQuery: "Fatema Lawns Jinsi, V8MR+784, Jinsi Rd, Jinsi, Nawabpura, Shahgunj, Chhatrapati Sambhajinagar, Maharashtra 431001",
  },

  /** Credit block shown in the footer. */
  firm: {
    name: "HARDWARE SOLUTIONS",
    address: "Sant Eknath Housing Society, Opp. Akashwani Gate, NR. Takalkar Skin Care, Jalna Road, Aurangabad-431001",
    contact: "Syed Aslam: 9730236100",
    phone: "9730236100",
    website: "hardwaresolution.co.in",
    websiteUrl: "https://hardwaresolution.co.in",
    logo: "/img/hs-logo.webp",
  },

  /** Developer credit block shown right under the firm credit. */
  credit: {
    kicker: "CRAFTED WITH LOVE",
    label: "Designed & developed by",
    name: "Altamash Shaikh",
    phone: "9766220055",
    portfolio: "https://altamash-shaikh-portfolio.vercel.app",
    portfolioLabel: "my portfolio",
  },

  /** Your live website URL (used in the WhatsApp message). Leave empty to use the current page URL. */
  shareUrl: "",
  /** Optional instrumental .mp3 (e.g. "/audio/nikah.mp3" placed in /public). Empty = soft built-in ambient music. Never autoplays. */
  audioUrl: "",

  text: {
    
    gateInvite: "You are cordially invited to celebrate the wedding of",
    cardBlessing: "Together with the blessings of Allah and our beloved families",
    cardInvite: "We joyfully invite you to celebrate the wedding of",
    roleGroom: "BRIDE",
    roleBride: "GROOM",
    journey: "Two Souls, One Beautiful Journey",
    awaitsKicker: "SAVE THE DATE",
    awaitsTitle: "A Special Day Awaits...",
    awaitsSub: "Something beautiful is waiting to be revealed.",
    revealBtn: "REVEAL THE WEDDING DATE",
    sealHint: "Tap the seal to open the date",
    sealLockMsg: "Open the envelope to continue",
    celebration: "THE WEDDING CELEBRATION",
    venueKicker: "WE WOULD LOVE TO CELEBRATE WITH YOU",
    closing1: "Your presence will make our celebration even more special.",
    closing2: "May Allah bless this beautiful union with endless love, happiness, barakah and togetherness. Ameen.",
    withLove: "WITH LOVE & DUAS",
  },
};

export type Wedding = typeof wedding;
