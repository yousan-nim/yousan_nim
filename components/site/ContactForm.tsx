"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "@/components/site/Icons";
import { services, site } from "@/data/site";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = value(formData, "name");
    const company = value(formData, "company");
    const subject = `Project enquiry from ${name}${company ? ` — ${company}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${value(formData, "email")}`,
      `Company: ${company || "Not provided"}`,
      `Service: ${value(formData, "service")}`,
      `Project stage: ${value(formData, "stage")}`,
      `Approximate budget: ${value(formData, "budget") || "Not provided"}`,
      `Target timeline: ${value(formData, "timeline") || "Not provided"}`,
      "",
      "Challenge and desired outcome:",
      value(formData, "message"),
    ].join("\n");

    setStatus("Your email application is opening. Review the message there before sending.");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label><span>Name *</span><input autoComplete="name" name="name" required /></label>
        <label><span>Work email *</span><input autoComplete="email" name="email" required type="email" /></label>
        <label><span>Company or organization</span><input autoComplete="organization" name="company" /></label>
        <label><span>Service *</span><select defaultValue="" name="service" required><option disabled value="">Select a service</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}<option value="Not sure yet">Not sure yet</option></select></label>
        <label><span>Project stage *</span><select defaultValue="" name="stage" required><option disabled value="">Select a stage</option><option>New idea</option><option>Requirements in progress</option><option>Existing product</option><option>Legacy modernization</option><option>Need ongoing engineering support</option></select></label>
        <label><span>Approximate budget</span><input name="budget" placeholder="Optional — currency and range" /></label>
        <label className="form-wide"><span>Target timeline</span><input name="timeline" placeholder="For example: launch in Q2 or flexible" /></label>
        <label className="form-wide"><span>Challenge and desired outcome *</span><textarea name="message" required rows={7} placeholder="What needs to change, who is affected, and what would a successful result look like?" /></label>
      </div>
      <div className="form-submit"><p>This form prepares an email on your device. Nothing is uploaded or stored by this website.</p><button className="button button-primary" type="submit">Prepare project email <ArrowUpRight className="icon" /></button></div>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
