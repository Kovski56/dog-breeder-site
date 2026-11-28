import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Meet Blossom!",
  description:
    "Meet Blossom, an available Australian Labradoodle puppy from Lily's Labradoodles.",
};

const puppies = [
  {
    key: "blossom-1",
    src: "/images/puppies/blossom-1.jpg",
    alt: "Blossom, a red Australian Labradoodle puppy sitting on a wooden tray by the fireplace in a Santa hat and pink bow",
    position: "50% 0%",
  },
  {
    key: "blossom-2",
    src: "/images/puppies/blossom-2.jpg",
    alt: "Blossom, a red Australian Labradoodle puppy with her head tilted, wearing a Santa hat and pink bow",
    position: "50% 40%",
  },
  {
    key: "ms-pinky",
    src: "/images/puppies/ms-pinky.jpg",
    alt: "Ms Pinky, a deep red multigenerational Australian Labradoodle puppy in a pink collar, estimated adult size 25–28 lbs, parents OFA cleared",
    position: "50% 50%",
  },
];

const litterDetails = [
  { label: "Bred", value: "July 3 & 5, 2026" },
  { label: "Born", value: "September 4, 2026" },
  { label: "Going Home", value: "November 1, 2026" },
  { label: "Size", value: "Mini / Small Medium" },
  { label: "Breed", value: "Multi-gen Australian Labradoodles", wide: true },
];

export default function AvailablePuppiesPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-main-green-dark py-14 text-center">
        <h1 className="text-5xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
          Meet Blossom!
        </h1>
        <p className="mx-auto mt-3 max-w-xl px-6 text-xl font-bold text-white/90">
          Meet the wonderful puppies from Ruby &amp; Roo&apos;s litter, available now.
        </p>
      </section>

      {/* Litter details */}
      <section className="mx-auto w-full max-w-3xl px-6 py-14">
        <div className="rounded-2xl bg-white p-8 text-center shadow-md ring-1 ring-black/5">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-accent">
            Ruby &amp; Roo&apos;s Litter
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-brand">
            Available Now
          </h2>

          <dl className="mx-auto mt-6 grid max-w-xl gap-3 text-left text-foreground/80 sm:grid-cols-2">
            {litterDetails.map((item) => (
              <div key={item.label} className={"wide" in item ? "sm:col-span-2" : undefined}>
                <dt className="text-sm font-bold uppercase tracking-wide text-foreground/60">
                  {item.label}
                </dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/inquiries"
            className="mt-8 inline-flex items-center justify-center rounded bg-brand-accent px-8 py-3 font-bold uppercase tracking-wide text-white shadow transition-opacity hover:opacity-90"
          >
            Application
          </Link>
        </div>
      </section>

      {/* Puppies */}
      <section className="bg-brand-muted/30">
        <div className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2 className="text-center text-3xl font-bold tracking-tight text-brand">
            Meet the Puppies
          </h2>

          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-8">
            {puppies.map((puppy) => (
              <div
                key={puppy.key}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5 sm:w-[calc(50%-1rem)]"
              >
                <Image
                  src={puppy.src}
                  alt={puppy.alt}
                  fill
                  sizes="(min-width: 1024px) 432px, (min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: puppy.position }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
