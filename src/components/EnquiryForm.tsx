"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import {
  enquirySchema,
  enquiryTypes,
  type EnquiryFormValues,
} from "@/lib/schemas/enquiry";

export default function EnquiryForm() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      enquiryType: "",
      currentVisaStatus: "",
      visaExpiryDate: "",
      message: "",
      privacyConsent: false,
      website: "",
    },
  });

  async function onSubmit(data: EnquiryFormValues) {
    setSubmitStatus("idle");
    setServerMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitStatus("error");
        setServerMessage(
          result.error ||
            "We could not send your enquiry right now. Please try again or email info@immiway.com.au."
        );
        return;
      }

      setSubmitStatus("success");
      setServerMessage(
        "Thank you for your enquiry. Sandip Patel will review your details and get back to you."
      );
      reset();
    } catch {
      setSubmitStatus("error");
      setServerMessage(
        "A network error occurred. Please try again or contact us directly at info@immiway.com.au."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-semibold text-navy"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register("name")}
            aria-invalid={!!errors.name}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-semibold text-navy"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            aria-invalid={!!errors.email}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-semibold text-navy"
          >
            Phone / Mobile <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            placeholder="04XX XXX XXX"
            {...register("phone")}
            aria-invalid={!!errors.phone}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600" role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="block text-sm font-semibold text-navy"
          >
            Enquiry Type <span className="text-red-600">*</span>
          </label>
          <select
            id="enquiry-type"
            {...register("enquiryType")}
            aria-invalid={!!errors.enquiryType}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          >
            <option value="">Select a visa or service...</option>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p className="mt-1 text-xs text-red-600" role="alert">
              {errors.enquiryType.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-visa-status"
            className="block text-sm font-semibold text-navy"
          >
            Current Visa Status <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-visa-status"
            type="text"
            placeholder="e.g. Subclass 485, Offshore, Student 500"
            {...register("currentVisaStatus")}
            aria-invalid={!!errors.currentVisaStatus}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
          {errors.currentVisaStatus && (
            <p className="mt-1 text-xs text-red-600" role="alert">
              {errors.currentVisaStatus.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-visa-expiry"
            className="block text-sm font-semibold text-navy"
          >
            Visa Expiry Date <span className="text-xs font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="enquiry-visa-expiry"
            type="date"
            {...register("visaExpiryDate")}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-sm font-semibold text-navy"
        >
          How Can We Help? <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          placeholder="Briefly describe your background, goals, or any questions you have..."
          {...register("message")}
          aria-invalid={!!errors.message}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            {...register("privacyConsent")}
            aria-invalid={!!errors.privacyConsent}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal focus:ring-teal"
          />
          <span>
            I agree to Immi Way Migration Services collecting and using my details
            to respond to this enquiry in line with the{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-teal underline hover:text-teal-dark"
            >
              Privacy Policy
            </Link>
            . <span className="text-red-600">*</span>
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1 text-xs text-red-600" role="alert">
            {errors.privacyConsent.message}
          </p>
        )}
      </div>

      {submitStatus === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-teal/30 bg-teal/10 p-4 text-sm text-navy"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      {submitStatus === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-xs hover:bg-gold-hover transition-colors disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}

