import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Features,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import { ContactButton } from "../components/Contact";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero barber-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Barbearia masculina · Cachoeirinha" />
          <Photo />
        </div>
      </section>
      <Features className="barber-strip" />
      <OfferGrid title="Corte e barba, do seu jeito" />
      <section className="section story-dark">
        <div className="wrap split-story">
          <Photo />
          <div>
            <h2>O seu horário, o seu estilo.</h2>
            <p>{business.intro}</p>
            <ContactButton>Consultar agenda</ContactButton>
          </div>
        </div>
      </section>
      <Steps title="Reserve seu momento" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
