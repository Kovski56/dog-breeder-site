import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Planned Litters for 2027",
  description:
    "Planned 2027 Australian Labradoodle litters from Lily's Labradoodles, including the Roo/Lucy litter.",
};

const parents = [
  {
    name: "Roo",
    src: "/images/planned/roo.jpg",
    alt: "Roo, a white and apricot Australian Labradoodle wearing a gray hoodie",
    position: "50% 20%",
  },
  {
    name: "Lucy",
    src: "/images/planned/lucy.jpg",
    alt: "Lucy, a red Australian Labradoodle sitting on a white chair with her tongue out",
    position: "50% 20%",
  },
];

const litterDetails = [
  { label: "Size", value: "Minis, 25–30 lbs" },
  { label: "Breed", value: "Multigen Australian Labradoodles" },
  { label: "Pairing", value: "Summer 2027" },
  { label: "Due Date", value: "September 2027" },
  { label: "Go Home", value: "December 2027" },
];

export default function PlannedLittersPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-main-green-dark py-14 text-center">
        <h1 className="text-5xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
          Planned Litters for 2027
        </h1>
      </section>

      <section className="mx-auto w-full max-w-4xl px-6 py-14">
        <h2 className="text-center font-handwriting text-6xl font-bold text-brand">Roo/Lucy</h2>

        {/* Parents */}
        <div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
          {parents.map((parent) => (
            <figure
              key={parent.name}
              className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={parent.src}
                  alt={parent.alt}
                  fill
                  sizes="(min-width: 768px) 368px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: parent.position }}
                />
              </div>
              <figcaption className="px-6 py-4 text-center font-handwriting text-4xl font-bold text-brand">
                {parent.name}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Litter details */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-white p-8 shadow-md ring-1 ring-black/5">
          <p className="text-center text-sm font-bold uppercase tracking-wide text-brand-accent">
            Planned Litter
          </p>

          <dl className="mx-auto mt-6 grid max-w-xl gap-4 text-foreground/80 sm:grid-cols-2">
            {litterDetails.map((item) => (
              <div key={item.label}>
                <dt className="text-sm font-bold uppercase tracking-wide text-foreground/60">
                  {item.label}
                </dt>
                <dd className="text-lg">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 text-center">
            <Link
              href="/inquiries"
              className="inline-flex items-center justify-center rounded bg-brand-accent px-8 py-3 font-bold uppercase tracking-wide text-white shadow transition-opacity hover:opacity-90"
            >
              Application
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
