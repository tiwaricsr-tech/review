import React, { useState, useRef } from "react";
import {
  X,
  Sliders,
  Rocket,
  Copy,
  Check,
  RotateCcw,
  Upload,
  ExternalLink,
  Save,
} from "lucide-react";
import type {
  BusinessConfig,
  ReviewLanguage,
  ReviewLength,
} from "../config/businessConfig";
import { copyTextToClipboard } from "../utils/clipboard";
import { BusinessLogo } from "./BusinessLogo";

interface OwnerSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BusinessConfig;
  onSaveConfig: (next: BusinessConfig) => void;
  onResetConfig: () => void;
  onNotify: (text: string, variant?: "success" | "error" | "info") => void;
}

export const OwnerSettingsModal: React.FC<OwnerSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onResetConfig,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<"customize" | "deploy">("customize");
  const [draft, setDraft] = useState<BusinessConfig>(config);
  const [copiedCode, setCopiedCode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isOpen) {
      setDraft(config);
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      onNotify("Please choose an image smaller than 1.5 MB.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraft((prev) => ({ ...prev, logoUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.businessName.trim()) {
      onNotify("Business name cannot be empty.", "error");
      return;
    }
    if (!draft.googleReviewUrl.trim()) {
      onNotify("Please enter your official Google Review URL.", "error");
      return;
    }
    onSaveConfig({
      ...draft,
      businessName: draft.businessName.trim(),
      tagline: draft.tagline.trim(),
      googleReviewUrl: draft.googleReviewUrl.trim(),
    });
    onNotify("Restaurant settings saved!", "success");
    onClose();
  };

  const generateConfigCode = () => {
    const safeLogo = draft.logoUrl.startsWith("data:")
      ? "/logo.png"
      : draft.logoUrl;
    return `export const GOOGLE_REVIEW_URL = ${JSON.stringify(draft.googleReviewUrl.trim())};

export const BUSINESS_CONFIG = {
  businessName: ${JSON.stringify(draft.businessName.trim())},
  tagline: ${JSON.stringify(draft.tagline.trim())},
  logoUrl: ${JSON.stringify(safeLogo)},
  googleReviewUrl: GOOGLE_REVIEW_URL,
  defaultLanguage: ${JSON.stringify(draft.defaultLanguage)},
  defaultLength: ${JSON.stringify(draft.defaultLength)},
  welcomeMessage: {
    en: ${JSON.stringify(draft.welcomeMessage.en)},
    hi: ${JSON.stringify(draft.welcomeMessage.hi)},
    hinglish: ${JSON.stringify(draft.welcomeMessage.hinglish)},
  },
};`;
  };

  const handleCopyConfigJs = async () => {
    const ok = await copyTextToClipboard(generateConfigCode());
    if (ok) {
      setCopiedCode(true);
      onNotify("Copied src/config/businessConfig.js code!", "success");
      setTimeout(() => setCopiedCode(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-settings-title"
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#EBE7E0] bg-white shadow-2xl animate-fade-slide"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EBE7E0] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Sliders className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 id="owner-settings-title" className="text-base font-bold text-[#18181B]">
                Owner Customization & Free Deploy
              </h2>
              <p className="text-xs text-[#64625E]">
                No backend or paid API — edit here or in <code className="rounded bg-zinc-100 px-1 py-0.5 text-[11px]">src/config/businessConfig.js</code>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="rounded-xl p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-[#EBE7E0] bg-[#FAF9F6] px-6 py-2">
          <button
            type="button"
            onClick={() => setActiveTab("customize")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === "customize"
                ? "bg-white text-[#18181B] shadow-xs ring-1 ring-[#E5E0D8]"
                : "text-[#64625E] hover:text-[#18181B]"
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            Business Setup
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("deploy")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === "deploy"
                ? "bg-white text-[#18181B] shadow-xs ring-1 ring-[#E5E0D8]"
                : "text-[#64625E] hover:text-[#18181B]"
            }`}
          >
            <Rocket className="h-3.5 w-3.5" />
            Run Locally & Deploy Free
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5">
          {activeTab === "customize" ? (
            <form id="owner-config-form" onSubmit={handleSave} className="space-y-4">
              {/* Live Brand Header Preview */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#EBE7E0] bg-[#FAF9F6] p-3.5">
                <BusinessLogo
                  logoUrl={draft.logoUrl}
                  businessName={draft.businessName || "Restaurant"}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#18181B]">
                    {draft.businessName || "Your Restaurant Name"}
                  </p>
                  <p className="truncate text-xs text-[#64625E]">
                    {draft.tagline || "Fresh Flavors • Warm Hospitality"}
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5E0D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181B] transition hover:bg-zinc-50"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload Logo
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#52525B]">
                    Restaurant / Business Name
                  </label>
                  <input
                    type="text"
                    value={draft.businessName}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, businessName: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#E5E0D8] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                    placeholder="e.g., Royal Spice Kitchen"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#52525B]">
                    Tagline / Cuisine Subtitle
                  </label>
                  <input
                    type="text"
                    value={draft.tagline}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, tagline: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#E5E0D8] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                    placeholder="e.g., Authentic Dining & Family Cafe"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#52525B]">
                    Official Google Review URL
                  </label>
                  <a
                    href={draft.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A73E8] hover:underline"
                  >
                    Test link <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <input
                  type="url"
                  value={draft.googleReviewUrl}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, googleReviewUrl: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E5E0D8] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                  placeholder="https://g.page/r/.../review"
                  required
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#52525B]">
                    Logo Image URL (Optional)
                  </label>
                  {draft.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, logoUrl: "" }))}
                      className="text-[11px] font-medium text-red-600 hover:underline"
                    >
                      Remove logo
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={draft.logoUrl.startsWith("data:") ? "(Uploaded image file)" : draft.logoUrl}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, logoUrl: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E5E0D8] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                  placeholder="Leave empty for default restaurant icon or paste image URL"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#52525B]">
                    Default Language
                  </label>
                  <select
                    value={draft.defaultLanguage}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        defaultLanguage: e.target.value as ReviewLanguage,
                      }))
                    }
                    className="w-full rounded-xl border border-[#E5E0D8] bg-white px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="hinglish">Hinglish</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#52525B]">
                    Default Review Length
                  </label>
                  <select
                    value={draft.defaultLength}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        defaultLength: e.target.value as ReviewLength,
                      }))
                    }
                    className="w-full rounded-xl border border-[#E5E0D8] bg-white px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="short">Short (Quick 1–2 sentences)</option>
                    <option value="medium">Medium (Balanced 3 sentences)</option>
                    <option value="detailed">Detailed (Rich 4–5 sentences)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52525B]">
                  Welcome Message (English)
                </label>
                <textarea
                  rows={2}
                  value={draft.welcomeMessage.en}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      welcomeMessage: { ...prev.welcomeMessage, en: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E5E0D8] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52525B]">
                  Welcome Message (हिन्दी)
                </label>
                <textarea
                  rows={2}
                  value={draft.welcomeMessage.hi}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      welcomeMessage: { ...prev.welcomeMessage, hi: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-[#E5E0D8] px-3 py-2 text-sm outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Export to config file helper */}
              <div className="flex items-center justify-between rounded-2xl border border-dashed border-[#DFD9CE] bg-[#FAF9F6] px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#18181B]">
                    Want permanent changes for all customers?
                  </p>
                  <p className="text-[11px] text-[#64625E]">
                    Copy and paste into <code className="font-mono">src/config/businessConfig.js</code> before deploying.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyConfigJs}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5E0D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181B] transition hover:bg-zinc-50"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Config JS
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4 text-sm text-[#3F3F46]">
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  100% Free Frontend Architecture
                </p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                  Zero backend servers, zero databases, and zero AI API keys. Everything runs right in your customer’s browser from static HTML, CSS, and JavaScript.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                  1. Project Folder Structure
                </h3>
                <pre className="overflow-x-auto rounded-2xl bg-zinc-900 p-3.5 text-xs leading-relaxed text-zinc-100">
{`├── index.html                    # Fonts & page title
├── src/
│   ├── config/
│   │   └── businessConfig.js     # ★ Edit name, logo & Google Review URL
│   ├── data/
│   │   └── reviewEngine.ts       # 3,000+ food & dining review variations
│   ├── components/
│   │   ├── BusinessLogo.tsx      # Restaurant logo & emblem
│   │   ├── QrCodeModal.tsx       # Offline QR & Printable Table Card
│   │   ├── OwnerSettingsModal.tsx# Owner live customizer
│   │   └── Toast.tsx             # Notifications
│   ├── utils/clipboard.ts        # Cross-browser clipboard copy
│   └── App.tsx                   # Main review card interface`}
                </pre>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                  2. Run Locally
                </h3>
                <pre className="overflow-x-auto rounded-2xl bg-zinc-900 p-3.5 text-xs leading-relaxed text-zinc-100">
{`npm install
npm run dev       # Preview locally
npm run build     # Creates production dist/ folder`}
                </pre>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                  3. Deploy Free Forever
                </h3>
                <ul className="space-y-2 text-xs leading-relaxed">
                  <li className="rounded-xl border border-[#EBE7E0] bg-[#FAF9F6] p-3">
                    <span className="font-bold text-[#18181B]">Netlify Drop (Fastest):</span>{" "}
                    Run <code className="rounded bg-white px-1 py-0.5">npm run build</code> and drag the generated <code className="rounded bg-white px-1 py-0.5">dist/</code> folder onto{" "}
                    <span className="font-semibold text-[#1A73E8]">app.netlify.com/drop</span>.
                  </li>
                  <li className="rounded-xl border border-[#EBE7E0] bg-[#FAF9F6] p-3">
                    <span className="font-bold text-[#18181B]">Vercel:</span>{" "}
                    Push this folder to GitHub, import the repo on{" "}
                    <span className="font-semibold text-[#1A73E8]">vercel.com</span>, and click Deploy (Vite is auto-detected).
                  </li>
                  <li className="rounded-xl border border-[#EBE7E0] bg-[#FAF9F6] p-3">
                    <span className="font-bold text-[#18181B]">GitHub Pages:</span>{" "}
                    Push to GitHub and deploy the <code className="rounded bg-white px-1 py-0.5">dist/</code> build via GitHub Actions Pages workflow.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {activeTab === "customize" && (
          <div className="flex items-center justify-between border-t border-[#EBE7E0] bg-[#FAF9F6] px-6 py-3.5">
            <button
              type="button"
              onClick={() => {
                onResetConfig();
                onNotify("Restored default businessConfig.js settings.", "info");
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#64625E] transition hover:bg-zinc-200/60 hover:text-[#18181B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#E5E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition hover:bg-zinc-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="owner-config-form"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A73E8] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1557B0]"
              >
                <Save className="h-3.5 w-3.5" />
                Save & Apply
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
