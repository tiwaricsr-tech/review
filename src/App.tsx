import { useState, useEffect, useRef, useCallback } from "react";
import {
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  Sliders,
  Trash2,
  CheckCircle2,
  MessageSquareHeart,
  ChevronRight,
  Star,
} from "lucide-react";
import {
  BUSINESS_CONFIG,
  type BusinessConfig,
  type ReviewLanguage,
  type ReviewLength,
} from "./config/businessConfig";
import {
  EXPERIENCE_HIGHLIGHTS,
  TOTAL_REVIEW_VARIATIONS,
  generateRestaurantReview,
  type ExperienceHighlightId,
} from "./data/reviewEngine";
import { copyTextToClipboard } from "./utils/clipboard";
import { BusinessLogo } from "./components/BusinessLogo";
import { QrCodeModal } from "./components/QrCodeModal";
import { OwnerSettingsModal } from "./components/OwnerSettingsModal";
import { Toast, type ToastMessage, type ToastVariant } from "./components/Toast";

const STORAGE_KEY = "restaurant_review_generator_config_v1";

function loadInitialConfig(): BusinessConfig {
  if (typeof window === "undefined") return BUSINESS_CONFIG;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return BUSINESS_CONFIG;
    const parsed = JSON.parse(saved) as Partial<BusinessConfig>;
    return {
      ...BUSINESS_CONFIG,
      ...parsed,
      welcomeMessage: {
        ...BUSINESS_CONFIG.welcomeMessage,
        ...(parsed.welcomeMessage || {}),
      },
    };
  } catch {
    return BUSINESS_CONFIG;
  }
}

const UI_COPY: Record<
  ReviewLanguage,
  {
    helperPill: string;
    lengthLabel: string;
    lengths: Record<ReviewLength, string>;
    highlightsLabel: string;
    customNoteLabel: string;
    customNotePlaceholder: string;
    generateBtn: string;
    draftLabel: string;
    editableBadge: string;
    regenerateBtn: string;
    copyBtn: string;
    copiedBtn: string;
    sendBtn: string;
    sendHint: string;
    clearBtn: string;
    charsUnit: string;
    wordsUnit: string;
    sentBannerTitle: string;
    sentBannerBody: string;
    reopenGoogle: string;
    copyAgain: string;
    emptyError: string;
    copiedToast: string;
    sentToast: string;
    sentFallbackToast: string;
    generatedToast: string;
  }
