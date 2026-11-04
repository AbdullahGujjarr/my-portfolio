import HeroText from "./HeroText";
import HeroImage from "./HeroImage";

const HeroMain = () => {
  return (
    <section className="pt-28 md:pt-36 pb-12 md:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 grid md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-8 items-center">
        <HeroText />
        <HeroImage />
      </div>
    </section>
  );
};

export default HeroMain;
