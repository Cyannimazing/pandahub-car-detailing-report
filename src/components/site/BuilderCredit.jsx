export default function BuilderCredit({ onDark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[11.5px] ${
        onDark ? "text-white/70" : "text-panda-muted"
      }`}
    >
      <span>Built by</span>
      <a
        href="https://cyril.ai"
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center gap-1.5 font-medium transition hover:underline ${
          onDark ? "text-white" : "text-panda-ink"
        }`}
      >
        <img
          src={`/brand/cyril-ai-icon-${onDark ? "dark" : "light"}.webp`}
          width="20"
          height="20"
          alt=""
          className="h-5 w-5 rounded object-contain"
        />
        <span>Cyril AI</span>
      </a>
    </div>
  );
}
