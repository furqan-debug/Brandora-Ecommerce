"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal immediate>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-heading text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-sm text-[#64748B] sm:text-base">
            Have a question about an order, shipping, or product compatibility?
            Reach out and our team will respond within one business day.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Reveal variant="flip-up" delayMs={0} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#0F172A]">
              Address
            </h2>
            <p className="mt-2 text-sm text-[#334155]">
              San Francisco, CA
            </p>
          </div>
        </Reveal>

        <Reveal variant="flip-up" delayMs={90} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#0F172A]">
              Email Support
            </h2>
            <a
              href="mailto:info@brandoraecommerce.com"
              className="mt-2 max-w-full break-all text-sm font-medium text-[#4F46E5] hover:underline"
            >
              info@brandoraecommerce.com
            </a>
          </div>
        </Reveal>

        <Reveal variant="flip-up" delayMs={180} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
              <Clock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#0F172A]">
              Support Hours
            </h2>
            <p className="mt-2 text-sm text-[#334155]">
              Mon – Fri, 9:00 AM – 6:00 PM EST
            </p>
          </div>
        </Reveal>
      </div>

      {/* Contact Form */}
      <Reveal variant="blur-up" delayMs={120}>
        <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-xs sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-[#0F172A]">
            Get in Touch with Us
          </h2>

          {submitted ? (
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#EEF2FF] p-5 text-[#0F172A]">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#4F46E5]" />
              <div>
                <p className="font-heading text-sm font-bold">Message Received</p>
                <p className="text-xs text-[#334155]">
                  Thank you for contacting Brandora Ecommerce. We&apos;ll get
                  back to you shortly.
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-6 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Name"
                  className="w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
                />
                <input
                  required
                  type="email"
                  placeholder="E-mail"
                  className="w-full min-w-0 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder-[#64748B] outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#4F46E5] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#4338CA]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </div>
  );
}
