import type { Metadata } from "next";
import Image from "next/image";
import LitterSignUpForm from "@/components/LitterSignUpForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Litter Sign Up",
  description:
    "Sign up to be alerted about upcoming Australian Labradoodle litters from Lily's Labradoodles.",
};

export default function LitterSignUpPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-main-green-dark py-14 text-center">
        <h1 className="text-5xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
          Litter Sign Up
        </h1>
      </section>

      <section className="mx-auto w-full max-w-3xl px-6 py-14">
        <div className="rounded-2xl bg-white p-8 shadow-md ring-1 ring-black/5 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/images/logo.png"
              alt={site.name}
              width={320}
              height={128}
              className="h-32 w-auto object-contain sm:h-40"
              priority
            />
            <p className="mt-3 text-sm text-foreground/60">
              © {new Date().getFullYear()} {site.name}
            </p>
            <h2 className="mt-8 text-2xl font-bold tracking-tight text-brand sm:text-3xl">
              Sign up to be alerted about upcoming litters
            </h2>
          </div>

          <div className="mt-8">
            <LitterSignUpForm />
          </div>
        </div>
      </section>
    </main>
  );
}
