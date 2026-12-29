import { FAQ as ITEMS, PROFILE } from "@/data/portfolioData";
import { AssistantButton } from "./Shell";
import { IconChat, IconChevronDown } from "./Icons";

export default function FAQ() {
  const items = [
    ...ITEMS,
    PROFILE.noticePeriod && {
      q: "What's your notice period?",
      a: `${PROFILE.noticePeriod}.`,
    },
    PROFILE.employmentType && {
      q: "Full-time or contract?",
      a: `${PROFILE.employmentType} — both work for me.${PROFILE.relocation ? ` ${PROFILE.relocation}, no relocation.` : ""}`,
    },
  ].filter(Boolean);

  return (
    <section id="faq" className="section section-tint" aria-labelledby="faq-title">
      <div className="wrap faq">
        <div className="faq-head">
          <h2 id="faq-title">Quick answers for recruiters</h2>
          <p>The questions I usually get on a first call.</p>
          <AssistantButton>
            <IconChat size={16} /> Ask about a specific project or skill
          </AssistantButton>
        </div>
        <div className="faq-list">
          {items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>
                {item.q}
                <IconChevronDown size={18} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
