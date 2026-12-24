import Image from "next/image";
import { badges } from "@/lib/site";
import GalleryCarousel from "@/components/GalleryCarousel";
import HomeHero from "@/components/HomeHero";
import ReviewsCarousel from "@/components/ReviewsCarousel";

export default function Home() {
  return (
    <main className="flex-1">
      <HomeHero />

      {/* About */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <Image
              src="/images/about-photo.jpg"
              alt="Lily carrying puppies in slings with a friend"
              width={800}
              height={800}
              className="mx-auto block w-full max-w-[68%] rounded-2xl object-cover shadow-md sm:max-w-[16rem] md:max-w-none"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold tracking-tight text-brand">About Lily&apos;s Labradoodles</h2>
            <p className="mt-4 leading-relaxed text-foreground/70">
              We are a small, home-based breeder of small and medium multi-generational Australian Labradoodles.
              Lily&apos;s was born from a deeply personal place — the loss of our beloved Toby, a Labrador mix
              rescue who was a cherished member of our family for 17 years. In searching for a dog with that same
              gentle, loyal spirit, we discovered Australian Labradoodles: a breed renowned for their sweet
              temperament, trainability, and eagerness to please. After years of dedicated research, we welcomed
              our own Australian Labradoodles.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/70">
              As a retired Adoption Social Worker with 35 years of experience placing children with loving
              families, I bring that same care and discernment to matching our puppies with the right forever
              homes. Prospective families are thoughtfully screened to ensure they can provide the love and
              environment these special dogs deserve.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/70">
              Every puppy is born and raised in our home — handled with love from their very first days,
              thoroughly health tested, and socialized to be confident and ready to become a treasured part of
              your family. We look forward to walking alongside you on this journey.
            </p>
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-brand">
          Family Photos
        </h2>
        <GalleryCarousel />
      </section>

      {/* Reviews */}
      <section className="bg-brand-muted/30">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <h2 className="text-center text-3xl font-bold tracking-tight text-brand">
            What Our Families Say
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-foreground/70">
            Reviews from our Lily&apos;s Labradoodles families on Google.
          </p>
          <div className="mt-10 -mx-6 sm:mx-0">
            <ReviewsCarousel />
          </div>
        </div>
      </section>

      {/* Health-testing & membership badges */}
      <section className="border-t border-black/5 bg-soft-beige">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand">
            Our Partners
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-foreground/70">
            Proud to meet the standards of these trusted organizations.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            {badges.map((badge) => {
              const card = (
                <div className="relative h-28 rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/5">
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    fill
                    sizes="(min-width: 640px) 160px, 45vw"
                    className="object-contain p-2"
                  />
                </div>
              );
              return (
                <div key={badge.src} className="w-36 sm:w-40">
                  {badge.href ? (
                    <a
                      href={badge.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transition-transform hover:scale-[1.03]"
                    >
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Puppy flower accent — centered above the footer */}
      <div className="flex justify-center py-10">
        <Image
          src="/images/puppy-flower.png"
          alt="Puppy in a flower"
          width={140}
          height={140}
          className="drop-shadow-xl"
        />
      </div>
    </main>
  );
}
