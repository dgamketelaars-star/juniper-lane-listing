import { TOWN } from "@/data/listing";

const nearby = [
  { label: "Westfield train station", detail: "0.5 miles" },
  { label: "Primary and middle schools", detail: "0.3 miles" },
  { label: "Shops and restaurants", detail: "1.2 miles" },
  { label: "Downtown Westfield", detail: "2 miles" },
];

const Location = () => (
  <section id="location" className="section" aria-labelledby="location-title">
    <div className="container grid items-start gap-12 md:grid-cols-2 md:gap-16">
      <div className="aspect-[4/3] overflow-hidden rounded-md bg-card">
        <iframe
          title={`Map of ${TOWN}`}
          src="https://www.openstreetmap.org/export/embed.html?bbox=-74.37%2C40.63%2C-74.33%2C40.67&layer=mapnik"
          className="h-full w-full border-0"
          loading="lazy"
        />
      </div>
      <div>
        <h2 id="location-title" className="section-title -mt-2">Location</h2>
        <p className="lead mt-6">
          {TOWN}: easy access to top-rated schools, a lively downtown and a direct commuter rail
          line to Manhattan.
        </p>
        <dl className="mt-8 divide-y divide-border border-y border-border">
          {nearby.map((n) => (
            <div key={n.label} className="flex justify-between gap-4 py-4">
              <dt>{n.label}</dt>
              <dd className="tabular-nums text-muted-foreground">{n.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Location;
