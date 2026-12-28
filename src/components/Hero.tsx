import exterior from "@/assets/exterior-dusk.jpg";
import { ADDRESS, PRICE, TOWN } from "@/data/listing";

const Hero = () => (
  <section id="top" className="relative flex min-h-[88svh] items-end overflow-hidden">
    <img src={exterior} alt={`${ADDRESS} at dusk: a two-storey modern home with lit windows and a landscaped garden`}
      width={1920} height={1080} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" aria-hidden="true" />
    <div className="container relative z-10 pb-14 pt-32 text-white md:pb-20">
      <p className="rise text-lg text-white/90">For sale · {TOWN}</p>
      <h1 className="rise mt-2 font-heading text-5xl font-semibold leading-[1.05] [animation-delay:80ms] md:text-7xl">{ADDRESS}</h1>
      <p className="rise mt-4 max-w-xl text-lg text-white/85 [animation-delay:160ms] md:text-xl">
        A modern five-bedroom family home with a heated saltwater pool, blending luxury with everyday comfort.
      </p>
      <div className="rise mt-8 flex flex-col gap-4 [animation-delay:240ms] sm:flex-row sm:items-center">
        <p className="font-heading text-3xl font-semibold">{PRICE}</p>
        <div className="flex flex-col gap-3 sm:ml-6 sm:flex-row">
          <a href="#viewing" className="btn-accent">Book a viewing</a>
          <a href="#photos" className="btn-ghost-light">See all photos</a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
