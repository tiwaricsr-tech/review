import React, { useState, useEffect } from "react";
import { UtensilsCrossed } from "lucide-react";

interface BusinessLogoProps {
  logoUrl?: string;
  businessName: string;
  size?: "sm" | "md" | "lg";
}

export const BusinessLogo: React.FC<BusinessLogoProps> = ({
  logoUrl,
  businessName,
  size = "lg",
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [logoUrl]);

  const sizeClasses = {
    sm: "h-9 w-9 rounded-xl",
    md: "h-12 w-12 rounded-2xl",
    lg: "h-16 w-16 rounded-2xl",
  }[size];

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-7 w-7",
  }[size];

  if (logoUrl && !imgError) {
    return (
      <div
        className={`${sizeClasses} relative overflow-hidden bg-white border border-[#EBE7E0] shadow-sm flex items-center justify-center shrink-0`}
      >
        <img
          src={logoUrl}
          alt={`${businessName} logo`}
          className="h-full w-full object-cover"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses} relative flex items-center justify-center shrink-0 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/90 border border-amber-200/70 shadow-sm`}
      aria-label={`${businessName} emblem`}
    >
      <UtensilsCrossed className={`${iconSizes} text-amber-700`} strokeWidth={2} />
      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#EBE7E0]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
          <path
            d="M12 2.5l2.8 5.7 6.3.9-4.55 4.4 1.08 6.25L12 16.8l-5.63 2.95 1.08-6.25-4.55-4.4 6.3-.9L12 2.5z"
            fill="#F59E0B"
          />
        </svg>
      </span>
    </div>
  );
};
