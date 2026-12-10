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


  return (
    <section
      id="presentation"
      className="bg-[#F4F4ED] scroll-mt-10 md:scroll-mt-42 mx-auto px-6 pb-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-14">
        {/* IMAGE */}
        <div className={`w-full ${imageWidth} shrink-0`}>
          <img
            src={image}
            alt={imageAlt}
            className="w-full max-h-[480px] object-cover rounded-2xl shadow-sm"
          />
        </div>

        {/* TEXTE */}
        <div className="flex-1 space-y-5">
          <h2 className="text-2xl font-serif text-[#354B38]">{title}</h2>

          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-sm md:text-base leading-relaxed">
              {paragraph}
            </p>
          ))}

          {quote && (
            <blockquote className="border-l-2 border-[#A5AE8B] pl-5 py-2">
              <p className="font-serif italic text-lg text-[#657653] leading-relaxed">
                {quote}
              </p>
            </blockquote>
          )}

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
