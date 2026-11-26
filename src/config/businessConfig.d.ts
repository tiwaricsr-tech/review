export type ReviewLanguage = "en" | "hi" | "hinglish";
export type ReviewLength = "short" | "medium" | "detailed";

export interface BusinessConfig {
  businessName: string;
  tagline: string;
  logoUrl: string;
  googleReviewUrl: string;
  defaultLanguage: ReviewLanguage;
  defaultLength: ReviewLength;
  welcomeMessage: {
    en: string;
    hi: string;
    hinglish: string;
  };
}

export declare const GOOGLE_REVIEW_URL: string;
export declare const BUSINESS_CONFIG: BusinessConfig;
