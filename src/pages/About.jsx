import Divider from "../components/Divider";
import PageTitle from "../components/PageTitle";
import Presentation from "../components/Presentation";
import Lauranne from "../assets/images/Lauranne.webp";
import Calamintha_officinalis from "../assets/images/Calamintha_officinalis.webp";

export default function About() {
  return (
    <main className="text-[#53604D]">
      {/* TITRE */}
      <PageTitle
        title="À propos de Calaminthus"
        subtitle="Les plantes : le savoir ~ le partage"
      />

      {/* PRESENTATION */}
      <Presentation
        image={Lauranne}
        imageAlt="Portrait de Lauranne"
        title="Je m'appelle Lauranne,"
        paragraphs={[
          "Bienvenue dans l'univers de Calaminthus ! Je praticienne en herboristerie et créatrice de tisanes et d'objets artisanaux.",

          "J'ai toujours été passionnée par le monde végétal : admirer les plantes dans leur milieu naturel, faire pousser fleurs, fruits et légumes, identifier les plantes inconnues, découvrir leurs propriétés et leurs usages, goûter les sauvageonnes ou encore m'inspirer de leur infinie diversité de couleurs, de parfums et de formes pour dessiner et créer.",
        ]}
        quote="Contribuer au bien-être des personnes grâce aux plantes est devenu pour moi une véritable évidence mais aussi une joie et un privilège !"
        secondaryTitle="Un parcours entre science et plantes"
        secondaryParagraphs={[
          "De formation scientifique, ingénieure en bioinformatique et modélisation, j'ai obtenu en 2023 le certificat d'herbaliste de l'École Lyonnaise des Plantes Médicinales et des Savoirs Naturels, à l'issue d'un cursus varié et exigeant de trois ans.",
        ]}
        layout="profile"
      />

      {/* POURQUOI CALAMINTHUS */}
      <section
        id="pourquoi"
        className="md:scroll-mt-12 max-w-6xl mx-auto px-6 py-16 md:pt-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#354B38]">
            Pourquoi Calaminthus ?
          </h2>

          <Divider />

          <p className="text-sm tracking-widest uppercase text-[#657653]">
            Une plante, une histoire
          </p>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* LOGO */}
          <div className="w-48 md:w-56 shrink-0">
            <img
              src={Calamintha_officinalis}
              alt="Logo de Calaminthus représentant une fleur de calament"
              className="w-full h-auto object-contain rounded-full"
            />
          </div>

          {/* HISTOIRE */}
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
