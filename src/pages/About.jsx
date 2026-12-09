import { useEffect } from "react";
import { useSections } from "../contexts/SectionContext";
import Lauranne from "../assets/images/Lauranne.webp";
import Calamintha_officinalis from "../assets/images/Calamintha_officinalis.webp";

export default function About() {
  const { setSections } = useSections();

  const sections = [
    { id: "presentation", label: "Présentation" },
    { id: "pourquoi", label: "Pourquoi ce nom ?" },
  ];

  useEffect(() => {
    setSections(sections);

    return () => setSections([]);
  }, []);

  return (
    <main className="text-[#53604D]">
      {/* À PROPOS */}
      <section
        id="presentation"
        className="scroll-mt-12 max-w-6xl mx-auto px-6 pt-8 pb-16 sm:py-16 md:py-20"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif italic text-[#354B38]">
            À propos de Calaminthus
          </h1>

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Les plantes : le savoir ~ le partage
          </p>

          <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />
        </div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-14">
          {/* Portrait */}
          <div className="my-auto w-full md:w-80 shrink-0">
            <img
              src={Lauranne}
              alt="Portrait de Lauranne"
              className="w-full max-h-[480px] object-cover rounded-2xl shadow-sm"
            />
          </div>

          {/* Présentation */}
          <div className="flex-1 space-y-5">
            <h2 className="text-2xl font-serif text-[#354B38]">
              Bonjour, je suis Lauranne !
            </h2>

            <p className="text-sm md:text-base leading-relaxed">
              Bienvenue dans l'univers de Calaminthus ! Je suis Lauranne,
              praticienne en herboristerie et créatrice de tisanes.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              J'ai toujours été passionnée par le monde végétal : admirer les
              plantes dans leur milieu naturel, faire pousser fleurs, fruits et
              légumes, identifier les plantes inconnues, découvrir leurs
              propriétés et leurs usages, goûter les sauvageonnes, ou encore
              m'inspirer de leur infinie diversité de couleurs, de parfums et de
              formes pour dessiner…
            </p>

            <blockquote className="border-l-2 border-[#A5AE8B] pl-5 py-2 my-6">
              <p className="font-serif italic text-lg text-[#657653] leading-relaxed">
                Contribuer au bien-être des personnes grâce aux plantes est
                ainsi devenu pour moi une véritable évidence, mais aussi une
                joie et un privilège !
              </p>
            </blockquote>

            <h3 className="text-xl font-serif text-[#354B38] pt-2">
              Un parcours entre science et plantes
            </h3>

            <p className="text-sm md:text-base leading-relaxed">
              De formation scientifique, ingénieure en bioinformatique et
              modélisation, j'ai obtenu en 2023 le certificat d'herbaliste de
              l'École Lyonnaise des Plantes Médicinales et des Savoirs Naturels,
              à l'issue d'un cursus varié et exigeant de trois ans.
            </p>
          </div>
        </div>
      </section>

      {/* POURQUOI CALAMINTHUS */}
      <section
        id="pourquoi"
        className="scroll-mt-12 max-w-6xl mx-auto px-6 pb-16 md:py-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif italic text-[#354B38]">
            Pourquoi Calaminthus ?
          </h2>

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Une plante, une histoire
          </p>

          <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />
        </div>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Logo */}
          <div className="w-48 md:w-56 shrink-0">
            <img
              src={Calamintha_officinalis}
              alt="Logo de Calaminthus représentant une fleur de calament"
              className="w-full h-auto object-contain rounded-full"
            />
          </div>

          {/* Histoire */}
          <div className="flex-1 space-y-5">
            <p className="text-sm md:text-base leading-relaxed">
              Le calament officinal (<em>Calamintha officinalis</em>) est une
              jolie plante vivace de la famille des Lamiacées. J'affectionne
              particulièrement son parfum frais et fleuri, quelque part entre la
              menthe et les agrumes…
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              Traditionnellement utilisé en herboristerie, il est notamment
              apprécié pour accompagner le bien-être digestif et les petits
              coups de chaud, par exemple lors de la ménopause.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              Lorsque j'ai emménagé en 2021 dans le petit village de Torteron,
              dans le Cher, j'ai eu la joie de découvrir qu'il poussait
              spontanément le long des chemins !
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              Il est ainsi devenu tout naturellement la plante totem de
              Calaminthus, que je prends plaisir à cueillir et à intégrer dans
              mes tisanes.
            </p>

            <p className="font-serif italic text-[#657653] pt-2">
              Le logo de Calaminthus est d'ailleurs une représentation stylisée
              de sa jolie fleur.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
