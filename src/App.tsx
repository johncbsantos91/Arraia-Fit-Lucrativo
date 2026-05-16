/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  CheckCircle2, 
  ChevronDown, 
  ShoppingBag, 
  TrendingUp, 
  ArrowRight, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Zap, 
  Cookie,
  Target
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Components ---

const BannerFlags = () => (
  <div className="flex justify-center gap-1 overflow-hidden h-8 -mt-2">
    {[...Array(20)].map((_, i) => (
      <div 
        key={i} 
        className={`flag ${i % 2 === 0 ? 'flag-alt' : ''} ${i % 3 === 0 ? 'flag-green' : ''}`} 
      />
    ))}
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 bg-cream/80 backdrop-blur-md z-50 border-b border-black/5">
    <BannerFlags />
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="font-serif text-2xl font-black text-brand-orange">
        Arraiá Fit <span className="text-brand-yellow italic">Lucrativo</span>
      </div>
      <a href="#offer" className="hidden md:block bg-brand-orange text-white px-6 py-2 rounded-full text-xs font-black hover:bg-brand-orange/90 transition-colors uppercase tracking-widest">
        QUERO ACESSAR AGORA
      </a>
    </div>
  </nav>
);

const Accordion = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-black/10 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-semibold group-hover:text-brand-orange transition-colors">{question}</span>
        <ChevronDown className={`w-5 h-5 text-brand-orange transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-brand-text/70 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Application ---

export default function App() {
  const faqData = [
    { question: "Preciso ter experiência na cozinha?", answer: "Não! As receitas foram desenvolvidas para serem simples e práticas, com passo a passo detalhado que qualquer pessoa consegue seguir." },
    { question: "Posso vender as receitas?", answer: "Com certeza! Inclusive, dedicamos uma parte do ebook para te ensinar a calcular custos, preços e lucros para facilitar seu negócio." },
    { question: "O acesso é imediato?", answer: "Sim. Assim que o pagamento for confirmado, você receberá o link de acesso em seu e-mail para baixar e começar agora mesmo." },
    { question: "Funciona para renda extra?", answer: "Sim! O São João é uma época de altíssima demanda por comidas típicas, e o diferencial 'fit' atrai um público disposto a pagar mais por saúde." },
    { question: "Preciso investir muito?", answer: "Não. O ebook contém um guia focado em quem quer começar com cerca de R$50,00, focando no que realmente traz retorno." },
    { question: "Preciso de equipamentos profissionais?", answer: "Absolutamente não. Você pode fazer tudo com os utensílios que já tem na sua cozinha de casa." },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-10 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="headline-bold text-5xl lg:text-7xl mb-8">
              Aprenda a fazer <span className="text-brand-orange">receitas juninas fit</span> que você pode consumir sem culpa ou vender
            </h1>
            <p className="text-xl text-brand-text/70 mb-10 font-medium leading-relaxed max-w-xl">
              Mesmo começando com pouco dinheiro e sem experiência.
            </p>
            
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-10">
              {[
                { icon: <Cookie className="w-5 h-5" />, text: "Receitas adaptadas" },
                { icon: <ShoppingBag className="w-5 h-5" />, text: "Ideias para venda" },
                { icon: <TrendingUp className="w-5 h-5" />, text: "Custos e lucros" },
                { icon: <Zap className="w-5 h-5" />, text: "Guia para iniciantes" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-brand-text/90 font-bold text-sm">
                  <div className="text-brand-green italic">✔</div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="flex flex-col items-center w-full sm:w-max">
                <a href="#offer" className="btn-primary w-full sm:w-max">
                  QUERO ACESSAR AGORA
                </a>
                <div className="mt-3 flex items-center gap-2 text-[10px] font-black text-brand-green uppercase tracking-widest bg-brand-green/5 px-3 py-1 rounded-full border border-brand-green/10">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
                  </span>
                  Receba imediato no WhatsApp
                </div>
              </div>
              <div className="flex flex-col items-center sm:items-start">
                <div className="text-brand-green font-black text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> GARANTIA DE 7 DIAS
                </div>
                <div className="text-[10px] opacity-40 font-bold tracking-tight uppercase">Risco zero para sua compra</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-yellow/10 rounded-full blur-3xl scale-125" />
            <div className="relative z-10 w-full max-w-sm mx-auto animate-float">
               <img 
                 src="https://i.ibb.co/8L9wLCXL/Design-sem-nome-6.png" 
                 alt="Ebook Arraiá Fit Lucrativo" 
                 className="w-full h-auto drop-shadow-2xl rounded-lg"
                 referrerPolicy="no-referrer"
                 onError={(e) => {
                   (e.target as HTMLImageElement).src = "https://ibb.co/VcTGc13c";
                 }}
               />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Identificação Section */}
      <section className="py-10 bg-white/50 backdrop-blur-sm px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl lg:text-6xl font-black mb-4">Esse material é para você?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Cookie className="w-8 h-8" />, title: "Ama comidas juninas", text: "Gosta de aproveitar as festas mas não quer sair da dieta ou prejudicar seu progresso." },
              { icon: <TrendingUp className="w-8 h-8" />, title: "Quer renda extra", text: "Deseja aproveitar a alta demanda do São João para colocar dinheiro no bolso com algo prático." },
              { icon: <Target className="w-8 h-8" />, title: "Iniciante Total", text: "Procura um guia simples sem precisar investir muito para começar seu pequeno negócio com R$ 50." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="card-modern"
              >
                <div className="text-brand-orange font-black text-xl mb-4 flex items-center gap-3">
                   <div className="text-brand-yellow opacity-50">{item.icon}</div>
                   {item.title}
                </div>
                <p className="text-brand-text/60 font-medium leading-relaxed text-sm">
                   • {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* O que você vai receber Section */}
      <section className="py-10 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-brand-yellow/10 rounded-full blur-3xl rotate-12" />
              <img 
                src="https://i.ibb.co/xtdTCn7j/Gemini-Generated-Image-1f72cd1f72cd1f72.png" 
                alt="Prato Fitness Junino" 
                className="relative z-10 w-full rounded-3xl shadow-xl object-cover aspect-video lg:aspect-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">O que você vai receber no Arraiá Fit Lucrativo</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: "20 Receitas Juninas Fit", desc: "Adaptadas para serem saudáveis e deliciosas." },
                  { title: "Custo, Preço e Lucro", desc: "Aprenda a cobrar do jeito certo para lucrar." },
                  { title: "Comece com R$50", desc: "Guia completo para começar com investimento mínimo." },
                  { title: "Estratégias de Venda", desc: "Dicas simples para atrair seus primeiros clientes." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white border border-black/5 hover:border-brand-yellow/50 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-sm text-brand-text/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Recipe Showcase */}
      <section className="py-10 bg-brand-text text-cream px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Algumas receitas que você encontrará</h2>
            <p className="text-cream/70">Visual moderno, sabores clássicos, ingredientes saudáveis.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { label: "Canjica Fit", img: "https://i.ibb.co/DfH3LXgr/Gemini-Generated-Image-12ihrc12ihrc12ih.png" },
              { label: "Pamonha Fit", img: "https://i.ibb.co/pBrpZxQf/Gemini-Generated-Image-sg666ssg666ssg66.png" },
              { label: "Bolo de Milho", img: "https://i.ibb.co/27j5Vcnk/Bolo-de-Milho-FIt.png" },
              { label: "Cocada Low Sugar", img: "https://i.ibb.co/cKyq08Kq/Cocada-Low-Sugar.png" }
            ].map((recipe, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl aspect-square"
              >
                <img 
                  src={recipe.img} 
                  alt={recipe.label} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                  <span className="font-bold text-sm lg:text-base">{recipe.label}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
            <span className="bg-white/10 px-4 py-2 rounded-full flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-green" /> Canjica Fit Proteica</span>
            <span className="bg-white/10 px-4 py-2 rounded-full flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-green" /> Pamonha Fit Tradicional</span>
            <span className="bg-white/10 px-4 py-2 rounded-full flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-green" /> Bolo de Milho Sem Açúcar</span>
            <span className="bg-white/10 px-4 py-2 rounded-full flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-green" /> Cocada Low Sugar</span>
          </div>
        </div>
      </section>

      {/* Diferencial Section */}
      <section className="py-10 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#C96A2B 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-8 leading-tight">
              A maioria dos ebooks ensina apenas receitas.<br />
              <span className="text-brand-orange">Este aqui mostra como transformar receitas em oportunidade.</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {["Como Vender", "Montar Combos", "Calcular Lucro", "Começar Pequeno"].map((text, i) => (
                <div key={i} className="p-4 bg-white/50 border border-brand-orange/20 rounded-xl font-bold text-brand-orange shadow-sm">
                  {text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-10 bg-white/30 backdrop-blur-sm px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl lg:text-5xl font-black mb-4">Quem já está lucrando e comendo bem</h2>
            <p className="text-brand-text/60">Histórias reais de quem transformou o São João com o Arraiá Fit.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Mariana Siqueira",
                profile: "Foco em Saúde",
                text: "Sempre fugia das festas juninas para não estragar a dieta. Com as receitas fit, comi canjica e bolo de milho sem peso na consciência e ainda mantive meu peso!",
                img: "https://geredepoimentos.online/avatars/w5.jpg"
              },
              {
                name: "Ricardo Oliveira",
                profile: "Renda Extra",
                text: "Precisava de um dinheiro extra esse mês e decidi testar as receitas para vender no trabalho. O guia de custos é excelente! Recuperei o investimento 10 vezes.",
                img: "https://geredepoimentos.online/avatars/m1.jpg"
              },
              {
                name: "Bia Mendes",
                profile: "Iniciante na Cozinha",
                text: "Nunca fui boa na cozinha, mas o passo a passo é tão simples que até eu consegui fazer. O guia de R$50 foi o que me deu coragem de começar. Recomendo muito!",
                img: "https://geredepoimentos.online/avatars/w7.jpeg"
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="card-modern flex flex-col items-center text-center relative h-full"
              >
                <div className="flex items-center gap-1 text-brand-yellow mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-brand-yellow" />)}
                </div>
                <p className="text-brand-text/80 font-medium leading-relaxed mb-8 italic">
                  "{testimonial.text}"
                </p>
                <div className="mt-auto pt-6 border-top border-black/5 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-brand-yellow/30 shadow-md">
                    <img src={testimonial.img} alt={testimonial.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <span className="text-xs font-black text-brand-orange uppercase tracking-widest">{testimonial.profile}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios Section */}
      <section className="py-10 bg-cream px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">O que você pode fazer com esse material</h2>
              <div className="space-y-6">
                {[
                  "Comer sem culpa nas festas de São João",
                  "Fazer renda extra com receitas rápidas e simples",
                  "Começar sem precisar de estrutura profissional",
                  "Produzir em pequena escala (na sua cozinha)",
                  "Testar seu primeiro negócio com risco zero"
                ].map((text, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 bg-brand-green/20 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-brand-green" />
                    </div>
                    <span className="text-lg font-medium">{text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <img src="https://i.ibb.co/FLW0YYq9/M-dulo-04.png" className="rounded-2xl shadow-lg" alt="Módulo 04" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4">
                 <div className="bg-brand-orange p-6 rounded-2xl shadow-lg text-white">
                    <p className="text-3xl font-bold mb-1">20+</p>
                    <p className="text-xs opacity-80 font-medium">Receitas Exclusivas</p>
                 </div>
                 <img src="https://i.ibb.co/DD51Y951/Pamonha-em-Por-o.png" className="rounded-2xl shadow-lg" alt="Pamonha em Porção" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Oferta Section */}
      <section id="offer" className="py-10 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-6 items-stretch">
            
            <div className="card-modern flex flex-col">
               <div className="text-brand-orange font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Target className="w-4 h-4" /> Qual seu Perfil?
               </div>
               <div className="space-y-4 text-xs font-bold text-brand-text/60 leading-relaxed">
                  <p>• Ama comidas juninas mas não quer sair da dieta.</p>
                  <p>• Busca uma renda extra rápida no mês de Junho.</p>
                  <p>• Quer começar algo lucrativo com apenas R$ 50.</p>
               </div>
            </div>

            <div className="card-modern flex flex-col col-span-1 lg:col-span-1">
               <div className="text-brand-orange font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Cookie className="w-4 h-4" /> No Cardápio
               </div>
               <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-cream rounded-lg p-2 text-[10px] font-black text-center border border-black/5">Canjica Proteica</div>
                  <div className="bg-cream rounded-lg p-2 text-[10px] font-black text-center border border-black/5">Pamonha Fit</div>
                  <div className="bg-cream rounded-lg p-2 text-[10px] font-black text-center border border-black/5">Bolo de Milho</div>
                  <div className="bg-cream rounded-lg p-2 text-[10px] font-black text-center border border-black/5">Cocada Light</div>
               </div>
               <p className="text-[10px] font-bold text-brand-text/40 uppercase tracking-tighter">20+ receitas com cálculo de lucro e custo sugerido.</p>
            </div>

            <div className="card-modern flex flex-col">
               <div className="text-brand-orange font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                 <ShieldCheck className="w-4 h-4" /> Dúvidas?
               </div>
               <div className="space-y-2">
                  <div className="bg-brand-green/5 text-brand-green p-2 rounded-lg text-[10px] font-black border-l-4 border-brand-green">Preciso de experiência? Não!</div>
                  <div className="bg-brand-green/5 text-brand-green p-2 rounded-lg text-[10px] font-black border-l-4 border-brand-green">Posso vender? Sim, deve!</div>
                  <div className="bg-brand-green/5 text-brand-green p-2 rounded-lg text-[10px] font-black border-l-4 border-brand-green">Acesso imediato? Sim!</div>
               </div>
            </div>

            <div className="bg-brand-yellow rounded-[20px] p-8 shadow-[0_8px_20px_rgba(231,185,62,0.3)] flex flex-col text-brand-text">
               <div className="font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Star className="w-4 h-4" /> Oferta Exclusiva
               </div>
               <div className="text-xs font-bold line-through opacity-60 mb-1">De: R$ 19,90</div>
               <div className="text-4xl font-black mb-2">R$ 9,90</div>
               <div className="text-[10px] font-black uppercase tracking-widest mb-4">Pagamento Único</div>
               <a href="#" className="bg-brand-text text-white py-3 rounded-full text-xs font-black text-center shadow-lg hover:bg-brand-text/90 transition-colors uppercase tracking-widest mt-auto">
                 Comprar Agora
               </a>
               <div className="mt-3 flex items-center justify-center gap-2 text-[10px] font-black text-brand-text/60 uppercase tracking-[0.1em] text-center">
                 <Zap className="w-3 h-3 text-brand-orange fill-brand-orange" />
                 Receba imediato no WhatsApp
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Garantia Section */}
      <section className="py-10 px-6 bg-white/30 backdrop-blur-sm border-y border-black/5">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          <div className="bg-brand-green/10 p-6 rounded-full">
            <ShieldCheck className="w-16 h-16 text-brand-green" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Garantia Incondicional de 7 dias</h2>
            <p className="text-brand-text/70 leading-relaxed">
              Fique tranquilo(a). Se você não gostar do conteúdo, basta solicitar o reembolso total dentro do prazo e devolveremos seu investimento sem perguntas.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-10 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-brand-text/60">Tudo o que você precisa saber antes de adquirir.</p>
          </div>
          <div className="bg-white rounded-3xl p-4 md:p-8 shadow-sm">
            {faqData.map((item, idx) => (
              <div key={idx}>
                <Accordion question={item.question} answer={item.answer} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-10 px-6 bg-brand-orange text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/20 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl -ml-48 -mb-48" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              O São João passa rápido.<br />
              Quanto antes você começar, maior sua chance de aproveitar a demanda.
            </h2>
            <p className="text-xl mb-12 opacity-80">Receba seu guia completo em menos de 2 minutos.</p>
            <button className="bg-white text-brand-orange font-black py-6 px-12 rounded-full shadow-2xl hover:bg-cream transition-all group flex items-center justify-center gap-3 mx-auto text-xl">
              QUERO ACESSAR AGORA
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="mt-6 flex items-center justify-center gap-3 text-xs font-bold text-white/90 uppercase tracking-widest">
              <div className="w-2 h-2 bg-brand-yellow rounded-full animate-pulse" />
              Acesso imediato enviado para seu WhatsApp e E-mail
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 border-t border-black/5 text-center">
        <div className="font-serif text-2xl font-bold text-brand-orange mb-4">
          Arraiá Fit <span className="text-brand-yellow italic">Lucrativo</span>
        </div>
        <p className="text-brand-text/40 text-sm mb-8">© 2026 Arraiá Fit Lucrativo. Todos os direitos reservados.</p>
        <div className="flex items-center justify-center gap-8 text-xs font-bold text-brand-text/30 tracking-widest uppercase">
          <a href="#" className="hover:text-brand-orange transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Privacidade</a>
          <a href="#" className="hover:text-brand-orange transition-colors">Suporte</a>
        </div>
      </footer>
    </div>
  );
}

