/**
 * Legal pages for both sites. Plain-language drafts written from how the sites
 * actually work (forms -> Supabase in Mumbai, WhatsApp, no tracking cookies yet).
 * They are not legal advice: the owner should have them reviewed before launch.
 */

export const legalUpdated = "20 December 2026";

export type LegalDoc = { title: string; intro: string; sections: { heading: string; body: string }[] };

export const privacy: LegalDoc = {
  title: "Privacy policy",
  intro:
    "This policy explains what Xane Media and Xane Experiences collect through these websites, why, and what you can ask us to do with it.",
  sections: [
    { heading: "Who we are", body: "Xane Media, 147/9 College Road, Dhalpur, Kullu, Himachal Pradesh 175101, India. Xane Experiences is part of Xane Media. Contact: xanemedia@gmail.com or +91 76500 07000." },
    { heading: "What we collect", body: "Only what you type into our forms: your name, phone number, email, business or property name, the services you are interested in and your message. We also record which page the form was sent from." },
    { heading: "Why we collect it", body: "To reply to your enquiry, prepare a quote and keep a record of our conversation. We do not sell your details or share them with advertisers." },
    { heading: "Where it is stored", body: "Form entries are stored in a secured database hosted by Supabase in Mumbai, India. Only Xane Media staff with an admin login can read them. If you choose to send your answers on WhatsApp, WhatsApp's own privacy policy also applies." },
    { heading: "How long we keep it", body: "We keep enquiries for as long as we are in contact with you and for up to three years after, unless you ask us to delete them sooner." },
    { heading: "Cookies", body: "These sites do not use advertising or tracking cookies. If we add analytics later, we will update this policy." },
    { heading: "Your choices", body: "You can ask to see, correct or delete the details you sent us by writing to xanemedia@gmail.com. We reply within 30 days." },
  ],
};

export const terms: LegalDoc = {
  title: "Terms of service",
  intro: "These terms cover the use of the Xane Media and Xane Experiences websites. Work for clients is covered by the written quote or agreement for that project.",
  sections: [
    { heading: "Using this website", body: "You may browse these websites and contact us through them. Please do not misuse the forms or try to access parts of the site that are not public." },
    { heading: "Quotes and projects", body: "Every project starts with a written quote. The scope, price, timeline and payment terms in that quote, once you accept it, are the agreement for that project." },
    { heading: "Content and names", body: "Text, design and images on these websites belong to Xane Media unless stated otherwise. Client names, photos and logos are shown with their permission and remain theirs." },
    { heading: "Accuracy", body: "We keep the information on this site up to date, but services and details can change. The written quote is what counts for any project." },
    { heading: "Governing law", body: "These terms are governed by the laws of India, with courts in Himachal Pradesh having jurisdiction." },
  ],
};

export const refunds: LegalDoc = {
  title: "Refund policy",
  intro: "Refunds depend on the project and are set out in each written quote. This page explains the general approach.",
  sections: [
    { heading: "Before work starts", body: "If you cancel after paying an advance and before work has started, we refund the advance, minus any costs already paid to third parties on your behalf, such as domains or software." },
    { heading: "During a project", body: "If a project stops part-way, you pay for the work completed up to that point, as set out in the quote, and receive the files for that work." },
    { heading: "Ad spend and third-party costs", body: "Money paid to Meta, Google, domain registrars or other platforms is paid to them directly and cannot be refunded by us." },
    { heading: "How to ask", body: "Write to xanemedia@gmail.com or WhatsApp +91 76500 07000 with your project name. We reply within 7 working days." },
  ],
};
