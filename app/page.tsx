"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [income, setIncome] = useState(3000);
  const [hasFgts, setHasFgts] = useState(true);

  // Form State
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMsg, setContactMsg] = useState("");

  // Simulator Logic
  const getSubsidy = (incomeVal: number) => {
    if (incomeVal <= 2640) return 55000;
    if (incomeVal <= 3500) return 40000;
    if (incomeVal <= 4400) return 25000;
    if (incomeVal <= 8000) return 15000;
    return 0;
  };

  const getEstimatedInstallment = (incomeVal: number) => {
    // Roughly 30% of monthly income allocated to installment
    return Math.round(incomeVal * 0.3);
  };

  const subsidy = getSubsidy(income);
  const estimatedInstallment = getEstimatedInstallment(income);

  // WhatsApp helper
  const suzanaWhatsapp = "5521964276970";
  const devWhatsapp = "5521971679462";

  const getSuzanaWaLink = (message: string) => {
    return `https://wa.me/${suzanaWhatsapp}?text=${encodeURIComponent(message)}`;
  };

  const getDevWaLink = (message: string) => {
    return `https://wa.me/${devWhatsapp}?text=${encodeURIComponent(message)}`;
  };

  const handleSimulateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá Suzana, fiz a simulação no seu site:\n- Minha renda: R$ ${income.toLocaleString("pt-BR")}\n- Possuo FGTS: ${hasFgts ? "Sim" : "Não"}\n- Subsídio estimado: R$ ${subsidy.toLocaleString("pt-BR")}\n\nGostaria de fazer uma simulação oficial!`;
    window.open(getSuzanaWaLink(msg), "_blank");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá Suzana, meu nome é ${contactName}. Vim do site e gostaria de agendar uma consulta.\n\nContato: ${contactPhone}\n${contactMsg ? `Mensagem: ${contactMsg}` : ""}`;
    window.open(getSuzanaWaLink(msg), "_blank");
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white text-charcoal-900 scroll-smooth">
      {/* HEADER / NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-nav">
        <div className="container mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2">
            <Image
              src="/logo.jpeg"
              alt="Suzana Reis Imóveis Logo"
              width={140}
              height={50}
              className="h-10 md:h-12 w-auto object-contain rounded"
              priority
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-charcoal-800">
            <a href="#inicio" className="hover:text-gold transition-colors">Início</a>
            <a href="#vantagens" className="hover:text-gold transition-colors">Vantagens</a>
            <a href="#empreendimentos" className="hover:text-gold transition-colors">Empreendimentos</a>
            <a href="#sobre" className="hover:text-gold transition-colors">Sobre Mim</a>
            <a href="#simulacao" className="hover:text-gold transition-colors">Simulador</a>
            <a href="#contato" className="hover:text-gold transition-colors">Contato</a>
          </nav>

          {/* CTA Header Button */}
          <div className="hidden lg:block">
            <a
              href={getSuzanaWaLink("Olá, eu vim do site e gostaria de agendar uma consulta")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm font-bold py-2.5 px-5 rounded-full shadow-md hover:shadow-lg hover:scale-102 transition-all duration-200"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.59 2.03 14.113 1.01 11.49 1.01c-5.447 0-9.873 4.372-9.877 9.802-.001 1.772.477 3.5 1.383 5.012L2.01 21.8l6.094-1.59-.057-.056zm9.843-5.414c-.26-.13-1.538-.758-1.776-.844-.24-.086-.413-.13-.588.13-.175.26-.677.844-.83 1.017-.152.173-.305.195-.565.065-.26-.13-1.097-.404-2.09-1.286-.772-.687-1.293-1.536-1.445-1.796-.152-.26-.016-.4.115-.53.118-.117.26-.303.39-.455.13-.152.173-.26.26-.433.087-.173.043-.325-.022-.455-.065-.13-.587-1.41-.804-1.936-.21-.507-.44-.44-.608-.45-.16-.008-.344-.01-.528-.01-.184 0-.485.07-.74.347-.253.28-.967.944-.967 2.302 0 1.358.987 2.67 1.124 2.854.137.183 1.94 2.955 4.7 4.14 1.13.486 2.012.778 2.7.994.673.214 1.284.184 1.768.112.54-.08 1.538-.628 1.756-1.234.218-.606.218-1.125.152-1.233-.065-.108-.24-.173-.5-.303z" />
              </svg>
              Agendar Consulta
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-charcoal-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-charcoal-100 py-4 px-6 flex flex-col gap-4 animate-fade-in-up">
            <a
              href="#inicio"
              className="text-charcoal-800 font-medium py-2 border-b border-charcoal-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Início
            </a>
            <a
              href="#vantagens"
              className="text-charcoal-800 font-medium py-2 border-b border-charcoal-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Vantagens
            </a>
            <a
              href="#empreendimentos"
              className="text-charcoal-800 font-medium py-2 border-b border-charcoal-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Empreendimentos
            </a>
            <a
              href="#sobre"
              className="text-charcoal-800 font-medium py-2 border-b border-charcoal-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre Mim
            </a>
            <a
              href="#simulacao"
              className="text-charcoal-800 font-medium py-2 border-b border-charcoal-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Simulador
            </a>
            <a
              href="#contato"
              className="text-charcoal-800 font-medium py-2 border-b border-charcoal-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contato
            </a>
            <a
              href={getSuzanaWaLink("Olá, eu vim do site e gostaria de agendar uma consulta")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-full shadow-md"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.59 2.03 14.113 1.01 11.49 1.01c-5.447 0-9.873 4.372-9.877 9.802-.001 1.772.477 3.5 1.383 5.012L2.01 21.8l6.094-1.59-.057-.056zm9.843-5.414c-.26-.13-1.538-.758-1.776-.844-.24-.086-.413-.13-.588.13-.175.26-.677.844-.83 1.017-.152.173-.305.195-.565.065-.26-.13-1.097-.404-2.09-1.286-.772-.687-1.293-1.536-1.445-1.796-.152-.26-.016-.4.115-.53.118-.117.26-.303.39-.455.13-.152.173-.26.26-.433.087-.173.043-.325-.022-.455-.065-.13-.587-1.41-.804-1.936-.21-.507-.44-.44-.608-.45-.16-.008-.344-.01-.528-.01-.184 0-.485.07-.74.347-.253.28-.967.944-.967 2.302 0 1.358.987 2.67 1.124 2.854.137.183 1.94 2.955 4.7 4.14 1.13.486 2.012.778 2.7.994.673.214 1.284.184 1.768.112.54-.08 1.538-.628 1.756-1.234.218-.606.218-1.125.152-1.233-.065-.108-.24-.173-.5-.303z" />
              </svg>
              Falar com Suzana
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="inicio" className="relative min-h-[92vh] flex items-center pt-24 overflow-hidden bg-charcoal-950">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Fachada moderna residencial"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-900/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 py-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 bg-gold/25 border border-gold/45 text-gold-light text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider animate-fade-in">
              🏡 Minha Casa Minha Vida
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight animate-fade-in-up">
              Saia do Aluguel com o <span className="text-gold">Apartamento</span> que Você Sempre Sonhou
            </h1>
            <p className="text-lg md:text-xl text-charcoal-200 mb-8 max-w-2xl leading-relaxed animate-fade-in-up delay-100">
              Imóveis na planta na região do Rio de Janeiro com entrada parcelada, subsídio do governo de até <b>R$ 55 mil</b> e taxas exclusivas. Descubra como é fácil conquistar seu lar.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-in-up delay-200">
              <a
                href="#simulacao"
                className="bg-gold hover:bg-gold-dark text-charcoal-950 font-bold py-4 px-8 rounded-full text-center hover-gold-glow transition-all duration-300"
              >
                Simular Financiamento Grátis
              </a>
              <a
                href="#empreendimentos"
                className="border border-white/30 hover:border-white bg-white/5 hover:bg-white/10 text-white font-medium py-4 px-8 rounded-full text-center transition-all duration-300"
              >
                Ver Lançamentos
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MCMV ADVANTAGES / VANTAGENS SECTION */}
      <section id="vantagens" className="py-20 md:py-28 bg-charcoal-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold font-bold text-sm tracking-widest uppercase">Por que investir?</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2 text-charcoal-900">
              Benefícios do Minha Casa Minha Vida
            </h2>
            <p className="text-charcoal-700 mt-4 text-base md:text-lg">
              O program do Governo Federal oferece as melhores condições do mercado para você adquirir seu imóvel próprio na planta.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl border border-charcoal-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-3">Subsídio de até R$ 55 mil</h3>
              <p className="text-charcoal-700 text-sm leading-relaxed">
                Desconto direto concedido pelo governo para diminuir o valor do imóvel de acordo com a sua faixa de renda.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl border border-charcoal-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-3">Use seu FGTS</h3>
              <p className="text-charcoal-700 text-sm leading-relaxed">
                Você pode utilizar o saldo da sua conta do FGTS para abater na entrada do imóvel ou diminuir as parcelas mensais.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl border border-charcoal-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-3">Taxas Reduzidas</h3>
              <p className="text-charcoal-700 text-sm leading-relaxed">
                O programa oferece os menores juros do mercado, garantindo parcelas de financiamento muito mais baixas.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-8 rounded-2xl border border-charcoal-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-3">Financiamento Longo</h3>
              <p className="text-charcoal-700 text-sm leading-relaxed">
                Pague em até 420 meses (35 anos) para garantir parcelas suaves e que caibam perfeitamente no seu orçamento familiar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MINHA CASA MINHA VIDA SECTION */}
      <section className="py-20 bg-white border-t border-charcoal-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Image Col */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-md border border-charcoal-100 bg-white">
                <Image
                  src="/minhacasaminhavida.jpeg"
                  alt="Minha Casa Minha Vida"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Text Col */}
            <div className="lg:col-span-7">
              <span className="text-gold font-bold text-sm tracking-widest uppercase">Programa Oficial</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2 mb-6 text-charcoal-900">
                Como funciona o Minha Casa Minha Vida?
              </h2>
              <p className="text-charcoal-800 text-base md:text-lg leading-relaxed mb-6">
                O Minha Casa Minha Vida é o maior programa de habitação do país, facilitando a compra do primeiro imóvel para famílias com renda bruta de até R$ 8.000 por mês. O programa oferece excelentes subsídios (descontos) de acordo com a sua faixa de renda.
              </p>
              <p className="text-charcoal-800 text-base leading-relaxed mb-8">
                Como especialista credenciada no programa Caixa, a Suzana Reis ajuda você a entender em qual faixa de renda você se enquadra (Faixa 1, 2 ou 3) e qual o valor máximo de subsídio que você pode receber para abater na entrada.
              </p>

              <a
                href={getSuzanaWaLink("Olá Suzana, gostaria de falar com uma especialista sobre as regras e subsídios do Minha Casa Minha Vida.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-4 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
              >
                Falar com Especialista MCMV
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES / EMPREENDIMENTOS SECTION */}
      <section id="empreendimentos" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold font-bold text-sm tracking-widest uppercase">Oportunidades</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2 text-charcoal-900">
              Destaques na Planta
            </h2>
            <p className="text-charcoal-700 mt-4 text-base md:text-lg">
              Selecionamos os melhores lançamentos residenciais com as condições do Minha Casa Minha Vida.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Property 1 */}
            <div className="bg-charcoal-50 rounded-3xl overflow-hidden border border-charcoal-100 flex flex-col shadow-sm group hover:shadow-lg transition-all duration-300">
              <div className="relative h-64 md:h-80 w-full overflow-hidden">
                <video
                  src="/Clipcampogrande.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-charcoal-950/90 text-gold text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  Na Planta
                </div>
                <div className="absolute top-4 right-4 bg-gold text-charcoal-950 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  MCMV Aprovado
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-gold font-semibold text-sm mb-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Zona Oeste, Rio de Janeiro</span>
                  </div>
                  <h3 className="text-2xl font-bold text-charcoal-900 mb-3">Lançamento em Campo Grande</h3>
                  <p className="text-charcoal-700 text-sm leading-relaxed mb-6">
                    Lindo lançamento em Campo Grande de 2 quartos com varanda gourmet, vaga na garagem e área de lazer equipada (churrasqueira, salão de festas, playground). Condições facilitadas de entrada.
                  </p>
                  
                  {/* Quick features */}
                  <div className="grid grid-cols-2 gap-4 mb-8 text-sm border-t border-charcoal-200 pt-6">
                    <div className="flex items-center gap-2 text-charcoal-800">
                      <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      <span>Apartamentos de 2 Qts</span>
                    </div>
                    <div className="flex items-center gap-2 text-charcoal-800">
                      <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Entrada em até 60x</span>
                    </div>
                  </div>
                </div>

                <a
                  href={getSuzanaWaLink("Olá Suzana, gostaria de saber mais informações sobre o Lançamento em Campo Grande na Planta.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-charcoal-900 hover:bg-gold hover:text-charcoal-950 text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-300"
                >
                  Quero Mais Informações
                </a>
              </div>
            </div>

            {/* Property 2 */}
            <div className="bg-charcoal-50 rounded-3xl overflow-hidden border border-charcoal-100 flex flex-col shadow-sm group hover:shadow-lg transition-all duration-300">
              <div className="relative h-64 md:h-80 w-full overflow-hidden">
                <video
                  src="/Clipparkshopping.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-charcoal-950/90 text-gold text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  Lançamento
                </div>
                <div className="absolute top-4 right-4 bg-gold text-charcoal-950 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  Lazer Completo
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-gold font-semibold text-sm mb-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Região Metropolitana, Rio de Janeiro</span>
                  </div>
                  <h3 className="text-2xl font-bold text-charcoal-900 mb-3">Lançamento Próximo ao Park Shopping</h3>
                  <p className="text-charcoal-700 text-sm leading-relaxed mb-6">
                    O condomínio clube perfeito para a sua família, próximo ao Park Shopping Campo Grande. Segurança 24 horas, piscina, quadra recreativa, churrasqueira, pet place e academia ao ar livre. Parcelas que cabem no seu orçamento.
                  </p>
                  
                  {/* Quick features */}
                  <div className="grid grid-cols-2 gap-4 mb-8 text-sm border-t border-charcoal-200 pt-6">
                    <div className="flex items-center gap-2 text-charcoal-800">
                      <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      <span>Piscina e Academia</span>
                    </div>
                    <div className="flex items-center gap-2 text-charcoal-800">
                      <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Subsídio até R$ 55 mil</span>
                    </div>
                  </div>
                </div>

                <a
                  href={getSuzanaWaLink("Olá Suzana, gostaria de fazer uma simulação personalizada para o Lançamento Próximo ao Park Shopping.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-charcoal-900 hover:bg-gold hover:text-charcoal-950 text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-300"
                >
                  Quero Mais Informações
                </a>
              </div>
            </div>
          </div>

          {/* Marketplace Banner Link */}
          <div className="mt-16 text-center">
            <p className="text-charcoal-700 text-sm mb-4">Quer ver todas as nossas ofertas e lançamentos ativos?</p>
            <a
              href="https://www.facebook.com/marketplace/profile/100065473744811/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-charcoal-200 hover:border-gold bg-charcoal-50 hover:bg-white text-charcoal-900 font-bold py-3.5 px-8 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
            >
              <svg className="w-5 h-5 fill-current text-[#1877F2]" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Ver Catálogo no Facebook Marketplace
            </a>
          </div>

        </div>
      </section>

      {/* ABOUT / SOBRE SECTION */}
      <section id="sobre" className="py-20 md:py-28 bg-charcoal-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Image Col */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gold shadow-xl">
                <Image
                  src="/Suzana.png"
                  alt="Corretora Suzana Reis"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Trust Badge badge */}
              <div className="absolute -bottom-4 bg-white px-6 py-3 rounded-2xl shadow-lg border border-charcoal-100 flex items-center gap-2">
                <svg className="w-6 h-6 text-gold fill-current" viewBox="0 0 20 20">
                  <path d="M6.267 3.455a.75.75 0 00-.75-.75H3.5a.75.75 0 00-.75.75v2.017c0 .193.076.377.213.514l8.324 8.324a1.5 1.5 0 002.122 0l4.243-4.243a1.5 1.5 0 000-2.122L9.328 3.67a.75.75 0 00-.514-.213H6.267zM7.5 7a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
                </svg>
                <div className="text-left">
                  <p className="text-xs text-charcoal-700 font-bold uppercase tracking-wider">CRECI-RJ 86182</p>
                  <p className="text-sm font-extrabold text-charcoal-900">Credenciada</p>
                </div>
              </div>
            </div>

            {/* Text Col */}
            <div className="lg:col-span-7">
              <span className="text-gold font-bold text-sm tracking-widest uppercase">Quem te acompanha</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2 mb-6 text-charcoal-900">
                Sobre Suzana Reis
              </h2>
              <p className="text-charcoal-800 text-base md:text-lg leading-relaxed mb-6">
                Como especialista em imóveis na planta e financiamento habitacional, meu compromisso é tornar realidade o sonho da casa própria para famílias no Rio de Janeiro. Sei que a compra do primeiro imóvel envolve dúvidas e planejamento financeiro, por isso ofereço uma consultoria totalmente personalizada de ponta a ponta.
              </p>
              <p className="text-charcoal-800 text-base leading-relaxed mb-8">
                Cuidamos de toda a burocracia para você: aprovação de crédito junto à Caixa Econômica, uso correto do seu FGTS, aplicação do subsídio máximo e estruturação da entrada de forma que caiba na sua realidade de vida.
              </p>

              {/* Badges Grid */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-charcoal-100">
                  <div className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span className="text-charcoal-900 font-medium text-sm">Aprovação de crédito rápida</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-charcoal-100">
                  <div className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span className="text-charcoal-900 font-medium text-sm">Imóveis 100% garantidos</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-charcoal-100">
                  <div className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span className="text-charcoal-900 font-medium text-sm">Consultoria gratuita e ética</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-charcoal-100">
                  <div className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span className="text-charcoal-900 font-medium text-sm">Entrada altamente facilitada</span>
                </div>
              </div>

              <a
                href={getSuzanaWaLink("Olá Suzana, gostaria de agendar uma consulta para entender como posso financiar meu apartamento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-4 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
              >
                Falar com a Suzana agora
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FINANCING SIMULATOR / SIMULADOR SECTION */}
      <section id="simulacao" className="py-20 md:py-28 bg-white border-t border-charcoal-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto bg-charcoal-950 text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background shape */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              
              {/* Form Col */}
              <div className="lg:col-span-7">
                <span className="text-gold font-bold text-xs tracking-widest uppercase mb-2 block">Faça um teste rápido</span>
                <h2 className="text-3xl font-extrabold mb-6">Simulador de Benefícios</h2>
                <p className="text-charcoal-200 text-sm mb-8">
                  Ajuste a sua renda mensal familiar aproximada abaixo para visualizar uma estimativa do subsídio do governo e do valor médio das parcelas.
                </p>

                <form onSubmit={handleSimulateSubmit} className="space-y-6">
                  {/* Income Slider */}
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span>Renda Familiar Mensal</span>
                      <span className="text-gold">R$ {income.toLocaleString("pt-BR")}</span>
                    </div>
                    <input
                      type="range"
                      min="2000"
                      max="8000"
                      step="100"
                      value={income}
                      onChange={(e) => setIncome(Number(e.target.value))}
                      className="w-full h-2 bg-charcoal-800 rounded-lg appearance-none cursor-pointer accent-gold"
                    />
                    <div className="flex justify-between text-xs text-charcoal-200 mt-1">
                      <span>R$ 2.000</span>
                      <span>R$ 5.000</span>
                      <span>R$ 8.000</span>
                    </div>
                  </div>

                  {/* FGTS option */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="fgts"
                      checked={hasFgts}
                      onChange={(e) => setHasFgts(e.target.checked)}
                      className="w-4 h-4 rounded text-gold bg-charcoal-800 border-charcoal-700 focus:ring-gold"
                    />
                    <label htmlFor="fgts" className="text-sm text-charcoal-200 cursor-pointer">
                      Possuo saldo em conta de FGTS para usar na entrada
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-light text-charcoal-950 font-bold py-4 px-6 rounded-xl hover-gold-glow transition-all duration-300 text-center"
                  >
                    Enviar Simulação para WhatsApp
                  </button>
                </form>
              </div>

              {/* Results Col */}
              <div className="lg:col-span-5 bg-charcoal-900 border border-charcoal-800 p-8 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-6 border-b border-charcoal-800 pb-4">Resultado Estimado</h3>
                
                <div className="space-y-6">
                  <div>
                    <span className="text-xs text-charcoal-200 block uppercase">Subsídio Concedido</span>
                    <span className="text-2xl md:text-3xl font-extrabold text-gold">
                      {subsidy > 0 ? `Até R$ ${subsidy.toLocaleString("pt-BR")}` : "Sob consulta"}
                    </span>
                    <span className="text-xs text-charcoal-200 block mt-1">
                      Desconto do Governo que você não precisa pagar de volta.
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-charcoal-200 block uppercase">Parcelas Estimadas</span>
                    <span className="text-2xl md:text-3xl font-extrabold text-white">
                      R$ {estimatedInstallment.toLocaleString("pt-BR")} /mês
                    </span>
                    <span className="text-xs text-charcoal-200 block mt-1">
                      Valor aproximado da parcela de financiamento.
                    </span>
                  </div>

                  <div className="bg-charcoal-950/60 p-4 rounded-xl border border-charcoal-800 text-xs text-charcoal-200 leading-relaxed">
                    <b>Atenção:</b> Esta simulação é uma estimativa matemática simplificada. As taxas e valores exatos dependem de análise de crédito e da documentação do cliente.
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CONTACT / CONTATO SECTION */}
      <section id="contato" className="py-20 md:py-28 bg-charcoal-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Info Col */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-gold font-bold text-sm tracking-widest uppercase">Atendimento</span>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2 mb-6 text-charcoal-900">
                  Fale Conosco
                </h2>
                <p className="text-charcoal-700 mb-8 text-base">
                  Dúvidas sobre o Minha Casa Minha Vida? Quer saber mais sobre os lançamentos ou agendar uma análise de crédito? Entre em contato!
                </p>

                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.458h.006c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-700 font-bold uppercase">WhatsApp</p>
                      <a href={getSuzanaWaLink("Olá Suzana, vim do site e gostaria de agendar uma consulta.")} target="_blank" rel="noopener noreferrer" className="text-charcoal-900 font-semibold hover:text-gold transition-colors">
                        +55 (21) 96427-6970
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 text-gold flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-700 font-bold uppercase">E-mail</p>
                      <a href="mailto:contato.suzanamreis@gmail.com" className="text-charcoal-900 font-semibold hover:text-gold transition-colors">
                        contato.suzanamreis@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-700 font-bold uppercase">Instagram</p>
                      <a href="https://instagram.com/suzanamaria.mnreis" target="_blank" rel="noopener noreferrer" className="text-charcoal-900 font-semibold hover:text-gold transition-colors">
                        @suzanamaria.mnreis
                      </a>
                    </div>
                  </div>

                  {/* Facebook Marketplace */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-700 font-bold uppercase">Marketplace</p>
                      <a href="https://www.facebook.com/marketplace/profile/100065473744811/" target="_blank" rel="noopener noreferrer" className="text-charcoal-900 font-semibold hover:text-gold transition-colors">
                        Perfil de Ofertas no Facebook
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="mt-8 p-6 bg-white border border-charcoal-100 rounded-2xl text-xs text-charcoal-700 leading-relaxed shadow-sm">
                <b>Horário de Atendimento:</b> Segunda a Sábado: das 9h às 19h. Domingos e Feriados: sob agendamento.
              </div>
            </div>

            {/* Form Col */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 md:p-10 rounded-3xl border border-charcoal-100 shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-charcoal-900">Envie uma Mensagem</h3>
                
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-charcoal-700 mb-2">Seu Nome</label>
                      <input
                        type="text"
                        required
                        placeholder="Nome Completo"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full bg-charcoal-50 border border-charcoal-200 rounded-xl py-3 px-4 text-sm text-charcoal-900 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-charcoal-700 mb-2">Seu WhatsApp</label>
                      <input
                        type="tel"
                        required
                        placeholder="(21) 99999-9999"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full bg-charcoal-50 border border-charcoal-200 rounded-xl py-3 px-4 text-sm text-charcoal-900 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-charcoal-700 mb-2">Dúvida ou Observação</label>
                    <textarea
                      rows={4}
                      placeholder="Gostaria de saber mais sobre..."
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      className="w-full bg-charcoal-50 border border-charcoal-200 rounded-xl py-3 px-4 text-sm text-charcoal-900 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-dark text-charcoal-950 font-bold py-4 px-6 rounded-xl hover-gold-glow transition-all duration-300 text-center uppercase tracking-wider text-xs"
                  >
                    Agendar por WhatsApp
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal-950 text-white pt-16 pb-6 border-t border-charcoal-800">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Col 1: About */}
            <div>
              <Image
                src="/logo.jpeg"
                alt="Suzana Reis Logo"
                width={120}
                height={40}
                className="h-10 w-auto object-contain rounded bg-white p-1 mb-6"
              />
              <p className="text-charcoal-200 text-sm leading-relaxed">
                Especialista em realizar sonhos através do financiamento habitacional Minha Casa Minha Vida no Rio de Janeiro. Transparência, ética e segurança em todas as etapas da compra do seu imóvel.
              </p>
            </div>

            {/* Col 2: Navigation Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-6">Links Úteis</h4>
              <ul className="space-y-3 text-sm text-charcoal-200">
                <li><a href="#inicio" className="hover:text-gold transition-colors">Início</a></li>
                <li><a href="#vantagens" className="hover:text-gold transition-colors">Vantagens</a></li>
                <li><a href="#empreendimentos" className="hover:text-gold transition-colors">Empreendimentos</a></li>
                <li><a href="#sobre" className="hover:text-gold transition-colors">Sobre Mim</a></li>
                <li><a href="#simulacao" className="hover:text-gold transition-colors">Simulador</a></li>
              </ul>
            </div>

            {/* Col 3: Programs */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-6">MCMV Regras</h4>
              <ul className="space-y-3 text-sm text-charcoal-200">
                <li>Subsídio Governamental</li>
                <li>Menores Juros do Mercado</li>
                <li>Uso do FGTS para entrada</li>
                <li>Financiamento Caixa Econômica</li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-6">Contato Direto</h4>
              <p className="text-sm text-charcoal-200 mb-2">
                <b>Fone/WhatsApp:</b><br />
                <a
                  href={getSuzanaWaLink("Olá, eu vim do site e gostaria de agendar uma consulta")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  +55 (21) 96427-6970
                </a>
              </p>
              <p className="text-sm text-charcoal-200 mb-2">
                <b>E-mail:</b><br />
                <a
                  href="mailto:contato.suzanamreis@gmail.com"
                  className="hover:text-gold transition-colors"
                >
                  contato.suzanamreis@gmail.com
                </a>
              </p>
              <p className="text-sm text-charcoal-200 mb-2">
                <b>Instagran:</b><br />
                <a
                  href="https://instagram.com/suzanamaria.mnreis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  @suzanamaria.mnreis
                </a>
              </p>
              <p className="text-sm text-charcoal-200">
                <b>Marketplace:</b><br />
                <a
                  href="https://www.facebook.com/marketplace/profile/100065473744811/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Ver Perfil Facebook
                </a>
              </p>
            </div>

          </div>

          {/* Legal Notice */}
          <div className="border-t border-charcoal-800 pt-8 pb-4 flex flex-col md:flex-row items-center justify-between text-xs text-charcoal-200 text-center md:text-left gap-4">
            <div>
              <p>© 2026 Suzana Reis Imóveis. Todos os direitos reservados.</p>
              <p className="mt-1 text-charcoal-700">CRECI-RJ 86182 sob registro ativo de corretagem imobiliária.</p>
            </div>
            
            {/* Developer Button - bottom line */}
            <div className="flex items-center gap-2">
              <span className="text-charcoal-700">Desenvolvido por</span>
              <a
                href="https://msodevsites.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-charcoal-900 border border-charcoal-800 rounded-full px-3 py-1.5 hover:border-gold hover:bg-black transition-all duration-200"
              >
                <div className="relative w-5 h-5 rounded-full overflow-hidden">
                  <Image
                    src="/avatar2.png"
                    alt="MSO Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-bold text-white tracking-wider">MSO</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
