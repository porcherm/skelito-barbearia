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
          <div>
            <p className="eyebrow">Assinatura Skelíto</p>
            <h2>Seu estilo começa nos detalhes.</h2>
            <p>
              Escolha a referência, converse sobre o acabamento e combine seu
              próximo horário com a barbearia.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Referência</h3><p>Mostre o corte que você quer levar para a cadeira.</p></div>
            <div><h3>Acabamento</h3><p>Alinhe cabelo, barba e detalhes do visual.</p></div>
            <div><h3>Estilo</h3><p>Confirme o atendimento e faça do seu jeito.</p></div>
          </div>
        </div>
      </section>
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
