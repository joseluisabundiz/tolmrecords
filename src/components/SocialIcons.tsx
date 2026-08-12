import raLogo from "@/assets/ra-logo.png.asset.json";

export type Socials = {
  soundcloud?: string;
  instagram?: string;
  youtube?: string;
  spotify?: string;
  ra?: string;
  drive?: string;
  email?: string;
};

function IconBtn({ href, label, children, variant = "accent" }: { href: string; label: string; children: React.ReactNode; variant?: "accent" | "dark" }) {
  const styles = variant === "dark"
    ? "border-ink text-ink hover:bg-ink hover:text-accent"
    : "border-accent text-accent hover:bg-accent hover:text-ink";
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex h-10 w-10 items-center justify-center border-2 transition hover:scale-110 ${styles}`}
    >
      {children}
    </a>
  );
}

export function SocialIcons({ socials, variant = "accent" }: { socials: Socials; variant?: "accent" | "dark" }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {socials.instagram && (
        <IconBtn href={socials.instagram} label="Instagram" variant={variant}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </IconBtn>
      )}
      {socials.soundcloud && (
        <IconBtn href={socials.soundcloud} label="SoundCloud" variant={variant}>
          {/* Official SoundCloud cloud silhouette */}
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
            <path d="M1 15.5c0-1 .3-1.9.9-2.6v5.2c-.6-.8-.9-1.6-.9-2.6zm2 3.4V12c-.4.4-.6.8-.8 1.3v4.3c.2.5.5.9.8 1.3zm2 .8V11.2c-.3.1-.5.3-.8.5v7.6c.3.1.5.3.8.4zm2 .3V10.9c-.3 0-.5.1-.8.2v9.2c.3-.1.5-.2.8-.3zm2 .1c-.3 0-.5-.1-.8-.1V11c.3 0 .5-.1.8-.1v9.2zm1-9.2v9.2h1V11c-.3-.1-.7-.1-1-.1zm2 .3v8.8h1v-8.6c-.3-.1-.7-.2-1-.2zm2 .8v8h1v-7.6c-.3-.2-.7-.3-1-.4zm2 1.8V19h.3c1.6 0 3-1.4 3-3s-1.4-3-3-3c-.1 0-.2 0-.3.1zm5.4-.5c-.4 0-.9.1-1.3.2-.3-2.4-2.3-4.2-4.8-4.2-.6 0-1.2.1-1.7.3-.2.1-.3.2-.3.3V19h8.1c1.7 0 3-1.3 3-3 0-1.6-1.3-3-3-2.5z"/>
          </svg>
        </IconBtn>
      )}
      {socials.youtube && (
        <IconBtn href={socials.youtube} label="YouTube" variant={variant}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
            <path d="M23 12s0-3.6-.5-5.3c-.2-.9-1-1.7-1.9-1.9C18.9 4.3 12 4.3 12 4.3s-6.9 0-8.6.5c-.9.2-1.7 1-1.9 1.9C1 8.4 1 12 1 12s0 3.6.5 5.3c.2.9 1 1.7 1.9 1.9 1.7.5 8.6.5 8.6.5s6.9 0 8.6-.5c.9-.2 1.7-1 1.9-1.9.5-1.7.5-5.3.5-5.3zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/>
          </svg>
        </IconBtn>
      )}
      {socials.spotify && (
        <IconBtn href={socials.spotify} label="Spotify" variant={variant}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.6 14.4c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.4.1-.7-.1-.8-.5-.1-.4.1-.7.5-.8 4-.9 7.5-.5 10.3 1.2.3.2.4.6.2.9zm1.2-2.7c-.2.4-.7.5-1.1.3-2.8-1.7-7.1-2.2-10.5-1.2-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 3.8-1.2 8.6-.6 11.9 1.4.3.2.4.7.2 1zm.1-2.9c-3.4-2-9-2.2-12.2-1.2-.5.2-1.1-.1-1.2-.6-.2-.5.1-1.1.6-1.2 3.7-1.1 9.8-.9 13.7 1.4.5.3.6.9.3 1.4-.2.4-.8.6-1.2.2z"/>
          </svg>
        </IconBtn>
      )}
      {socials.ra && (
        <IconBtn href={socials.ra} label="Resident Advisor" variant={variant}>
          <span
            className="h-4 w-6"
            style={{
              backgroundColor: "currentColor",
              WebkitMaskImage: `url(${raLogo.url})`,
              maskImage: `url(${raLogo.url})`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        </IconBtn>
      )}
      {socials.drive && (
        <IconBtn href={socials.drive} label="Google Drive" variant={variant}>
          {/* Official Google Drive triangle mark */}
          <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden>
            <path d="M8.4 2.5h7.2l7.2 12.5h-7.2L8.4 2.5z" opacity="0.9" />
            <path d="M1.2 15L4.8 8.8 12 21.5H4.8L1.2 15z" opacity="0.65" />
            <path d="M8.4 21.5h11.2L23.2 15H12l-3.6 6.5z" />
          </svg>
        </IconBtn>
      )}
      {socials.email && (
        <IconBtn href={`mailto:${socials.email}`} label="Email" variant={variant}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
        </IconBtn>
      )}
    </div>
  );
}