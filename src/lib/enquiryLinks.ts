export const whatsappHref =
  "https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%27d%20like%20to%20enquire%20about%20a%20service.";
export const emailHref =
  "mailto:vexnovaservice@gmail.com?subject=VEXNOVA%20LABS%20service%20enquiry";

export type ProjectEnquiryDetails = {
  name: string;
  email: string;
  message: string;
  topics: readonly string[];
};

function encodeMailtoValue(value: string): string {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

export function buildProjectEnquiryHref({
  name,
  email,
  message,
  topics,
}: ProjectEnquiryDetails): string {
  const recipient = emailHref.slice("mailto:".length).split("?")[0];
  const body = [
    "Hello VEXNOVA LABS,",
    "",
    `Name: ${name.trim() || "Not provided"}`,
    `Email: ${email.trim() || "Not provided"}`,
    `Topic(s): ${topics.length > 0 ? topics.join(", ") : "Not selected"}`,
    "",
    "Project details:",
    message.trim() || "Not provided",
  ].join("\n");

  return `mailto:${recipient}?subject=${encodeMailtoValue("VEXNOVA LABS project enquiry")}&body=${encodeMailtoValue(body)}`;
}
