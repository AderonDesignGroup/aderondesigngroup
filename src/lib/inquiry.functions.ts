import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  ATTACHMENT_PATH_RE,
  MIN_FILL_MS,
  feedbackSchema,
  fileExtension,
  inquirySchema,
  isAllowedUpload,
} from "./inquiry.schema";

const BUCKET = "project-uploads";

/** Issues a one-time signed upload URL for a single project file in the private bucket. */
export const createUploadTicket = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z.object({ fileName: z.string().min(1).max(200), fileSize: z.number().int().positive() }).parse(input),
  )
  .handler(async ({ data }) => {
    if (!isAllowedUpload(data.fileName, data.fileSize)) {
      throw new Error("File type not allowed or file larger than 20 MB.");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const month = new Date().toISOString().slice(0, 7);
    const path = `inquiries/${month}/${crypto.randomUUID()}.${fileExtension(data.fileName)}`;
    const { data: signed, error } = await supabaseAdmin.storage.from(BUCKET).createSignedUploadUrl(path);
    if (error || !signed) {
      console.error("createSignedUploadUrl failed", error);
      throw new Error("Could not prepare the upload. Please try again.");
    }
    return { path, token: signed.token };
  });

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website || data.elapsedMs < MIN_FILL_MS) {
      // Silently accept bot submissions without storing them.
      return { ok: true as const };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    if (data.attachmentPath) {
      if (!ATTACHMENT_PATH_RE.test(data.attachmentPath)) throw new Error("Invalid attachment reference.");
      const dir = data.attachmentPath.slice(0, data.attachmentPath.lastIndexOf("/"));
      const file = data.attachmentPath.slice(data.attachmentPath.lastIndexOf("/") + 1);
      const { data: found } = await supabaseAdmin.storage.from(BUCKET).list(dir, { search: file, limit: 1 });
      if (!found || found.length === 0) throw new Error("The uploaded file could not be found. Please re-attach it.");
    }

    const { error } = await supabaseAdmin.from("project_inquiries").insert({
      full_name: data.fullName,
      email: data.email,
      phone: data.phone || null,
      state: data.state || null,
      client_type: data.clientType,
      service: data.service,
      project_type: data.projectType || null,
      description: data.description,
      attachment_path: data.attachmentPath ?? null,
      attachment_name: data.attachmentName ?? null,
      consent: data.consent,
    });
    if (error) {
      console.error("insert project_inquiries failed", error);
      throw new Error("We couldn't save your inquiry. Please try again or email us directly.");
    }
    return { ok: true as const };
  });

export const submitFeedback = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => feedbackSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website || data.elapsedMs < MIN_FILL_MS) return { ok: true as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("client_feedback").insert({
      full_name: data.fullName,
      email: data.email,
      client_type: data.clientType,
      project_type: data.projectType || null,
      message: data.message,
      permission_to_publish: data.permissionToPublish,
    });
    if (error) {
      console.error("insert client_feedback failed", error);
      throw new Error("We couldn't save your feedback. Please try again.");
    }
    return { ok: true as const };
  });
