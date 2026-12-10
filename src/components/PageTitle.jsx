import Divider from "./Divider";

export default function PageTitle({ title, subtitle }) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:pt-20">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-serif italic text-[#354B38]">
          {title}
        </h1>

        <Divider />

        <p className="mt-4 text-sm tracking-widest uppercase text-[#657653]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
