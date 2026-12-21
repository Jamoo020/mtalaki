"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Landmark,
  Menu,
  Sprout,
  X,
} from "lucide-react";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Journey", "#journey"],
  ["Vision", "#vision"],
  ["ZING", "#zing"],
  ["Contact", "#contact"],
];

const visionAreas = [
  {
    title: "Economic Opportunity",
    icon: BriefcaseBusiness,
    description: "From Voi's business centres to enterprises across Taita-Taveta, local economic growth begins with creating opportunities for people to build sustainable livelihoods.",
  },
  {
    title: "Infrastructure",
    icon: Building2,
    description: "Communities need reliable roads, water and essential services. Better connectivity matters to families, businesses and communities throughout the county.",
  },
  {
    title: "Education",
    icon: GraduationCap,
    description: "Every child in Taita-Taveta deserves the opportunity to learn, develop skills and pursue a meaningful future, regardless of where they grow up.",
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    description: "Access to quality healthcare should matter equally to families in urban centres and those living in more remote communities.",
  },
  {
    title: "Agriculture",
    icon: Sprout,
    description: "Agriculture remains important to livelihoods across the county. Supporting farmers, improving market access and strengthening food security deserve attention.",
  },
  {
    title: "Good Governance",
    icon: Landmark,
    description: "The people of Taita-Taveta deserve transparent institutions, accountable leadership and public services guided by responsibility and integrity.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#12344f]/95 backdrop-blur-md">
        <nav className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
          <a href="#home" className="group flex items-center gap-3 text-white" aria-label="Anderson Mtalaki - Home">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#f58220]/80 font-serif text-xl text-[#f58220]">AM</span>
            <span className="hidden text-[13px] font-semibold tracking-[0.16em] text-white sm:block">ANDERSON MTALAKI</span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} className="nav-link text-[13px] font-medium text-white/90">
                {label}
              </a>
            ))}
          </div>

          <a href="#contact" className="hidden rounded-full border border-[#f58220]/70 px-5 py-2.5 text-xs font-semibold text-[#ff9d3d] transition hover:bg-[#f58220] hover:text-[#12344f] lg:block">
            Get in touch
          </a>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={20} />}
          </button>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-white/10 bg-[#12344f] px-5 py-5 lg:hidden">
            <div className="mx-auto flex max-w-[1240px] flex-col">
              {navigation.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-white/30 py-3 text-sm text-white">
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section id="home" className="relative min-h-[760px] overflow-hidden bg-[#f58220] text-white pt-[76px]">
        <div className="absolute inset-0 hero-grid opacity-35" aria-hidden="true" />
        <div className="absolute -right-28 top-24 h-[480px] w-[480px] rounded-full bg-[#f58220]/10 blur-[100px]" aria-hidden="true" />

        <div className="relative mx-auto grid min-h-[684px] max-w-[1240px] items-center gap-10 px-5 py-16 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
          <div className="relative z-10 max-w-[650px]">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-12 bg-[#174a73]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#174a73]">Leadership for Taita-Taveta</p>
            </div>
            <h1 className="font-serif text-[clamp(3.7rem,8vw,7.2rem)] leading-[0.86] tracking-[-0.055em]">
              Anderson
              <span className="mt-3 block text-[#174a73] italic">Mtalaki</span>
            </h1>
            <p className="mt-8 max-w-[550px] text-base font-semibold leading-8 tracking-[0.02em] text-white/82 sm:text-lg">
              Engineer <span className="mx-2 text-[#174a73]" aria-hidden="true">|</span> Governor 2027 <span className="mx-2 text-[#174a73]" aria-hidden="true">|</span> Taita-Taveta County
            </p>
            <p className="mt-5 max-w-[550px] text-lg leading-8 text-white/72">
              Engineering leadership, public service and a belief in accountable progress for the people of Taita-Taveta County
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#about" className="inline-flex items-center gap-3 rounded-full bg-[#174a73] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#12344f]">
                Meet Anderson <ArrowDown size={16} />
              </a>
              <a href="#vision" className="inline-flex items-center gap-3 rounded-full border border-[#174a73]/50 px-6 py-4 text-sm font-semibold text-[#174a73] transition hover:border-[#174a73] hover:bg-[#174a73] hover:text-white">
                Explore the vision
              </a>
            </div>
          </div>

          <div className="relative mx-auto h-[520px] w-full max-w-[470px] lg:h-[610px]">
            <div className="absolute inset-x-3 bottom-0 top-12 rounded-t-[240px] border border-[#f58220]/25" />
            <div className="absolute bottom-0 left-1/2 h-[560px] w-[420px] -translate-x-1/2 overflow-hidden rounded-t-[210px] bg-[#174a73] lg:h-[590px]">
              <Image
                src="/images/Anderson-Mtaliki-photo-KPA.png"
                alt="Portrait of Anderson M. Mtalaki"
                fill
                priority
                sizes="(max-width: 1024px) 420px, 470px"
                className="object-cover object-[50%_36%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2d45]/35 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-7 right-0 max-w-[180px] rounded-sm border-l-2 border-[#f58220] bg-[#0b2d45]/90 px-5 py-4 text-xs leading-5 text-white/75">
              Publicly associated professional: Kenya Ports Authority
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#f4f1e8] px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <p className="eyebrow">About Anderson</p>
            <h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5.4rem)] leading-[0.95] tracking-[-0.04em] text-[#174a73]">
              A public-minded
              <span className="block italic text-[#728261]">path of service.</span>
            </h2>
          </div>

          <div className="border-l border-[#174a73]/15 pl-8 lg:pl-14">
            <p className="text-xl leading-9 text-[#2e453f] sm:text-2xl sm:leading-[1.55]">
              Anderson Mtalaki is a Kenyan engineering and management professional whose career has been closely associated with the maritime, port operations and infrastructure sector.
            </p>
            <p className="mt-7 max-w-[720px] leading-8 text-[#5c6b66]">
              Through his professional journey at the Kenya Ports Authority (KPA), Anderson has worked within the technical and operational environment that supports maritime trade and the movement of cargo across East and Central Africa. His experience has placed him at the intersection of engineering services, operational reliability and institutional management.
            </p>
            <p className="mt-5 max-w-[720px] leading-8 text-[#5c6b66]">
              His documented career includes the role of Principal Mechanical Engineer and, at a later stage, General Manager, Engineering Services. Public reporting in 2022 and 2023 identifies him in the senior engineering management role.
            </p>
            <p className="mt-5 max-w-[720px] leading-8 text-[#5c6b66]">
              Anderson&apos;s work has involved port infrastructure and engineering services, including the technical oversight and maintenance environment surrounding cargo-handling equipment. In a February 2023 publication by Kalmar, he discussed KPA&apos;s relationship with port equipment manufacturers, the importance of reliable maintenance and operational flexibility, and the strategic role of the Port of Mombasa in regional trade.
            </p>

            <div className="mt-10 grid gap-px overflow-hidden border-y border-[#174a73]/10 bg-[#174a73]/10 sm:grid-cols-3">
              {[
                ["Background", "Engineering and management"],
                ["Education", "University of Nairobi"],
                ["Community work", "Undugu Mentorship Initiative"],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#f4f1e8] px-5 py-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#728261]">{label}</p>
                  <p className="mt-2 text-sm text-[#354841]">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-8 border-t border-[#174a73]/10 pt-10 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#728261]">Education & academic background</p>
                <p className="mt-3 leading-7 text-[#5c6b66]">
                  My academic journey has been shaped by my interest in engineering, innovation and problem-solving. I pursued a Bachelor of Science in Mechanical Engineering at the University of Nairobi and have continued to build my knowledge through postgraduate studies.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#728261]">Leadership & professional development</p>
                <p className="mt-3 leading-7 text-[#5c6b66]">
                  Throughout my professional journey, I have developed a strong interest in strategic leadership, project management and institutional development. My professional development has also exposed me to strategic management and arbitration. My academic research explored how organisational culture influences strategic change in state corporations, using the Kenya Ports Authority as a case study.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="bg-white px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Professional journey</p>
              <h2 className="mt-5 max-w-[700px] font-serif text-[clamp(3rem,5vw,5.4rem)] leading-[0.95] tracking-[-0.04em] text-[#174a73]">
                Experience in
                <span className="block italic text-[#728261]">engineering leadership.</span>
              </h2>
            </div>
            <p className="max-w-[480px] justify-self-end leading-8 text-[#66756f]">
              A career shaped through engineering, technical management and institutional leadership in Kenya&apos;s port and maritime sector.
            </p>
          </div>

          <div className="mt-16 border-t border-[#174a73]/15">
            <article className="grid gap-5 border-b border-[#174a73]/15 py-9 md:grid-cols-[180px_1fr] md:gap-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#728261]">Engineering career</p>
              <div className="border-l border-[#f58220] pl-6">
                <h3 className="font-serif text-2xl text-[#174a73]">Principal Mechanical Engineer</h3>
                <p className="mt-2 text-sm font-semibold text-[#596861]">Kenya Ports Authority</p>
                <p className="mt-4 max-w-[760px] text-sm leading-7 text-[#6a7973]">
                  Anderson&apos;s earlier documented role established his senior engineering base within KPA&apos;s technical and operational environment.
                </p>
              </div>
            </article>

            <article className="grid gap-5 border-b border-[#174a73]/15 py-9 md:grid-cols-[180px_1fr] md:gap-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#728261]">Senior management</p>
              <div className="border-l border-[#f58220] pl-6">
                <h3 className="font-serif text-2xl text-[#174a73]">General Manager, Engineering Services</h3>
                <p className="mt-2 text-sm font-semibold text-[#596861]">Kenya Ports Authority · 2022–2023 public reporting</p>
                <p className="mt-4 max-w-[760px] text-sm leading-7 text-[#6a7973]">
                  This title was documented in 2022 and 2023 in connection with KPA&apos;s engineering leadership. It is presented as a historical role rather than a statement of his present office.
                </p>
                <p className="mt-3 max-w-[760px] text-sm leading-7 text-[#6a7973]">
                  In February 2023, Anderson contributed to an international Kalmar publication on cargo-handling equipment, maintenance and operational efficiency.
                </p>
              </div>
            </article>

            <article className="grid gap-5 border-b border-[#174a73]/15 py-9 md:grid-cols-[180px_1fr] md:gap-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#728261]">Education & development</p>
              <div className="border-l border-[#f58220] pl-6">
                <h3 className="font-serif text-2xl text-[#174a73]">Mechanical Engineering and Institutional Leadership</h3>
                <p className="mt-2 text-sm font-semibold text-[#596861]">University of Nairobi</p>
                <p className="mt-4 max-w-[760px] text-sm leading-7 text-[#6a7973]">
                  My academic journey includes a Bachelor of Science in Mechanical Engineering at the University of Nairobi and postgraduate studies. My professional development has also covered strategic leadership, project management, strategic management and arbitration.
                </p>
              </div>
            </article>
          </div>

          <div className="mt-10 grid gap-8 border-t border-[#174a73]/15 pt-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#728261]">Mentorship & community</p>
              <p className="mt-3 max-w-[540px] leading-7 text-[#66756f]">
                I believe that investing in people is one of the most meaningful ways to contribute to society. My involvement with the Undugu Mentorship Initiative dates back to December 2010, reflecting my longstanding interest in mentorship, guidance and community development.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#728261]">Looking towards Taita-Taveta</p>
              <p className="mt-3 max-w-[540px] leading-7 text-[#66756f]">
                My aspiration to serve Taita-Taveta County as Governor in 2027 comes from my desire to contribute to the county&apos;s future and the wellbeing of its people. I believe leadership should be guided by integrity, accountability, inclusivity and a clear commitment to public service. As I pursue this aspiration under the ODM party, I look forward to engaging with the people of Taita-Taveta and understanding their hopes for our county.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="bg-[#f58220] px-5 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#174a73]">Vision & priorities</p>
              <h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5.4rem)] leading-[0.95] tracking-[-0.04em]">
                A framework for
                <span className="block italic text-[#174a73]">shared progress.</span>
              </h2>
            </div>
            <div className="lg:pt-10">
              <p className="max-w-[650px] text-xl leading-9 text-[#174a73]">
                Taita-Taveta&apos;s future deserves thoughtful leadership, practical decisions and sustained accountability.
              </p>
              <p className="mt-5 max-w-[650px] text-xl font-normal leading-9 text-white/55">
                I believe in a Taita-Taveta where every community has the opportunity to grow, every person has a chance to thrive, and development creates meaningful opportunities for generations to come.
              </p>
              <p className="mt-5 max-w-[650px] leading-8 text-white/55">
                My vision is centred on responsible leadership, integrity, accountability and inclusive development. I believe our county&apos;s potential can be realised through thoughtful leadership, strong institutions and a shared commitment to progress.
              </p>
            </div>
          </div>

          <div className="mt-16 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {visionAreas.map(({ title, icon: Icon, description }) => (
              <article key={title} className="group min-h-[260px] border-b border-r border-white/10 p-7 transition hover:bg-white/[0.035]">
                <Icon className="text-[#174a73]" size={22} strokeWidth={1.6} />
                <h3 className="mt-8 font-serif text-2xl">{title}</h3>
                <p className="mt-4 max-w-[330px] text-sm leading-7 text-white/60">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="zing" className="overflow-hidden bg-[#ece6d7] px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#2f7da8]">ZING principles</p>
              <h2 className="mt-5 font-serif text-[clamp(3rem,5vw,5.4rem)] leading-[0.95] tracking-[-0.04em] text-[#174a73]">
                What guides
                <span className="block italic text-[#728261]">the leadership.</span>
              </h2>
            </div>
            <p className="max-w-[300px] border-l border-[#174a73]/15 pl-5 text-xs leading-6 text-[#6b786f]">
              Publicly referenced branding. Wording and use require confirmation from the authorised team.
            </p>
          </div>

          <div className="mt-16 grid overflow-hidden border border-[#174a73]/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Z", "Zeal", "Purpose"],
              ["I", "Integrity", "Trust"],
              ["N", "New Vision", "Progress"],
              ["G", "Good Governance", "Accountability"],
            ].map(([letter, title, subtitle], index) => (
              <article key={letter} className="relative min-h-[290px] border-b border-[#174a73]/10 p-8 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
                <span className="absolute right-5 top-3 font-serif text-[110px] leading-none text-[#174a73]/[0.055]">{letter}</span>
                <div className="relative flex h-full flex-col justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-[#f58220]/60 font-serif text-xl text-[#f58220]">{letter}</span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f58220]">0{index + 1}</p>
                    <h3 className="mt-3 font-serif text-3xl text-[#174a73]">{title}</h3>
                    <p className="mt-2 text-sm text-[#728261]">{subtitle}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f58220] px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#174a73]/65">Stay connected</p>
            <h2 className="mt-4 max-w-[760px] font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[-0.04em] text-[#174a73]">
              Follow the public journey.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.facebook.com/andresen.matlaki"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#174a73] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#12344f]"
            >
              <ExternalLink size={17} /> Facebook <ArrowUpRight size={16} />
            </a>
            <a
              href="https://www.instagram.com/anderson.mtalaki"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-[#174a73]/30 px-6 py-4 text-sm font-bold text-[#174a73] transition hover:border-[#174a73] hover:bg-[#174a73] hover:text-white"
            >
              <ExternalLink size={17} /> Instagram <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b2d45] px-5 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[#f58220]/80 font-serif text-sm text-[#f58220]">AM</span>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-white">ANDERSON MTALAKI</p>
              <p className="mt-1 text-[11px] text-white/75">Taita-Taveta County</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
