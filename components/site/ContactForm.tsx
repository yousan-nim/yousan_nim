"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "@/components/site/Icons";
import type { Locale } from "@/data/i18n-common";
import { localizeService } from "@/data/i18n-content";
import { services, site } from "@/data/site";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

const formCopy = {
  en: {
    subject: "Project enquiry from",
    notProvided: "Not provided",
    status: "Your email application is opening. Review the message there before sending.",
    name: "Name *",
    email: "Work email *",
    company: "Company or organization",
    service: "Service *",
    selectService: "Select a service",
    unsure: "Not sure yet",
    stage: "Project stage *",
    selectStage: "Select a stage",
    stages: ["New idea", "Requirements in progress", "Existing product", "Legacy modernization", "Need ongoing engineering support"],
    budget: "Approximate budget",
    budgetPlaceholder: "Optional — currency and range",
    timeline: "Target timeline",
    timelinePlaceholder: "For example: launch in Q2 or flexible",
    message: "Challenge and desired outcome *",
    messagePlaceholder: "What needs to change, who is affected, and what would a successful result look like?",
    privacy: "This form prepares an email on your device. Nothing is uploaded or stored by this website.",
    submit: "Prepare project email",
    emailBody: { name: "Name", email: "Email", company: "Company", service: "Service", stage: "Project stage", budget: "Approximate budget", timeline: "Target timeline", message: "Challenge and desired outcome" },
  },
  th: {
    subject: "สอบถามโปรเจกต์จาก",
    notProvided: "ไม่ได้ระบุ",
    status: "กำลังเปิดแอปอีเมลของคุณ กรุณาตรวจสอบข้อความก่อนส่ง",
    name: "ชื่อ *",
    email: "อีเมลสำหรับติดต่อ *",
    company: "บริษัทหรือองค์กร",
    service: "บริการที่สนใจ *",
    selectService: "เลือกบริการ",
    unsure: "ยังไม่แน่ใจ",
    stage: "สถานะโปรเจกต์ *",
    selectStage: "เลือกสถานะ",
    stages: ["ไอเดียใหม่", "กำลังสรุป Requirement", "มีผลิตภัณฑ์เดิม", "ปรับปรุงระบบ Legacy", "ต้องการทีมวิศวกรรมดูแลต่อเนื่อง"],
    budget: "งบประมาณโดยประมาณ",
    budgetPlaceholder: "ไม่บังคับ — ระบุสกุลเงินและช่วงงบ",
    timeline: "ระยะเวลาที่ต้องการ",
    timelinePlaceholder: "เช่น เปิดใช้งานไตรมาส 2 หรือยืดหยุ่นได้",
    message: "ปัญหาและผลลัพธ์ที่ต้องการ *",
    messagePlaceholder: "อะไรที่ต้องเปลี่ยน ใครได้รับผลกระทบ และผลลัพธ์ที่สำเร็จควรเป็นอย่างไร?",
    privacy: "แบบฟอร์มนี้จะเตรียมอีเมลบนอุปกรณ์ของคุณ เว็บไซต์จะไม่อัปโหลดหรือจัดเก็บข้อมูล",
    submit: "เตรียมอีเมลโปรเจกต์",
    emailBody: { name: "ชื่อ", email: "อีเมล", company: "บริษัท", service: "บริการ", stage: "สถานะโปรเจกต์", budget: "งบประมาณโดยประมาณ", timeline: "ระยะเวลาที่ต้องการ", message: "ปัญหาและผลลัพธ์ที่ต้องการ" },
  },
} as const;

export function ContactForm({ locale = "en" }: { locale?: Locale }) {
  const [status, setStatus] = useState("");
  const copy = formCopy[locale];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = value(formData, "name");
    const company = value(formData, "company");
    const subject = `${copy.subject} ${name}${company ? ` — ${company}` : ""}`;
    const body = [
      `${copy.emailBody.name}: ${name}`,
      `${copy.emailBody.email}: ${value(formData, "email")}`,
      `${copy.emailBody.company}: ${company || copy.notProvided}`,
      `${copy.emailBody.service}: ${value(formData, "service")}`,
      `${copy.emailBody.stage}: ${value(formData, "stage")}`,
      `${copy.emailBody.budget}: ${value(formData, "budget") || copy.notProvided}`,
      `${copy.emailBody.timeline}: ${value(formData, "timeline") || copy.notProvided}`,
      "",
      `${copy.emailBody.message}:`,
      value(formData, "message"),
    ].join("\n");

    setStatus(copy.status);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label><span>{copy.name}</span><input autoComplete="name" name="name" required /></label>
        <label><span>{copy.email}</span><input autoComplete="email" name="email" required type="email" /></label>
        <label><span>{copy.company}</span><input autoComplete="organization" name="company" /></label>
        <label><span>{copy.service}</span><select defaultValue="" name="service" required><option disabled value="">{copy.selectService}</option>{services.map((service) => { const localized = localizeService(service, locale); return <option key={service.slug} value={localized.title}>{localized.title}</option>; })}<option value={copy.unsure}>{copy.unsure}</option></select></label>
        <label><span>{copy.stage}</span><select defaultValue="" name="stage" required><option disabled value="">{copy.selectStage}</option>{copy.stages.map((stage) => <option key={stage}>{stage}</option>)}</select></label>
        <label><span>{copy.budget}</span><input name="budget" placeholder={copy.budgetPlaceholder} /></label>
        <label className="form-wide"><span>{copy.timeline}</span><input name="timeline" placeholder={copy.timelinePlaceholder} /></label>
        <label className="form-wide"><span>{copy.message}</span><textarea name="message" required rows={7} placeholder={copy.messagePlaceholder} /></label>
      </div>
      <div className="form-submit"><p>{copy.privacy}</p><button className="button button-primary" type="submit">{copy.submit} <ArrowUpRight className="icon" /></button></div>
      <p className="form-status" role="status">{status}</p>
    </form>
  );
}
