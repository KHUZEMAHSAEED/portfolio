"use client";

import { useEffect, useRef, useState } from "react";
import { RECRUITER_KNOWLEDGE } from "@/data/portfolioData";
import Dialog from "./Dialog";
import { IconArrowRight, IconClose } from "./Icons";

const QUICK_QUESTIONS = [
  ["UAE real estate experience", "Tell me about your UAE Real Estate experience"],
  ["Core stack", "What is your core tech stack and architecture background?"],
  ["AI & LLM work", "How do you build AI chatbots and integrations?"],
  ["HRM & WPS payroll", "Tell me about your UAE HRM and WPS payroll platform"],
  ["Availability & time zone", "What are your notice period and remote timezone availability?"],
];

export default function RecruiterDrawer({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Hi! Pick a topic below or type a keyword (e.g. Laravel, Bitrix24, payroll, availability) and I'll pull up the relevant details from Khuzemah's work.",
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const chatBodyRef = useRef(null);

  // Auto-scroll chat body on new messages
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSendPrompt = (promptText) => {
    const userMsg = { sender: "user", text: promptText };
    const query = promptText.toLowerCase();

    // Whole-word matching, so short keywords like "ai" don't fire inside "availability". The entry with
    // the most hits wins: "UAE HRM and WPS payroll" is about payroll, not every UAE project.
    const hits = (item) =>
      item.keywords.filter((kw) =>
        new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(query)
      ).length;
    const matched = RECRUITER_KNOWLEDGE.map((item) => ({ item, score: hits(item) }))
      .filter((m) => m.score > 0)
      .sort((x, y) => y.score - x.score)[0]?.item;

    const reply = matched
      ? matched.answer
      : `Khuzemah is a Senior Full Stack Developer (Backend & AI, 6+ years) experienced in Laravel, Python, Next.js, and complex third-party platforms (Property Finder, Bitrix24, Cin7). For specific inquiries, email him at khuzemasaeed@gmail.com or call +92 347 5985699.`;

    const action = matched?.action || null;

    setMessages((prev) => [
      ...prev,
      userMsg,
      { sender: "assistant", text: reply, action },
    ]);
  };

  const handleSubmitChat = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const text = inputVal.trim();
    setInputVal("");
    handleSendPrompt(text);
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} className="drawer" aria-labelledby="drawer-title">
      <div className="dialog-head">
        <div>
          <h2 id="drawer-title">Recruiter Q&amp;A</h2>
          <p>Answers drawn from Khuzemah&apos;s CV and case studies.</p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close Q&A">
          <IconClose size={20} />
        </button>
      </div>

      <div className="chat" ref={chatBodyRef} role="log" aria-live="polite">
        {messages.map((m, idx) => (
          <div key={idx} className={`chat-msg is-${m.sender}`}>
            <span className="visually-hidden">{m.sender === "user" ? "You:" : "Answer:"}</span>
            <p>{m.text}</p>
            {m.action && (
              <a className="text-link" href={m.action.href} onClick={onClose}>
                {m.action.label} <IconArrowRight size={15} />
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="filters chat-topics" role="group" aria-label="Common questions">
        {QUICK_QUESTIONS.map(([label, prompt]) => (
          <button key={label} type="button" onClick={() => handleSendPrompt(prompt)}>
            {label}
          </button>
        ))}
      </div>

      <form className="chat-form" onSubmit={handleSubmitChat}>
        <input
          type="text"
          placeholder="Skill, project or availability"
          aria-label="Your question"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Ask
        </button>
      </form>
    </Dialog>
  );
}
