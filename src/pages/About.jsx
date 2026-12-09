import { useEffect } from "react";
import { useSections } from "../contexts/SectionContext";
import ActivityCard from "../components/ActivityCard";
import Lauranne from "../assets/images/Lauranne.webp";
import herboristerie from "../assets/images/Plantes_sechees.webp";
import tisanes from "../assets/images/Tisanes.webp";
import artisanat from "../assets/images/Artisanat.webp";
import ateliers from "../assets/images/Atelier.webp";
import Calamintha_officinalis from "../assets/images/Calamintha_officinalis.webp";

const activities = [
  {
    title: "Herboristerie",
    description:
      "Séances de conseil en phytothérapie, en personne ou par visioconférence.",
    image: herboristerie,
    imageAlt: "Plantes séchées utilisées en herboristerie",
  },
  {
    title: "Création de tisanes",
    description:
      "Des mélanges artisanaux réalisés à partir de plantes sauvages locales ou cultivées dans mon petit jardin.",
    image: tisanes,
    imageAlt: "Tisanes et mélanges de plantes",
  },
  {
    title: "Créations artisanales",
    description:
      "Cartes postales, créations au crochet et autres objets faits main.",
    image: artisanat,
    imageAlt: "Créations artisanales Calaminthus",
  },
  {
    title: "Activités sur mesure",
    description:
      "Tisanes personnalisées, ateliers, balades botaniques, illustrations et créations sur mesure.",
    image: ateliers,
    imageAlt: "Atelier autour des plantes",
  },
];

export default function About() {
  const { setSections } = useSections();

  const sections = [
    { id: "presentation", label: "Présentation" },
    { id: "activites", label: "Mes activités" },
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

      {/* ACTIVITÉS */}
      <section
        id="activites"
        className="scroll-mt-12 bg-[#F4F4ED] pb-16 md:py-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
              Mes activités
            </h2>

            <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
              Des plantes sous toutes leurs formes
            </p>

            <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />

            <p className="max-w-2xl mx-auto mt-6 text-sm leading-relaxed">
              À travers Calaminthus, je vous propose différentes façons de
              découvrir, d'apprécier et de partager les richesses du monde
              végétal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {activities.map((activity) => (
              <ActivityCard
                key={activity.title}
                {...activity}
                className="h-full"
              />
            ))}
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
