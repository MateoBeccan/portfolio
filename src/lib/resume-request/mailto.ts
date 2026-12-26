import type { Dictionary } from "@/i18n/dictionary";
import type { ResumeRequestInput } from "./types";

export function prepareEmail(recipient: string, copy: Dictionary["resume"], input: ResumeRequestInput) {
  // Only trusted configuration supplies headers. Visitor values belong exclusively in the body.
  if (/[\r\n?&#%]/.test(recipient) || /[\r\n]/.test(copy.subject)) throw new Error("Invalid mail header");
  const { labels, reasons, greeting, closing } = copy.form;
  const lines = [
    greeting, "",
    `${labels.fullName}: ${input.fullName}`,
    `${labels.email}: ${input.email}`,
    ...(input.company ? [`${labels.company}: ${input.company}`] : []),
    `${labels.locale}: ${copy.languages[input.locale]}`,
    `${labels.reason}: ${reasons[input.reason]}`,
    ...(input.message ? ["", input.message] : []),
    "", closing,
  ];
  const body = lines.join("\n").replace(/\r\n?|\n/g, "\r\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
}
