import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import gsap from "gsap";

const WHATSAPP_URL = "https://wa.me/2348138109673";
const DESIGN_TYPES = ["Logo Design", "Brand Identity Design", "Social Media Designs", "Promotional Flyer", "Birthday Flyer", "Church Flyer", "Product Design", "Marketing Campaign Design", "Other"];
const BUDGETS = ["Below ₦20,000", "₦20,000 – ₦50,000", "₦50,000 – ₦100,000", "₦100,000 – ₦200,000", "Above ₦200,000", "Let's discuss"];

type EnquiryFields = {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  designType: string;
  description: string;
  dimensions: string;
  quantity: string;
  colors: string;
  deadline: string;
  budget: string;
};

type FieldName = keyof EnquiryFields;
type EnquiryErrors = Partial<Record<FieldName, string>>;

const initialFields: EnquiryFields = {
  fullName: "", businessName: "", email: "", whatsapp: "", designType: "", description: "",
  dimensions: "", quantity: "", colors: "", deadline: "", budget: "",
};

const optionalAnswer = (value: string) => value.trim() || "Not specified";

function makeWhatsAppMessage(fields: EnquiryFields) {
  return [
    "Hello Thimzy Dezigns!",
    "",
    "I'd like to make a project enquiry.",
    "",
    "CLIENT INFORMATION",
    `Name: ${fields.fullName.trim()}`,
    `Business/Brand: ${optionalAnswer(fields.businessName)}`,
    `Email: ${fields.email.trim()}`,
    `WhatsApp: ${fields.whatsapp.trim()}`,
    "",
    "PROJECT DETAILS",
    `Design Type: ${fields.designType}`,
    `Description: ${fields.description.trim()}`,
    "",
    "DESIGN REQUIREMENTS",
    `Dimensions: ${optionalAnswer(fields.dimensions)}`,
    `Quantity: ${optionalAnswer(fields.quantity)}`,
    `Preferred Colors: ${optionalAnswer(fields.colors)}`,
    `Deadline: ${optionalAnswer(fields.deadline)}`,
    `Budget: ${optionalAnswer(fields.budget)}`,
    "",
    "I look forward to working with you.",
  ].join("\n");
}

