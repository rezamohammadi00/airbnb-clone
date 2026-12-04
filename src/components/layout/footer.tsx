import { Container } from "@/components/shared/container";
import { Separator } from "@/components/ui/separator";

const NAV_LINKS = [
  { label: "اقامتگاه ها", href: "#" },
  { label: "درباره ما", href: "#" },
  { label: "تماس با ما", href: "#" },
  { label: "بلاگ", href: "#" },
  { label: "شرایط استفاده", href: "#" },
  { label: "اسختدام", href: "#" },
];

export const Footer = () => {
  return (
    <section className="flex w-full flex-col items-stretch bg-background text-foreground">
      <Separator />
      <footer className="w-full px-6 py-6">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              {/*Logo */}
              {/* <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-6 shrink-0 text-primary"
            >
              <rect
                x="3"
                y="3"
                width="8"
                height="8"
                transform="rotate(-6 7 7)"
              />
              <rect
                x="3"
                y="13"
                width="8"
                height="8"
                transform="rotate(5 7 17)"
              />
              <rect
                x="13"
                y="13"
                width="8"
                height="8"
                transform="rotate(-4 17 17)"
              />
              <rect
                x="13"
                y="3"
                width="8"
                height="8"
                transform="rotate(15 17 7)"
              />
            </svg> */}

              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold tracking-tight">Airbnb</span>
                <span className="text-xs text-muted-foreground">
                  برند برتر در ارائه خدمات اقامتی و گردشگری
                </span>
              </div>
            </div>

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-5 gap-y-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <p className="shrink-0 text-xs text-muted-foreground">
              &copy; ۱۴۰۵ Airbnb. تمامی حقوق محفوظ است.
            </p>
          </div>
        </Container>
      </footer>
    </section>
  );
};
