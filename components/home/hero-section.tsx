import Image from "next/image";

export function HeroSection() {
  return (
    <section className="bg-[#f7f5f2] px-8 py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-gray-400">
            Avocat pénal à Paris
          </span>

          <h1 className="mt-6 font-serif text-[72px] leading-[0.95] text-black md:text-[90px]">
            Intervenir vite.
            <br />
            Défendre sans compromis.
          </h1>

          <p className="mt-6 max-w-sm text-sm text-gray-500">
            Garde à vue, convocation, comparution immédiate. Une défense structurée dès les premières minutes.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="tel:+33652424378"
              className="inline-flex items-center justify-center bg-black px-8 py-4 text-sm tracking-wide text-white"
            >
              Appeler maintenant
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-gray-300 px-8 py-4 text-sm text-black"
            >
              Être rappelé
            </a>
          </div>

          <p className="mt-6 text-xs text-gray-400">Disponible 24h/24 · Réponse rapide</p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <Image
              src="/photo.png"
              alt="Maître Krief"
              width={500}
              height={650}
              className="object-contain grayscale"
              priority
            />

            <div className="pointer-events-none absolute inset-0 border border-gray-200" />
          </div>
        </div>
      </div>
    </section>
  );
}
