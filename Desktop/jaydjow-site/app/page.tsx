"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── TYPES ────────────────────────────────────────────────────────────────────
type Billing = "monthly" | "annual";
type PlanId = "start" | "pro" | "fundador" | "elite";

// ─── PAYMENT LINKS ────────────────────────────────────────────────────────────
const payLinks: Record<string, string> = {
  "start-monthly":  "https://pay.kiwify.com.br/FjQNNbZ",
  "pro-monthly":    "https://pay.kiwify.com.br/voUUktf",
  "elite-monthly":  "https://pay.kiwify.com.br/RJf2236",
  "start-annual":   "https://pay.kiwify.com.br/suh2sx6",
  "pro-annual":     "https://pay.kiwify.com.br/bN7voz7",
  "elite-annual":   "https://pay.kiwify.com.br/3oQZek7",
  "fundador-annual":"https://pay.kiwify.com.br/rP5j4yj",
};

function getPayLink(plan: PlanId, billing: Billing): string {
  if (plan === "fundador") return payLinks["fundador-annual"];
  return payLinks[`${plan}-${billing}`] ?? "#";
}

// ─── PLANS DATA ───────────────────────────────────────────────────────────────
const plans = [
  {
    id: "start" as PlanId,
    name: "START",
    desc: "Presença essencial",
    monthly: "500",   monthlyFmt: "R$ 500",
    annual:  "5.100", annualFmt:  "R$ 5.100",
    features: [
      "Google Meu Negócio",
      "Instagram profissional",
      "Landing page",
      "WhatsApp Business",
      "Suporte básico",
    ],
  },
  {
    id: "pro" as PlanId,
    name: "PRO",
    desc: "Site profissional",
    monthly: "850",   monthlyFmt: "R$ 850",
    annual:  "8.600", annualFmt:  "R$ 8.600",
    highlight: true,
    badge: "Mais popular",
    features: [
      "Tudo do plano Start",
      "SEO básico",
      "Integração WhatsApp",
      "Identidade visual",
      "Manutenção",
      "Suporte rápido",
    ],
  },
  {
    id: "fundador" as PlanId,
    name: "FUNDADOR",
    desc: "Plano exclusivo de lançamento",
    founderOnly: true,
    badge: "⚡ Exclusivo — 20 vagas",
    features: [
      "Todos os benefícios dos planos Start, Pro e Elite",
      "Preço especial de fundador",
      "10 meses pagos — 2 meses de bônus grátis",
      "Prioridade máxima no atendimento",
      "Acesso antecipado a novos recursos",
      "Badge exclusivo de cliente fundador",
    ],
  },
  {
    id: "elite" as PlanId,
    name: "ELITE",
    desc: "Sistema personalizado",
    monthly: "1.900",  monthlyFmt: "R$ 1.900",
    annual:  "18.900", annualFmt:  "R$ 18.900",
    features: [
      "Tudo do plano Pro",
      "Painel admin",
      "Automações",
      "SEO avançado",
      "Suporte premium 24h",
    ],
  },
];

// ─── FEATURES EXAMPLES ────────────────────────────────────────────────────────
const siteFeatures = [
  { icon: "📅", title: "Agendamento Online",     desc: "Calendário integrado para seus clientes marcarem horários." },
  { icon: "💬", title: "Chat ao Vivo",            desc: "Atendimento em tempo real direto no site." },
  { icon: "📸", title: "Galeria Premium",         desc: "Portfólio visual sofisticado com lightbox." },
  { icon: "⭐", title: "Depoimentos",             desc: "Provas sociais que geram confiança e convertem." },
  { icon: "🗺️", title: "Mapa Integrado",          desc: "Localização e rotas para seu negócio físico." },
  { icon: "📝", title: "Blog / Conteúdo",         desc: "Artigos que posicionam sua marca como autoridade." },
  { icon: "🛒", title: "Loja Online",             desc: "Venda produtos e serviços diretamente no site." },
  { icon: "📲", title: "WhatsApp Flutuante",      desc: "Botão fixo que conecta ao cliente em segundos." },
  { icon: "📊", title: "Dashboard Analytics",    desc: "Painel com métricas e resultados em tempo real." },
  { icon: "🔔", title: "Notificações Push",       desc: "Comunique novidades diretamente ao cliente." },
  { icon: "🎯", title: "Landing Pages",           desc: "Páginas de conversão focadas em resultados." },
  { icon: "🔒", title: "Área do Membro",          desc: "Conteúdo exclusivo para clientes cadastrados." },
];