> = {
  en: {
    helperPill: "Free Template-Based Helper • 3,000+ Food & Dining Drafts",
    lengthLabel: "Length",
    lengths: { short: "Short", medium: "Medium", detailed: "Detailed" },
    highlightsLabel: "What did you enjoy? (Optional)",
    customNoteLabel: "Add a favorite dish or personal note (Optional)",
    customNotePlaceholder: "e.g., Paneer Tikka, Dal Makhani, garlic naan, warm chai...",
    generateBtn: "Generate Review",
    draftLabel: "Your Review Draft",
    editableBadge: "Editable",
    regenerateBtn: "Regenerate",
    copyBtn: "Copy Review",
    copiedBtn: "Copied!",
    sendBtn: "Send Review on Google",
    sendHint: "Copies your review automatically & opens Google Reviews — just paste & post",
    clearBtn: "Clear",
    charsUnit: "chars",
    wordsUnit: "words",
    sentBannerTitle: "Review copied! Ready to paste on Google",
    sentBannerBody:
      "Google Reviews has been opened in a new tab. Long-press or tap inside Google's review box, paste your copied text, pick your stars, and tap Post.",
    reopenGoogle: "Open Google Reviews",
    copyAgain: "Copy Again",
    emptyError: "Please generate or type your review before opening Google Reviews.",
    copiedToast: "Review copied to clipboard!",
    sentToast: "Review copied! Paste it on the Google Review page and tap Post.",
    sentFallbackToast: "Google Review page opened! Tap Copy Review if needed, then paste & post.",
    generatedToast: "Fresh review draft ready!",
  },
  hi: {
    helperPill: "फ्री टेम्पलेट रिव्यू हेल्पर • 3,000+ रेस्टोरेंट रिव्यू ड्राफ्ट",
    lengthLabel: "लंबाई",
    lengths: { short: "छोटा", medium: "मध्यम", detailed: "विस्तृत" },
    highlightsLabel: "आपको क्या सबसे अच्छा लगा? (वैकल्पिक)",
    customNoteLabel: "पसंदीदा डिश या अपना अनुभव लिखें (वैकल्पिक)",
    customNotePlaceholder: "जैसे: पनीर टिक्का, दाल मखनी, बटर नान, बर्थडे डिनर...",
    generateBtn: "नया रिव्यू बनाएं",
    draftLabel: "आपका रिव्यू ड्राफ्ट",
    editableBadge: "बदल सकते हैं",
    regenerateBtn: "दूसरा रिव्यू",
    copyBtn: "कॉपी करें",
    copiedBtn: "कॉपी हो गया!",
    sendBtn: "Google पर रिव्यू भेजें",
    sendHint: "रिव्यू अपने-आप कॉपी होगा और Google रिव्यू पेज खुलेगा — बस पेस्ट करके पोस्ट करें",
    clearBtn: "साफ़ करें",
    charsUnit: "अक्षर",
    wordsUnit: "शब्द",
    sentBannerTitle: "रिव्यू कॉपी हो गया! अब Google पर पेस्ट करें",
    sentBannerBody:
      "Google रिव्यू पेज नए टैब में खुल गया है। वहाँ रिव्यू बॉक्स में पेस्ट करें, अपने स्टार चुनें और Post बटन दबाएँ।",
    reopenGoogle: "Google पेज फिर खोलें",
    copyAgain: "फिर से कॉपी करें",
    emptyError: "कृपया Google पर जाने से पहले रिव्यू बनाएं या लिखें।",
    copiedToast: "रिव्यू क्लिपबोर्ड पर कॉपी हो गया!",
    sentToast: "रिव्यू कॉपी हो गया! Google पेज पर पेस्ट करके Post करें।",
    sentFallbackToast: "Google रिव्यू पेज खुल गया है! रिव्यू कॉपी करके पेस्ट करें।",
    generatedToast: "नया रिव्यू ड्राफ्ट तैयार है!",
  },
  hinglish: {
    helperPill: "Free Template Review Helper • 3,000+ Food & Dining Drafts",
    lengthLabel: "Length",
    lengths: { short: "Short", medium: "Medium", detailed: "Detailed" },
    highlightsLabel: "Aapko kya sabse accha laga? (Optional)",
    customNoteLabel: "Favorite dish ya personal note likhein (Optional)",
    customNotePlaceholder: "e.g., Butter Chicken, Paneer Tikka, Biryani, Garlic Naan...",
    generateBtn: "Generate Review",
    draftLabel: "Aapka Review Draft",
    editableBadge: "Editable",
    regenerateBtn: "Regenerate",
    copyBtn: "Copy Review",
    copiedBtn: "Copied!",
    sendBtn: "Send Review on Google",
    sendHint: "Review auto-copy hoga & Google Review page khulega — bas paste karke post karein",
    clearBtn: "Clear",
    charsUnit: "chars",
    wordsUnit: "words",
    sentBannerTitle: "Review copy ho gaya! Ab Google par paste karein",
    sentBannerBody:
      "Google Reviews naye tab mein khul gaya hai. Review box par tap/long-press karke paste karein, stars select karein aur Post karein.",
    reopenGoogle: "Open Google Reviews",
    copyAgain: "Copy Again",
    emptyError: "Google Reviews kholne se pehle please review generate ya type karein.",
    copiedToast: "Review clipboard par copy ho gaya!",
    sentToast: "Review copy ho gaya! Google page par paste karke Post karein.",
    sentFallbackToast: "Google page open ho gaya! Zaroorat ho toh Copy tap karke paste karein.",
    generatedToast: "Naya review draft ready hai!",
  },
};