export default function ProjectEnquiryForm({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  const closingRef = useRef(false);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const [fields, setFields] = useState<EnquiryFields>(initialFields);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [whatsAppLink, setWhatsAppLink] = useState<string | null>(null);

  closeRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(dialog, { autoAlpha: 0, y: 36, z: -70, rotateX: 5, scale: .97 }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, scale: 1, duration: .42 })
        .fromTo(dialog.querySelector(".project-enquiry-heading"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .35 }, "-=.16")
        .fromTo(dialog.querySelectorAll(".project-enquiry-field"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .3, stagger: .025 }, "-=.12")
        .fromTo(dialog.querySelector(".project-enquiry-submit"), { autoAlpha: 0, y: 12, scale: .97 }, { autoAlpha: 1, y: 0, scale: 1, duration: .3 }, "-=.08");
    }, dialog);

    dialogRef.current?.querySelector<HTMLInputElement>("input[name='fullName']")?.focus();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href]")];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      closeTweenRef.current?.kill();
      ctx.revert();
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  const closeWithMotion = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    const dialog = dialogRef.current;
    if (!dialog || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { onClose(); return; }
    closeTweenRef.current = gsap.to(dialog, { autoAlpha: 0, y: 18, z: -25, rotateX: -2, scale: .985, duration: .2, ease: "power2.in", onComplete: onClose });
  };

  const updateField = (name: FieldName, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setWhatsAppLink(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: EnquiryErrors = {};
    if (!fields.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!fields.email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!fields.whatsapp.trim()) nextErrors.whatsapp = "Please enter your WhatsApp number.";
    if (!fields.designType) nextErrors.designType = "Please choose a design type.";
    if (!fields.description.trim()) nextErrors.description = "Please describe the design you need.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }

    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(makeWhatsAppMessage(fields))}`;
    setWhatsAppLink(url);
    const openedWindow = window.open(url, "_blank", "noopener,noreferrer");
    if (openedWindow) openedWindow.opener = null;
  };

  const field = (name: FieldName, label: string, control: ReactNode, required = false) => (
    <div className="project-enquiry-field" key={name}>
      <label htmlFor={`project-${name}`}>{label}{required && <span className="project-required"> *</span>}</label>
      {control}
      {errors[name] && <span className="project-field-error" id={`project-${name}-error`}>{errors[name]}</span>}
    </div>
  );

  const input = (name: FieldName, placeholder: string, type = "text", required = false) => field(name, ({ fullName: "Full Name", businessName: "Business / Brand Name", email: "Email Address", whatsapp: "WhatsApp Number", dimensions: "Preferred Design Size / Dimension", quantity: "Number of Designs Required", colors: "Preferred Colors", deadline: "Deadline / Expected Delivery Date" } as Record<FieldName, string>)[name],
    <input id={`project-${name}`} name={name} type={type} value={fields[name]} placeholder={placeholder} required={required} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `project-${name}-error` : undefined} onChange={(event) => updateField(name, event.target.value)} />, required);

  return (
    <div className="project-enquiry-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeWithMotion(); }}>
      <div className="project-enquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="project-enquiry-title" ref={dialogRef}>
        <button type="button" className="work-enquiry-close" onClick={closeWithMotion} aria-label="Close project enquiry">×</button>
        <div className="project-enquiry-heading">
          <span className="work-enquiry-kicker">THIMZY DEZIGNS / PROJECT ENQUIRY</span>
          <h2 id="project-enquiry-title">Let's build something remarkable.</h2>
          <p>Your project details will be prepared in WhatsApp. You can review your enquiry and send it directly to me.</p>
        </div>
        <form className="project-enquiry-form" noValidate onSubmit={handleSubmit}>
          <h3 className="project-form-section-title">CLIENT INFORMATION</h3>
          <div className="project-form-grid">
            {input("fullName", "Your full name", "text", true)}
            {input("businessName", "Your business or brand")}
            {input("email", "you@example.com", "email", true)}
            {input("whatsapp", "Include your country code", "tel", true)}
          </div>

          <h3 className="project-form-section-title">PROJECT DETAILS</h3>
          <div className="project-form-grid">
            {field("designType", "What type of design do you need?", <select id="project-designType" name="designType" value={fields.designType} required aria-invalid={Boolean(errors.designType)} aria-describedby={errors.designType ? "project-designType-error" : undefined} onChange={(event) => updateField("designType", event.target.value)}>
              <option value="">Select a design type</option>{DESIGN_TYPES.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>, true)}
            {field("description", "Tell me about the design you want", <textarea id="project-description" name="description" rows={4} value={fields.description} placeholder="Share your idea, audience, and what you want the design to achieve." required aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "project-description-error" : undefined} onChange={(event) => updateField("description", event.target.value)} />, true)}
          </div>

          <h3 className="project-form-section-title">DESIGN REQUIREMENTS <span>OPTIONAL</span></h3>
          <div className="project-form-grid">
            {input("dimensions", "e.g. Instagram post, A4")}
            {input("quantity", "e.g. 3 designs")}
            {input("colors", "e.g. orange, black and white")}
            {input("deadline", "e.g. 30 June 2026", "text")}
            {field("budget", "Budget Range", <select id="project-budget" name="budget" value={fields.budget} onChange={(event) => updateField("budget", event.target.value)}>
              <option value="">Choose a budget range</option>{BUDGETS.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>)}
          </div>

          <div className="project-enquiry-field project-reference-field">
            <label htmlFor="project-reference">Reference Image <span>OPTIONAL</span></label>
            <input id="project-reference" name="reference" type="file" accept="image/*" value="" onChange={(event) => setReferenceFile(event.target.files?.[0] ?? null)} />
            {referenceFile && <span className="project-reference-name">Selected: {referenceFile.name}</span>}
            <small>This image stays on your device and is not uploaded. Attach it manually in WhatsApp after the enquiry opens.</small>
          </div>

          <button className="project-enquiry-submit" type="submit">SEND PROJECT ENQUIRY <span aria-hidden="true">↗</span></button>
          {whatsAppLink && <div className="project-handoff" role="status">
            <strong>Your enquiry is ready in WhatsApp.</strong>
            <p>Review the message there and press Send to deliver it. Attach your reference image manually if needed.</p>
            <a href={whatsAppLink} target="_blank" rel="noopener noreferrer">Open WhatsApp enquiry</a>
          </div>}
        </form>
      </div>
    </div>
  );
}
