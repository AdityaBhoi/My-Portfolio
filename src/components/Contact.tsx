import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "./BrandIcons";
import { MagneticButton } from "./MagneticButton";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

type SubmitState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string; unconfigured?: boolean };

export function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [status, setStatus] = useState<SubmitState>({ kind: "idle" });

  const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
  const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
  const hasEmailJs = Boolean(emailJsServiceId && emailJsTemplateId && emailJsPublicKey);
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  const copyValue = async (text: string, field: "email" | "phone") => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Hidden anti-spam honeypot check
    if (honeypot.trim() !== "") {
      return;
    }

    if (fullName.trim().length < 2) {
      setStatus({ kind: "error", message: "Please enter your full name." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ kind: "error", message: "Please enter a valid email address." });
      return;
    }
    if (subject.trim().length < 3) {
      setStatus({ kind: "error", message: "Please enter a subject." });
      return;
    }
    if (message.trim().length < 10) {
      setStatus({
        kind: "error",
        message: "Please write a message of at least 10 characters.",
      });
      return;
    }

    if (!hasEmailJs && !web3FormsKey && !endpoint) {
      setStatus({
        kind: "error",
        unconfigured: true,
        message: `EmailJS is not configured yet (set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env.local). Click below to send this exact message via your email app to ${PORTFOLIO_DATA.identity.contactEmail}.`,
      });
      return;
    }

    setStatus({ kind: "loading" });

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const targetUrl = hasEmailJs
        ? "https://api.emailjs.com/api/v1.0/email/send"
        : web3FormsKey
          ? "https://api.web3forms.com/submit"
          : (endpoint as string);

      const payload = hasEmailJs
        ? {
            service_id: emailJsServiceId,
            template_id: emailJsTemplateId,
            user_id: emailJsPublicKey,
            template_params: {
              from_name: fullName.trim(),
              from_email: email.trim(),
              reply_to: email.trim(),
              name: fullName.trim(),
              email: email.trim(),
              title: subject.trim(),
              subject: subject.trim(),
              message: message.trim(),
              to_email: PORTFOLIO_DATA.identity.contactEmail,
            },
          }
        : web3FormsKey
          ? {
              access_key: web3FormsKey,
              name: fullName.trim(),
              email: email.trim(),
              subject: subject.trim(),
              message: message.trim(),
            }
          : {
              name: fullName.trim(),
              email: email.trim(),
              subject: subject.trim(),
              message: message.trim(),
            };

      const res = await fetch(targetUrl, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        setStatus({
          kind: "error",
          message: `Something went wrong. Please email me at ${PORTFOLIO_DATA.identity.contactEmail}.`,
        });
        return;
      }

      setStatus({
        kind: "success",
        message: "Thanks! Your message has been sent. I'll reply within 24 hours.",
      });
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({
        kind: "error",
        message: `Something went wrong. Please email me at ${PORTFOLIO_DATA.identity.contactEmail}.`,
      });
    }
  };

  const mailtoHref = `mailto:${PORTFOLIO_DATA.identity.contactEmail}?subject=${encodeURIComponent(
    subject || "Data Analytics Inquiry"
  )}&body=${encodeURIComponent(
    fullName || message ? `From: ${fullName} (${email})\n\n${message}` : ""
  )}`;

  const linkedIn = PORTFOLIO_DATA.profiles.items.find((p) => p.name === "LinkedIn");
  const github = PORTFOLIO_DATA.profiles.items.find((p) => p.name === "GitHub");
  const leetcode = PORTFOLIO_DATA.profiles.items.find((p) => p.name === "LeetCode");

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-[#070912] py-14 sm:py-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#00D4FF]/12 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          label="Contact"
          title={PORTFOLIO_DATA.contact.heading}
          highlightWords={2}
          keepHighlightTogether
          subtitle={PORTFOLIO_DATA.contact.subtitle}
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-5"
          >
            <SpotlightCard className="rounded-3xl border border-white/10 bg-[#0E1424] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-6">
              <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#00D4FF]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.identity.contactEmail}`}
                      className="mt-1 block break-words text-[13px] font-semibold text-white hover:text-[#00D4FF] sm:text-base"
                    >
                      {PORTFOLIO_DATA.identity.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PORTFOLIO_DATA.identity.contactEmail, "email")}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/12 bg-[#070912]/75 px-3 py-1.5 font-mono text-[11px] text-[#94A3B8] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard
              glowColor="rgba(139, 92, 246, 0.16)"
              className="rounded-3xl border border-white/10 bg-[#0E1424] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C4B5FD]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#B8C5D6]">
                      Phone
                    </p>
                    {phoneRevealed ? (
                      <a
                        href={`tel:${PORTFOLIO_DATA.identity.phone}`}
                        className="mt-1 inline-block text-base font-semibold text-white hover:text-[#00D4FF]"
                      >
                        {PORTFOLIO_DATA.identity.phone}
                      </a>
                    ) : (
                      <p className="mt-1 font-mono text-sm font-semibold text-white">
                        +91-93&bull;&bull;&bull;&bull;4460
                      </p>
                    )}
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(PORTFOLIO_DATA.identity.location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#CBD5E1] transition-colors hover:text-[#00D4FF]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#00D4FF]" />
                      <span>{PORTFOLIO_DATA.identity.location}</span>
                    </a>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {phoneRevealed && (
                    <button
                      type="button"
                      onClick={() => copyValue(PORTFOLIO_DATA.identity.phone, "phone")}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-[#070912]/80 px-2.5 py-1.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#00D4FF]/55 hover:text-white"
                    >
                      {copiedField === "phone" ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setPhoneRevealed((v) => !v)}
                    aria-label={phoneRevealed ? "Hide phone number" : "Click to reveal phone number"}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/12 bg-[#070912]/80 px-3 py-1.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#8B5CF6]/55 hover:text-white"
                  >
                    {phoneRevealed ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5 text-[#C4B5FD]" />
                        <span>Click to reveal</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </SpotlightCard>

            <div className="rounded-3xl border border-white/10 bg-[#0E1424] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Direct Profiles
              </p>
              <div className="mt-4 space-y-2.5">
                {linkedIn && (
                  <a
                    href={linkedIn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl border border-white/8 bg-[#070912]/70 px-4 py-3 text-sm text-white transition-colors hover:border-[#00D4FF]/45"
                  >
                    <span className="flex shrink-0 items-center gap-3">
                      <LinkedinIcon className="h-4 w-4 text-[#00D4FF]" />
                      LinkedIn
                    </span>
                    <span className="min-w-0 truncate font-mono text-xs text-[#94A3B8]">
                      {linkedIn.handle}
                    </span>
                  </a>
                )}
                {github && (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl border border-white/8 bg-[#070912]/70 px-4 py-3 text-sm text-white transition-colors hover:border-[#8B5CF6]/45"
                  >
                    <span className="flex shrink-0 items-center gap-3">
                      <GithubIcon className="h-4 w-4 text-[#A78BFA]" />
                      GitHub
                    </span>
                    <span className="min-w-0 truncate font-mono text-xs text-[#94A3B8]">
                      {github.handle}
                    </span>
                  </a>
                )}
                {leetcode && leetcode.isConfigured && leetcode.url && (
                  <a
                    href={leetcode.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl border border-white/8 bg-[#070912]/70 px-4 py-3 text-sm text-white transition-colors hover:border-amber-400/45"
                  >
                    <span className="flex shrink-0 items-center gap-3">
                      <LeetcodeIcon className="h-4 w-4 text-amber-400" />
                      LeetCode
                    </span>
                    <span className="min-w-0 truncate font-mono text-xs text-[#94A3B8]">
                      {leetcode.handle}
                    </span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Glassmorphism Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot anti-spam trap */}
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="da-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#94A3B8]"
                    >
                      Full Name
                    </label>
                    <input
                      id="da-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#070912]/85 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/50 transition-all focus:border-[#00D4FF] focus:outline-none focus:ring-4 focus:ring-[#00D4FF]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="da-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#94A3B8]"
                    >
                      Email Address
                    </label>
                    <input
                      id="da-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#070912]/85 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/50 transition-all focus:border-[#00D4FF] focus:outline-none focus:ring-4 focus:ring-[#00D4FF]/15"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="da-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-[#94A3B8]"
                  >
                    Subject
                  </label>
                  <input
                    id="da-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Data Analyst Opportunity / Project Collaboration"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#070912]/85 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/50 transition-all focus:border-[#00D4FF] focus:outline-none focus:ring-4 focus:ring-[#00D4FF]/15"
                  />
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="da-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#94A3B8]"
                  >
                    Message
                  </label>
                  <textarea
                    id="da-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your opportunity, project, or collaboration idea..."
                    className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#070912]/85 px-4 py-3 text-sm text-white placeholder-[#94A3B8]/50 transition-all focus:border-[#00D4FF] focus:outline-none focus:ring-4 focus:ring-[#00D4FF]/15"
                  />
                </div>

                {status.kind === "success" && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.kind === "error" && (
                  <div
                    role="alert"
                    className="mt-5 flex flex-col gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{status.message}</span>
                    </div>
                    {status.unconfigured && (
                      <a
                        href={mailtoHref}
                        className="ml-7 w-fit font-mono text-xs text-[#00D4FF] underline underline-offset-4"
                      >
                        Open default email app instead
                      </a>
                    )}
                  </div>
                )}

                <div className="mt-7 space-y-3">
                  <MagneticButton
                    type="submit"
                    disabled={status.kind === "loading"}
                    aria-busy={status.kind === "loading"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] px-6 py-3.5 text-sm font-bold tracking-wide text-[#070912] shadow-[0_0_28px_rgba(0,212,255,0.3)] transition-all hover:shadow-[0_0_38px_rgba(139,92,246,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status.kind === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </MagneticButton>
                  <p className="text-center font-mono text-xs text-[#CBD5E1]">
                    I&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
