import { SITE } from "@/lib/site";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact | Hannigan's Property Maintenance, LLC",
  description: "Request a quote or call/text Hannigan's Property Maintenance in York, Maine.",
};

export default function ContactPage() {
  return (
    <ContactClient
      phoneTel={SITE.phoneTel}
      phoneDisplay={SITE.phoneDisplay}
      email={SITE.email}
      town={SITE.town}
      serviceAreaShort={SITE.serviceAreaShort}
      textTel={(SITE as any).textTel ?? SITE.phoneTel}
    />
  );
}
