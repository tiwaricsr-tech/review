/**
 * ============================================================================
 * BUSINESS CONFIGURATION FILE
 * ============================================================================
 * Edit the values below to customize your Restaurant Google Review Generator.
 * No backend, no API keys, and no paid subscriptions required!
 */

// 1. Your official Google Business Profile Review Link
export const GOOGLE_REVIEW_URL = "https://g.page/r/CSyWs_Up0mMgEBE/review";

// 2. Your Restaurant / Business Details
export const BUSINESS_CONFIG = {
  // Displayed at the top of the review card
  businessName: "The Spice Courtyard",

  // Short subtitle or cuisine badge shown below the business name
  tagline: "Fresh Flavors • Warm Hospitality",

  // Paste an image URL (e.g., "/logo.png" or "https://...") or leave "" for the default restaurant monogram emblem
  logoUrl: "",

  // Official Google Review URL (uses GOOGLE_REVIEW_URL above)
  googleReviewUrl: GOOGLE_REVIEW_URL,

  // Default review language: "en" (English), "hi" (Hindi), or "hinglish" (Hinglish)
  defaultLanguage: "en",

  // Default review length: "short", "medium", or "detailed"
  defaultLength: "medium",

  // Friendly welcome messages shown to dining guests
  welcomeMessage: {
    en: "Thank you for dining with us! Edit your draft below or tap Send to share your honest review on Google.",
    hi: "हमारे साथ भोजन करने के लिए धन्यवाद! नीचे दिए गए रिव्यू को अपनी पसंद से बदलें और सीधे Google पर शेयर करें।",
    hinglish: "Hamare saath khana khane ke liye shukriya! Neeche diya review edit karein ya seedha Google par share karein.",
  },
};
