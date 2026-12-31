"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";

export function WaitlistSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Jaffna / யாழ்ப்பாணம்");
  const [role, setRole] = useState<"buyer" | "seller" | "both">("buyer");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="waitlist"
      className="pt-4 sm:pt-6 pb-12 sm:pb-20 bg-linen border-b border-border-warm"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-cream border border-border-warm rounded-sm p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-crimson mb-1.5">
                {t.marketplace.formEyebrow}
              </p>
              <h3 className="font-serif text-xl sm:text-3xl font-bold text-ink leading-snug">
                {t.marketplace.formTitle}
              </h3>
              <p className="text-sm text-ink-muted mt-2.5 leading-relaxed">
                {t.marketplace.formSubtitle}
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="bg-emerald-ceylon/10 border border-emerald-ceylon/30 rounded-sm p-5 sm:p-6 text-ink">
                  <p className="font-serif text-lg sm:text-xl font-bold text-emerald-ceylon mb-1.5">
                    {t.marketplace.successTitle}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {t.marketplace.successBody(
                      name,
                      t.marketplace.roles[role],
                      district,
                      phone
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                    }}
                    className="mt-4 text-xs font-semibold text-crimson underline cursor-pointer min-h-[36px]"
                  >
                    {t.marketplace.registerAnother}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <div>
                    <label
                      htmlFor="waitlist-name"
                      className="block text-xs font-semibold text-ink-muted mb-1.5"
                    >
                      {t.marketplace.nameLabel}
                    </label>
                    <input
                      id="waitlist-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.marketplace.namePlaceholder}
                      className="w-full bg-parchment border border-border-warm rounded-sm px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-crimson min-h-[46px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-phone"
                      className="block text-xs font-semibold text-ink-muted mb-1.5"
                    >
                      {t.marketplace.phoneLabel}
                    </label>
                    <input
                      id="waitlist-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07X XXX XXXX"
                      className="w-full bg-parchment border border-border-warm rounded-sm px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-crimson min-h-[46px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-district"
                      className="block text-xs font-semibold text-ink-muted mb-1.5"
                    >
                      {t.marketplace.districtLabel}
                    </label>
                    <select
                      id="waitlist-district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full bg-parchment border border-border-warm rounded-sm px-3.5 py-3 text-sm text-ink focus:outline-none focus:border-crimson min-h-[46px]"
                    >
                      <option>Jaffna / யாழ்ப்பாணம்</option>
                      <option>Mannar / மன்னார்</option>
                      <option>Kilinochchi / கிளிநொச்சி</option>
                      <option>Vavuniya / வவுனியா</option>
                      <option>Mullaitivu / முல்லைத்தீவு</option>
                      <option>Puttalam / Chilaw</option>
                      <option>Gampaha / Negombo</option>
                      <option>Kurunegala / குருநாகல்</option>
                      <option>Matara / Southern</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-ink-muted mb-1.5">
                      {t.marketplace.roleLabel}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(["buyer", "seller", "both"] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setRole(option)}
                          className={`py-2.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer min-h-[46px] ${
                            role === option
                              ? "bg-ink text-cream border-ink"
                              : "bg-parchment text-ink-muted border-border-warm hover:border-ink/40"
                          }`}
                        >
                          {t.marketplace.roles[option]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2 pt-1">
                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-crimson hover:bg-crimson-dark text-cream font-semibold text-sm px-7 py-3.5 rounded-sm border border-crimson-dark transition-colors cursor-pointer min-h-[48px]"
                    >
                      {t.marketplace.submitBtn}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
