import { Link } from "react-router";
import Divider from "../components/Divider";
import Boutons from "../components/Boutons";
import logo from "../assets/logos/Logo.webp";
import plantes from "../assets/images/Plantes_sechees.webp";
import tisanes from "../assets/images/Tisanes.webp";
import ateliers from "../assets/images/Atelier.webp";
import artisanat from "../assets/images/Artisanat.webp";

const activities = [
  {
    title: "Création de tisanes",
    description:
      "Des mélanges artisanaux réalisés avec des plantes sauvages locales ou cultivées au jardin.",
    image: tisanes,
    link: "/tisanes",
  },
  {
    title: "Herboristerie",
    description:
      "Des conseils personnalisés en phytothérapie pour découvrir les plantes et leurs usages traditionnels.",
    image: plantes,
    link: "/herboristerie",
  },

  {
    title: "Créations artisanales",
    description:
      "Des objets faits main, des illustrations et des créations inspirées par le monde végétal.",
    image: artisanat,
    link: "/creations",
  },
  {
    title: "Activités sur mesure",
    description:
      "Tisanes personnalisées, ateliers, balades botaniques, illustrations et créations sur mesure.",
    image: ateliers,
    link: "/atelier",
  },
];

export default function Home() {
  return (
    <main className="text-[#53604D]">
      {/* HERO */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <img
              src={logo}
              alt="Logo Calaminthus"
              className="w-auto h-24 mx-auto"
            />
            <Divider />

            <h1 className="text-4xl xl:text-6xl font-serif italic text-[#354B38] leading-tight">
              Bienvenue chez Calaminthus
            </h1>

            <Divider />

            <p className="mt-5 text-sm md:text-base tracking-widest uppercase text-[#657653] mb-4">
              La nature en infusion, le bien-être en harmonie.
            </p>

            <p className="text-base md:text-lg leading-relaxed">
              Un univers dédié aux plantes, à leurs multiples facettes et aux
              savoirs qui les accompagnent. Herboristerie, tisanes artisanales
              et créations inspirées par la nature : bienvenue dans mon petit
              monde végétal !
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <Boutons to="/a-propos">Découvrir mon univers</Boutons>

              <Boutons to="/tisanes" variant="clear">
                Découvrir les tisanes
              </Boutons>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITÉS */}
      <section className="colored-bloc py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
              Mes activités
            </h2>

            <Divider />

            <p className="mt-4 text-sm uppercase tracking-widest text-[#657653]">
              Des plantes sous toutes leurs formes
            </p>

            <p className="max-w-2xl mx-auto mt-6 text-sm md:text-base leading-relaxed">
              À travers Calaminthus, je vous propose différentes façons de
              découvrir, d'apprécier et de partager les richesses du monde
              végétal.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[500px]:grid-cols-2 min-[900px]:grid-cols-4 gap-6 items-stretch">
            {activities.map((activity) => (
              <Link
                key={activity.title}
                to={activity.link}
                className="block h-full group cursor-pointer"
              >
                <article className="colored-bloc border border-[#D8DDCE] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col h-full text-center">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full aspect-[6/4] object-cover"
                  />

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-serif text-[#354B38]">
                      {activity.title}
                    </h3>

                    <p className="text-sm leading-relaxed my-3">
                      {activity.description}
                    </p>

                    <span className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-medium bg-[#354B38] text-white transition-colors group-hover:bg-[#657653] mt-auto self-center">
                      En savoir plus
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHIE */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-serif  text-[#354B38]">
          Ma philosophie
        </h2>

        <Divider />

        <p className="mt-4 text-sm uppercase tracking-widest text-[#657653]">
          Au rythme des plantes et des saisons
        </p>

        <p className="max-w-3xl mt-6 mx-auto text-sm md:text-base leading-relaxed">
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
      <section className="bg-[#354B38] text-white px-1 pt-14 pb-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif italic">
            Une envie, une question ?
          </h2>

          <p className="mt-5 mb-8 text-sm md:text-base leading-relaxed text-[#E7E8DC]">
            Une question sur les plantes, une envie de tisane personnalisée, un
            projet de création ou envie de participer à un atelier ? Je serai
            ravie d'échanger avec vous !
          </p>

          <Boutons to="/contact" variant="full_bright">
            Me contacter
          </Boutons>
        </div>
      </section>
    </main>
  );
}
