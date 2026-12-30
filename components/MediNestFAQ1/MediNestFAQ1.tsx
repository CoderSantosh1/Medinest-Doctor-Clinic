"use client";
import { mapThemeUploadAssetsInData , useMediNestReveal } from "../../../lib/mediNestAssets";

export default function MediNestFAQ1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData(data) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? (data.items as Record<string, string>[]) : [];
  const reveal = useMediNestReveal<HTMLDivElement>(0, 28);
  return (
    <section id="faq" className="bg-[#f7f8fa] px-4 py-16 sm:px-6 sm:py-20" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={reveal.ref} style={reveal.style} className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.2em]" style={{ color: "var(--secondary-text)" }}>
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
            {String(data.eyebrow || "")}
            <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
            <span data-editor-inline-format-key="title">{String(data.title ?? "")}</span> <span data-editor-inline-format-key="titleHighlight" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
          </h2>
        </div>
        <div className="border-t border-slate-200">
          {items.map((item, index) => (
            <div key={index} className="grid gap-2 border-b border-slate-200 py-6 sm:grid-cols-2 sm:gap-10 sm:py-7">
              <h3 className="text-base font-extrabold sm:text-lg" style={{ color: "var(--secondary-text)" }}>{item.question}</h3>
              <p className="text-sm leading-7 sm:text-[15px]" style={{ color: "var(--secondary-text)" }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
(MediNestFAQ1 as typeof MediNestFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow", "title", "titleHighlight", "items"];
(MediNestFAQ1 as typeof MediNestFAQ1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = {
  "eyebrow": "FAQS",
  "title": "Frequently Asked",
  "titleHighlight": "Questions",
  "items": [
    {
      "question": "What services do you offer?",
      "answer": "We offer general consultation, heart care, child care, preventive health checkups and follow-up treatment."
    },
    {
      "question": "Do I need an appointment?",
      "answer": "Appointments are recommended to reduce waiting time. Walk-in patients are seen based on doctor availability."
    },
    {
      "question": "Do you handle emergencies?",
      "answer": "Call us right away and our team will guide you. For life-threatening emergencies, contact your local emergency number."
    },
    {
      "question": "What should I bring to my visit?",
      "answer": "Bring a photo ID, previous prescriptions, test reports and a list of the medicines you take."
    },
    {
      "question": "Do you treat both children and adults?",
      "answer": "Yes. Our doctors care for patients of all ages, from infants to senior citizens."
    }
  ]
};
