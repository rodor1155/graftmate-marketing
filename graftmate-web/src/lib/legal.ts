export const LEGAL_VERSION = "2026-12-08";

export const LEGAL_LAST_UPDATED = "8 December 2026";

export const LEGAL_ENTITY = {
  name: "Rodor Technologies",
  status: "unregistered UK business",
  addressLines: [
    "Suite 861, 80A Ruskin Ave",
    "Welling DA16 3QQ",
    "United Kingdom",
  ],
} as const;

export const LEGAL_CONTACT_EMAIL = "hello@graftmate.net";

export const LEGAL_SUPPORT_EMAIL = "support@rodortech.com";

export function legalEntityDescription(): string {
  return `${LEGAL_ENTITY.name} (${LEGAL_ENTITY.status}), ${LEGAL_ENTITY.addressLines.join(", ")}`;
}