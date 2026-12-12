"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/data/site-config";
import {
  ArrowUpRight,
  Mail,
  MessageSquare,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { PricingPlan, formatPlanPrice } from "@/data/pricing";

interface ContactSectionProps {
  initialPackage?: string;
  plans?: PricingPlan[];
  currencySymbol?: string;
  showPrices?: boolean;
}

function getBudgetOptions(currencySymbol: string, showPrices: boolean) {
  if (!showPrices) {
    return [
      { value: "Short-Form Monthly Retainer", label: "Short-Form Monthly Retainer" },
      { value: "Long-Form YouTube Package", label: "Long-Form YouTube Package" },
      { value: "Single Commercial / Launch", label: "Single Commercial / Launch" },
      { value: "Full Studio Retainer", label: "Full Studio Retainer" },
    ];
  }
  const sym = (currencySymbol || "$").trim() || "$";
  if (sym === "₹") {
    return [
      { value: "Under ₹25,000", label: "Under ₹25,000 / month" },
      { value: "₹25,000 - ₹75,000", label: "₹25,000 - ₹75,000 / month" },
      { value: "₹75,000 - ₹1,50,000", label: "₹75,000 - ₹1,50,000 / month" },
      { value: "₹1,50,000+", label: "₹1,50,000+ / Custom Retainer" },
    ];
  }
  return [
    { value: `Under ${sym}1,000`, label: `Under ${sym}1,000 / month` },
    { value: `${sym}1,000 - ${sym}3,000`, label: `${sym}1,000 - ${sym}3,000 / month` },
    { value: `${sym}3,000 - ${sym}5,000`, label: `${sym}3,000 - ${sym}5,000 / month` },
    { value: `${sym}5,000+`, label: `${sym}5,000+ / Custom Retainer` },
  ];
}

function getPlanOptionLabel(
  plan: PricingPlan,
  currencySymbol: string,
  showPrices: boolean
) {
  if (!showPrices) {
    return `${plan.name} — ${plan.volume}`;
  }
  return `${plan.name} — ${plan.volume} (${formatPlanPrice(plan.price, currencySymbol)})`;
}

export function ContactSection({
  initialPackage,
  plans,
  currencySymbol = "$",
  showPrices = true,
}: ContactSectionProps = {}) {
  const activeCurrency = (currencySymbol || "$").trim() || "$";
  const budgetOptions = getBudgetOptions(activeCurrency, showPrices);
  const firstPlanLabel =
    plans && plans.length > 0
      ? getPlanOptionLabel(plans[0], activeCurrency, showPrices)
      : "Starter (30 Reels)";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: initialPackage || firstPlanLabel,
    budget: budgetOptions[1].value,
    message: "",
    website_honeypot: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (initialPackage) {
      const matchedPlan = plans?.find(
        (p) => p.name.toLowerCase() === initialPackage.toLowerCase()
      );
      const nextScope = matchedPlan
        ? getPlanOptionLabel(matchedPlan, activeCurrency, showPrices)
        : initialPackage;
      setFormData((prev) => ({ ...prev, projectType: nextScope }));
    }
  }, [initialPackage, plans, activeCurrency, showPrices]);

  useEffect(() => {
    setFormData((prev) => {
      const hasBudgetMatch = budgetOptions.some((b) => b.value === prev.budget);
      return hasBudgetMatch ? prev : { ...prev, budget: budgetOptions[1].value };
    });
  }, [activeCurrency, showPrices]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(
          data.error ||
            "Unable to deliver message automatically. You can send it directly through your mail app below."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network connection error. You can click below to open your email client directly."
      );
    }
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nSelected Scope: ${formData.projectType}\nEstimated Budget: ${formData.budget}\nProject Details:\n${formData.message}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      className="section-editorial bg-[#151C19] relative overflow-hidden select-none border-b border-[#1F2A25]"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: EDITORIAL CONVERSION HEADLINE & DIRECT CHANNELS */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[5px] bg-[#1B2420] border border-[#2A3832] mb-5 type-timecode text-[#CBD6D0]">
              <span className="text-[#00E5A0] font-bold">09</span>
              <span className="text-[#2A3832]">/</span>
              <span>GET IN TOUCH</span>
            </div>

            <h2 id="contact-title" className="type-section-title text-[#F5F7F6] mb-5">
              LET&apos;S MAKE YOUR <br />
              <span className="font-editorial text-[#00E5A0] lowercase">
                next great video.
              </span>
            </h2>

            <p className="type-body text-[#CBD6D0] max-w-md mb-8">
              Ready to upgrade your videos? Message us directly on WhatsApp or submit your project brief below.
            </p>

            {/* Direct Channels */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 mb-8">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] active:bg-[#00B880] text-[#090D0B] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors duration-200 flex items-center justify-center sm:justify-between gap-3 group min-h-[48px]"
              >
                <span className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp ({siteConfig.contact.whatsappDisplay})</span>
                </span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>

              <a
                href={siteConfig.contact.phoneUrl || `tel:${siteConfig.contact.whatsappNumber}`}
                className="px-6 py-3.5 rounded-[5px] bg-[#1B2420] hover:bg-[#222D28] text-[#F5F7F6] border border-[#2A3832] hover:border-[#1B5E47] font-sans font-medium text-xs uppercase tracking-[0.08em] transition-colors duration-200 flex items-center justify-center sm:justify-between gap-3 min-h-[48px]"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#00E5A0]" />
                  <span>Call: {siteConfig.contact.whatsappDisplay}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9BAAA2]" />
              </a>
            </div>

            <div className="pt-6 border-t border-[#1F2A25] space-y-2">
              <div className="type-timecode text-[#9BAAA2]">DIRECT STUDIO DESK</div>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-sm font-mono text-[#00E5A0] hover:text-[#63F5C2] transition-colors inline-block"
              >
                {siteConfig.contact.email}
              </a>
              <p className="text-xs font-sans text-[#9BAAA2] pt-1">
                {siteConfig.contact.turnaroundNotice}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: PROJECT BRIEF FORM */}
          <div className="lg:col-span-7 bg-[#1B2420] border border-[#2A3832] rounded-[10px] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#1F2A25] type-timecode text-[#9BAAA2]">
              <span className="text-[#F5F7F6]">SUBMIT PROJECT BRIEF</span>
              <span className="text-[#00E5A0]">REPLIES WITHIN 24 HOURS</span>
            </div>

            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="text-center py-10 px-4 space-y-5"
              >
                <div className="w-14 h-14 rounded-[8px] bg-[#151C19] border border-[#00E5A0]/60 flex items-center justify-center mx-auto text-[#00E5A0]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="type-card-title text-[#F5F7F6]">
                  Project Brief Delivered
                </h3>
                <p className="text-sm font-sans text-[#CBD6D0] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-[#F5F7F6] font-medium">{formData.name}</span>. Your brief has been sent directly to our lead editor. We&apos;ll review your requirements and reply to{" "}
                  <span className="text-[#00E5A0] font-medium">{formData.email}</span> within 24 hours.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setFormData({
                        name: "",
                        email: "",
                        projectType: initialPackage || "Starter (30 Reels)",
                        budget: "$1,000 - $3,000",
                        message: "",
                        website_honeypot: "",
                      });
                    }}
                    className="px-6 py-3 rounded-[5px] bg-[#151C19] hover:bg-[#222D28] border border-[#2A3832] text-xs font-sans font-medium uppercase tracking-wider text-[#F5F7F6] transition-colors"
                  >
                    Send Another Brief
                  </button>
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] text-[#090D0B] text-xs font-sans font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Bot Honeypot */}
                <div
                  style={{
                    position: "absolute",
                    left: "-9999px",
                    top: "-9999px",
                    opacity: 0,
                    pointerEvents: "none",
                  }}
                  aria-hidden="true"
                >
                  <label htmlFor="website_honeypot">Website (leave empty)</label>
                  <input
                    id="website_honeypot"
                    type="text"
                    name="website_honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website_honeypot}
                    onChange={(e) =>
                      setFormData({ ...formData, website_honeypot: e.target.value })
                    }
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="p-4 rounded-[6px] bg-[#090D0B] border border-[#C96860]/60 text-xs font-sans text-[#C96860] space-y-2"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-[#C96860] shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={handleMailtoFallback}
                        className="text-xs font-mono text-[#00E5A0] underline hover:text-[#63F5C2]"
                      >
                        Send directly via your Mail app ↗
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-sans font-medium text-[#CBD6D0] mb-2"
                    >
                      Full Name <span className="text-[#00E5A0]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Rivers"
                      disabled={status === "loading"}
                      className="w-full px-4 rounded-[6px] bg-[#090D0B] border border-[#2A3832] text-[#F5F7F6] text-sm font-sans placeholder-[#9BAAA2] focus:outline-none focus:border-[#00E5A0] transition-colors min-h-[48px] disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-sans font-medium text-[#CBD6D0] mb-2"
                    >
                      Work Email Address <span className="text-[#00E5A0]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@brand.com"
                      disabled={status === "loading"}
                      className="w-full px-4 rounded-[6px] bg-[#090D0B] border border-[#2A3832] text-[#F5F7F6] text-sm font-sans placeholder-[#9BAAA2] focus:outline-none focus:border-[#00E5A0] transition-colors min-h-[48px] disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-scope"
                      className="block text-xs font-sans font-medium text-[#CBD6D0] mb-2"
                    >
                      Scope / Retainer Level
                    </label>
                    <select
                      id="contact-scope"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      disabled={status === "loading"}
                      className="w-full px-4 rounded-[6px] bg-[#090D0B] border border-[#2A3832] text-[#F5F7F6] text-sm font-sans focus:outline-none focus:border-[#00E5A0] transition-colors cursor-pointer min-h-[48px] disabled:opacity-50"
                    >
                      {plans && plans.length > 0 ? (
                        plans.map((p) => {
                          const label = getPlanOptionLabel(p, activeCurrency, showPrices);
                          return (
                            <option key={p.id} value={label} className="bg-[#1B2420] text-[#F5F7F6]">
                              {label}
                            </option>
                          );
                        })
                      ) : (
                        <>
                          <option value="Starter (30 Reels)" className="bg-[#1B2420] text-[#F5F7F6]">
                            Starter — 30 Reels / mo ($299)
                          </option>
                          <option value="Growth (60 Reels)" className="bg-[#1B2420] text-[#F5F7F6]">
                            Growth — 60 Reels / mo ($499)
                          </option>
                          <option value="VIP Retainer (Custom)" className="bg-[#1B2420] text-[#F5F7F6]">
                            VIP Retainer — Custom Volume (CUSTOM)
                          </option>
                          <option value="Commercial / Single Master Cut" className="bg-[#1B2420] text-[#F5F7F6]">
                            Commercial / Single Master Cut
                          </option>
                          <option value="YouTube Longform Retainer" className="bg-[#1B2420] text-[#F5F7F6]">
                            YouTube Longform Retainer
                          </option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-sans font-medium text-[#CBD6D0] mb-2"
                    >
                      {showPrices ? "Estimated Budget" : "Engagement Format"}
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      disabled={status === "loading"}
                      className="w-full px-4 rounded-[6px] bg-[#090D0B] border border-[#2A3832] text-[#F5F7F6] text-sm font-sans focus:outline-none focus:border-[#00E5A0] transition-colors cursor-pointer min-h-[48px] disabled:opacity-50"
                    >
                      {budgetOptions.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className="bg-[#1B2420] text-[#F5F7F6]"
                        >
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-sans font-medium text-[#CBD6D0] mb-2"
                  >
                    Project Overview &amp; References
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={status === "loading"}
                    placeholder="Describe your content format, reference channels, or current volume..."
                    className="w-full px-4 py-3 rounded-[6px] bg-[#090D0B] border border-[#2A3832] text-[#F5F7F6] text-sm font-sans placeholder-[#9BAAA2] focus:outline-none focus:border-[#00E5A0] transition-colors resize-none min-h-[104px] disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-4 px-6 rounded-[5px] bg-[#00E5A0] hover:bg-[#63F5C2] active:bg-[#00B880] disabled:opacity-50 text-[#090D0B] font-sans font-semibold text-xs uppercase tracking-[0.08em] transition-colors duration-200 flex items-center justify-center gap-2 min-h-[48px] cursor-pointer disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Delivering Brief...</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" />
                      <span>Send Project Brief</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
