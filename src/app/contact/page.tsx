import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { ContactDetails } from "@/components/sections/contact-details";
import { ContactForm } from "@/components/sections/forms";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Lenity Hearts Organisation, based in Luweero District with an office in Kampala, Uganda — about volunteering, partnerships, our programmes or anything else.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        eyebrow="Contact us"
        title="We'd love to hear from you"
        description="Whether you're interested in volunteering, partnering with us, or learning more about our programmes, we're here to connect."
      />
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-3xl font-medium text-primary">Get in touch</h2>
            <p className="mt-3 text-muted-foreground">Reach us directly, or send a message using the form.</p>
            <div className="mt-8">
              <ContactDetails />
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-7 shadow-[0_24px_60px_-30px_hsl(214_60%_20%/0.45)] md:p-10">
            <h2 className="text-2xl font-medium text-foreground">Send us a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Submitting opens your email app with the message ready to send.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
