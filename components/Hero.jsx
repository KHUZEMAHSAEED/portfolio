import Image from "next/image";
import { PROFILE, EXPERIENCE } from "@/data/portfolioData";
import CopyButton from "./CopyButton";
import { ContactButton } from "./Shell";
import { IconDownload, IconMail, IconLinkedIn, IconGitHub, IconWhatsApp } from "./Icons";

// Plain-text profile a recruiter can paste straight into an ATS note or an email to a hiring manager.
function buildRecruiterSummary() {
  const current = EXPERIENCE[0];
  const lines = [
    `${PROFILE.name} — ${PROFILE.title} (${PROFILE.specialty})`,
    `Experience: 6+ years · Currently ${current.title} at ${current.company} (${current.period})`,
    `Location: ${PROFILE.location} · ${PROFILE.timezone} · ${PROFILE.workMode}, ${PROFILE.overlap}`,
    `Open to: ${PROFILE.openTo.join(", ")}`,
    PROFILE.employmentType && `Employment type: ${PROFILE.employmentType}`,
    PROFILE.noticePeriod && `Notice period: ${PROFILE.noticePeriod}`,
    `Core stack: ${PROFILE.coreStack.join(", ")}`,
    `Education: ${PROFILE.education.degree}, ${PROFILE.education.school} (${PROFILE.education.years})`,
    `Email: ${PROFILE.email} · Phone/WhatsApp: ${PROFILE.phone}`,
    `LinkedIn: ${PROFILE.linkedin}`,
    PROFILE.languages.length > 0 && `Languages: ${PROFILE.languages.join(", ")}`,
    PROFILE.relocation && `Relocation: ${PROFILE.relocation}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export default function Hero() {
  const current = EXPERIENCE[0];
  const facts = [
    ["Now", `${current.title}, ${current.company}`],
    ["Open to", PROFILE.openTo.join(", ")],
    ["Based in", `${PROFILE.location}, ${PROFILE.timezone}`],
    ["Overlap", PROFILE.overlap],
    PROFILE.noticePeriod && ["Notice period", PROFILE.noticePeriod],
    PROFILE.employmentType && [
      "Employment",
      [PROFILE.employmentType, PROFILE.relocation?.toLowerCase()].filter(Boolean).join(", "),
    ],
    ["Core stack", PROFILE.coreStack.join(", ")],
    ["Education", "BSc Computer Science, NUST"],
  ].filter(Boolean);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-stage">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-name">
              {PROFILE.name}, {PROFILE.title}
            </span>{" "}
            <span className="hero-headline">I make business systems agree with each other.</span>
          </h1>
          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="btn-row">
            <a className="btn btn-primary btn-lg" href={PROFILE.resume} download="Khuzemah_Saeed_Resume.pdf">
              <IconDownload size={18} /> Download CV
            </a>
            <ContactButton className="btn btn-outline btn-lg">
              <IconMail size={18} /> Get in touch
            </ContactButton>
          </div>

          <ul className="hero-links" aria-label="Profiles">
            <li>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                <IconLinkedIn size={17} /> LinkedIn
              </a>
            </li>
            <li>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                <IconGitHub size={17} /> GitHub
              </a>
            </li>
            <li>
              <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">
                <IconWhatsApp size={17} /> WhatsApp
              </a>
            </li>
          </ul>
        </div>

        {PROFILE.photo && (
          <div className="hero-portrait">
            <Image
              src={PROFILE.photo}
              alt={`Portrait of ${PROFILE.name}`}
              width={640}
              height={640}
              preload
              quality={90}
              sizes="(max-width: 960px) 300px, 560px"
            />
          </div>
        )}
      </div>

      <div className="hero-band">
        <div className="wrap">
          <div className="hero-band-head">
            <h2>Hiring snapshot</h2>
            <p className="availability">Open to senior roles, remote</p>
          </div>
          <dl className="hero-facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="hero-band-foot">
            <span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <CopyButton text={PROFILE.email} label="email" />
            </span>
            <span>
              <a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
              <CopyButton text={PROFILE.phone} label="phone number" />
            </span>
            <CopyButton
              text={buildRecruiterSummary()}
              label="candidate summary"
              idleText="Copy candidate summary"
              className="is-wide"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