// ─── REFERRAL DATA ────────────────────────────────────────────────────────────
const rewards = [
  { label: "6 meses + 1 indicação",   result: "7 meses" },
  { label: "6 meses + 2 indicações",  result: "8 meses" },
  { label: "6 meses + 3 indicações",  result: "9 meses" },
  { label: "Anual + 1 indicação",     result: "13 meses" },
  { label: "Anual + 2 indicações",    result: "14 meses" },
];
const exampleCodes = [
  { code: "SIMONE10",    bonus: "+1 mês" },
  { code: "BARBEARIA20", bonus: "+2 meses" },
  { code: "ALPHAWEB",    bonus: "+1 mês" },
];

// ─── ANIMATION VARIANT ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function JaydJowPage() {
  const [billing, setBilling]       = useState<Billing>("monthly");
  const [selected, setSelected]     = useState<PlanId | null>(null);
  const [vagas, setVagas]           = useState(13); // 7 já preenchidas de 20


  // Simula ocupação dinâmica do plano Fundador
  useEffect(() => {
    const t = setInterval(() => {
      setVagas((v) => (v > 8 ? v - 1 : v));
    }, 45000);
    return () => clearInterval(t);
  }, []);

  const handleSelectPlan = (id: PlanId) => {
    setSelected(id);
    // Se fundador, força billing para annual
    if (id === "fundador") setBilling("annual");
  };

  const payUrl = selected ? getPayLink(selected, billing) : "#";

  return (
    <main className="bg-[#0D0D0D] min-h-screen overflow-x-hidden">

      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full bg-[#738290]/10 blur-[120px]" />
        </div>
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
          {/* Logo */}
          <motion.div className="flex items-center gap-3 mb-14"
            variants={fadeUp} initial="hidden" animate="visible" custom={0.1}>
            <img
              src="/logo-jaydjow.png"
              alt="JAYDJOW Presença Digital"
              className="w-72 md:w-96"
              style={{ mixBlendMode: "screen", filter: "brightness(1.1) contrast(1.05)" }}
            />
          </motion.div>
          <motion.p className="text-[#738290] text-[11px] tracking-[0.2em] uppercase font-light mb-5"
            variants={fadeUp} initial="hidden" animate="visible" custom={0.25}>
            Presença Digital Premium
          </motion.p>
          <motion.div className="w-10 h-px bg-[#738290]/40 mb-7"
            variants={fadeUp} initial="hidden" animate="visible" custom={0.32} />
          <motion.h1
            className="font-serif text-[#F5F5F5] text-4xl md:text-5xl lg:text-[52px] font-normal leading-[1.15] tracking-[-0.02em] mb-10"
            variants={fadeUp} initial="hidden" animate="visible" custom={0.4}>
            Transformamos empresas em{" "}
            <em className="italic text-[#738290]">marcas profissionais</em>{" "}na internet.
          </motion.h1>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.55}>
            <button
              onClick={() => document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-[14px] rounded-full bg-[#F5F5F5] text-[#0D0D0D] text-[13px] font-medium tracking-wide hover:bg-[#e8e8e8] hover:-translate-y-[1px] transition-all duration-200">
              Solicitar análise gratuita
            </button>
          </motion.div>
        </div>
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          variants={fadeUp} initial="hidden" animate="visible" custom={0.8}>
          <div className="w-1 h-1 rounded-full bg-[#738290]" />
          <motion.div className="w-px h-10 bg-gradient-to-b from-[#738290] to-transparent"
            animate={{ scaleY: [1,1.15,1], opacity: [0.3,1,0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.2 }} />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          EXPERIENCE SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[400px] rounded-full bg-[#738290]/6 blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-[#738290] border border-[#738290]/25 rounded-full px-4 py-1.5 mb-6">
              Por que a JAYDJOW
            </span>
            <h2 className="font-serif text-[#F5F5F5] text-4xl md:text-5xl font-light leading-[1.15] tracking-[-0.01em] mb-6">
              Sua empresa foca em crescer.<br />
              <em className="italic text-[#738290]">Nós cuidamos do resto.</em>
            </h2>
            <p className="text-[#738290]/60 text-sm leading-relaxed max-w-xl mx-auto">
              Cuidamos de toda sua estrutura digital para que sua empresa foque apenas em crescer.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon:"⚙️", title:"Automação",      desc:"Processos automáticos que trabalham por você 24 horas por dia." },
              { icon:"🎧", title:"Suporte",         desc:"Atendimento ágil e especializado sempre que precisar." },
              { icon:"🔧", title:"Manutenção",      desc:"Seu site sempre atualizado, seguro e com performance máxima." },
              { icon:"📊", title:"Gestão Completa", desc:"Gerenciamento total da sua presença digital de ponta a ponta." },
            ].map((item, i) => (
              <motion.div key={item.title} custom={i+1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                whileHover={{ y:-4 }}
                className="group bg-white/[0.02] border border-[#738290]/15 rounded-xl p-6 hover:border-[#738290]/40 hover:bg-[#738290]/4 transition-all duration-400">
                <div className="w-9 h-9 rounded-lg border border-[#738290]/25 flex items-center justify-center mb-5 text-base">
                  {item.icon}
                </div>
                <h3 className="text-[13px] text-[#F5F5F5] font-normal mb-3 tracking-wide">{item.title}</h3>
                <p className="text-[12px] text-[#738290]/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          {/* Email */}
          <motion.div className="mt-20 flex items-center gap-6" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} variants={fadeUp}>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#738290]/20" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#738290]/40">Contato</span>
            <a href="mailto:jaydjow@gmail.com" className="text-[12px] text-[#738290] hover:text-[#F5F5F5] transition-colors tracking-wider">
              jaydjow@gmail.com
            </a>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#738290]/20" />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SITE FEATURES EXAMPLES
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[300px] rounded-full bg-[#738290]/5 blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div className="text-center mb-14" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-[#738290] border border-[#738290]/25 rounded-full px-4 py-1.5 mb-6">
              Recursos Disponíveis
            </span>
            <h2 className="font-serif text-[#F5F5F5] text-4xl md:text-5xl font-light leading-[1.15] tracking-[-0.01em] mb-4">
              Exemplos de recursos que<br />
              <em className="italic text-[#738290]">podemos usar em seu site</em>
            </h2>
            <p className="text-[#738290]/55 text-sm leading-relaxed max-w-lg mx-auto">
              Cada projeto é personalizado. Escolhemos juntos os recursos ideais para o seu negócio.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {siteFeatures.map((f, i) => (
              <motion.div key={f.title} custom={i * 0.5 + 1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                whileHover={{ y:-3, borderColor:"rgba(115,130,144,0.45)" }}
                className="bg-white/[0.02] border border-[#738290]/12 rounded-xl p-4 hover:bg-[#738290]/4 transition-all duration-300">
                <span className="text-xl mb-3 block">{f.icon}</span>
                <h3 className="text-[12px] text-[#F5F5F5] font-normal mb-1.5 tracking-wide">{f.title}</h3>
                <p className="text-[11px] text-[#738290]/55 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PRICING SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section id="planos" className="relative py-28 px-6 overflow-hidden">
        <div className="absolute top-0 inset-x-0 flex justify-center pointer-events-none">
          <div className="w-[700px] h-[280px] rounded-full bg-[#738290]/8 blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div className="text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-[#738290] border border-[#738290]/25 rounded-full px-4 py-1.5 mb-6">
              Planos & Investimento
            </span>
            <h2 className="font-serif text-[#F5F5F5] text-4xl md:text-5xl font-light leading-[1.15] tracking-[-0.01em] mb-4">
              Escolha seu plano<br />
              <em className="italic text-[#738290]">de crescimento</em>
            </h2>
            <p className="text-[#738290]/55 text-xs tracking-wider">
              Todos os planos possuem permanência mínima de 6 meses.
            </p>
          </motion.div>

          {/* Toggle */}
          <motion.div className="flex flex-col items-center gap-3 mb-10" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0.4} variants={fadeUp}>
            {/* Chamada de atenção para o anual */}
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7], y: [0, -2, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2 text-[11px] tracking-[0.08em] text-[#738290]"
            >
              <span className="text-base">🔥</span>
              <span>Plano anual — maior economia</span>
              <span className="text-base">🔥</span>
            </motion.div>

            <div className="relative flex border border-[#738290]/25 rounded-full overflow-hidden">
              {(["monthly","annual"] as Billing[]).map((b) => (
                <button key={b} onClick={() => setBilling(b)}
                  className={`relative px-6 py-2.5 text-[11px] tracking-[0.1em] uppercase font-light transition-all duration-300 ${
                    billing===b ? "bg-[#738290] text-[#0D0D0D]" : "text-[#738290] hover:text-[#F5F5F5]"
                  }`}>
                  {b==="annual" && (
                    <motion.span
                      className="absolute -top-1 -right-1 text-[13px]"
                      animate={{ rotate: [-8, 8, -8], scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      🔥
                    </motion.span>
                  )}
                  {b==="monthly" ? "6 Meses" : "Anual"}
                </button>
              ))}
              {/* Glow ao selecionar anual */}
              {billing === "annual" && (
                <motion.div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ boxShadow: "0 0 18px 2px rgba(115,130,144,0.35)" }}
                />
              )}
            </div>

            {billing === "annual" && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] tracking-[0.12em] text-[#738290]/70 italic"
              >
                ✦ Economize até 2 meses no plano anual
              </motion.p>
            )}
          </motion.div>

          {/* Mensagem seleção */}
          <AnimatePresence>
            {selected && (
              <motion.p key="msg" initial={{ opacity:0, y:-6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                className="text-center text-[#738290] text-xs tracking-wider italic mb-8">
                Continue explorando — o botão de pagamento está no final da página.
              </motion.p>
            )}
          </AnimatePresence>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {plans.map((plan, i) => {
              // Fundador: só aparece no modo anual
              if (plan.founderOnly && billing === "monthly") return null;
              const isSelected = selected === plan.id;
              const price = plan.founderOnly
                ? { num:"600", period:"/mês · total R$ 6.000" }
                : billing==="monthly"
                  ? { num: plan.monthly ?? "", period:"/mês" }
                  : { num: plan.annual ?? "",  period:"/ano" };

              return (
                <motion.div key={plan.id} custom={i+1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  whileHover={{ y:-4, transition:{ duration:0.3 } }}
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`relative rounded-xl p-6 cursor-pointer border transition-all duration-500 ${
                    isSelected
                      ? "border-[#738290] bg-[#738290]/8 shadow-[0_0_40px_rgba(115,130,144,0.15)]"
                      : plan.founderOnly
                        ? "border-[#738290]/60 bg-[#738290]/5 shadow-[0_0_24px_rgba(115,130,144,0.08)]"
                        : plan.highlight
                          ? "border-[#738290]/40 bg-white/[0.02]"
                          : "border-[#738290]/15 bg-white/[0.015] hover:border-[#738290]/30"
                  }`}>
                  {/* Linha topo */}
                  <div className={`absolute top-0 left-0 right-0 h-px transition-all duration-500 ${
                    isSelected ? "bg-[#738290]"
                    : plan.founderOnly ? "bg-gradient-to-r from-transparent via-[#738290] to-transparent"
                    : plan.highlight ? "bg-[#738290]/40"
                    : "bg-transparent"
                  }`} />

                  {/* Badge */}
                  {plan.badge && (
                    <span className={`inline-block text-[9px] tracking-[0.12em] uppercase px-3 py-1 rounded-full mb-3 ${
                      plan.founderOnly
                        ? "bg-[#738290]/20 text-[#b0c4cc] border border-[#738290]/30"
                        : "bg-[#738290]/15 text-[#738290]"
                    }`}>
                      {plan.badge}
                    </span>
                  )}

                  {/* Contador vagas — só Fundador */}
                  {plan.founderOnly && (
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex gap-1">
                        {Array.from({ length: 20 }).map((_, idx) => (
                          <div key={idx} className={`w-1.5 h-3 rounded-sm transition-all duration-500 ${
                            idx < (20 - vagas) ? "bg-[#738290]" : "bg-[#738290]/20"
                          }`} />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#738290] tracking-wider">{vagas}/20</span>
                    </div>
                  )}

                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#738290] mb-1">{plan.name}</p>
                  <p className="text-[11px] text-[#F5F5F5]/30 tracking-wide mb-4">{plan.desc}</p>

                  {/* Preço */}
                  <div className="mb-1 flex items-baseline gap-1">
                    <span className="text-[#738290] text-base" style={{ fontFamily:"'Playfair Display',serif" }}>R$</span>
                    <span className="text-[#F5F5F5] text-3xl italic leading-none" style={{ fontFamily:"'Playfair Display',serif", letterSpacing:"-0.02em" }}>
                      {price.num}
                    </span>
                  </div>
                  {plan.founderOnly && (
                    <p className="text-[10px] text-[#738290]/70 mb-1">10 meses pagos · <span className="text-[#738290]">2 meses grátis</span></p>
                  )}
                  <p className="text-[11px] text-[#738290]/50 tracking-wider mb-5">{price.period}</p>

                  <div className="h-px bg-[#738290]/12 mb-4" />

                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[11.5px] text-[#F5F5F5]/50 leading-relaxed">
                        <span className="text-[#738290] text-[10px] mt-0.5 flex-shrink-0">—</span>{f}
                      </li>
                    ))}
                  </ul>

                  <button className={`w-full py-2.5 text-[11px] tracking-[0.1em] uppercase rounded-full border transition-all duration-300 ${
                    isSelected ? "bg-[#738290] text-[#0D0D0D] border-[#738290]"
                    : "border-[#738290]/28 text-[#738290] hover:border-[#738290] hover:bg-[#738290]/10"
                  }`}>
                    Selecionar plano
                  </button>
                </motion.div>
              );
            })}
          </div>

          <motion.p className="text-center text-[11px] text-[#738290]/38 tracking-wider mb-24"
            initial="hidden" whileInView="visible" viewport={{ once: true }} custom={5} variants={fadeUp}>
            Todos os planos possuem permanência mínima de 6 meses.
          </motion.p>

          {/* ── Sistema de Indicação ── */}
          <motion.div className="text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-[#738290] border border-[#738290]/25 rounded-full px-4 py-1.5 mb-6">
              Programa de Recompensas
            </span>
            <h2 className="font-serif text-[#F5F5F5] text-4xl md:text-5xl font-light leading-[1.15] mb-4">
              Sistema de<br />
              <em className="italic text-[#738290]">indicação</em>
            </h2>
            <p className="text-[#738290]/55 text-xs tracking-wider">Indique e ganhe meses grátis na sua assinatura.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}
              className="bg-white/[0.025] border border-[#738290]/18 rounded-xl p-6">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#738290] mb-5">Como funciona</p>
              <div className="flex flex-col gap-4 mb-6">
                {[
                  ["Ao assinar, você recebe um","código único de indicação","."],
                  ["Compartilhe com quem você acredita que pode se","transformar digitalmente","."],
                  ["A cada contrato fechado com seu código, você ganha","+ 1 mês grátis","."],
                ].map(([a, b, c], idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full border border-[#738290]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[10px] text-[#738290]">{idx+1}</span>
                    </div>
                    <p className="text-[12px] text-[#F5F5F5]/55 leading-relaxed">
                      {a} <strong className="text-[#F5F5F5]/80 font-normal">{b}</strong>{c}
                    </p>
                  </div>
                ))}
              </div>
              <div className="h-px bg-[#738290]/12 mb-5" />
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#738290] mb-4">Exemplos de código</p>
              <div className="flex flex-col gap-2">
                {exampleCodes.map((c) => (
                  <div key={c.code} className="flex items-center justify-between bg-[#738290]/10 border border-[#738290]/20 rounded-lg px-4 py-2.5">
                    <span className="text-[13px] tracking-[0.15em] text-[#F5F5F5] font-medium">{c.code}</span>
                    <span className="text-[11px] text-[#738290]/70">{c.bonus}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} variants={fadeUp}
              className="bg-white/[0.025] border border-[#738290]/18 rounded-xl p-6">
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#738290] mb-5">Recompensas</p>
              {rewards.map((r, i) => (
                <div key={i} className={`flex items-center justify-between py-3 ${i<rewards.length-1?"border-b border-[#738290]/10":""}`}>
                  <span className="text-[12px] text-[#F5F5F5]/55">{r.label}</span>
                  <span className="italic text-[#738290] text-[15px]" style={{ fontFamily:"'Playfair Display',serif" }}>{r.result}</span>
                </div>
              ))}
              <div className="h-px bg-[#738290]/12 my-5" />
              <p className="text-[11px] text-[#738290]/45 leading-relaxed">Meses acumulados sem limite máximo. Válido durante toda a assinatura ativa.</p>
            </motion.div>
          </div>


        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PORTFOLIO SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
          <div className="w-[800px] h-[200px] rounded-full bg-[#738290]/5 blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div className="text-center mb-14" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-[#738290] border border-[#738290]/25 rounded-full px-4 py-1.5 mb-6">
              Nosso Trabalho
            </span>
            <h2 className="font-serif text-[#F5F5F5] text-4xl md:text-5xl font-light leading-[1.15] mb-4">
              Projetos que<br /><em className="italic text-[#738290]">falam por si</em>
            </h2>
            <p className="text-[#738290]/55 text-sm">Cada projeto entregue com obsessão pelos detalhes.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { title:"Clínica Renova",          cat:"Saúde & Bem-estar", desc:"Site institucional + agendamento online e presença digital premium.", tags:["Site","SEO","Agendamento"] },
              { title:"Escritório Melo & Silva",  cat:"Jurídico",          desc:"Presença digital sofisticada com blog jurídico e SEO especializado.",  tags:["Site","SEO","Blog"] },
              { title:"Boutique Élise",           cat:"Varejo",            desc:"Loja online premium com identidade visual exclusiva.",                  tags:["E-commerce","Branding","UI/UX"] },
              { title:"Dr. Marcus Vasconcelos",   cat:"Medicina",          desc:"Autoridade digital para médico especialista com agendamento.",          tags:["Site","Google","Instagram"] },
            ].map((p, i) => (
              <motion.div key={p.title} custom={i+1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                whileHover={{ y:-5 }}
                className="group relative bg-white/[0.025] border border-[#738290]/15 rounded-xl overflow-hidden hover:border-[#738290]/45 transition-all duration-500">
                <div className="h-40 bg-[#738290]/5 flex items-center justify-center overflow-hidden relative">
                  <div className="group-hover:bg-[#738290]/12 bg-transparent absolute inset-0 transition-all duration-500" />
                  <span className="text-[10px] tracking-[0.15em] uppercase text-[#738290]/50 border border-[#738290]/20 px-3 py-1 rounded-full relative z-10">
                    {p.cat}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[#738290]/50 mb-1.5">{p.cat}</p>
                  <h3 className="text-[15px] text-[#F5F5F5] font-normal mb-2 tracking-wide">{p.title}</h3>
                  <p className="text-[12px] text-[#738290]/55 leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="text-[10px] tracking-[0.1em] uppercase bg-[#738290]/10 text-[#738290] px-2.5 py-1 rounded-full border border-[#738290]/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <motion.div className="absolute top-0 left-0 right-0 h-px bg-[#738290]" initial={{ scaleX:0 }} whileHover={{ scaleX:1 }} transition={{ duration:0.4 }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PAYMENT PORTAL
      ═══════════════════════════════════════════════════════════════ */}
      <section id="pagamento" className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[400px] rounded-full bg-[#738290]/8 blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <span className="inline-block text-[10px] tracking-[0.2em] uppercase text-[#738290] border border-[#738290]/25 rounded-full px-4 py-1.5 mb-6">
              Portal de Pagamento
            </span>
            <h2 className="font-serif text-[#F5F5F5] text-4xl md:text-5xl font-light leading-[1.15] mb-4">
              Pronto para<br />
              <em className="italic text-[#738290]">transformar sua marca?</em>
            </h2>
            <p className="text-[#738290]/55 text-sm leading-relaxed mb-12">
              {selected
                ? `Você selecionou o plano ${plans.find(p=>p.id===selected)?.name}. Finalize seu pedido com segurança.`
                : "Selecione um plano acima e finalize seu pedido com segurança."}
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div key="cta-active" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} transition={{ duration:0.5 }}>
                <div className="bg-white/[0.025] border border-[#738290]/25 rounded-2xl p-8 mb-6">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[#738290]/60 mb-2">Plano selecionado</p>
                  <p className="font-serif text-[#F5F5F5] text-2xl font-light mb-1">
                    {plans.find(p=>p.id===selected)?.name}
                  </p>
                  <p className="text-[12px] text-[#738290]/60 mb-6">
                    {selected==="fundador" ? "Anual exclusivo · R$ 6.000" : billing==="monthly" ? "Plano 6 meses" : "Plano anual"}
                  </p>
                  <a href={payUrl} target="_blank" rel="noopener noreferrer"
                    className="block w-full py-4 text-[13px] tracking-[0.12em] uppercase font-medium rounded-full bg-[#F5F5F5] text-[#0D0D0D] hover:bg-[#e8e8e8] hover:-translate-y-0.5 transition-all duration-200 text-center">
                    Assinar agora
                  </a>
                </div>
                <button onClick={() => setSelected(null)}
                  className="text-[11px] text-[#738290]/50 hover:text-[#738290] tracking-wider transition-colors">
                  ← Escolher outro plano
                </button>
              </motion.div>
            ) : (
              <motion.div key="cta-empty" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                <div className="bg-white/[0.02] border border-[#738290]/15 rounded-2xl p-8">
                  <p className="text-[12px] text-[#738290]/50 tracking-wider italic">
                    Nenhum plano selecionado. Role para cima e escolha o ideal para sua empresa.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.p className="mt-12 text-[10px] text-[#738290]/30 tracking-wider"
            initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} variants={fadeUp}>
            Pagamento seguro · Processado pela Kiwify
          </motion.p>

          {/* Rodapé / email */}
          <motion.div className="mt-16 flex items-center gap-6" initial="hidden" whileInView="visible" viewport={{ once: true }} custom={4} variants={fadeUp}>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#738290]/15" />
            <a href="mailto:jaydjow@gmail.com" className="text-[11px] text-[#738290]/40 hover:text-[#738290] transition-colors tracking-wider">
              jaydjow@gmail.com
            </a>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#738290]/15" />
          </motion.div>
        </div>
      </section>

    </main>
  );
}
