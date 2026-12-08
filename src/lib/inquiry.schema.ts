import { z } from "zod";

export const CLIENT_TYPES = ["Homeowner", "Contractor", "Architect", "Engineer", "Developer", "Other"] as const;
export const SERVICES = ["Architectural", "Civil", "Structural", "MEP", "Permit Drawing Support", "Consultation Request", "Other"] as const;

export const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","District of Columbia","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming",
] as const;

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
export const ALLOWED_EXTENSIONS = ["pdf", "png", "jpg", "jpeg", "webp", "dwg", "dxf", "zip"] as const;

export function fileExtension(name: string) {
  const m = /\.([a-z0-9]+)$/i.exec(name);
  return m?.[1]?.toLowerCase() ?? "";
}

export function isAllowedUpload(name: string, size: number) {
  return (ALLOWED_EXTENSIONS as readonly string[]).includes(fileExtension(name)) && size > 0 && size <= MAX_UPLOAD_BYTES;
}

export const ATTACHMENT_PATH_RE = /^inquiries\/\d{4}-\d{2}\/[0-9a-f-]{36}\.[a-z0-9]{2,5}$/;

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+().\-\s]*$/, "Use digits and + ( ) - only")
    .optional()
    .or(z.literal("")),
  state: z.string().trim().max(40).optional().or(z.literal("")),
  clientType: z.enum(CLIENT_TYPES, { errorMap: () => ({ message: "Select a client type" }) }),
  service: z.enum(SERVICES, { errorMap: () => ({ message: "Select a service" }) }),
  projectType: z.string().trim().max(120).optional().or(z.literal("")),
  description: z
    .string()
    .trim()
    .min(20, "Please describe your project in at least 20 characters")
    .max(4000, "Please keep the description under 4,000 characters"),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm consent to be contacted" }) }),
  attachmentPath: z.string().regex(ATTACHMENT_PATH_RE).optional(),
  attachmentName: z.string().max(200).optional(),
  // Spam protection
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
  elapsedMs: z.number().int().min(0),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const feedbackSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  clientType: z.enum(CLIENT_TYPES, { errorMap: () => ({ message: "Select a client type" }) }),
  projectType: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(20, "Please write at least 20 characters").max(2000),
  permissionToPublish: z.boolean(),
  website: z.string().max(0).optional().or(z.literal("")),
  elapsedMs: z.number().int().min(0),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

/** Submissions faster than this are treated as bots. */
export const MIN_FILL_MS = 3000;
