export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer style={{ background: "oklch(0.25 0.04 210)" }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-6 text-white/60 text-xs">
          <span className="hover:text-white/90 transition-colors cursor-pointer">
            Terms
          </span>
          <span className="hover:text-white/90 transition-colors cursor-pointer">
            Privacy
          </span>
          <span className="hover:text-white/90 transition-colors cursor-pointer">
            Contact
          </span>
          <span className="hover:text-white/90 transition-colors cursor-pointer">
            API
          </span>
        </div>
        <div className="text-white/40 text-xs">
          © {year} GlucoPredict. All rights reserved.
        </div>
      </div>
      <div
        className="text-center py-2 border-t text-white/30 text-xs"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        Built with ❤️ using{" "}
        <a
          href={utmLink}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-white/60 transition-colors"
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}
