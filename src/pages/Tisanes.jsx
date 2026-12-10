import { useEffect, useState } from "react";
import { useSections } from "../contexts/SectionContext";
import PageTitle from "../components/PageTitle";
import Presentation from "../components/Presentation";
import tisanes_presentation from "../assets/images/Tisane_presentation.webp";
import Divider from "../components/Divider";
import TeaCard from "../components/TeaCard";
import Boutons from "../components/Boutons";
import { teas } from "../data/teas";

export default function Tisanes() {
  const { setSections } = useSections();
  const [openTea, setOpenTea] = useState(null);

  const sections = [
    { id: "presentation", label: "Présentation" },
    { id: "tarifs", label: "Tarifs" },
    { id: "melanges", label: "Mes mélanges" },
    { id: "sur-mesure", label: "Sur mesure" },
  ];

  useEffect(() => {
    setSections(sections);

    return () => setSections([]);
  }, [setSections]);

  return (
    <main className="text-[#53604D]">
      {/* TITRE */}
      <PageTitle
        title="Les tisanes de Calaminthus"
        subtitle="Des infusions artisanales, des saveurs locales"
      />

      {/* PRESENTATION */}
      <Presentation
        image={tisanes_presentation}
        imageAlt="Tisanes artisanales et plantes séchées Calaminthus"
        title="Des saveurs délicates en fonction des envies"
        paragraphs={[
          "Calaminthus propose une sélection de tisanes artisanales aux saveurs variées, tantôt douces et délicates, tantôt plus intenses et aromatiques.",

          "Chaque mélange est imaginé et préparé artisanalement, en associant les saveurs et les parfums pour créer des infusions harmonieuses, inspirées par la nature environnante et le rythme des saisons.",

          "Elles sont ensuite séchées artisanalement dans un séchoir en bois non traité, afin de préserver au mieux leurs qualités et leurs parfums.",
        ]}
        quote="Des tisanes authentiques, préparées à taille humaine, pour retrouver le plaisir d'une pause parfumée et savourer les richesses de chaque saison."
      />

      {/* MELANGES */}
      <section
        id="melanges"
        className="mx-auto md:scroll-mt-30 mx-auto px-6 py-14 md:py-16"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
              Découvrez mes mélanges
            </h2>
            <Divider />
            <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
              Une tisane pour chaque envie
            </p>
            <p className="max-w-2xl mx-auto mt-6 text-sm leading-relaxed">
              Des mélanges imaginés au fil des saisons, des envies et des
              découvertes botaniques. Chacun possède sa personnalité, ses
              parfums et ses associations de plantes.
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
        </div>
      </section>

      {/* TARIFS */}
      <section
        id="tarifs"
        className="colored-bloc md:scroll-mt-42 px-6 py-16 md:pt-20 md:py-20"
      >
        <div className=" max-w-4xl mx-auto rounded-2xl border border-[#D8DDCE] bg-[#E7E8DC] p-7 md:p-9 text-center">
          <h2 className="text-2xl font-serif text-[#354B38]">Les tarifs</h2>

          <Divider />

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

      {/* TISANES SUR MESURE */}
      <section
        id="sur-mesure"
        className="scroll-mt-12 md:scroll-mt-32 py-16 md:py-20"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif italic text-[#354B38]">
            Une tisane sur mesure ?
          </h2>

          <Divider />

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Une envie particulière, une création unique
          </p>

          <p className="max-w-2xl mx-auto mt-8 text-sm md:text-base leading-relaxed">
            Vous avez une infusion préférée, une association de saveurs en tête
            ou une envie particulière ? N'hésitez pas à me contacter pour en
            parler, je serai ravie d'imaginer et de composer une tisane
            spécialement pour vous !
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <Boutons to="/contact">Me contacter</Boutons>

            <Boutons to="/plantes#recoltes" variant="clear">
              Liste des plantes
            </Boutons>
          </div>
        </div>
      </section>
    </main>
  );
}
