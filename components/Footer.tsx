"use client";

const footerLinks = [
  {
    label: "Navigate",
    links: [
      { label: "Home", href: "#hero" },
      { label: "Who We Are", href: "#about" },
      { label: "What We Do", href: "#what-we-do" },
      { label: "Programs", href: "#programs" },
      { label: "Birthright Macedonia", href: "#birthright" },
      { label: "Join", href: "#join" },
    ],
  },
  {
    label: "Programs",
    links: [
      { label: "Birthright Macedonia", href: "#birthright" },
      { label: "Mentorship Network", href: "#programs" },
      { label: "Leadership Development", href: "#programs" },
      { label: "Community Initiatives", href: "#programs" },
      { label: "Global Networking", href: "#programs" },
    ],
  },
  {
    label: "Organization",
    links: [
      {
        label: "United Macedonian Diaspora",
        href: "https://unitedmacedonians.org",
        external: true,
      },
      { label: "Contact Us", href: "#footer" },
      { label: "Apply — Birthright 2026", href: "#birthright" },
      { label: "Partner With Us", href: "#footer" },
    ],
  },
];

const socialLinks = [
  { label: "Instagram", href: "#", icon: "IG" },
  { label: "Facebook", href: "#", icon: "FB" },
  { label: "LinkedIn", href: "#", icon: "LI" },
  { label: "Twitter / X", href: "#", icon: "X" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    if (href.startsWith("http")) {
      window.open(href, "_blank");
      return;
    }
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer id="footer" className="bg-white border-t border-gray-200">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand column */}
          <div className="lg:col-span-4">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-crimson-600 flex items-center justify-center">
                <span className="text-white text-sm font-bold tracking-tight">
                  M
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xs font-bold tracking-widest uppercase text-black">
                  Generation
                </span>
                <span className="text-xs font-bold tracking-widest uppercase text-crimson-600">
                  Macedonia
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed max-w-xs mb-6">
              Gen M connects ambitious young Macedonians from around the world —
              uniting heritage, vision, and leadership for a shared future.
            </p>

            <div className="text-xs text-gray-400 leading-relaxed">
              <p>A program of</p>
              <p className="font-medium text-gray-600 mt-1">
                United Macedonian Diaspora (UMD)
              </p>
            </div>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 border border-gray-300 flex items-center justify-center text-xs font-medium text-gray-500 hover:border-crimson-600 hover:text-crimson-600 hover:bg-red-50 transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-10">
            {footerLinks.map((group) => (
              <div key={group.label}>
                <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-black mb-5">
                  {group.label}
                </h4>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <button
                        onClick={() => scrollTo(link.href)}
                        className="text-sm text-gray-500 hover:text-crimson-600 transition-colors duration-200 text-left"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Birthright CTA strip */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 bg-crimson-600 rounded-full animate-pulse" />
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-black">Birthright Macedonia 2026</span>
              {" "}— Applications open.
              <span className="text-crimson-600 font-medium"> Deadline: May 15, 2026.</span>
            </p>
          </div>
          <button
            onClick={() => scrollTo("#birthright")}
            className="text-xs font-medium tracking-widest uppercase text-crimson-600 hover:text-crimson-700 transition-colors whitespace-nowrap"
          >
            Apply Now →
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Generation Macedonia — Gen M. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <button className="text-xs text-gray-400 hover:text-crimson-600 transition-colors">
              Privacy Policy
            </button>
            <button className="text-xs text-gray-400 hover:text-crimson-600 transition-colors">
              Terms of Use
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
