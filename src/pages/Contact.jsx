export default function Contact() {
  return (
    <main className="text-[#53604D]">
      {/* INTRODUCTION */}
      <section className="max-w-6xl mx-auto px-6 py-6 md:p-16 text-center">
        <h1 className="text-4xl md:text-5xl font-serif italic text-[#354B38]">
          Me contacter
        </h1>

        <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
          Échangeons autour des plantes
        </p>

        <div className="w-16 h-px bg-[#657653] mx-auto mt-5" />
      </section>

      {/* CONTACT ET FORMULAIRE */}
      <section className="bg-[#F4F4ED] pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* INFORMATIONS */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif text-[#354B38]">
                  Prenons contact
                </h2>

                <div className="w-12 h-px bg-[#657653] my-5" />

                <p className="text-sm leading-relaxed">
                  Je suis à votre disposition concernant mes activités et vos
                  envies.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-lg text-[#354B38]">
                    Herboristerie
                  </h3>
                  <p className="text-sm leading-relaxed mt-2">
                    Pour toute question ou demande de rendez-vous autour des
                    plantes et de leurs usages.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-lg text-[#354B38]">
                    Tisanes artisanales
                  </h3>
                  <p className="text-sm leading-relaxed mt-2">
                    Pour découvrir les mélanges disponibles ou imaginer une
                    composition personnalisée.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-lg text-[#354B38]">
                    Créations et ateliers
                  </h3>
                  <p className="text-sm leading-relaxed mt-2">
                    Pour discuter d'un projet, d'une création sur mesure ou
                    d'une animation autour du monde végétal.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#E7E8DC] border border-[#D8DDCE] p-6">
                <p className="font-serif italic text-lg text-[#657653]">
                  Au plaisir de faire votre connaissance et de partager mes
                  passions avec vous ...
                </p>
              </div>
            </div>

            {/* FORMULAIRE */}
            <div className="bg-white rounded-2xl border border-[#D8DDCE] p-6 md:p-8">
              <h2 className="text-2xl font-serif text-[#354B38] mb-6">
                Envoyez-moi un message
              </h2>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Votre nom
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full rounded-lg border border-[#D8DDCE] bg-[#FAFAF6] px-4 py-3 text-sm outline-none focus:border-[#657653]"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Votre adresse e-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-[#D8DDCE] bg-[#FAFAF6] px-4 py-3 text-sm outline-none focus:border-[#657653]"
                    placeholder="vous@exemple.fr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Sujet
                  </label>
                  <select
                    name="subject"
                    className="w-full rounded-lg border border-[#D8DDCE] bg-[#FAFAF6] px-4 py-3 text-sm outline-none focus:border-[#657653]"
                  >
                    <option value="">Choisir un sujet</option>
                    <option>Herboristerie</option>
                    <option>Tisanes artisanales</option>
                    <option>Créations artisanales</option>
                    <option>Ateliers et activités</option>
                    <option>Autre demande</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Votre message
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    required
                    className="w-full rounded-lg border border-[#D8DDCE] bg-[#FAFAF6] px-4 py-3 text-sm outline-none focus:border-[#657653] resize-none"
                    placeholder="Écrivez votre message ici..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-7 py-3 rounded-full bg-[#354B38] text-white text-sm font-medium hover:bg-[#657653] transition-colors"
                >
                  Envoyer mon message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
