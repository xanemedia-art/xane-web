import {
  siBookingdotcom,
  siCloudflare,
  siDji,
  siFacebook,
  siGoogle,
  siGoogleads,
  siGoogleanalytics,
  siGooglemaps,
  siGooglesearchconsole,
  siGooglesheets,
  siGoogletagmanager,
  siInstagram,
  siMeta,
  siNextdotjs,
  siPostgresql,
  siRazorpay,
  siSony,
  siSupabase,
  siVercel,
  siWhatsapp,
  siZomato,
  type SimpleIcon,
} from "simple-icons";
import { Braces, FileSpreadsheet } from "lucide-react";

export type BrandKey =
  | "google"
  | "google-maps"
  | "google-business-profile"
  | "google-analytics"
  | "google-ads"
  | "google-tag-manager"
  | "google-sheets"
  | "google-search-console"
  | "google-merchant-center"
  | "whatsapp"
  | "meta"
  | "instagram"
  | "facebook"
  | "nextjs"
  | "vercel"
  | "supabase"
  | "postgresql"
  | "cloudflare"
  | "schema"
  | "razorpay"
  | "cashfree"
  | "excel"
  | "sony"
  | "dji"
  | "booking"
  | "zomato";

type IconSpec = { icon: SimpleIcon; color?: string };

// Official monochrome marks override to crisp light ink on dark surfaces when brand hex is pure black.
const ICON_MAP: Partial<Record<BrandKey, IconSpec>> = {
  google: { icon: siGoogle, color: "#4285F4" },
  "google-maps": { icon: siGooglemaps, color: "#34A853" },
  "google-business-profile": { icon: siGooglemaps, color: "#4285F4" },
  "google-analytics": { icon: siGoogleanalytics, color: "#E37400" },
  "google-ads": { icon: siGoogleads, color: "#4285F4" },
  "google-tag-manager": { icon: siGoogletagmanager, color: "#4285F4" },
  "google-sheets": { icon: siGooglesheets, color: "#34A853" },
  "google-search-console": { icon: siGooglesearchconsole, color: "#458CF5" },
  "google-merchant-center": { icon: siGoogle, color: "#4285F4" },
  whatsapp: { icon: siWhatsapp, color: "#25D366" },
  meta: { icon: siMeta, color: "#0081FB" },
  instagram: { icon: siInstagram, color: "#E4405F" },
  facebook: { icon: siFacebook, color: "#1877F2" },
  nextjs: { icon: siNextdotjs },
  vercel: { icon: siVercel },
  supabase: { icon: siSupabase, color: "#3FCF8E" },
  postgresql: { icon: siPostgresql, color: "#4169E1" },
  cloudflare: { icon: siCloudflare, color: "#F38020" },
  razorpay: { icon: siRazorpay, color: "#3395FF" },
  sony: { icon: siSony },
  dji: { icon: siDji },
  booking: { icon: siBookingdotcom, color: "#006CE4" },
  zomato: { icon: siZomato, color: "#E23744" },
};

/** Maps free-text tool labels from copy files to their official brand logo key. */
export function resolveBrandKey(label: string): BrandKey | null {
  const s = label.toLowerCase();
  if (s.includes("whatsapp")) return "whatsapp";
  if (s.includes("google search console")) return "google-search-console";
  if (s.includes("google business profile")) return "google-business-profile";
  if (s.includes("google analytics")) return "google-analytics";
  if (s.includes("google tag manager")) return "google-tag-manager";
  if (s.includes("google sheets")) return "google-sheets";
  if (s.includes("google merchant")) return "google-merchant-center";
  if (s.includes("google ads")) return "google-ads";
  if (s.includes("google maps")) return "google-maps";
  if (s.includes("google")) return "google";
  if (s.includes("instagram")) return "instagram";
  if (s.includes("facebook")) return "facebook";
  if (s.includes("meta")) return "meta";
  if (s.includes("next.js")) return "nextjs";
  if (s.includes("vercel")) return "vercel";
  if (s.includes("supabase")) return "supabase";
  if (s.includes("postgresql") || s.includes("postgres")) return "postgresql";
  if (s.includes("cloudflare")) return "cloudflare";
  if (s.includes("schema.org")) return "schema";
  if (s.includes("razorpay")) return "razorpay";
  if (s.includes("cashfree")) return "cashfree";
  if (s.includes("excel")) return "excel";
  if (s.includes("sony")) return "sony";
  if (s.includes("dji")) return "dji";
  if (s.includes("booking")) return "booking";
  if (s.includes("zomato")) return "zomato";
  return null;
}

/** Renders an authentic official SVG brand icon via simple-icons (or clean glyph fallback). */
export function BrandIcon({
  brand,
  size = 16,
  monochrome = false,
  className = "",
}: {
  brand: BrandKey;
  size?: number;
  monochrome?: boolean;
  className?: string;
}) {
  if (brand === "excel") {
    return (
      <FileSpreadsheet
        size={size}
        aria-hidden="true"
        className={`shrink-0 ${monochrome ? "" : "text-[#21A366]"} ${className}`}
      />
    );
  }
  if (brand === "schema") {
    return (
      <Braces
        size={size}
        aria-hidden="true"
        className={`shrink-0 ${monochrome ? "" : "text-[#ff6b6b]"} ${className}`}
      />
    );
  }
  if (brand === "cashfree") {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size, fontSize: Math.max(8, Math.round(size * 0.56)) }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] font-mono font-bold leading-none ${
          monochrome ? "border border-current text-current" : "bg-[#6C3EF0] text-white"
        } ${className}`}
      >
        CF
      </span>
    );
  }

  const entry = ICON_MAP[brand];
  if (!entry) return null;

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={{ fill: monochrome ? "currentColor" : entry.color ?? "currentColor" }}
    >
      <path d={entry.icon.path} />
    </svg>
  );
}

/** Displays a tool/platform pill with its official company logo automatically resolved. */
export function ToolBadge({ label, tone = "media" }: { label: string; tone?: "media" | "exp" }) {
  const key = resolveBrandKey(label);
  const dark = tone === "media";
  return (
    <li
      className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
        dark
          ? "border border-line-strong bg-white/[0.04] text-paper/90 hover:border-paper/30 hover:bg-white/[0.07]"
          : "border border-pine/15 bg-linen text-pine hover:border-copper/40"
      }`}
    >
      {key && <BrandIcon brand={key} size={15} />}
      <span>{label}</span>
    </li>
  );
}
