import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Training",
  description:
    "Training resources for your new Lily's Labradoodles puppy, with our partner Baxter & Bella.",
};

export default function TrainingPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-main-green-dark py-14 text-center">
        <h1 className="text-5xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
          Training
        </h1>
        <p className="mx-auto mt-3 max-w-xl px-6 text-xl font-bold text-white/90">
          Help your new puppy grow into a well-mannered companion.
        </p>
      </section>

      {/* Training partner */}
      <section className="mx-auto w-full max-w-4xl px-6 py-16">
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <div className="mx-auto rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5">
            <Image
              src="/images/training/baxter-and-bella-partners.png"
              alt="Baxter & Bella Partners badge"
              width={1205}
              height={1150}
              className="h-auto w-64 md:w-72"
              priority
            />
          </div>

          <div className="text-center md:text-left">
            <p className="text-sm font-bold uppercase tracking-wide text-brand-accent">
              Training Partner
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-brand">
              Baxter &amp; Bella
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Lily&apos;s Labradoodles is proud to partner with Baxter &amp; Bella. Training
              details are coming soon.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center whitespace-nowrap rounded bg-brand px-6 py-3 font-bold text-white shadow transition-opacity hover:opacity-90"
            >
              Questions? Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