export function App() {
  const [config, setConfig] = useState<BusinessConfig>(loadInitialConfig);
  const [language, setLanguage] = useState<ReviewLanguage>(
    () => loadInitialConfig().defaultLanguage
  );
  const [length, setLength] = useState<ReviewLength>(
    () => loadInitialConfig().defaultLength
  );
  const [selectedHighlights, setSelectedHighlights] = useState<ExperienceHighlightId[]>([]);
  const [customNote, setCustomNote] = useState("");

  // Pre-generate an instant ready-to-send restaurant review on initial open
  // so customers can review & click "Send Review on Google" in ONE tap!
  const [initialDraft] = useState(() =>
    generateRestaurantReview({
      language: loadInitialConfig().defaultLanguage,
      length: loadInitialConfig().defaultLength,
      businessName: loadInitialConfig().businessName,
    })
  );

  const [reviewText, setReviewText] = useState(initialDraft.text);
  const [variationNumber, setVariationNumber] = useState(initialDraft.variationNumber);
  const [isGenerating, setIsGenerating] = useState(false);
  const [justCopied, setJustCopied] = useState(false);
  const [showPostSendBanner, setShowPostSendBanner] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const genTimerRef = useRef<number | null>(null);

  const copy = UI_COPY[language];

  // Keep page title aligned with restaurant name
  useEffect(() => {
    document.title = `${config.businessName} — Share Your Google Review`;
  }, [config.businessName]);

  const showNotification = useCallback((text: string, variant: ToastVariant = "info") => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, variant });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (genTimerRef.current) window.clearTimeout(genTimerRef.current);
    };
  }, []);

  const triggerGeneration = useCallback(
    (
      nextLang: ReviewLanguage = language,
      nextLen: ReviewLength = length,
      nextHighlights: ExperienceHighlightId[] = selectedHighlights,
      nextNote: string = customNote,
      announce = false
    ) => {
      if (genTimerRef.current) {
        window.clearTimeout(genTimerRef.current);
      }
      setIsGenerating(true);
      setJustCopied(false);

      genTimerRef.current = window.setTimeout(() => {
        const result = generateRestaurantReview({
          language: nextLang,
          length: nextLen,
          highlights: nextHighlights,
          customNote: nextNote,
          businessName: config.businessName,
        });
        setReviewText(result.text);
        setVariationNumber(result.variationNumber);
        setIsGenerating(false);
        if (announce) {
          showNotification(UI_COPY[nextLang].generatedToast, "info");
        }
      }, 240);
    },
    [language, length, selectedHighlights, customNote, config.businessName, showNotification]
  );

  const handleLanguageChange = (nextLang: ReviewLanguage) => {
    if (nextLang === language) return;
    setLanguage(nextLang);
    triggerGeneration(nextLang, length, selectedHighlights, customNote, false);
  };

  const handleLengthChange = (nextLen: ReviewLength) => {
    if (nextLen === length) return;
    setLength(nextLen);
    triggerGeneration(language, nextLen, selectedHighlights, customNote, false);
  };

  const toggleHighlight = (id: ExperienceHighlightId) => {
    const next = selectedHighlights.includes(id)
      ? selectedHighlights.filter((h) => h !== id)
      : [...selectedHighlights, id];
    setSelectedHighlights(next);
    triggerGeneration(language, length, next, customNote, false);
  };

  const handleCopyReview = async () => {
    const trimmed = reviewText.trim();
    if (!trimmed) {
      showNotification(copy.emptyError, "error");
      textareaRef.current?.focus();
      return;
    }
    const ok = await copyTextToClipboard(trimmed);
    if (ok) {
      setJustCopied(true);
      showNotification(copy.copiedToast, "success");
      window.setTimeout(() => setJustCopied(false), 2200);
    } else {
      showNotification("Select the text above and copy manually.", "info");
    }
  };

  const handleSendToGoogle = async () => {
    const trimmed = reviewText.trim();
    if (!trimmed) {
      showNotification(copy.emptyError, "error");
      textareaRef.current?.focus();
      return;
    }

    const reviewUrl = config.googleReviewUrl?.trim() || BUSINESS_CONFIG.googleReviewUrl;

    // 1. Open Google Review page synchronously on user click so mobile Safari/Chrome don't block the tab
    window.open(reviewUrl, "_blank", "noopener,noreferrer");

    // 2. Copy the review text to clipboard for instant 1-tap pasting on Google
    const copied = await copyTextToClipboard(trimmed);
    setShowPostSendBanner(true);

    if (copied) {
      setJustCopied(true);
      showNotification(copy.sentToast, "success");
      window.setTimeout(() => setJustCopied(false), 3000);
    } else {
      showNotification(copy.sentFallbackToast, "info");
    }
  };

  const handleSaveConfig = (next: BusinessConfig) => {
    setConfig(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly
    }
    setLanguage(next.defaultLanguage);
    setLength(next.defaultLength);
    triggerGeneration(
      next.defaultLanguage,
      next.defaultLength,
      selectedHighlights,
      customNote,
      false
    );
  };

  const handleResetConfig = () => {
    setConfig(BUSINESS_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setLanguage(BUSINESS_CONFIG.defaultLanguage);
    setLength(BUSINESS_CONFIG.defaultLength);
    triggerGeneration(
      BUSINESS_CONFIG.defaultLanguage,
      BUSINESS_CONFIG.defaultLength,
      [],
      "",
      false
    );
    setSelectedHighlights([]);
    setCustomNote("");
  };

  const charCount = reviewText.length;
  const wordCount = reviewText.trim()
    ? reviewText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div className="min-h-dvh flex flex-col px-4 py-4 sm:px-6 sm:py-8">
      {/* Subtle Top Utility Row (Owner QR & Settings kept discreet & out of customer's way) */}
      <header className="mx-auto mb-4 flex w-full max-w-[560px] items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#EBE7E0] bg-white/80 px-3 py-1 text-[11px] font-medium text-[#64625E] backdrop-blur-xs">
          <MessageSquareHeart className="h-3.5 w-3.5 text-amber-600" />
          <span className="truncate">Google Review Draft Helper</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsQrModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EBE7E0] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3F3F46] shadow-2xs transition hover:border-[#D6D0C6] hover:bg-white hover:text-[#18181B]"
            title="Download Table QR Code"
          >
            <QrCode className="h-3.5 w-3.5 text-[#1A73E8]" />
            <span>QR Code</span>
          </button>
          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EBE7E0] bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3F3F46] shadow-2xs transition hover:border-[#D6D0C6] hover:bg-white hover:text-[#18181B]"
            title="Customize Restaurant Details"
          >
            <Sliders className="h-3.5 w-3.5 text-amber-700" />
            <span className="hidden sm:inline">Customize</span>
          </button>
        </div>
      </header>

      {/* Main Centered Premium Review Card */}
      <main className="mx-auto flex w-full max-w-[560px] flex-1 flex-col justify-center">
        <section
          aria-label="Google Review Generator Card"
          className="card-elevated overflow-hidden rounded-[28px] border border-[#EBE7E0] bg-white"
        >
          {/* Top Accent Ribbon */}
          <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-blue-500 to-emerald-500" />

          <div className="p-5 sm:p-8">
            {/* Business Identity Header */}
            <div className="flex flex-col items-center text-center">
              <BusinessLogo
                logoUrl={config.logoUrl}
                businessName={config.businessName}
                size="lg"
              />

              <h1 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-[26px]">
                {config.businessName}
              </h1>

              {config.tagline && (
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-amber-700/90">
                  {config.tagline}
                </p>
              )}

              {/* Subtle 5-Star Hospitality Motif */}
              <div
                className="mt-2.5 flex items-center gap-1"
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#52525B]">
                {config.welcomeMessage[language] || config.welcomeMessage.en}
              </p>

              {/* Transparent Template Helper Pill */}
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] px-3 py-1 text-[11px] font-medium text-[#64625E] ring-1 ring-[#EBE7E0]">
                <Sparkles className="h-3 w-3 text-amber-600" />
                <span>{copy.helperPill}</span>
              </div>
            </div>

            <div className="my-5 h-px bg-[#F0ECE5]" />

            {/* Controls: Language + Length */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Language Segmented Control */}
              <div
                role="tablist"
                aria-label="Review language"
                className="inline-grid grid-cols-3 rounded-xl bg-[#F5F3EF] p-1 ring-1 ring-[#EBE7E0]/80"
              >
                {(
                  [
                    { id: "en", label: "English" },
                    { id: "hi", label: "हिन्दी" },
                    { id: "hinglish", label: "Hinglish" },
                  ] as const
                ).map((item) => {
                  const active = language === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleLanguageChange(item.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-white text-[#18181B] shadow-xs ring-1 ring-black/5"
                          : "text-[#64625E] hover:text-[#18181B]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Length Segmented Control */}
              <div className="flex items-center justify-between gap-2 sm:justify-end">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                  {copy.lengthLabel}
                </span>
                <div
                  role="radiogroup"
                  aria-label="Review length"
                  className="inline-flex rounded-xl bg-[#F5F3EF] p-1 ring-1 ring-[#EBE7E0]/80"
                >
                  {(["short", "medium", "detailed"] as ReviewLength[]).map((len) => {
                    const active = length === len;
                    return (
                      <button
                        key={len}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => handleLengthChange(len)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          active
                            ? "bg-white text-[#18181B] shadow-xs ring-1 ring-black/5"
                            : "text-[#64625E] hover:text-[#18181B]"
                        }`}
                      >
                        {copy.lengths[len]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Optional Dining Highlights Chips */}
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold text-[#52525B]">
                {copy.highlightsLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {EXPERIENCE_HIGHLIGHTS.map((item) => {
                  const isSelected = selectedHighlights.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleHighlight(item.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition active:scale-[0.98] ${
                        isSelected
                          ? "bg-amber-50 text-amber-900 ring-1 ring-amber-400/80 shadow-2xs"
                          : "bg-[#FAF9F6] text-[#52525B] ring-1 ring-[#EBE7E0] hover:bg-[#F3EFE9] hover:text-[#18181B]"
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3 text-amber-600" />}
                      <span>{item.labels[language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Personal Experience Input + Generate Review Button */}
            <div className="mt-4">
              <label
                htmlFor="customer-experience-note"
                className="mb-1.5 block text-xs font-semibold text-[#52525B]"
              >
                {copy.customNoteLabel}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="customer-experience-note"
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      triggerGeneration(
                        language,
                        length,
                        selectedHighlights,
                        customNote,
                        true
                      );
                    }
                  }}
                  maxLength={140}
                  placeholder={copy.customNotePlaceholder}
                  className="w-full rounded-xl border border-[#E5E0D8] bg-[#FAF9F6]/70 px-3.5 py-2.5 text-[15px] text-[#18181B] placeholder:text-[#9CA3AF] outline-none transition focus:border-[#1A73E8] focus:bg-white focus:ring-3 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={() =>
                    triggerGeneration(
                      language,
                      length,
                      selectedHighlights,
                      customNote,
                      true
                    )
                  }
                  disabled={isGenerating}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#18181B] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-65"
                >
                  <Sparkles
                    className={`h-4 w-4 text-amber-300 ${
                      isGenerating ? "animate-spin" : ""
                    }`}
                  />
                  <span>{copy.generateBtn}</span>
                </button>
              </div>
            </div>

            {/* Editable Review Draft Box */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="review-draft-textarea"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#52525B]"
                >
                  <span>{copy.draftLabel}</span>
                  <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold normal-case tracking-normal text-[#1A73E8]">
                    {copy.editableBadge}
                  </span>
                </label>
                <span className="rounded-full bg-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-semibold text-[#64625E] ring-1 ring-[#EBE7E0]">
                  #{variationNumber.toLocaleString()} / {TOTAL_REVIEW_VARIATIONS.toLocaleString()}
                </span>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#E2DDD4] bg-[#FCFBFA] transition-all focus-within:border-[#1A73E8] focus-within:bg-white focus-within:ring-3 focus-within:ring-blue-100/80">
                {isGenerating ? (
                  <div className="space-y-2.5 p-4" aria-live="polite" aria-busy="true">
                    <div className="h-4 w-11/12 rounded-md animate-shimmer" />
                    <div className="h-4 w-full rounded-md animate-shimmer" />
                    <div className="h-4 w-4/5 rounded-md animate-shimmer" />
                    <div className="h-4 w-2/3 rounded-md animate-shimmer" />
                  </div>
                ) : (
                  <textarea
                    ref={textareaRef}
                    id="review-draft-textarea"
                    rows={4}
                    value={reviewText}
                    onChange={(e) => {
                      setReviewText(e.target.value);
                      setJustCopied(false);
                    }}
                    placeholder="Tap 'Generate Review' or write your own honest dining experience here..."
                    className="block w-full resize-none bg-transparent px-4 pt-3.5 pb-2 text-[16px] leading-relaxed text-[#18181B] placeholder:text-[#A1A1AA] outline-none"
                  />
                )}

                {/* Subtle Counter & Clear Footer inside Draft Box */}
                <div className="flex items-center justify-between border-t border-[#F0ECE5] bg-[#FAF9F6]/70 px-4 py-2 text-[11px] font-medium text-[#71717A]">
                  <span>
                    {charCount} {copy.charsUnit} • {wordCount} {copy.wordsUnit}
                  </span>
                  {reviewText.length > 0 && !isGenerating && (
                    <button
                      type="button"
                      onClick={() => {
                        setReviewText("");
                        setShowPostSendBanner(false);
                        textareaRef.current?.focus();
                      }}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[#71717A] transition hover:bg-zinc-200/60 hover:text-red-600"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>{copy.clearBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Secondary Action Row: Regenerate + Copy */}
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  triggerGeneration(
                    language,
                    length,
                    selectedHighlights,
                    customNote,
                    false
                  )
                }
                disabled={isGenerating}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E0D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#18181B] transition hover:border-[#D6D0C6] hover:bg-[#FAF9F6] active:scale-[0.98] disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-4 w-4 text-[#52525B] ${
                    isGenerating ? "animate-spin" : ""
                  }`}
                />
                <span>{copy.regenerateBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyReview}
                disabled={isGenerating}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] disabled:opacity-60 ${
                  justCopied
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : "border-[#E5E0D8] bg-white text-[#18181B] hover:border-[#D6D0C6] hover:bg-[#FAF9F6]"
                }`}
              >
                {justCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>{copy.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#52525B]" />
                    <span>{copy.copyBtn}</span>
                  </>
                )}
              </button>
            </div>

            {/* Primary 1-Click Send CTA -> Copies & Opens Official Google Review Page */}
            <div className="mt-3">
              <button
                type="button"
                onClick={handleSendToGoogle}
                disabled={isGenerating}
                className="cta-glow flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#1A73E8] px-5 py-3.5 text-[15px] font-bold text-white hover:bg-[#1557B0] disabled:opacity-60"
              >
                {/* Clean Google 'G' badge */}
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-2xs">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </span>
                <span>{copy.sendBtn}</span>
                <ExternalLink className="h-4 w-4 opacity-90" />
              </button>

              <p className="mt-2 text-center text-[11.5px] leading-snug text-[#64625E]">
                {copy.sendHint}
              </p>
            </div>

            {/* Post-Click Reassurance & Clipboard Fallback Banner */}
            {showPostSendBanner && (
              <div
                role="status"
                className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/85 p-4 animate-fade-slide"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-emerald-950">
                      {copy.sentBannerTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-900/90">
                      {copy.sentBannerBody}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={config.googleReviewUrl || BUSINESS_CONFIG.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
                      >
                        <span>{copy.reopenGoogle}</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyReview}
                        className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-50"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copy.copyAgain}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Honest Transparency Footer */}
      <footer className="mx-auto mt-5 w-full max-w-[560px] text-center">
        <p className="text-[11px] leading-relaxed text-[#71717A]">
          Free AI-style template helper built for genuine dining feedback. Reviews are never submitted automatically—you edit and publish directly on Google.
        </p>
        <div className="mt-2 flex items-center justify-center gap-3 text-[11px] font-semibold text-[#52525B]">
          <button
            type="button"
            onClick={() => setIsQrModalOpen(true)}
            className="underline decoration-[#D4D0C8] underline-offset-4 transition hover:text-[#1A73E8]"
          >
            Print Table QR
          </button>
          <span className="text-[#D4D0C8]">•</span>
          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            className="underline decoration-[#D4D0C8] underline-offset-4 transition hover:text-[#1A73E8]"
          >
            Owner Setup & Free Deploy
          </button>
        </div>
      </footer>

      {/* Modals & Toast */}
      <QrCodeModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        businessName={config.businessName}
        tagline={config.tagline}
        onNotify={showNotification}
      />

      <OwnerSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        onSaveConfig={handleSaveConfig}
        onResetConfig={handleResetConfig}
        onNotify={showNotification}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
