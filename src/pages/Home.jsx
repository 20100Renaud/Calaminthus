import { Link } from "react-router";
import logo from "../assets/logos/Logo.webp";
import plantes from "../assets/images/Plantes_sechees.webp";
import tisanes from "../assets/images/Tisanes.webp";
import ateliers from "../assets/images/Atelier.webp";
import artisanat from "../assets/images/Artisanat.webp";

const activities = [
  {
    title: "Herboristerie",
    description:
      "Des conseils personnalisés en phytothérapie pour découvrir les plantes et leurs usages traditionnels.",
    image: plantes,
    link: "/a-propos",
  },
  {
    title: "Création de tisanes",
    description:
      "Des mélanges artisanaux réalisés avec des plantes sauvages locales ou cultivées au jardin.",
    image: tisanes,
    link: "/tisanes",
  },
  {
    title: "Créations artisanales",
    description:
      "Des objets faits main, des illustrations et des créations inspirées par le monde végétal.",
    image: artisanat,
    link: "/a-propos",
  },
  {
    title: "Activités sur mesure",
    description:
      "Tisanes personnalisées, ateliers, balades botaniques, illustrations et créations sur mesure.",
    image: ateliers,
    imageAlt: "Atelier autour des plantes",
  },
];

export default function Home() {
  return (
    <main className="text-[#53604D]">
      {/* HERO */}
      <section className="relative bg-[#F4F4ED]">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <img
              src={logo}
              alt="Logo Calaminthus"
              className="w-auto h-24 mx-auto mb-8"
            />

            <h1 className="text-4xl md:text-6xl font-serif italic text-[#354B38] leading-tight">
              Bienvenue chez Calaminthus
            </h1>

            <p className="mt-5 text-sm md:text-base tracking-widest uppercase text-[#657653]">
              Les plantes : le savoir ~ le partage
            </p>

            <div className="w-16 h-px bg-[#657653] mx-auto mt-6 mb-8" />

            <p className="text-base md:text-lg leading-relaxed">
              Un univers dédié aux plantes, à leurs multiples facettes et aux
              savoirs qui les accompagnent. Herboristerie, tisanes artisanales
              et créations inspirées par la nature : bienvenue dans mon petit
              monde végétal !
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <Link
                to="/a-propos"
                className="px-7 py-3 rounded-full bg-[#354B38] text-white text-sm font-medium hover:bg-[#657653] transition-colors"
              >
                Découvrir mon univers
              </Link>

              <Link
                to="/tisanes"
                className="px-7 py-3 rounded-full border border-[#657653] text-[#354B38] text-sm font-medium hover:bg-[#E7E8DC] transition-colors"
              >
                Découvrir les tisanes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
              Une passion pour le monde végétal
            </h2>

            <div className="w-12 h-px bg-[#657653] my-6" />

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Observer, cultiver, identifier, récolter, transformer, dessiner...
              Les plantes sont une source infinie d'inspiration et de
              découvertes.
            </p>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              À travers Calaminthus, je souhaite partager cette passion et faire
              découvrir les richesses du monde végétal, en associant
              connaissances botaniques, savoirs herboristes et créativité.
            </p>

            <p className="font-serif italic text-lg text-[#657653] mt-6">
              "Contribuer au bien-être grâce aux plantes est une joie et un
              privilège."
            </p>
          </div>

          <div>
            <img
              src={plantes}
              alt="Plantes séchées et récoltes végétales"
              className="w-full aspect-[5/4] object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* ACTIVITÉS */}
      <section className="bg-[#F4F4ED] py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
              Mes activités
            </h2>

            <p className="mt-4 text-sm uppercase tracking-widest text-[#657653]">
              Des plantes sous toutes leurs formes
            </p>

            <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />

            <p className="max-w-2xl mx-auto mt-6 text-sm leading-relaxed">
              À travers Calaminthus, je vous propose différentes façons de
              découvrir, d'apprécier et de partager les richesses du monde
              végétal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {activities.map((activity) => (
              <article
                key={activity.title}
                className="bg-[#E7E8DC] border border-[#D8DDCE] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full aspect-[6/4] object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-serif text-[#354B38]">
                    {activity.title}
                  </h3>

                  <p className="text-sm leading-relaxed mt-3">
                    {activity.description}
                  </p>

                  <Link
                    to={activity.link}
                    className="inline-block mt-5 text-sm font-medium text-[#354B38] border-b border-[#657653] pb-1 hover:text-[#82916A] transition-colors"
                  >
                    En savoir plus →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHIE */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-serif italic text-[#354B38]">
          Au rythme des plantes et des saisons
        </h2>

        <div className="w-16 h-px bg-[#657653] mx-auto mt-6 mb-8" />

        <p className="max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
          Les récoltes, les créations et les découvertes suivent le rythme de la
          nature. Chaque plante a son histoire, ses particularités et ses
          usages. C'est cette diversité que j'aime explorer et partager à
          travers Calaminthus.
        </p>

        <p className="mt-6 font-serif italic text-xl text-[#657653]">
          Prenez le temps de découvrir mon univers...
        </p>
      </section>

      {/* CONTACT / CONCLUSION */}
      <section className="bg-[#354B38] text-white py-14 md:py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif italic">
            Une envie, une question ?
          </h2>

          <p className="mt-5 text-sm md:text-base leading-relaxed text-[#E7E8DC]">
            Une question sur les plantes, une envie de tisane personnalisée ou
            un projet de création ? Je serai ravie d'échanger avec vous !
          </p>

          <Link
            to="/contact"
            className="inline-block mt-8 px-8 py-3 rounded-full bg-[#E7E8DC] text-[#354B38] text-sm font-medium hover:bg-white transition-colors"
          >
            Me contacter
          </Link>
        </div>
      </section>
    </main>
  );
}
