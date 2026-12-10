import { useEffect } from "react";
import { useSections } from "../contexts/SectionContext";
import Divider from "../components/Divider";
import PageTitle from "../components/PageTitle";
import Presentation from "../components/Presentation";
import creationsImage from "../assets/images/Creations.webp";
import Boutons from "../components/Boutons";

export default function Creations() {
  const { setSections } = useSections();

  const sections = [
    { id: "presentation", label: "Présentation" },
    { id: "creations", label: "Mes créations" },
    { id: "fabrication", label: "Fabrication artisanale" },
  ];

  useEffect(() => {
    setSections(sections);
    return () => setSections([]);
  }, [setSections]);

  return (
    <main className="text-[#53604D]">
      {/* TITRE */}
      <PageTitle
        title="Les créations de Calaminthus"
        subtitle="Des inspirations végétales, des créations artisanales"
      />

      {/* PRESENTATION */}
      <Presentation
        image={creationsImage}
        imageAlt="Créations inspirées du monde végétal"
        imageWidth="md:w-80"
        title="Quand les plantes deviennent source de création"
        paragraphs={[
          "Les plantes ne sont pas seulement une source d'inspiration pour mes tisanes. Elles nourrissent également mon imagination et mon envie de créer.",

          "Leurs formes, leurs couleurs, leurs textures et leurs parfums m'invitent à explorer différentes façons de les mettre en valeur.",

          "J'aime travailler avec les matières naturelles, observer les détails du végétal et imaginer des créations qui racontent quelque chose de la nature et des saisons.",
        ]}
        quote="S'inspirer de la nature, prendre le temps de créer et laisser une place à la poésie du végétal."
      />

      {/* CREATIONS */}
      <section
        id="creations"
        className="max-w-6xl mx-auto px-6 py-16 md:py-20 md:scroll-mt-30"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Le végétal sous toutes ses formes
          </h2>

          <Divider />

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Des créations inspirées par la nature
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl text-[#657653] mb-3">✿</div>
            <h3 className="font-serif text-xl text-[#354B38] mb-3">
              Compositions végétales
            </h3>
            <p className="text-sm leading-relaxed">
              Des compositions de fleurs et de plantes séchées, pour mettre en
              valeur la beauté et la délicatesse du végétal.
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl text-[#657653] mb-3">❋</div>
            <h3 className="font-serif text-xl text-[#354B38] mb-3">
              Objets décoratifs
            </h3>
            <p className="text-sm leading-relaxed">
              De petits objets et créations décoratives inspirés par les formes,
              les couleurs et les matières naturelles.
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl text-[#657653] mb-3">❀</div>
            <h3 className="font-serif text-xl text-[#354B38] mb-3">
              Inspirations botaniques
            </h3>
            <p className="text-sm leading-relaxed">
              Des créations autour des plantes, de leurs détails et de leur
              infinie diversité.
            </p>
          </div>
        </div>
      </section>

      {/* REALISATION */}
      <section
        id="fabrication"
        className="colored-bloc px-6 py-16 md:py-20 md:scroll-mt-30"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Des créations réalisées avec soin
          </h2>

          <Divider />

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Une fabrication artisanale et sensible
          </p>

          <div className="max-w-2xl mx-auto mt-8 space-y-5 text-sm md:text-base leading-relaxed">
            <p>
              Chaque création est imaginée et réalisée à petite échelle, au gré
              des inspirations et des matières disponibles.
            </p>

            <p>
              Je privilégie autant que possible les ressources naturelles et
              locales, en accordant une attention particulière aux détails et à
              la qualité des matériaux.
            </p>

            <p>
              Les créations évoluent au fil des saisons : certaines sont
              éphémères, d'autres peuvent être proposées ponctuellement.
            </p>
          </div>

          <div className="mt-9">
            <Boutons to="/contact">Me contacter</Boutons>
          </div>
        </div>
      </section>
    </main>
  );
}
