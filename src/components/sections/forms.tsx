"use client";

import { useEffect, useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { mailto, site } from "@/content/site";

/*
 * Forms hand the message to the visitor's email app, addressed to LHO, so the site
 * needs no server or third-party account. To receive submissions directly instead,
 * swap openMail() for a POST to a form service or a Next.js route handler.
 */
function openMail(subject: string, body: string) {
  window.location.href = mailto(subject, body);
}

function FormSuccess({ onReset, label }: { onReset: () => void; label: string }) {
  return (
    <div className="flex flex-col items-center py-10 text-center" role="status">
      <span className="grid size-20 animate-scale-in place-items-center rounded-full bg-secondary-soft text-secondary">
        <CircleCheck className="size-10" />
      </span>
      <h3 className="mt-6 text-2xl font-medium text-foreground">Thank you!</h3>
      <p className="mt-2 max-w-sm text-muted-foreground">
        Your email app should now be open with your message ready. Press <strong>send</strong> to reach us at{" "}
        <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>
      <p className="mt-4 font-display text-lg italic text-secondary">{site.motto}</p>
      <Button variant="outline" className="mt-6" onClick={onReset}>
        {label}
      </Button>
    </div>
  );
}

function read(form: HTMLFormElement) {
  return Object.fromEntries(new FormData(form)) as Record<string, string>;
}

export const contactTopics = {
  general: "General enquiry",
  volunteering: "Volunteering",
  partnering: "Partnership",
  donating: "Donation / giving",
  "in-kind": "In-kind support (items)",
  membership: "Membership",
  media: "Press & media",
} as const;

type Topic = keyof typeof contactTopics;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState<Topic>("general");

  // Links such as /contact?topic=volunteering preselect the topic.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    if (requested && requested in contactTopics) setTopic(requested as Topic);
  }, []);

  if (sent) return <FormSuccess onReset={() => setSent(false)} label="Send another message" />;

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const { name, email, subject, message } = read(e.currentTarget);
        openMail(
          `[${contactTopics[topic]}] ${subject}`,
          `Hello ${site.name},\n\nMy name is ${name} and my email is ${email}.\n\n${message}\n\nBest regards,\n${name}`,
        );
        setSent(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="c-name">
          <Input id="c-name" name="name" autoComplete="name" required maxLength={100} />
        </Field>
        <Field label="Email address" htmlFor="c-email">
          <Input id="c-email" name="email" type="email" autoComplete="email" required maxLength={255} />
        </Field>
      </div>
      <Field label="Topic" htmlFor="c-topic">
        <Select id="c-topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value as Topic)}>
          {Object.entries(contactTopics).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Subject" htmlFor="c-subject">
        <Input id="c-subject" name="subject" placeholder="How can we help?" required maxLength={150} />
      </Field>
      <Field label="Message" htmlFor="c-message">
        <Textarea id="c-message" name="message" rows={6} placeholder="Tell us more…" required maxLength={4000} />
      </Field>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        <Send /> Send message
      </Button>
    </form>
  );
}
