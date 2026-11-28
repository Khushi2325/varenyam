"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Globe, ShieldCheck, Send, CheckCircle2, MessageSquare, AlertCircle } from "lucide-react";
import { parsePhoneNumberFromString } from "libphonenumber-js";

const DOMAIN_LABELS: Record<string, string> = {
  "industrial-safety": "Industrial Safety & PPE",
  "fire-safety": "Fire Safety Equipment & Systems",
  "atex": "Explosion Proof / ATEX Gear",
  "esd": "Static Earthing & ESD Systems",
  "gas-detection": "Gas Detection & Environmental",
  "tools": "Hand & Power Tools",
  "corporate-gifting": "Corporate Gifting & Apparel",
  "services": "Installation, Commissioning or AMC",
  "turnkey": "Turnkey Project Procurement"
};

const TIMELINE_LABELS: Record<string, string> = {
  "immediate": "Immediate (1-2 Weeks)",
  "1month": "Within 1 Month",
  "quarter": "Next Quarter / Greenfield Project",
  "annual": "Annual Rate Contract (ARC / AMC)"
};

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

function parseAndValidatePhone(input: string): { isValid: boolean; e164: string; national: string } {
  if (!input.trim()) return { isValid: false, e164: "", national: "" };
  const phoneNumber = parsePhoneNumberFromString(input, "IN");
  if (!phoneNumber || !phoneNumber.isValid()) {
    return { isValid: false, e164: "", national: "" };
  }
  return {
    isValid: true,
    e164: phoneNumber.format("E.164"),
    national: phoneNumber.format("NATIONAL")
  };
}

