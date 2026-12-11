import { useEffect } from "react";
import { useSections } from "../contexts/useSections";
import Divider from "../components/Divider";
import PageTitle from "../components/PageTitle";
import Presentation from "../components/Presentation";
import plantesImage from "../assets/images/Plantes.webp";
import { plants } from "../data/teas";

const sections = [
  { id: "presentation", label: "Présentation" },
  { id: "fabrication", label: "Fabrication" },
  { id: "recoltes", label: "Les plantes utilisées" },
];

export default function Plantes() {
  const { setSections } = useSections();

  useEffect(() => {
    setSections(sections);

    return () => setSections([]);
  }, [setSections]);

  return (
    <main className="text-[#53604D]">
      {/* TITRE */}
      <PageTitle
        title="Les plantes de Calaminthus"
        subtitle="Une richesse végétale locale"
      />

      {/* PRESENTATION */}
      <Presentation
        image={plantesImage}
        imageAlt="Plantes sauvages et cultivées de Calaminthus"
        title="Une diversité végétale au fil des saisons"
        paragraphs={[
          "Autour de Calaminthus, la campagne et le jardin offrent une belle diversité de plantes sauvages et cultivées.",

          "Les plantes utilisées, une trentaine d'espèces, sont récoltées à la main avec douceur dans la campagne autour du village et dans mon jardin, qui ne reçoit aucun produit chimique de synthèse.",

          "Chaque plante possède ses particularités, ses parfums et son propre rythme. Les connaître et les observer permet de choisir le bon moment pour les récolter, tout en veillant à préserver leur environnement.",
        ]}
        quote="Une attention portée à chaque plante, de sa découverte à sa récolte."
      />

      {/* FABRICATION */}
      <section id="fabrication" className="scroll-mt-10 md:scroll-mt-20 py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
              De la récolte à la tasse
            </h2>

            <Divider />

            <p className="mt-3 text-sm text-[#657653] uppercase">
              Une fabrication artisanale et locale
            </p>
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

      {/* PLANTES UTILISES */}
      <section
        id="recoltes"
        className="colored-bloc mx-auto px-6 py-16 md:py-20 scroll-mt-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
              Les plantes que j'utilise
            </h2>
            <Divider />
            <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
              Une diversité de plantes sauvages et cultivées
            </p>
          </div>
          <div className="rounded-2xl bg-[#E7E8DC] border border-[#D8DDCE] p-6 md:p-10">
            <ul className="grid grid-cols-1 min-[670px]:grid-cols-2 min-[1003px]:grid-cols-3 gap-x-8 gap-y-3">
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
        </div>
      </section>
    </main>
  );
}
