import { usePrefs, type Lang } from "@axolotl/kit";

export const GITHUB = "https://github.com/3x-haust/Mimikyu";
export const INSTALL = "curl -fsSL https://raw.githubusercontent.com/3x-haust/Mimikyu/main/install.sh | bash";

export function useLang(): Lang {
  return usePrefs((s) => s.lang);
}

export function useL() {
  const lang = useLang();
  return <T,>(ko: T, en: T) => (lang === "ko" ? ko : en);
}

export function Symbol({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="9" y="9" width="17" height="17" rx="4.5" fill="none" stroke="var(--miss)" strokeWidth="2" />
      <rect x="5" y="5" width="17" height="17" rx="4.5" fill="currentColor" />
      <path d="M16 1.5v4M16 26.5v4M1.5 16h4M26.5 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <Symbol className="wm-symbol" />
      <span className="wm-text">Mimikyu</span>
    </span>
  );
}
