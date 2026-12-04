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
          <h1 className="font-heading text-3xl font-extrabold text-[#112D32] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-sm text-[#6E6658] sm:text-base">
            Have a question about an order, shipping, or product compatibility?
            Reach out and our team will respond within one business day.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Reveal variant="flip-up" delayMs={0} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#88BDBC]/40 bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF4F4] text-[#254E58]">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#112D32]">
              Headquarters
            </h2>
            <p className="mt-2 text-sm text-[#4F4A41]">
              BrandoraEcommerceLLC · United States
            </p>
          </div>
        </Reveal>

        <Reveal variant="flip-up" delayMs={90} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#88BDBC]/40 bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF4F4] text-[#254E58]">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#112D32]">
              Email Support
            </h2>
            <a
              href="mailto:contact@brandoraecommercellc.com"
              className="mt-2 max-w-full break-all text-sm font-medium text-[#254E58] hover:underline"
            >
              contact@brandoraecommercellc.com
            </a>
          </div>
        </Reveal>

        <Reveal variant="flip-up" delayMs={180} className="h-full">
          <div className="flex h-full flex-col items-center rounded-2xl border border-[#88BDBC]/40 bg-white p-6 text-center shadow-xs lg:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF4F4] text-[#254E58]">
              <Clock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-heading text-base font-bold text-[#112D32]">
              Support Hours
            </h2>
            <p className="mt-2 text-sm text-[#4F4A41]">
              Mon – Fri, 9:00 AM – 6:00 PM EST
            </p>
          </div>
        </Reveal>
      </div>

      {/* Contact Form */}
      <Reveal variant="blur-up" delayMs={120}>
        <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-[#88BDBC]/40 bg-white p-8 shadow-xs sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-[#112D32]">
            Get in Touch with Us
          </h2>

          {submitted ? (
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#EBF4F4] p-5 text-[#112D32]">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#254E58]" />
              <div>
                <p className="font-heading text-sm font-bold">Message Received</p>
                <p className="text-xs text-[#4F4A41]">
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
                  className="w-full min-w-0 rounded-xl border border-[#88BDBC]/50 bg-[#FAFDFD] px-4 py-3 text-sm text-[#112D32] placeholder-[#6E6658] outline-none focus:border-[#254E58]"
                />
                <input
                  required
                  type="email"
                  placeholder="E-mail"
                  className="w-full min-w-0 rounded-xl border border-[#88BDBC]/50 bg-[#FAFDFD] px-4 py-3 text-sm text-[#112D32] placeholder-[#6E6658] outline-none focus:border-[#254E58]"
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-[#88BDBC]/50 bg-[#FAFDFD] px-4 py-3 text-sm text-[#112D32] placeholder-[#6E6658] outline-none focus:border-[#254E58]"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#254E58] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#112D32] hover:text-[#88BDBC]"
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
