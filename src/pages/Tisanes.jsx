import { useEffect, useState } from "react";
import { useSections } from "../contexts/SectionContext";
import tisanesImage from "../assets/images/Tisanes.webp";
import TeaCard from "../components/TeaCard";
import { teas, plants } from "../data/teas";
import { Link } from "react-router";

export default function Tisanes() {
  const { setSections } = useSections();
const [openTea, setOpenTea] = useState(null);

  const sections = [
    { id: "presentation", label: "Présentation" },
    { id: "fabrication", label: "Fabrication" },
    { id: "tarifs", label: "Tarifs" },
    { id: "melanges", label: "Mes mélanges" },
    { id: "sur-mesure", label: "Sur mesure" },
    { id: "plantes", label: "Les plantes" },
  ];

  useEffect(() => {
    setSections(sections);

    return () => setSections([]);
  }, []);

  return (
    <main className="text-[#53604D]">
      {/* TITRE */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:pt-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-serif italic text-[#354B38]">
            Les tisanes de Calaminthus
          </h1>

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Des plantes locales, des mélanges artisanaux
          </p>

          <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />
        </div>
      </section>

      {/* PRESENTATION */}
      <section
        id="presentation"
        className=" bg-[#F4F4ED] scroll-mt-10 md:scroll-mt-42  mx-auto px-6 pb-16 md:py-20"
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-14">
          <div className="w-full md:w-80 shrink-0">
            <img
              src={tisanesImage}
              alt="Tisanes artisanales et plantes séchées Calaminthus"
              className="w-full max-h-[440px] object-cover rounded-2xl shadow-sm"
            />
          </div>

          <div className="flex-1 space-y-5">
            <h2 className="text-2xl font-serif text-[#354B38]">
              Des plantes sous toutes leurs formes
            </h2>

            <p className="text-sm md:text-base leading-relaxed">
              Calaminthus propose une sélection de tisanes aux saveurs variées,
              tantôt délicates, tantôt plus aromatiques, à base de plantes
              sauvages et/ou cultivées.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              Les plantes utilisées, une trentaine d'espèces, sont récoltées à
              la main avec douceur dans la campagne autour du village et dans
              mon jardin, qui ne reçoit aucun produit chimique de synthèse.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              Elles sont ensuite séchées artisanalement dans un séchoir en bois
              non traité, afin de préserver au mieux leurs qualités et leurs
              parfums.
            </p>

            <blockquote className="border-l-2 border-[#A5AE8B] pl-5 py-2">
              <p className="font-serif italic text-lg text-[#657653] leading-relaxed">
                Des récoltes à taille humaine, réalisées au rythme des saisons
                et dans le respect des plantes.
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* FABRICATION */}
      <section id="fabrication" className="md:scroll-mt-42 py-14">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif text-[#354B38]">
              De la récolte à la tasse
            </h2>

            <p className="mt-3 text-sm text-[#657653] uppercase">
              Une fabrication artisanale et locale
            </p>
            
            <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl text-[#657653] mb-3">✿</div>
              <h3 className="font-serif text-xl text-[#354B38] mb-2">
                Récolte à la main
              </h3>
              <p className="text-sm leading-relaxed">
                Des plantes cueillies avec soin dans la campagne environnante et
                au jardin, au fil des saisons.
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl text-[#657653] mb-3">❋</div>
              <h3 className="font-serif text-xl text-[#354B38] mb-2">
                Séchage artisanal
              </h3>
              <p className="text-sm leading-relaxed">
                Un séchage doux dans un séchoir en bois non traité, réalisé par
                mes soins.
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl text-[#657653] mb-3">❀</div>
              <h3 className="font-serif text-xl text-[#354B38] mb-2">
                Petites productions
              </h3>
              <p className="text-sm leading-relaxed">
                Des quantités limitées, dépendantes des récoltes et des
                conditions naturelles de chaque saison.
              </p>
            </div>
          </div>

          <div className="max-w-xl mx-auto mt-12 space-y-3 text-sm leading-relaxed text-center">
            <p>
              Le volume des récoltes étant très limité, Calaminthus ne dispose
              pas de certification biologique, mais s'engage à respecter des
              pratiques de culture et de récolte aussi respectueuses que
              possible.
            </p>

            <p>
              Les écorces d'agrumes utilisées dans certaines compositions
              proviennent de fruits biologiques proposés par une coopérative
              andalouse. Elles sont découpées et séchées par mes soins.
            </p>

            <p>
              Exceptionnellement, lorsque les récoltes sont insuffisantes ou
              qu'une plante particulière est nécessaire, je peux faire appel à
              des collègues paysans-herboristes ou à une herboristerie, en
              privilégiant des plantes certifiées biologiques.
            </p>
          </div>
        </div>
      </section>

      {/* TARIFS */}
      <section
        id="tarifs"
        className="bg-[#F4F4ED] md:scroll-mt-42 px-6 py-16 md:pt-20 md:py-20"
      >
        <div className=" max-w-4xl mx-auto rounded-2xl border border-[#D8DDCE] bg-[#E7E8DC] p-7 md:p-9 text-center">
          <h2 className="text-2xl font-serif text-[#354B38]">Les tarifs</h2>

          <p className="mt-3 text-sm">
            Toutes les tisanes composées sont proposées au même tarif :
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-6">
            <div>
              <p className="text-3xl font-serif text-[#354B38]">5 €</p>
              <p className="text-xs text-[#657653] mt-1">Le sachet de 25 g</p>
            </div>

            <div className="hidden sm:block h-12 w-px bg-[#C7CEBA]" />

            <div>
              <p className="text-3xl font-serif text-[#354B38]">200 €</p>
              <p className="text-xs text-[#657653] mt-1">Le kilogramme</p>
            </div>
          </div>

          <p className="text-xs italic mt-5 text-[#657653]">
            Un sachet de 25 g permet de préparer environ 10 à 12 tasses.
          </p>
        </div>
      </section>

      {/* MELANGES */}
      <section
        id="melanges"
        className="md:scroll-mt-30 max-w-6xl mx-auto px-6 py-14 md:py-16"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Découvrez mes mélanges
          </h2>

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Une tisane pour chaque envie
          </p>

          <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />

          <p className="max-w-2xl mx-auto mt-6 text-sm leading-relaxed">
            Des mélanges imaginés au fil des saisons, des envies et des
            découvertes botaniques. Chacun possède sa personnalité, ses parfums
            et ses associations de plantes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-4 lg:gap-6">
          {teas.map((tea) => (
            <TeaCard
              key={tea.title}
              tea={tea}
              isOpen={openTea === tea.title}
              onToggle={() =>
                setOpenTea(openTea === tea.title ? null : tea.title)
              }
            />
          ))}
        </div>
      </section>

      {/* TISANES SUR MESURE */}
      <section
        id="sur-mesure"
        className="bg-[#F4F4ED] scroll-mt-12 md:scroll-mt-32 bg-[#F4F4ED] py-16 md:py-20"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif italic text-[#354B38]">
            Une tisane sur mesure ?
          </h2>

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Une envie particulière, une création unique
          </p>

          <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />

          <p className="max-w-2xl mx-auto mt-8 text-sm md:text-base leading-relaxed">
            Vous avez une infusion préférée, une association de saveurs en tête
            ou une envie particulière ? N'hésitez pas à me contacter pour en
            parler : je serai ravie d'imaginer et de composer une tisane
            spécialement pour vous !
          </p>
          <Link
            to="/contact"
            className="inline-block mt-8 px-8 py-3 rounded-full bg-[#354B38] text-white text-sm font-medium hover:bg-[#657653] transition-colors"
          >
            Me contacter
          </Link>
        </div>
      </section>

      {/* PLANTES RÉCOLTÉES */}
      <section
        id="plantes"
        className="md:scroll-mt-30 max-w-6xl mx-auto px-6 py-16 md:py-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Les plantes que je récolte
          </h2>

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Une richesse végétale au fil des saisons
          </p>

          <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />

          <p className="max-w-2xl mx-auto mt-6 text-sm leading-relaxed">
            Voici les plantes que je récolte et utilise dans mes préparations.
            Leur disponibilité varie selon les saisons, les conditions de
            culture et l'abondance des récoltes.
          </p>
        </div>

        <div className="rounded-2xl bg-[#E7E8DC] border border-[#D8DDCE] p-6 md:p-10">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {plants.map((plant) => (
              <li
                key={plant}
                className="flex items-start gap-3 text-sm leading-relaxed"
              >
                <span className="text-[#82916A] mt-0.5">✿</span>
                <span>{plant}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-xs italic text-[#657653] mt-6">
          La disponibilité des plantes dépend des récoltes et des saisons.
        </p>
      </section>
    </main>
  );
}
