import { useEffect } from "react";
import { useSections } from "../contexts/SectionContext";
import Divider from "../components/Divider";
import PageTitle from "../components/PageTitle";
import Presentation from "../components/Presentation";
import HerboristerieImage from "../assets/images/Herboristerie.webp";
import Boutons from "../components/Boutons";

export default function Herboristerie() {
  const { setSections } = useSections();

  const sections = [
    { id: "presentation", label: "Présentation" },
    { id: "usages", label: "Les usages des plantes" },
    { id: "approche", label: "Mon approche" },
  ];

  useEffect(() => {
    setSections(sections);
    return () => setSections([]);
  }, [setSections]);

  return (
    <main className="text-[#53604D]">
      {/* TITRE */}
      <PageTitle
        title="L'herboristerie chez Calaminthus"
        subtitle="Les plantes médicinales : connaître, comprendre et transmettre"
      />

      {/* PRESENTATION */}
      <Presentation
        image={HerboristerieImage}
        imageAlt="Plantes médicinales et aromatiques"
        imageWidth="md:w-80"
        title="Une passion pour le monde végétal et ses usages"
        paragraphs={[
          "Bienvenue dans l'univers de l'herboristerie ! Depuis toujours, je suis fascinée par les plantes, leur diversité, leurs particularités et les liens qu'elles entretiennent avec notre quotidien.",

          "L'herboristerie est pour moi une invitation à mieux connaître le monde végétal, à observer les plantes qui nous entourent et à redécouvrir les usages traditionnels qui leur sont associés.",

          "Au fil de mes découvertes et de ma formation, j'ai développé une approche attentive et respectueuse des plantes, fondée sur l'observation, la connaissance botanique et la transmission des savoirs.",
        ]}
        quote="Apprendre à connaître les plantes, c'est aussi apprendre à regarder autrement le monde qui nous entoure."
      />

      {/* USAGES */}
      <section
        id="usages"
        className="max-w-6xl mx-auto px-6 py-16 md:py-20 md:scroll-mt-30"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Redécouvrir les savoirs autour des plantes
          </h2>

          <Divider />

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Des plantes et des usages traditionnels
          </p>
        </div>

        <div className="max-w-xl mx-auto space-y-5 text-sm md:text-base leading-relaxed text-center">
          <p>
            Chaque plante possède une histoire, des caractéristiques botaniques
            et des usages traditionnels qui lui sont propres.
          </p>

          <p>
            L'herboristerie permet de découvrir les différentes façons de les
            utiliser au quotidien : infusions, préparations simples, plantes
            aromatiques ou encore usages traditionnels.
          </p>

          <p>
            C'est aussi apprendre à identifier les plantes, connaître leurs
            particularités, comprendre leurs précautions d'emploi et savoir dans
            quelles conditions les récolter et les conserver.
          </p>
        </div>
      </section>

      {/* APPROCHE */}
      <section
        id="approche"
        className="colored-bloc px-6 py-16 md:py-20 md:scroll-mt-30"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Connaître les plantes, avec discernement
          </h2>

          <Divider />

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Une approche respectueuse et raisonnée
          </p>

          <div className="max-w-xl mx-auto mt-8 space-y-5 text-sm md:text-base leading-relaxed">
            <p>
              Les plantes sont une formidable richesse, mais leur utilisation
              demande des connaissances et de la prudence.
            </p>

            <p>
              Je souhaite transmettre une approche raisonnée de l'herboristerie,
              qui accorde autant d'importance aux propriétés des plantes qu'à
              leurs limites, leurs contre-indications et aux précautions
              nécessaires.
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
