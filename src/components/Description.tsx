import { Check } from "lucide-react";
import { ADDRESS, features } from "@/data/listing";

const Description = () => (
  <section id="details" className="section bg-card" aria-labelledby="details-title">
    <div className="container grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 id="details-title" className="section-title">About this home</h2>
        <p className="lead mt-6">
          Welcome to {ADDRESS}: a five-bedroom residence that blends modern architecture with warm,
          inviting interiors. Built in 2022, it offers over 4,200 sq ft of finished living space on
          nearly half an acre of landscaped grounds, in one of Westfield's most sought-after
          neighbourhoods.
        </p>
      </div>
      <div>
        <h3 className="text-2xl font-semibold">Features</h3>
        <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex gap-3">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-ink" strokeWidth={2.5} aria-hidden="true" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Description;
