import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import ContactForm from "@/components/ContactForm";
import { SERVICES } from "@/constants/services";

export default function Home() {
  return (
    <main style={{ backgroundColor: '#F5F5DC' }}>
      <Navbar />

      {/* Hero Image */}
      <section 
        className="relative w-full d-flex align-items-center justify-content-center text-white text-center shadow"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/hero-jardim.jpg")', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '70vh',
          marginTop: '-1px' 
        }}
      >
        <div className="container px-4">
          <h2 className="display-4 fw-black mb-3 shadow-lg" style={{ lineHeight: '1.2' }}>
            Transformando espaços em verdadeiras obras-primas
          </h2>
          <p className="lead fw-normal mb-0 opacity-90 fs-5">
            A beleza natural do paisagismo preservado para o seu bem-estar.
          </p>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-5 text-center container"> 
        <div className="row py-lg-5 justify-content-center">
          <div className="col-lg-8 col-md-10">
            <span className="text-success fw-bold text-uppercase ls-wide small d-block mb-3">
              Especialistas em Paisagismo
            </span>
            <h1 className="display-3 fw-black text-success mb-4" style={{ lineHeight: '1.1' }}>
              Cuidamos do seu jardim <br />
              <span className="text-dark opacity-75">como se fosse nosso.</span>
            </h1>
            <p className="lead text-secondary mb-5">
              Unimos técnica e paixão para transformar espaços externos em verdadeiros refúgios naturais.
            </p>
            <a 
              href="#contato" 
              className="btn btn-success btn-lg px-5 py-3 fw-bold rounded-pill shadow text-decoration-none"
            >
              Solicitar Orçamento Grátis
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-5 bg-white bg-opacity-25">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="display-6 fw-bold text-success">Nossos Serviços</h2>
            <div className="bg-success mx-auto mt-3" style={{ width: '60px', height: '4px' }}></div>
          </div>
          
          <div className="row mt-5">
            {SERVICES.map((item) => (
              <ServiceCard key={item.id} service={item} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-success text-white py-5 text-center">
        <div className="container py-4">
          <h2 className="fw-bold mb-3">Pronto para transformar seu jardim?</h2>
          <p className="mb-4 opacity-75">Atendimento rápido e orçamento sem compromisso.</p>
          <a 
            href={`https://wa.me/5541995338665?text=${encodeURIComponent("Olá! Gostaria de solicitar um orçamento para o meu jardim.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-warning btn-lg px-5 fw-bold text-dark shadow-sm text-decoration-none"
          >
            <i className="bi bi-whatsapp me-2"></i>Falar no WhatsApp
          </a>
        </div>
      </section>

      <ContactForm />

      <Footer />
    </main>
  );
}
