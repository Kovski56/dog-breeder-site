import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Country road leading to the Lily's Labradoodles home */}
      {/* Shifted on wider screens so the road runs down the middle */}
      <div className="absolute inset-y-0 left-0 right-0 -z-20 min-[640px]:-left-[13%]">
        <Image
          src="/images/hero-road-11.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 640px) 115vw, 100vw"
          className="object-cover [object-position:68%_36%] min-[560px]:[object-position:100%_36%] min-[640px]:[object-position:50%_34%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/15 via-transparent to-black/25" />

      {/* Pinned just under the front door: the offsets follow how the road image is scaled and cropped */}
      <p className="absolute inset-x-0 top-[calc(36%_+_max(3.8%,5.7vw))] px-4 text-center font-handwriting text-[clamp(30px,7vw,56px)] font-bold leading-tight text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.85),0_0_16px_rgba(0,0,0,0.6)] min-[640px]:top-[calc(34%_+_max(5.8%,9.83vw))] min-[640px]:translate-x-[2.7vw]">
        From Our Home To Yours!
      </p>

      <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center px-6 pb-10 pt-28 text-center md:pt-32">
        <h1 className="text-[clamp(38px,8vw,92px)] font-bold leading-[0.95] tracking-tight text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.55)]">
          {site.breed}
        </h1>

        {/* Room for the house at the top of the road */}
        <div aria-hidden="true" className="h-[360px] md:h-[max(428px,calc(10vw_+_290px))]" />

        {/* The puppies' wagon, cut out and parked on the road */}
        <figure className="relative w-[min(340px,86vw)] md:w-[max(470px,32vw)]">
          <div
            aria-hidden="true"
            className="absolute inset-x-[5%] -bottom-1 h-[14%] rounded-[50%] bg-black/50 blur-md"
          />
          <Image
            src="/images/hero-wagon.png"
            alt="Australian Labradoodle puppies peeking out of a red wagon"
            width={1400}
            height={918}
            sizes="(min-width: 1470px) 32vw, (min-width: 768px) 470px, 340px"
            className="relative h-auto w-full"
          />
        </figure>

        <Link
          href="/inquiries"
          className="relative mt-6 flex h-20 w-[18rem] items-center justify-center transition-transform hover:scale-[1.03] md:h-24 md:w-[20rem]"
        >
          <svg
            viewBox="0 0 754 339"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full [filter:drop-shadow(0_6px_7px_rgba(0,0,0,0.35))]"
          >
            <path
              d="M 10 154 C 42 87, 121 45, 214 34 C 315 21, 395 45, 487 88 C 575 129, 673 163, 742 155 C 698 197, 624 239, 545 270 C 457 304, 374 312, 300 298 C 221 283, 168 247, 119 199 C 76 158, 41 145, 10 154 Z"
              style={{ fill: "var(--deep-olive)" }}
            />
          </svg>
          <span className="relative z-10 whitespace-nowrap text-[1.3rem] font-bold text-white md:text-[1.6rem]">
            Apply To Adopt
          </span>
        </Link>

      </div>
    </section>
  );
}
