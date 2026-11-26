import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { X, Download, Copy, Check, QrCode, Printer, Link2 } from "lucide-react";
import { copyTextToClipboard } from "../utils/clipboard";

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  businessName: string;
  tagline: string;
  onNotify: (text: string, variant?: "success" | "error" | "info") => void;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({
  isOpen,
  onClose,
  businessName,
  tagline,
  onNotify,
}) => {
  const [targetUrl, setTargetUrl] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.href : "https://your-restaurant-review-page.netlify.app"
  );
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const safeUrl = targetUrl.trim() || "https://example.com";

    QRCode.toDataURL(safeUrl, {
      width: 640,
      margin: 2,
      color: {
        dark: "#18181B",
        light: "#FFFFFF",
      },
      errorCorrectionLevel: "H",
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl("");
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, targetUrl]);

  if (!isOpen) return null;

  const handleCopyUrl = async () => {
    const ok = await copyTextToClipboard(targetUrl.trim());
    if (ok) {
      setCopiedLink(true);
      onNotify("Website link copied to clipboard!", "success");
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleDownloadQrOnly = async () => {
    try {
      const highRes = await QRCode.toDataURL(targetUrl.trim() || window.location.href, {
        width: 1024,
        margin: 3,
        color: { dark: "#18181B", light: "#FFFFFF" },
        errorCorrectionLevel: "H",
      });
      const link = document.createElement("a");
      link.download = `${businessName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "restaurant"}-review-qr.png`;
      link.href = highRes;
      link.click();
      onNotify("High-resolution QR PNG downloaded!", "success");
    } catch {
      onNotify("Could not generate QR code. Please check the URL.", "error");
    }
  };

  const handleDownloadTableCard = async () => {
    setIsGeneratingCard(true);
    try {
      const qrHighRes = await QRCode.toDataURL(targetUrl.trim() || window.location.href, {
        width: 720,
        margin: 2,
        color: { dark: "#18181B", light: "#FFFFFF" },
        errorCorrectionLevel: "H",
      });

      const canvas = document.createElement("canvas");
      const width = 1200;
      const height = 1600;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      // Warm clean alabaster background
      ctx.fillStyle = "#FAF9F6";
      ctx.fillRect(0, 0, width, height);

      // Inner white elevated card
      const pad = 70;
      const cardX = pad;
      const cardY = pad;
      const cardW = width - pad * 2;
      const cardH = height - pad * 2;
      const r = 48;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, r);
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(24,24,27,0.08)";
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 16;
      ctx.fill();
      ctx.restore();

      // Subtle card border
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, r);
      ctx.strokeStyle = "#E6E0D6";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Top accent strip inside card
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, 20, [r, r, 0, 0]);
      ctx.fillStyle = "#1A73E8";
      ctx.fill();
      ctx.restore();

      // Business Name
      ctx.fillStyle = "#18181B";
      ctx.textAlign = "center";
      ctx.font = "800 58px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(businessName.slice(0, 28), width / 2, 225);

      // Tagline
      if (tagline) {
        ctx.fillStyle = "#64625E";
        ctx.font = "500 30px 'Plus Jakarta Sans', system-ui, sans-serif";
        ctx.fillText(tagline.slice(0, 44), width / 2, 278);
      }

      // Five gold stars
      const drawStar = (cx: number, cy: number, outerR: number, innerR: number) => {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? outerR : innerR;
          const angle = (Math.PI / 5) * i - Math.PI / 2;
          const x = cx + Math.cos(angle) * rad;
          const y = cy + Math.sin(angle) * rad;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = "#F59E0B";
        ctx.fill();
      };
      for (let i = -2; i <= 2; i++) {
        drawStar(width / 2 + i * 74, 365, 28, 12);
      }

      // Main headline
      ctx.fillStyle = "#18181B";
      ctx.font = "700 48px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText("Loved Your Meal?", width / 2, 470);

      ctx.fillStyle = "#52525B";
      ctx.font = "500 32px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText("Scan to share a quick Google Review", width / 2, 526);

      // QR Frame
      const qrSize = 620;
      const qrBoxSize = qrSize + 56;
      const qrBoxX = (width - qrBoxSize) / 2;
      const qrBoxY = 585;

      ctx.beginPath();
      ctx.roundRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 36);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#E6E0D6";
      ctx.lineWidth = 4;
      ctx.stroke();

      // Load and draw QR image
      await new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, qrBoxX + 28, qrBoxY + 28, qrSize, qrSize);
          resolve();
        };
        img.onerror = reject;
        img.src = qrHighRes;
      });

      // Step badges at bottom
      ctx.fillStyle = "#1A73E8";
      ctx.font = "700 30px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText("1. Scan QR   •   2. Tap Send   •   3. Paste & Post", width / 2, 1345);

      ctx.fillStyle = "#71717A";
      ctx.font = "500 26px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText("Thank you for supporting our restaurant!", width / 2, 1415);

      const cardUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${businessName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "restaurant"}-table-tent-qr.png`;
      link.href = cardUrl;
      link.click();
      onNotify("Printable Table Card PNG downloaded!", "success");
    } catch {
      onNotify("Could not build printable table card.", "error");
    } finally {
      setIsGeneratingCard(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div
        className="w-full max-w-md rounded-3xl border border-[#EBE7E0] bg-white p-6 shadow-2xl animate-fade-slide max-h-[92dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1A73E8]">
              <QrCode className="h-5 w-5" />
            </div>
            <div>
              <h2 id="qr-modal-title" className="text-lg font-bold text-[#18181B]">
                Table QR Code
              </h2>
              <p className="text-xs text-[#64625E]">
                Print & place on restaurant tables or billing counter
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR dialog"
            className="rounded-xl p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* QR Code Preview */}
        <div className="mt-5 flex flex-col items-center rounded-2xl border border-[#EBE7E0] bg-[#FAF9F6] p-5">
          <div className="rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-[#EBE7E0]">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Scannable QR code for review generator page"
                className="h-52 w-52 sm:h-56 sm:w-56"
              />
            ) : (
              <div className="h-52 w-52 animate-shimmer rounded-xl" />
            )}
          </div>
          <p className="mt-3 text-center text-sm font-semibold text-[#18181B]">
            {businessName}
          </p>
          <p className="mt-0.5 text-center text-xs text-[#64625E]">
            Guests scan this QR to draft & post a Google Review in seconds
          </p>
        </div>

        {/* Editable URL Input */}
        <div className="mt-4">
          <label
            htmlFor="qr-website-url"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#52525B]"
          >
            <Link2 className="h-3.5 w-3.5" />
            Website URL encoded in QR
          </label>
          <div className="flex gap-2">
            <input
              id="qr-website-url"
              type="url"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://your-site.netlify.app"
              className="w-full rounded-xl border border-[#E5E0D8] bg-white px-3 py-2 text-sm text-[#18181B] outline-none transition focus:border-[#1A73E8] focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5E0D8] bg-white px-3 py-2 text-xs font-semibold text-[#18181B] transition hover:bg-[#FAF9F6]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-[#71717A]">
            Tip: After deploying free on Netlify, Vercel, or GitHub Pages, paste your live URL above before downloading.
          </p>
        </div>

        {/* Download Buttons */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleDownloadQrOnly}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E0D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#18181B] transition hover:bg-[#FAF9F6] active:scale-[0.99]"
          >
            <Download className="h-4 w-4 text-zinc-600" />
            Download QR PNG
          </button>
          <button
            type="button"
            onClick={handleDownloadTableCard}
            disabled={isGeneratingCard}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A73E8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1557B0] disabled:opacity-60 active:scale-[0.99]"
          >
            <Printer className="h-4 w-4" />
            {isGeneratingCard ? "Building Card..." : "Printable Table Card"}
          </button>
        </div>
      </div>
    </div>
  );
};
