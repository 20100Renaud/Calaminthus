import { useEffect } from "react";
import { useSections } from "../contexts/SectionContext";
import Divider from "../components/Divider";
import PageTitle from "../components/PageTitle";
import Presentation from "../components/Presentation";
import atelierImage from "../assets/images/Ateliers.webp";
import Boutons from "../components/Boutons";

export default function Atelier() {
  const { setSections } = useSections();

  const sections = [
    { id: "presentation", label: "Présentation" },
    { id: "thematiques", label: "Les ateliers" },
    { id: "pratique", label: "Informations pratiques" },
  ];

  useEffect(() => {
    setSections(sections);
    return () => setSections([]);
  }, [setSections]);

  return (
    <main className="text-[#53604D]">
      {/* TITRE */}
      <PageTitle
        title="Les ateliers de Calaminthus"
        subtitle="Découvrir les plantes, expérimenter et partager"
      />

      {/* PRESENTATION */}
      <Presentation
        image={atelierImage}
        imageAlt="Découverte des plantes lors d'un atelier botanique"
        imageWidth="md:w-80"
        title="Des moments de découverte autour des plantes"
        paragraphs={[
          "J'aime partager ma passion pour le monde végétal et transmettre les connaissances acquises au fil de mes découvertes et de ma formation.",

          "Les ateliers de Calaminthus sont imaginés comme des moments de rencontre et de convivialité, pour prendre le temps d'observer, de découvrir et d'expérimenter autour des plantes.",

          "Que vous soyez simplement curieux ou déjà amateur de botanique, chacun peut y trouver l'occasion d'en apprendre davantage sur les richesses du végétal.",
        ]}
        quote="Observer, sentir, découvrir, expérimenter… et surtout partager le plaisir des plantes !"
      />

      {/* THEMATIQUES */}
      <section
        id="thematiques"
        className="max-w-6xl mx-auto px-6 py-16 md:py-20 md:scroll-mt-30"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Des ateliers au fil des saisons
          </h2>

          <Divider />

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Explorer le monde végétal ensemble
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl text-[#657653] mb-3">✿</div>
            <h3 className="font-serif text-xl text-[#354B38] mb-3">
              À la découverte des plantes
            </h3>
            <p className="text-sm leading-relaxed">
              Apprendre à observer, reconnaître et mieux connaître les plantes
              sauvages et cultivées qui nous entourent.
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl text-[#657653] mb-3">❋</div>
            <h3 className="font-serif text-xl text-[#354B38] mb-3">
              Autour des tisanes
            </h3>
            <p className="text-sm leading-relaxed">
              Découvrir les plantes à infusion, leurs saveurs, leurs parfums et
              s'initier à la composition de mélanges.
            </p>
          </div>

          <div className="text-center">
            <div className="text-3xl text-[#657653] mb-3">❀</div>
            <h3 className="font-serif text-xl text-[#354B38] mb-3">
              Créations végétales
            </h3>
            <p className="text-sm leading-relaxed">
              Explorer les formes et les couleurs du végétal à travers des
              réalisations artisanales inspirées de la nature.
            </p>
          </div>
        </div>
      </section>

      {/* INFORMATIONS PRATIQUES */}
      <section
        id="pratique"
        className="colored-bloc px-6 py-16 md:py-20 md:scroll-mt-30"
      >
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Participer à un atelier
          </h2>

          <Divider />

          <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
            Des rencontres au rythme des saisons
          </p>

          <div className="max-w-2xl mx-auto mt-8 space-y-5 text-sm md:text-base leading-relaxed">
            <p>
              Les ateliers sont organisés ponctuellement, en fonction des
              saisons et des thématiques proposées.
            </p>

            <p>
              Les modalités peuvent varier selon les ateliers : durée, lieu,
              nombre de participants et matériel nécessaire.
            </p>

            <p>
              Pour connaître les prochaines dates ou organiser un atelier
              particulier, n'hésitez pas à me contacter.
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
