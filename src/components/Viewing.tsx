import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Phone } from "lucide-react";
import { ADDRESS } from "@/data/listing";

type Field = "name" | "email";
type Errors = Partial<Record<Field, string>>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const empty = { name: "", email: "", phone: "", when: "", message: "" };
const slots = ["Weekday morning", "Weekday afternoon", "Weekday evening", "Saturday", "Sunday"];

const Viewing = () => {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const thanksRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const focusNext = useRef<"thanks" | "name" | null>(null);

  useEffect(() => {
    if (focusNext.current === "thanks") thanksRef.current?.focus();
    if (focusNext.current === "name") nameRef.current?.focus();
    focusNext.current = null;
  }, [sent]);

  const update = (field: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: ev.target.value }));
    if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email address.";
    else if (!EMAIL.test(form.email.trim())) e.email = "This email address looks incomplete. Check for a typo.";
    setErrors(e);
    const first = (["name", "email"] as Field[]).find((f) => e[f]);
    if (first) { document.getElementById(first)?.focus(); return; }
    focusNext.current = "thanks";
    setSent(true);
  };

  const reset = () => { setForm(empty); focusNext.current = "name"; setSent(false); };
  const optional = <span className="font-normal text-primary-foreground/75">(optional)</span>;

  return (
    <section id="viewing" className="section bg-primary text-primary-foreground" aria-labelledby="viewing-title">
      <div className="container grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 id="viewing-title" className="section-title">Book a private viewing</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-primary-foreground/85">
            Tell us when suits you and we'll confirm a time within one working day. Questions about
            the home are welcome too.
          </p>
          <p className="mt-6 flex items-center gap-3 text-lg">
            <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
            <a href="tel:+19085550142" className="inline-block py-2.5 underline-offset-4 hover:underline">(908) 555-0142</a>
          </p>
        </div>

        {sent ? (
          <div ref={thanksRef} tabIndex={-1} className="self-start rounded-md border border-white/20 bg-white/5 p-8 focus:outline-none md:p-10">
            <Check className="text-accent" size={28} aria-hidden="true" />
            <p className="mt-4 font-heading text-3xl font-semibold">Thank you, {form.name.trim().split(" ")[0]}</p>
            <p className="mt-2 text-primary-foreground/85">
              We'll be in touch at {form.email.trim()} to confirm your viewing of {ADDRESS}.
            </p>
            <p className="mt-4 text-sm text-primary-foreground/75">This is a portfolio demo, so nothing was actually sent.</p>
            <button type="button" onClick={reset} className="btn-ghost-light mt-6">Send another request</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">Full name</label>
                <input ref={nameRef} id="name" type="text" autoComplete="name" value={form.name} onChange={update("name")}
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="field" />
                {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input id="email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={update("email")}
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="field" />
                {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="field-label">Phone {optional}</label>
                <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} className="field" />
              </div>
              <div>
                <label htmlFor="when" className="field-label">Preferred time {optional}</label>
                <div className="relative">
                  <select id="when" value={form.when} onChange={update("when")} className="field appearance-none pr-12 [&>option]:text-foreground">
                    <option value="">Any time</option>
                    {slots.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground/70" size={18} aria-hidden="true" />
                </div>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="field-label">Message {optional}</label>
              <textarea id="message" rows={4} value={form.message} onChange={update("message")}
                placeholder="Questions about the home, or anything we should know." className="field resize-y" />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-accent">Request a viewing</button>
              <p className="text-sm text-primary-foreground/75">Portfolio demo: requests are not sent.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default Viewing;
