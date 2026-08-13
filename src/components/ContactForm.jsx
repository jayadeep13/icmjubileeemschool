"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { schoolData } from "@/data/schoolData";

const initialState = { name: "", phone: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Name is required.";
    if (!/^\d{10}$/.test(values.phone.trim()))
      next.phone = "Enter a valid 10-digit mobile number.";
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email))
      next.email = "Enter a valid email address.";
    if (!values.message.trim()) next.message = "Please add a short message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      "New enquiry from the website:",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      values.email && `Email: ${values.email}`,
      values.subject && `Subject: ${values.subject}`,
      `Message: ${values.message}`,
    ].filter(Boolean);

    const waUrl = `https://wa.me/${schoolData.contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setStatus("success");
    setValues(initialState);
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-600/20 rounded-md p-8 text-center">
        <CheckCircle2 className="mx-auto text-green-700 mb-3" size={36} />
        <h3 className="font-display text-xl font-semibold text-navy-950 mb-2">
          Opening WhatsApp…
        </h3>
        <p className="text-sm text-ink-500">
          Your message is ready to send on WhatsApp. If it didn&apos;t open
          automatically, check your pop-up blocker.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-medium text-navy-900 underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Name" required name="name" value={values.name} onChange={handleChange} error={errors.name} />
        <Field label="Phone" required name="phone" type="tel" value={values.phone} onChange={handleChange} error={errors.phone} />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} />
        <Field label="Subject" name="subject" value={values.subject} onChange={handleChange} />
      </div>
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Message <span className="text-maroon-600">*</span>
        </label>
        <textarea
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          className="w-full rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none resize-none"
        />
        {errors.message && <p className="text-xs text-maroon-600 mt-1.5">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-8 py-3.5 text-sm font-semibold shadow-[0_2px_8px_rgba(16,28,71,0.18)] hover:bg-navy-800 hover:shadow-[0_4px_14px_rgba(16,28,71,0.24)] transition-all"
      >
        Send Enquiry
      </button>
    </form>
  );
}

function Field({ label, name, value, onChange, error, required, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink-700 mb-1.5">
        {label} {required && <span className="text-maroon-600">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-md border border-paper-line bg-paper-soft/40 px-4 py-3 text-sm transition-colors focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-gold-400/30 outline-none"
      />
      {error && <p className="text-xs text-maroon-600 mt-1.5">{error}</p>}
    </div>
  );
}
