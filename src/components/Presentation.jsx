export default function Presentation({
  image,
  imageAlt,
  title,
  paragraphs = [],
  quote,
  secondaryTitle,
  secondaryParagraphs = [],
  imageWidth = "max-w-90",
}) {
  const hasSecondaryContent = secondaryParagraphs.length > 0;

  const Image = (
    <div className={`w-full ${imageWidth} shrink-0`}>
      <img
        src={image}
        alt={imageAlt}
        className="w-full max-h-[480px] object-cover rounded-2xl shadow-sm"
      />
    </div>
  );

  return (
    <section
      id="presentation"
      className="colored-bloc scroll-mt-23 md:scroll-mt-30 mx-auto px-6 pb-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto flex flex-col min-[900px]:flex-row items-center gap-10 md:gap-14">
        {/* IMAGE si P1 */}
        {hasSecondaryContent && (
          <div className="hidden min-[900px]:block">{Image}</div>
        )}

        {!hasSecondaryContent && Image}

        {/* TEXTE */}
        <div className="flex-1 space-y-5">
          {/* P1 */}
          <h2 className="text-2xl font-serif text-[#354B38]">{title}</h2>

          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-sm min-[1085px]:text-base leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

          {/* IMAGE + CITATION entre 700px et 900px */}
          {hasSecondaryContent && (
            <div className="hidden min-[700px]:flex min-[900px]:hidden items-center gap-6">
              <div className="w-1/2">{Image}</div>

              {quote && (
                <blockquote className="flex-1 border-l-2 border-[#A5AE8B] pl-5 py-2">
                  <p className="font-serif italic text-lg text-[#657653] leading-relaxed">
                    {quote}
                  </p>
                </blockquote>
              )}
            </div>
          )}

          {/* IMAGE si P2, en dessous de 700px */}
          {hasSecondaryContent && (
            <div className="min-[900px]:hidden min-[700px]:hidden flex justify-center">{Image}</div>
          )}

          {/* CITATION hors breakpoint */}
          {quote && (
            <blockquote className="border-l-2 border-[#A5AE8B] pl-5 py-2 min-[700px]:hidden min-[900px]:hidden">
              <p className="font-serif italic text-lg text-[#657653] leading-relaxed">
                {quote}
              </p>
            </blockquote>
          )}

          {/* P2 */}
          {secondaryTitle && (
            <h3 className="text-2xl font-serif text-[#354B38] pt-2">
              {secondaryTitle}
            </h3>
          )}

          {secondaryParagraphs.map((paragraph, index) => (
            <p key={index} className="text-sm md:text-base leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
