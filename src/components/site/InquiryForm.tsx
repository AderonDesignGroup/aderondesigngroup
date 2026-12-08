import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Paperclip, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { createUploadTicket, submitInquiry } from "@/lib/inquiry.functions";
import {
  ALLOWED_EXTENSIONS,
  CLIENT_TYPES,
  SERVICES,
  US_STATES,
  inquirySchema,
  isAllowedUpload,
} from "@/lib/inquiry.schema";
import { Field, fieldCls } from "./form-fields";

type Errors = Partial<Record<string, string>>;

export function InquiryForm({ defaultService = "" }: { defaultService?: string } = {}) {
  const upload = useServerFn(createUploadTicket);
  const submit = useServerFn(submitInquiry);
  const startedAt = useRef(Date.now());
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "uploading" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function onFile(f: File | null) {
    setErrors((e) => ({ ...e, file: undefined }));
    if (f && !isAllowedUpload(f.name, f.size)) {
      setErrors((e) => ({ ...e, file: "Upload a PDF, image, DWG/DXF or ZIP file up to 20 MB." }));
      if (fileRef.current) fileRef.current.value = "";
      setFile(null);
      return;
    }
    setFile(f);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: String(fd.get("fullName") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      state: String(fd.get("state") ?? ""),
      clientType: String(fd.get("clientType") ?? ""),
      service: String(fd.get("service") ?? ""),
      projectType: String(fd.get("projectType") ?? ""),
      description: String(fd.get("description") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      elapsedMs: Date.now() - startedAt.current,
    };
    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});

    try {
      let attachmentPath: string | undefined;
      let attachmentName: string | undefined;
      if (file) {
        setStatus("uploading");
        const ticket = await upload({ data: { fileName: file.name, fileSize: file.size } });
        const { error } = await supabase.storage
          .from("project-uploads")
          .uploadToSignedUrl(ticket.path, ticket.token, file, { contentType: file.type || "application/octet-stream" });
        if (error) throw new Error("Your file couldn't be uploaded. Please try again or send it by email.");
        attachmentPath = ticket.path;
        attachmentName = file.name.slice(0, 200);
      }
      setStatus("sending");
      await submit({ data: { ...parsed.data, attachmentPath, attachmentName } });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="border border-border bg-paper p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold text-foreground">Thank you — your inquiry was received.</h3>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          We'll review your project details and get back to you by email or phone with next steps.
        </p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => {
            setStatus("idle");
            setFile(null);
            startedAt.current = Date.now();
          }}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  const busy = status === "uploading" || status === "sending";
  const err = (k: string) => errors[k];
  const aria = (k: string) => ({ "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-error` : undefined });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field id="fullName" label="Full Name" required error={err("fullName")}>
        <input id="fullName" name="fullName" autoComplete="name" className={fieldCls} {...aria("fullName")} />
      </Field>
      <Field id="email" label="Email Address" required error={err("email")}>
        <input id="email" name="email" type="email" autoComplete="email" className={fieldCls} {...aria("email")} />
      </Field>
      <Field id="phone" label="Phone Number" error={err("phone")}>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldCls} {...aria("phone")} />
      </Field>
      <Field id="state" label="State" error={err("state")}>
        <select id="state" name="state" defaultValue="" className={fieldCls} {...aria("state")}>
          <option value="">Select a state</option>
          {US_STATES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="clientType" label="Client Type" required error={err("clientType")}>
        <select id="clientType" name="clientType" defaultValue="" className={fieldCls} {...aria("clientType")}>
          <option value="" disabled>
            Select client type
          </option>
          {CLIENT_TYPES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="service" label="Service Required" required error={err("service")}>
        <select id="service" name="service" defaultValue={defaultService} className={fieldCls} {...aria("service")}>
          <option value="" disabled>
            Select a service
          </option>
          {SERVICES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="projectType" label="Project Type" hint="e.g. wall removal, addition, carport, tenant space" error={err("projectType")} className="sm:col-span-2">
        <input id="projectType" name="projectType" className={fieldCls} {...aria("projectType")} />
      </Field>
      <Field id="description" label="Project Description" required error={err("description")} className="sm:col-span-2">
        <textarea
          id="description"
          name="description"
          rows={6}
          maxLength={4000}
          placeholder="Tell us about the property, what you'd like to build or change, and your timeline."
          className={fieldCls}
          {...aria("description")}
        />
      </Field>

      <Field
        id="file"
        label="Drawing / PDF Upload (optional)"
        hint={`${ALLOWED_EXTENSIONS.map((e) => e.toUpperCase()).join(", ")} — up to 20 MB. Stored privately.`}
        error={err("file")}
        className="sm:col-span-2"
      >
        {file ? (
          <div className="flex items-center justify-between gap-3 rounded-sm border border-border bg-paper px-3.5 py-3">
            <span className="flex min-w-0 items-center gap-2 text-sm text-foreground">
              <Paperclip className="h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
              <span className="truncate">{file.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">({(file.size / 1024 / 1024).toFixed(1)} MB)</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                if (fileRef.current) fileRef.current.value = "";
              }}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-sm hover:bg-secondary"
              aria-label="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}
        <input
          ref={fileRef}
          id="file"
          type="file"
          accept={ALLOWED_EXTENSIONS.map((e) => `.${e}`).join(",")}
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
          className={file ? "sr-only" : `${fieldCls} file:mr-3 file:rounded-sm file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-secondary-foreground`}
        />
      </Field>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-foreground">
          <input
            type="checkbox"
            name="consent"
            className="mt-0.5 h-5 w-5 shrink-0 accent-royal"
            {...aria("consent")}
          />
          <span>
            I agree that ADERON Design Group may store my details and files to respond to this inquiry, as described
            in the{" "}
            <a href="/privacy" className="font-medium text-royal underline-offset-2 hover:underline">
              Privacy Policy
            </a>
            . <span className="text-royal" aria-hidden="true">*</span>
          </span>
        </label>
        {err("consent") && (
          <p id="consent-error" role="alert" className="mt-1.5 text-xs font-medium text-destructive">
            {err("consent")}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="border-l-2 border-destructive bg-destructive/5 p-3 text-sm text-destructive sm:col-span-2">
          {serverError}
        </p>
      )}

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={busy} className="w-full sm:w-auto">
          {busy && <Loader2 className="animate-spin" />}
          {status === "uploading" ? "Uploading file…" : status === "sending" ? "Sending…" : "Submit Project Inquiry"}
        </Button>
      </div>
    </form>
  );
}
