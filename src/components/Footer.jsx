import { site } from "@/content/site.mjs";

export default function Footer() {
  return (
    <>
      <footer className="border-t border-panda-line bg-[#F8F9FB] pb-24 pt-14 md:pb-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 xl:px-0">
          {/* Top Brand & Official Trust Badges Row (100% matched to live pandahub.com!) */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#E5E8EE] pb-8 md:flex-row md:items-end">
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
                  className="h-[40px] w-auto"
                />
              </a>
              <p className="mt-3 text-[12px] font-normal leading-[1.6] text-[#8A919E]">
                Panda Hub brings professional car detailing right to your home.
                <br />
                Confidently book the best car detailers in your area today!
              </p>
            </div>

            <div className="flex flex-wrap items-end gap-[22px]">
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
                  className="h-[34px] w-[90px] object-contain"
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
                  className="h-[42px] w-[130px] object-contain"
                />
              </a>
            </div>
          </div>

          {/* 5 Exact Live pandahub.com Link Columns (exact Regular headings & crisp 8px link stack!) */}
          <div className="grid grid-cols-2 gap-8 pb-14 pt-10 sm:grid-cols-3 lg:grid-cols-5">
            {site.footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[15.5px] font-normal leading-[1.4] text-[#111317]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {col.links.map((lk) => {
                    const isAnchor = lk.href.startsWith("#");
                    return (
                      <li key={lk.label}>
                        <a
                          href={lk.href}
                          target={isAnchor ? undefined : "_blank"}
                          rel={isAnchor ? undefined : "noopener noreferrer"}
                          className="text-[13.5px] font-normal leading-[1.45] text-[#666D7A] transition hover:text-panda-blueInk"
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
          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E5E8EE] pt-7 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3 text-[13px] font-normal text-[#3B404A]">
              <span>© 2026 Panda Hub. All rights reserved.</span>
              <span className="text-[#8A919E]">•</span>
              <a
                href="https://www.pandahub.com/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-panda-blueInk"
              >
                Privacy
              </a>
              <span className="text-[#8A919E]">•</span>
              <a
                href="https://www.pandahub.com/terms-of-service"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-panda-blueInk"
              >
                Terms
              </a>
            </div>

            <div className="flex items-center gap-3">
              {site.socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Panda Hub on ${soc.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EEF0F4] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition hover:border-panda-blue hover:bg-panda-blue50"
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
            className="shrink-0 rounded-[8px] bg-panda-blue px-4 py-2 text-[13px] font-medium text-white shadow-sm"
          >
            Book online
          </a>
        </div>
      </div>
    </>
  );
}
