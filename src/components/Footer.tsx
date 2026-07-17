import { SocialIcons } from "./SocialIcons";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 px-6 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm text-text-muted">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="mt-1 text-xs text-text-muted">{siteConfig.location}</p>
        </div>

        <SocialIcons size="sm" />
      </div>
    </footer>
  );
}