function normalizePhoneForWhatsApp(input: string): string {
  const { e164 } = parseAndValidatePhone(input);
  return e164.replace(/\D/g, "");
}

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    domain: "industrial-safety",
    timeline: "immediate",
    message: "",
    website: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const validateField = (name: string, value: string): string => {
    if (name === "email" && value) {
      return validateEmail(value) ? "" : "Enter a valid work email address";
    }
    if (name === "phone" && value) {
      const { isValid } = parseAndValidatePhone(value);
      return isValid ? "" : "Enter a valid phone number with country code (e.g., +91 94085 56985)";
    }
    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "email") setEmailError(validateField("email", value));
    if (name === "phone") setPhoneError(validateField("phone", value));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (name === "email") setEmailError(validateField("email", value));
    if (name === "phone") setPhoneError(validateField("phone", value));
  };

  const handleWhatsAppSubmit = () => {
    const lines = [
      `*Formal Quote / Technical RFQ - Varenyam Industrial*`,
      `━━━━━━━━━━━━━━━━━━━━━`,
    ];
    if (formData.name.trim()) lines.push(`👤 *Contact Name:* ${formData.name.trim()}`);
    if (formData.company.trim()) lines.push(`🏢 *Company / Facility:* ${formData.company.trim()}`);
    const whatsappPhone = normalizePhoneForWhatsApp(formData.phone);
    if (whatsappPhone) lines.push(`📞 *Mobile / WhatsApp:* ${whatsappPhone}`);
    if (formData.email.trim()) lines.push(`✉️ *Work Email:* ${formData.email.trim()}`);
    if (formData.domain) lines.push(`🏭 *Inquiry Domain:* ${DOMAIN_LABELS[formData.domain] || formData.domain}`);
    if (formData.timeline) lines.push(`⏱ *Target Timeline:* ${TIMELINE_LABELS[formData.timeline] || formData.timeline}`);
    if (formData.message.trim()) lines.push(`📝 *Requirements:* ${formData.message.trim()}`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`_Sent via Varenyam Industrial Website_`);

    const text = lines.join("\n");
    window.open(`https://wa.me/919408556985?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsError(false);
    setIsSuccess(false);
    setErrorMessage("");

    const emailErr = validateField("email", formData.email);
    const phoneErr = validateField("phone", formData.phone);
    setEmailError(emailErr);
    setPhoneError(phoneErr);

    if (emailErr || phoneErr) {
      setIsSubmitting(false);
      return;
    }

    if (formData.website) {
      setIsSubmitting(false);
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE") {
      setErrorMessage("Email service is not configured. Please use WhatsApp to send your inquiry.");
      setIsError(true);
      setIsSubmitting(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const payload = {
        access_key: accessKey,
        subject: `New B2B RFQ: ${formData.company || formData.name} - ${DOMAIN_LABELS[formData.domain] || formData.domain}`,
        from_name: formData.name || "Varenyam Website RFQ",
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        domain: formData.domain,
        timeline: formData.timeline,
        message: formData.message
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errMsg = `Server error (${response.status})`;
        try {
          const errData = await response.json();
          if (errData.message) errMsg = errData.message;
        } catch {}
        throw new Error(errMsg);
      }

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          domain: "industrial-safety",
          timeline: "immediate",
          message: "",
          website: ""
        });
        setEmailError("");
        setPhoneError("");
      } else {
        const msg = data.message || "Submission failed. Please try again.";
        setErrorMessage(msg);
        setIsError(true);
      }
    } catch (err) {
      clearTimeout(timeoutId);
      if (err instanceof Error) {
        if (err.name === "AbortError") {
          setErrorMessage("Request timed out. Please check your connection and try again.");
        } else if (err.message.includes("NetworkError") || err.message.includes("Failed to fetch")) {
          setErrorMessage("Network error. Please check your internet connection and try again.");
        } else if (err.message.includes("401") || err.message.includes("403")) {
          setErrorMessage("Service configuration error. Please use WhatsApp to send your inquiry.");
        } else {
          setErrorMessage(err.message || "Unable to submit. Please try again or use WhatsApp.");
        }
      } else {
        setErrorMessage("An unexpected error occurred. Please try again or use WhatsApp.");
      }
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-white" id="contact">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left Column: Official Contact & Company Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-900 text-xs font-bold uppercase tracking-wider border border-blue-200/60">
              <ShieldCheck className="w-4 h-4 text-blue-900" />
              <span>Contact Varenyam</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Let&apos;s Build a <span className="text-blue-900">Safer Workplace Together</span>
            </h2>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-extrabold text-blue-950 uppercase tracking-wider mb-1">
                VARENYAM INDUSTRIAL SUPPLIERS
              </p>
              <p className="text-xs font-semibold text-slate-600">
                Protecting People. Safeguarding Assets. Ensuring Compliance.
              </p>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              Whether you require turnkey greenfield project procurement, ATEX certification compliance, fire suppression systems, or corporate gifting merchandise, our engineering team is ready to consult.
            </p>

            {/* Contact Details from Brochure / Repository */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 bg-blue-100/80 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">Corporate Address</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                    VARENYAM INDUSTRIAL SUPPLIERS<br />
                    Vadodara, Gujarat, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 bg-blue-100/80 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">Mobile / Office Contact</h4>
                  <a href="tel:+919408556985" className="text-xs font-bold text-blue-900 hover:underline block mt-0.5">
                    +91 94085 56985
                  </a>
                  <p className="text-[11px] text-slate-500">Monday – Saturday: 9:00 AM – 6:30 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 bg-blue-100/80 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">Email Enquiries</h4>
                  <a href="mailto:varenyamindustries@gmail.com" className="text-xs font-bold text-blue-900 hover:underline block mt-0.5">
                    varenyamindustries@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-10 h-10 bg-blue-100/80 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">Official Website</h4>
                  <span className="text-xs text-slate-600 block mt-0.5">www.varenyamindustrial.com</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/919408556985?text=Hello%20Varenyam%20Industrial%20Suppliers,%20I%20would%20like%20to%20request%20a%20quotation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Instant WhatsApp Business RFQ</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Request for Quotation (RFQ) Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 md:p-10 rounded-3xl border border-slate-200/90 shadow-xl"
          >
            <h3 className="text-xl font-extrabold text-slate-900 mb-1">
              Request a Formal Quote / Technical Inquiry
            </h3>
            <p className="text-xs text-slate-600 mb-6">
              Complete the specification form below. Our industrial sales team responds within 24 business hours.
            </p>

            {isSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-emerald-900 mb-1">Inquiry Submitted Successfully</h4>
                <p className="text-xs text-emerald-700 max-w-md mx-auto">
                  Thank you for reaching out to Varenyam Industrial Suppliers. Our technical representative will review your request and send a detailed quotation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Contact Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Rajesh Patel"
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Company / Facility Name *</label>
                    <input
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Reliance / L&T / Adani"
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Work Email *</label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="procurement@company.com"
                        className={`w-full px-3.5 py-2.5 text-xs bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 ${emailError ? "border-red-400" : "border-slate-200"}`}
                        aria-invalid={emailError ? "true" : "false"}
                        aria-describedby={emailError ? "email-error" : undefined}
                      />
                      {emailError && (
                        <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600" role="alert">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{emailError}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mobile / Phone Number *</label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 94085 XXXXX"
                        className={`w-full px-3.5 py-2.5 text-xs bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 ${phoneError ? "border-red-400" : "border-slate-200"}`}
                        aria-invalid={phoneError ? "true" : "false"}
                        aria-describedby={phoneError ? "phone-error" : undefined}
                      />
                      {phoneError && (
                        <p id="phone-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600" role="alert">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{phoneError}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Inquiry Domain *</label>
                    <select
                      name="domain"
                      value={formData.domain}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium text-slate-800"
                    >
                      <option value="industrial-safety">Industrial Safety & PPE</option>
                      <option value="fire-safety">Fire Safety Equipment & Systems</option>
                      <option value="atex">Explosion Proof / ATEX Gear</option>
                      <option value="esd">Static Earthing & ESD Systems</option>
                      <option value="gas-detection">Gas Detection & Environmental</option>
                      <option value="tools">Hand & Power Tools</option>
                      <option value="corporate-gifting">Corporate Gifting & Apparel</option>
                      <option value="services">Installation, Commissioning or AMC</option>
                      <option value="turnkey">Turnkey Project Procurement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Target Timeline / Delivery</label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium text-slate-800"
                    >
                      <option value="immediate">Immediate (1-2 Weeks)</option>
                      <option value="1month">Within 1 Month</option>
                      <option value="quarter">Next Quarter / Greenfield Project</option>
                      <option value="annual">Annual Rate Contract (ARC / AMC)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Product Specifications / Requirement Details *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="List specific items, estimated quantities, standard compliance required (IS/EN/ANSI), or project delivery location..."
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 resize-none"
                  />
                </div>

                {/* Honeypot field - hidden from users, filled by bots */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                  style={{ display: "none", position: "absolute", left: "-9999px" }}
                  aria-hidden="true"
                />

                {isError && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs" role="alert">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <p className="font-semibold mb-1">{errorMessage || "Email service key pending configuration. Don&apos;t worry—you can send your inquiry directly via WhatsApp with one click!"}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleWhatsAppSubmit}
                      className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-800 underline mt-2"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Click here to send via WhatsApp now →</span>
                    </button>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppSubmit}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send RFQ via WhatsApp</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Submitting Inquiry..." : "Submit via Email (RFQ)"}</span>
                  </button>
                </div>
              </form>
            )}

          </motion.div>

        </div>
      </div>
    </section>
  );
}