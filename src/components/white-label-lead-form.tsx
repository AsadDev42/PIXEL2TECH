import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import {
  FIELD_CLASS,
  FIELD_INVALID_CLASS,
  FIELD_VALID_CLASS,
  FieldError,
  FormStatus,
  HoneypotField,
  type FormStatusState,
} from "@/components/contact-form";
import { submitContactForm } from "@/lib/contact.functions";
import {
  CONTACT_SUCCESS_MESSAGE,
  cleanLine,
  emailField,
  submitErrorMessage,
} from "@/lib/contact-schema";
import { useSpamGuard } from "@/lib/use-form-validation";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const SERVICES_NEEDED = ["Web development", "Design", "Marketing", "SEO"] as const;
const VOLUMES = [
  "One project to start",
  "2 to 5 projects a month",
  "6 or more projects a month",
  "Not sure yet",
] as const;

type Errors = Partial<Record<"name" | "email" | "agency" | "services", string>>;

/**
 * The short partner enquiry: name, agency, services needed and monthly volume,
 * plus the email address we need to reply. It is saved and emailed by the same
 * server function as the contact form.
 */
export function WhiteLabelLeadForm() {
  const send = useServerFn(submitContactForm);
  const guard = useSpamGuard();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agency, setAgency] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [volume, setVolume] = useState<string>(VOLUMES[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<FormStatusState>({ kind: "idle" });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    const fullName = cleanLine(name);
    const agencyName = cleanLine(agency);
    const next: Errors = {
      name: fullName ? undefined : "Please enter your name",
      email: emailField.safeParse(email).success ? undefined : "Please enter a valid email address",
      agency: agencyName ? undefined : "Please enter your agency name",
      services: services.length ? undefined : "Choose at least one service",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      setStatus({ kind: "idle" });
      return;
    }
    setBusy(true);
    setStatus({ kind: "idle" });
    const [firstName = "", ...rest] = fullName.split(" ");
    try {
      await send({
        data: {
          firstName: firstName.slice(0, 100),
          lastName: (rest.join(" ") || `(${agencyName})`).slice(0, 100),
          email,
          phone: "",
          message: [
            "White label partner enquiry",
            `Agency: ${agencyName}`,
            `Services needed: ${services.join(", ")}`,
            `Monthly volume: ${volume}`,
          ].join("\n"),
          subject: `White label enquiry: ${agencyName}`.slice(0, 200),
          source: "white-label",
          website: guard.website,
          elapsedMs: guard.elapsedMs(),
        },
      });
      trackEvent("generate_lead", { source: "white-label" });
      setStatus({ kind: "success", message: CONTACT_SUCCESS_MESSAGE });
      setName("");
      setEmail("");
      setAgency("");
      setServices([]);
    } catch (error) {
      setStatus({ kind: "error", message: submitErrorMessage(error) });
    } finally {
      setBusy(false);
    }
  };

  const field = (error?: string) =>
    cn(FIELD_CLASS, error ? FIELD_INVALID_CLASS : FIELD_VALID_CLASS);

  return (
    <form noValidate onSubmit={submit} className="relative grid gap-4 sm:grid-cols-2">
      <HoneypotField id="wl-website" value={guard.website} onChange={guard.setWebsite} />
      {(
        [
          ["name", "Your name", name, setName, "text", "name"],
          ["email", "Work email", email, setEmail, "email", "email"],
          ["agency", "Agency", agency, setAgency, "text", "organization"],
        ] as const
      ).map(([key, label, value, set, type, autoComplete]) => (
        <div key={key} className="min-w-0">
          <label htmlFor={`wl-${key}`} className="mb-2 block text-sm font-medium text-foreground">
            {label}
          </label>
          <input
            id={`wl-${key}`}
            type={type}
            autoComplete={autoComplete}
            maxLength={key === "email" ? 255 : 100}
            value={value}
            onChange={(e) => set(e.target.value)}
            aria-invalid={errors[key] ? true : undefined}
            aria-describedby={errors[key] ? `wl-${key}-error` : undefined}
            className={field(errors[key])}
          />
          <FieldError id={`wl-${key}-error`} message={errors[key]} />
        </div>
      ))}
      <div className="min-w-0">
        <label htmlFor="wl-volume" className="mb-2 block text-sm font-medium text-foreground">
          Monthly volume
        </label>
        <select
          id="wl-volume"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          className={field()}
        >
          {VOLUMES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <fieldset
        className="min-w-0 sm:col-span-2"
        aria-describedby={errors.services ? "wl-services-error" : undefined}
      >
        <legend className="mb-2 text-sm font-medium text-foreground">Services needed</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES_NEEDED.map((service) => (
            <label
              key={service}
              className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-muted-foreground/60 bg-background px-4 text-sm font-medium"
            >
              <input
                type="checkbox"
                className="h-4 w-4 accent-primary"
                checked={services.includes(service)}
                onChange={(e) =>
                  setServices((current) =>
                    e.target.checked
                      ? [...current, service]
                      : current.filter((item) => item !== service),
                  )
                }
              />
              {service}
            </label>
          ))}
        </div>
        <FieldError id="wl-services-error" message={errors.services} />
      </fieldset>
      <div className="min-w-0 sm:col-span-2">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          Send a project brief
        </button>
        <FormStatus status={status} />
      </div>
    </form>
  );
}
