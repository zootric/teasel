import type { Product } from "@/data/types";

/**
 * Shared by the enquiry form (browser) and /api/enquiry (server): the field model, per piece options,
 * validation, and the mailto fallback. Every string is from docs/revamp/COPY.md section 3.
 * Validation is forgiving about input (Postel): spaces, case and punctuation are accepted and tidied,
 * and the server holds exactly the same rules.
 */

export type FieldKey = "name" | "email" | "phone" | "place" | "quantity" | "finish" | "length" | "message";

export type EnquiryValues = Record<FieldKey, string>;
export type EnquiryErrors = Partial<Record<FieldKey, string>>;

/** Field order, which is also the order the first invalid field is chosen in. */
export const FIELD_ORDER: FieldKey[] = ["name", "email", "phone", "place", "quantity", "finish", "length", "message"];

export const MAX_MESSAGE = 1000;
export const MAX_QUANTITY = 12;
export const FINISHES = ["Natural oil", "Smoked oil"] as const;

export type EnquiryOptions = {
  finish: boolean;
  length: null | { kind: "select"; options: string[] } | { kind: "text"; initial: string; hint: string };
  quantityHint?: string;
};

const OPTIONS: Record<string, EnquiryOptions> = {
  "fallow-table": {
    finish: true,
    length: { kind: "select", options: ["220 cm, seats six to eight", "180 cm, seats six"] },
  },
  "furrow-bench": {
    finish: true,
    length: { kind: "text", initial: "130 cm", hint: "130 cm, or a custom length up to 180 cm" },
  },
  "tansy-chair": { finish: false, length: null, quantityHint: "Sold singly or in sets of four." },
};

export function optionsFor(slug: string): EnquiryOptions {
  return OPTIONS[slug] ?? { finish: false, length: null };
}

export function initialValues(slug: string): EnquiryValues {
  const options = optionsFor(slug);
  return {
    name: "",
    email: "",
    phone: "",
    place: "",
    quantity: "1",
    finish: options.finish ? FINISHES[0] : "",
    length: options.length ? (options.length.kind === "select" ? options.length.options[0] : options.length.initial) : "",
    message: "",
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[\d\s+().-]+$/;

/** Trims every field, lowercases the email and collapses the quantity to digits. */
export function tidy(values: EnquiryValues): EnquiryValues {
  return {
    ...values,
    name: values.name.trim(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    place: values.place.trim(),
    quantity: values.quantity.trim(),
    finish: values.finish.trim(),
    length: values.length.trim(),
    message: values.message.trim(),
  };
}

export function validateField(key: FieldKey, raw: EnquiryValues, options: EnquiryOptions): string | null {
  const values = tidy(raw);
  switch (key) {
    case "name":
      return values.name ? null : "Enter your name.";
    case "email":
      if (!values.email) return "Enter your email address so we can reply.";
      return EMAIL_PATTERN.test(values.email) ? null : "Enter a valid email address, like name@example.com.";
    case "phone": {
      if (!values.phone) return null;
      const digits = values.phone.replace(/\D/g, "").length;
      return PHONE_PATTERN.test(values.phone) && digits >= 6 && digits <= 15
        ? null
        : "Check the phone number. Use digits, spaces, plus and brackets, or leave it blank.";
    }
    case "place":
      return values.place ? null : "Enter the town or postcode the piece is going to.";
    case "quantity": {
      const count = Number(values.quantity);
      return /^\d+$/.test(values.quantity) && count >= 1 && count <= MAX_QUANTITY ? null : "Enter a number from 1 to 12.";
    }
    case "finish":
      if (!options.finish) return null;
      return (FINISHES as readonly string[]).includes(values.finish) ? null : "Choose a finish, or pick natural oil.";
    case "length":
      return null;
    case "message":
      return values.message.length > MAX_MESSAGE
        ? `Keep the message under 1,000 characters. It is ${values.message.length} now.`
        : null;
  }
}

export function validate(values: EnquiryValues, options: EnquiryOptions): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const key of FIELD_ORDER) {
    const message = validateField(key, values, options);
    if (message) errors[key] = message;
  }
  return errors;
}

export function summaryMessage(count: number): string {
  return count === 1
    ? "One thing needs a look before we can send this."
    : `${count} things need a look before we can send this.`;
}

/** The mailto link used when no webhook is configured. Line breaks are CRLF, as mail clients expect. */
export function buildMailto(
  product: Pick<Product, "name" | "price">,
  raw: EnquiryValues,
  options: EnquiryOptions,
  to: string,
): string {
  const values = tidy(raw);
  const lines = [
    "Hello Teasel,",
    "",
    `I would like to ask about the ${product.name} (${product.price}).`,
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    ...(values.phone ? [`Phone: ${values.phone}`] : []),
    `Delivery town or postcode: ${values.place}`,
    `Quantity: ${values.quantity}`,
    ...(options.finish ? [`Finish: ${values.finish}`] : []),
    ...(options.length && values.length ? [`Length: ${values.length}`] : []),
    "",
    values.message,
  ];
  return `mailto:${to}?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}
