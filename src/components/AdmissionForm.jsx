"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { schoolData } from "@/data/schoolData";
import { DEFAULT_CLASS_LEVELS } from "@/data/classLevelDefaults";

const initialState = {
  parentName: "",
  studentName: "",
  classApplying: "",
  phone: "",
  email: "",
  message: "",
};

export default function AdmissionForm({ classLevels = DEFAULT_CLASS_LEVELS }) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const validate = () => {
    const next = {};
    if (!values.parentName.trim()) next.parentName = "Parent name is required.";
    if (!values.studentName.trim()) next.studentName = "Student name is required.";
    if (!values.classApplying) next.classApplying = "Please select a class.";
    if (!/^\d{10}$/.test(values.phone.trim()))
      next.phone = "Enter a valid 10-digit mobile number.";
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email))
      next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      "New admission enquiry from the website:",
      `Parent Name: ${values.parentName}`,
      `Student Name: ${values.studentName}`,
      `Class Applying For: ${values.classApplying}`,
      `Mobile Number: ${values.phone}`,
      values.email && `Email: ${values.email}`,
      values.message && `Message: ${values.message}`,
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
          Your admission enquiry is ready to send on WhatsApp. If it didn&apos;t
          open automatically, check your pop-up blocker.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-medium text-navy-900 underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          label="Parent Name"
          required
          name="parentName"
          value={values.parentName}
          onChange={handleChange}
          error={errors.parentName}
        />
        <Field
          label="Student Name"
          required
          name="studentName"
          value={values.studentName}
          onChange={handleChange}
          error={errors.studentName}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">
            Class Applying For <span className="text-maroon-600">*</span>
          </label>
          <select
            name="classApplying"
            value={values.classApplying}
            onChange={handleChange}
            className="w-full rounded-sm border border-paper-line bg-white px-4 py-3 text-sm focus:border-navy-900 outline-none"
          >
            <option value="">Select class</option>
            {classLevels.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.classApplying && (
            <p className="text-xs text-maroon-600 mt-1.5">{errors.classApplying}</p>
          )}
        </div>
        <Field
          label="Mobile Number"
          required
          name="phone"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
          type="tel"
        />
      </div>

      <Field
        label="Email"
        name="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        type="email"
      />

      <div>
        <label className="block text-sm font-medium text-ink-700 mb-1.5">
          Message
        </label>
        <textarea
          name="message"
          rows={4}
          value={values.message}
          onChange={handleChange}
          className="w-full rounded-sm border border-paper-line bg-white px-4 py-3 text-sm focus:border-navy-900 outline-none resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 text-white px-8 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors"
      >
        Submit Enquiry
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
        className="w-full rounded-sm border border-paper-line bg-white px-4 py-3 text-sm focus:border-navy-900 outline-none"
      />
      {error && <p className="text-xs text-maroon-600 mt-1.5">{error}</p>}
    </div>
  );
}
