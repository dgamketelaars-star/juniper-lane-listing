import { facts } from "@/data/listing";

const KeyFacts = () => (
  <section aria-label="Key facts" className="border-b border-border bg-card">
    <dl className="container grid grid-cols-2 gap-y-6 py-10 sm:grid-cols-3 lg:grid-cols-6">
      {facts.map((f) => (
        <div key={f.label} className="lg:border-l lg:border-foreground/15 lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
          <dt className="text-sm text-muted-foreground">{f.label}</dt>
          <dd className="mt-1 font-heading text-2xl font-semibold tabular-nums">{f.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default KeyFacts;
