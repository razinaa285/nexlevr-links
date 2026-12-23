const links = [
  {
    name: "Official Website",
    description: "Explore what we're building",
    href: "https://www.nexlevr.app/",
    number: "01",
  },
  {
    name: "WhatsApp Channel",
    description: "Stay updated with Nexlevr",
    href: "https://www.whatsapp.com/channel/0029VagpP7n6RGJARH1bEJ2Z",
    number: "02",
  },
  {
    name: "Instagram",
    description: "Follow our journey",
    href: "https://www.instagram.com/nexlevr/",
    number: "03",
  },
  {
    name: "LinkedIn",
    description: "Connect with us professionally",
    href: "https://www.linkedin.com/company/nexlevr/posts/",
    number: "04",
  },
  {
    name: "GitHub",
    description: "Explore our projects",
    href: "https://github.com/Nexlevr",
    number: "05",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-white flex items-center justify-center px-5 py-12">
      <section className="w-full max-w-[520px]">

        <div className="flex items-center justify-between mb-16">
          <h1 className="text-2xl font-black tracking-[-0.08em]">
            nexlevr<span className="text-red-500">.</span>
          </h1>
          <span className="text-[10px] tracking-[0.25em] text-neutral-500 uppercase">
            Digital Presence
          </span>
        </div>

        <div className="mb-12">
          <p className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase mb-5">
            Welcome to Nexlevr
          </p>

          <h2 className="text-5xl sm:text-6xl font-black tracking-[-0.07em] leading-[1.05]">
            One vision
            <br />
            <span className="text-neutral-500">Many possibilities.</span>
          </h2>

          <p className="mt-6 text-neutral-400 text-sm leading-7 max-w-[390px]">
            We build intelligent AI products, automate operations,
            and create systems that move ideas forward.
          </p>
        </div>

        <div className="space-y-3">
          {links.map((link) => (
            <a
              key={link.number}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border border-white/10 bg-white/[0.03] hover:bg-red-500 hover:border-red-500 rounded-xl px-5 py-5 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <span className="text-xs text-red-500 group-hover:text-white/70 font-mono">
                  {link.number}
                </span>

                <div>
                  <h3 className="font-bold text-base">
                    {link.name}
                  </h3>
                  <p className="text-xs text-neutral-500 group-hover:text-white/80 mt-1">
                    {link.description}
                  </p>
                </div>
              </div>

              <span className="text-neutral-500 group-hover:text-white text-xl transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          ))}
        </div>

        <footer className="mt-16 pt-6 border-t border-white/10 flex justify-between items-center">
          <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-600">
            Remote-first · Worldwide
          </p>
          <p className="text-xs text-neutral-600">
            NEXLEVR · EST. 2023
          </p>
        </footer>

      </section>
    </main>
  );
}
