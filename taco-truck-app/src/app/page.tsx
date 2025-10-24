import Image from "next/image";

const heroHighlights = [
  {
    title: "Locally Sourced",
    description: "South Central produce, hand-pressed tortillas, fresh daily salsas.",
  },
  {
    title: "Aussie Twist",
    description: "Barramundi, vegemite mole, and wattleseed spice blends in every bite.",
  },
  {
    title: "Night Owl Hours",
    description: "Serving post-sunset cravings with beachside beats till midnight.",
  },
];

const menuItems = [
  {
    name: "Bondi Baja Fish Taco",
    description: "Beer-battered barramundi, charred pineapple salsa, lime crema, shredded cabbage.",
    price: "$5.50",
  },
  {
    name: "Outback Birria",
    description: "Slow-braised wagyu, vegemite mole, queso Oaxaca, consommé dip with finger lime sparks.",
    price: "$6.00",
  },
  {
    name: "Kanga Kick Vegan",
    description: "Grilled jackfruit in bush tomato adobo, avocado smash, pickled red onion, fresh herbs.",
    price: "$5.25",
  },
  {
    name: "Sunset Surf & Turf",
    description: "Seared prawns and steak strips, chimichurri verde, charred corn, Byron Bay chilli oil.",
    price: "$6.25",
  },
];

const sidesAndSips = [
  {
    name: "Boomerang Elote",
    description: "Street corn with macadamia crumb, chipotle aioli, parmesan snow.",
  },
  {
    name: "Lamington Churros",
    description: "Chocolate-dipped churros dusted in coconut sugar, passionfruit curd.",
  },
  {
    name: "Aussie Agua Fresca",
    description: "Hibiscus, finger lime pearls, sparkling water, mint.",
  },
];

const weeklyRun = [
  {
    day: "Taco Tuesday",
    location: "Leimert Park Plaza",
    time: "5 PM – Midnight",
    note: "Live DJs spinning soulful Aussie funk sets.",
  },
  {
    day: "Wednesday",
    location: "USC Village",
    time: "3 PM – 10 PM",
    note: "Student specials & study fuel bundles.",
  },
  {
    day: "Friday & Saturday",
    location: "Arts District Alley Pop-up",
    time: "6 PM – 1 AM",
    note: "Late-night after gallery crawl hangout.",
  },
  {
    day: "Sunday Arvo",
    location: "Baldwin Hills Scenic Overlook",
    time: "12 PM – 7 PM",
    note: "Sunset picnic kits and acoustic sets.",
  },
];

