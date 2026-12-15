import type { PricingPlan, VipCoachingPlan } from "@/frontend/types/pricing.types";

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "monthly",
    title: "Mensal",
    pricePerMonth: "R$ 79,90",
    billingPeriod: "/mês",
    highlighted: false,
    checkoutUrl: process.env.NEXT_PUBLIC_KIWIFY_URL_MONTHLY || "https://pay.kiwify.com.br/Xx283Kk",
    features: [
      "Método FLEX: 3 sessões adaptáveis/sem",
      "Teste de 3 km e cálculo de zonas VDOT",
      "Autonomia total de treino",
      "Sem fidelidade (cancele a qualquer momento)",
    ],
  },
  {
    id: "semiannual",
    title: "Semestral",
    badge: "25% OFF",
    installmentPrefix: "6x de",
    pricePerMonth: "R$ 67,45",
    billingPeriod: "/mês",
    highlighted: false,
    checkoutUrl: process.env.NEXT_PUBLIC_KIWIFY_URL_SEMIANNUAL || "https://pay.kiwify.com.br/HithAVL",
    features: [
      "Todos os recursos do Plano Mensal",
      "Integração automática com Strava",
      "Módulo de Provas e Recordes Pessoais",
      "Canal de dúvidas com treinador no app",
      "Economia de até 25% no semestre",
    ],
  },
  {
    id: "annual",
    title: "Anual",
    badge: "MAIS POPULAR - ECONOMIZE NO ANUAL",
    installmentPrefix: "12x de",
    pricePerMonth: "R$ 61,93",
    billingPeriod: "/mês",
    highlighted: true,
    checkoutUrl: process.env.NEXT_PUBLIC_KIWIFY_URL_ANNUAL || "https://pay.kiwify.com.br/pZmPZ8d",
    features: [
      "Todos os recursos do Plano Semestral",
      "Avaliação 1-a-1 a cada 4 semanas",
      "Planilha ajustada pelo treinador",
      "Atendimento prioritário da assessoria",
      "Acesso completo durante 12 meses",
    ],
  },
];

export const VIP_COACHING_PLAN: VipCoachingPlan = {
  id: "vip_coaching",
  title: "Assessoria Completa",
  badge: "VIP · ACOMPANHAMENTO 1-A-1",
  pricePerMonth: "R$ 150,00",
  billingPeriod: "/mês",
  subtitle: "Treinador exclusivo analisando cada treino, periodização individualizada e suporte direto via WhatsApp.",
  ctaText: "Quero Assessoria Completa",
  contactUrl: process.env.NEXT_PUBLIC_COACHING_WHATSAPP_URL || "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Assessoria%20Completa%20FLEX.",
  features: [
    "Feedback individual pós-treino",
    "Ajuste semanal de cargas e paces",
    "Contato direto com o treinador no WhatsApp",
    "Preparação para provas-alvo específicas",
  ],
};
