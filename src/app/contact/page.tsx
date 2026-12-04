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
          <h1 className="font-heading text-3xl font-extrabold text-[#07152F] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-sm text-[#202938]/75 sm:text-base">
            Have a question about an order, shipping, or any product in our
            catalog? Reach out and our team will respond within one business day.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Reveal variant="flip-up" delayMs={0} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#E2E6ED] bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07152F] text-[#C8F500]">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#07152F]">
              Address
            </h2>
            <p className="mt-2 text-sm text-[#202938]">
              San Francisco, CA
            </p>
          </div>
        </Reveal>

        <Reveal variant="flip-up" delayMs={90} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#E2E6ED] bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07152F] text-[#C8F500]">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#07152F]">
              Email Support
            </h2>
            <a
              href="mailto:info@brandoraecommerce.com"
              className="mt-2 max-w-full break-all text-sm font-semibold text-[#07152F] underline decoration-[#C8F500] decoration-2 underline-offset-4 hover:text-[#202938]"
            >
              info@brandoraecommerce.com
            </a>
          </div>
        </Reveal>

        <Reveal variant="flip-up" delayMs={180} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#E2E6ED] bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#07152F] text-[#C8F500]">
              <Clock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#07152F]">
              Support Hours
            </h2>
            <p className="mt-2 text-sm text-[#202938]">
              Mon – Fri, 9:00 AM – 6:00 PM EST
            </p>
          </div>
        </Reveal>
      </div>

      {/* Contact Form */}
      <Reveal variant="blur-up" delayMs={120}>
        <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-[#E2E6ED] bg-white p-8 shadow-xs sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-[#07152F]">
            Get in Touch with Us
          </h2>

          {submitted ? (
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#07152F] p-5 text-white">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#C8F500]" />
              <div>
                <p className="font-heading text-sm font-bold">Message Received</p>
                <p className="text-xs text-[#F3F5F8]/80">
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
                  className="w-full min-w-0 rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
                />
                <input
                  required
                  type="email"
                  placeholder="E-mail"
                  className="w-full min-w-0 rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-[#D5DBE3] bg-[#F3F5F8] px-4 py-3 text-sm text-[#07152F] placeholder-[#202938]/60 outline-none transition focus:border-[#07152F] focus:bg-white"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#C8F500] px-6 py-3.5 text-sm font-bold text-[#07152F] shadow-md transition hover:bg-[#b8e200]"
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