const testimonials = [
  {
    quote:
      "Tastes like a Venice Beach bonfire crashed into a Sydney sunrise. Absolute fire tacos!",
    name: "Maya, Leimert Park local",
  },
  {
    quote:
      "Never thought wattleseed belonged in a salsa, but now I’m a believer. Outback Birria is unreal.",
    name: "Javier, late-night regular",
  },
  {
    quote:
      "They nailed the fusion without losing the soul of a classic LA taco. The vibes are immaculate.",
    name: "Aaliyah, food blogger",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-sky-50 text-slate-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
          <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-200 blur-3xl" />
          <div className="absolute bottom-0 left-16 h-60 w-60 rounded-full bg-sky-300 blur-3xl" />
          <div className="absolute -right-12 top-24 h-80 w-80 rounded-full bg-lime-200 blur-3xl" />
        </div>
        <header className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:px-12 lg:pt-24">
          <div className="flex flex-col gap-8 rounded-3xl bg-white/80 px-6 py-10 shadow-xl ring-1 ring-black/5 backdrop-blur-md sm:flex-row sm:items-center sm:gap-12 sm:px-10 lg:px-16">
            <div className="relative flex-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
                <Image
                  src="/boomerang.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-5 w-5"
                />
                Boomtown Aussie-Mex
              </span>
              <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Boomerang Tacos
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
                South Central LA taco truck slinging Mexican classics with an Aussie beachside twist. Think barramundi tacos, wattleseed salsas, and late-night community sesh vibes.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber-200 transition hover:-translate-y-[1px] hover:bg-amber-500 hover:text-slate-900"
                >
                  Explore Menu
                </a>
                <a
                  href="#schedule"
                  className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
                >
                  Catch the Truck
                </a>
              </div>
            </div>
            <div className="relative flex-1">
              <div className="relative mx-auto flex h-72 max-w-sm items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-orange-200 via-amber-100 to-sky-100 shadow-lg">
                <div className="absolute inset-6 rounded-2xl border border-dashed border-orange-400/50" />
                <Image
                  src="/truck-illustration.svg"
                  alt="Boomerang Tacos food truck illustration"
                  width={320}
                  height={320}
                  className="relative h-60 w-auto drop-shadow-2xl"
                  priority
                />
                <div className="absolute bottom-4 right-4 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-orange-600 shadow">
                  Since 2018
                </div>
              </div>
            </div>
          </div>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {heroHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/70 bg-white/70 p-6 shadow-sm backdrop-blur"
              >
                <dt className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                  {item.title}
                </dt>
                <dd className="mt-3 text-sm text-slate-600">{item.description}</dd>
              </div>
            ))}
          </dl>
        </header>
      </div>

      <main className="mx-auto max-w-6xl px-6 pb-24 sm:px-12">
        <section id="menu" className="rounded-3xl bg-white/90 p-10 shadow-lg ring-1 ring-black/5 backdrop-blur">
          <div className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                Menu
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Signature Tacos With Aussie Swagger
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-600">
              We hand-press tortillas, smoke proteins low and slow, and finish every taco with coastal herbs and citrus pulled straight from the farmer&apos;s markets.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {menuItems.map((item) => (
              <article
                key={item.name}
                className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-100 opacity-40 blur-2xl" />
                <header className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {item.name}
                  </h3>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
                    {item.price}
                  </span>
                </header>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl bg-gradient-to-br from-sky-100 to-lime-100 p-6 shadow-inner">
              <h3 className="text-lg font-semibold text-slate-900">
                Aussie Sides & Sweet Sips
              </h3>
              <ul className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
                {sidesAndSips.map((item) => (
                  <li key={item.name}>
                    <span className="font-semibold text-slate-900">
                      {item.name}
                    </span>{" "}
                    — {item.description}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-6 text-amber-100">
              <div className="absolute inset-0 opacity-20">
                <Image
                  src="/wave-pattern.svg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-orange-300">
                  Late Night Special
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  Midnight Meat Pie Taco
                </h3>
                <p className="mt-3 text-sm text-amber-100">
                  Flaky pastry crumble, braised beef, mushy pea crema, house hot sauce drizzle. Available after 10 PM under the neon lights.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="schedule"
          className="mt-16 rounded-3xl bg-white/80 p-10 shadow-lg ring-1 ring-black/5 backdrop-blur"
        >
          <div className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                Weekly Run
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Where to Find the Truck
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-600">
              Follow the sun and the soulful beats. We spin Aussie hip-hop, show love to LA artists, and keep the neighbourhood fed from sundown to late-night.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {weeklyRun.map((stop) => (
              <article
                key={stop.day}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-orange-500">
                  {stop.day}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {stop.location}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {stop.time}
                </p>
                <p className="mt-3 text-sm text-slate-600">{stop.note}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-dashed border-orange-200 bg-orange-50/70 p-6 text-sm text-orange-700">
            Text <span className="font-bold text-orange-600">BOOMERANG</span> to{" "}
            <span className="font-bold text-orange-600">(323) 555-0187</span> for nightly drop pins and secret menu alerts.
          </div>
        </section>

        <section
          id="vibes"
          className="mt-16 rounded-3xl bg-slate-900 p-10 text-orange-100 shadow-xl ring-1 ring-black/10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="lg:w-1/2">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
                The Vibe
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                South Central Heat Meets Aussie Chill
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-orange-100/80">
                We started as a pop-up after a surf trip down under and brought the sunshine back home. Expect neon surfboards, cracking playlists, and a community table where everybody’s a mate.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-orange-100/80">
                <li>• DJ collabs every Tuesday with local crate diggers</li>
                <li>• Limited-run sauces featuring Indigenous Australian ingredients</li>
                <li>• Pay-it-forward board supporting neighbours doing it tough</li>
              </ul>
            </div>
            <div className="relative lg:w-1/2">
              <div className="relative overflow-hidden rounded-3xl bg-white/10 p-6 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-orange-300">
                  What The Crew Says
                </p>
                <div className="mt-5 space-y-6">
                  {testimonials.map((testimonial) => (
                    <blockquote
                      key={testimonial.name}
                      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-orange-50/90"
                    >
                      “{testimonial.quote}”
                      <cite className="mt-4 block text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">
                        {testimonial.name}
                      </cite>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="bookings"
          className="mt-16 rounded-3xl bg-white/90 p-10 shadow-lg ring-1 ring-black/5 backdrop-blur"
        >
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
                Events & Catering
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                Book the Truck for Your Next Bash
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                From backyard kick-ons to festival stages, we roll up with custom menus, pop-up bar service, and a curated playlist that teeters between West Coast bounce and Bondi sunrise.
              </p>
              <p className="mt-4 text-sm text-slate-600">
                Corporate shindig? Community fundraiser? Hit us with the details and we’ll tailor a feed that brings the good vibes and the good eats.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-orange-200 via-amber-100 to-white p-6 shadow-inner">
              <h3 className="text-lg font-semibold text-slate-900">
                Lock Us In
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                Email: <a href="mailto:bookings@boomerangtacos.com" className="font-semibold text-orange-600">bookings@boomerangtacos.com</a>
              </p>
              <p className="mt-2 text-sm text-slate-700">
                Phone: <span className="font-semibold text-orange-600">(323) 555-0188</span>
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.4em] text-orange-500">
                Custom Menu Ideas
              </p>
              <ul className="mt-2 space-y-2 text-sm text-slate-700">
                <li>• Barramundi & Lobster Roll-Ups</li>
                <li>• Vegemite Mole Nacho Fountain</li>
                <li>• Mango Pavlova Soft Serve</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/40 bg-white/70 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <div>
            <p className="text-base font-semibold text-slate-900">Boomerang Tacos</p>
            <p>South Central LA · Est. 2018 · Aussie-Mex Fusion</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-orange-600 hover:text-orange-500"
            >
              @boomerang.tacos
            </a>
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-orange-600 hover:text-orange-500"
            >
              #BoomerangBites
            </a>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Feed Good · Do Good · Stay Golden
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
