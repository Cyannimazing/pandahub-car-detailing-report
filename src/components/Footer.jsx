import { site } from "@/content/site.mjs";

export default function Footer() {
  return (
    <>
      <footer className="border-t border-panda-line bg-panda-footer pb-24 pt-14 md:pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          {/* Top Brand & Official Trust Badges Row */}
          <div className="flex flex-col justify-between gap-6 border-b border-panda-line pb-9 md:flex-row md:items-end">
            <div className="max-w-md">
              <a
                href="https://www.pandahub.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img
                  src="/assets/pandahub-logo.svg"
                  alt="Panda Hub"
                  className="h-[32px] w-auto"
                />
              </a>
              <p className="mt-3 text-[13px] leading-[1.55] text-panda-ink2">
                Panda Hub brings professional car detailing right to your home.
                <br />
                Confidently book the best car detailers in your area today!
              </p>
            </div>

            <div className="flex flex-wrap items-end gap-[18px]">
              <a
                href="https://www.bbb.org/ca/on/etobicoke/profile/auto-detailing/panda-hub-0107-1395635"
                target="_blank"
                rel="noopener noreferrer"
                title="BBB Accredited Business"
                className="transition opacity-95 hover:opacity-100"
              >
                <img
                  src="/assets/bbb-accredited.svg"
                  alt="BBB Accredited Business"
                  className="h-[36px] w-[96px] object-contain"
                />
              </a>
              <a
                href="https://www.deloitte.com/ca/en/about/press-room/technology-fast-50-winners.html"
                target="_blank"
                rel="noopener noreferrer"
                title="Deloitte Technology Fast 50"
                className="transition opacity-95 hover:opacity-100"
              >
                <img
                  src="/assets/deloitte-fast50.png"
                  alt="Deloitte Technology Fast 50"
                  className="h-[45px] w-[138px] object-contain"
                />
              </a>
            </div>
          </div>

          {/* 5 Exact Live pandahub.com Link Columns */}
          <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 lg:grid-cols-5">
            {site.footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[16px] font-medium leading-[1.35] text-[#111317]">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((lk) => {
                    const isAnchor = lk.href.startsWith("#");
                    return (
                      <li key={lk.label}>
                        <a
                          href={lk.href}
                          target={isAnchor ? undefined : "_blank"}
                          rel={isAnchor ? undefined : "noopener noreferrer"}
                          className="text-[13px] leading-[1.45] text-[#5C626E] transition hover:text-panda-blueInk"
                        >
                          {lk.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Copyright & Official 6 Social Buttons */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-panda-line pt-7 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-panda-ink2">
              <span className="font-medium text-panda-ink">© 2026 Panda Hub. All rights reserved.</span>
              <span>•</span>
              <a
                href="https://www.pandahub.com/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-panda-blueInk"
              >
                Privacy
              </a>
              <span>•</span>
              <a
                href="https://www.pandahub.com/terms-of-service"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-panda-blueInk"
              >
                Terms
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              {site.socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Panda Hub on ${soc.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-panda-line bg-white shadow-sm transition hover:border-panda-blue hover:bg-panda-blue50"
                >
                  <img src={soc.icon} alt={soc.name} className="h-3.5 w-3.5 object-contain" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-panda-line bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(17,19,23,0.08)] backdrop-blur md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-medium text-panda-ink">Mobile Driveway Detailing</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-panda-muted">
              Panda X · Revive · Black
            </p>
          </div>
          <a
            href="https://www.pandahub.com/book"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-[10px] bg-panda-blue px-4 py-2 text-[13px] font-medium text-white shadow-sm"
          >
            Book online
          </a>
        </div>
      </div>
    </>
  );
}
