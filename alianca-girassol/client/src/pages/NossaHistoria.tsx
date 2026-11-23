/**
 * NOSSA HISTÓRIA — Página sobre a missão da Aliança Girassol
 * Design: Warmth-Tech Glassmorphism | Navy #0A1628 | Dourado #FFB020
 */
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Heart, Target, Lightbulb, Users, ArrowRight } from "lucide-react";
import Header from "@/components/Header";

const HISTORIA_IMG = "/imagens/nossa-historia.webp";
const LOGO_URL = "/imagens/girassol.png";

export default function NossaHistoria() {
  return (
    <div className="min-h-screen bg-[#0A1628] text-white">
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-lines-bg opacity-40" />
        <div className="absolute top-20 right-0 w-1/2 h-full opacity-20">
          <img src={HISTORIA_IMG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0A1628]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-[#FFB020]" />
              <span className="text-[#FFB020] text-sm font-semibold tracking-widest uppercase">Nossa História</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black leading-tight mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Nascemos de uma{" "}
              <span className="text-[#FFB020]">necessidade real</span>
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              A Aliança Girassol surgiu da observação das barreiras profissionais enfrentadas por mães cuidadoras. O piloto tem foco inicial em mães de crianças com TEA, em Belo Horizonte e região; a ampliação para outros contextos dependerá da validação com as famílias.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ilustração premium */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50"
          >
            <img src={HISTORIA_IMG} alt="Aliança Girassol — Tecnologia e Conexão Humana" className="w-full h-auto" />
          </motion.div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="py-20 bg-[#0D1F3C] grid-lines-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* O problema */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FFB020]/20 border border-[#FFB020]/40 flex items-center justify-center flex-shrink-0">
              <Heart className="text-[#FFB020]" size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-black mb-4 text-[#FFB020]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>O Problema que Nos Move</h2>
              <p className="text-white/70 leading-relaxed text-lg">
                Mães cuidadoras podem enfrentar barreiras para conciliar cuidado e jornada profissional. Horários de acompanhamento, compromissos familiares e imprevistos pedem condições de trabalho que respeitem diferentes rotinas. O piloto parte dessa necessidade, sem tratar todas as famílias como se tivessem a mesma experiência.
              </p>
            </div>
          </motion.div>

          {/* Nossa missão */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FFB020]/20 border border-[#FFB020]/40 flex items-center justify-center flex-shrink-0">
              <Target className="text-[#FFB020]" size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-black mb-4 text-[#FFB020]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Nossa Missão</h2>
              <p className="text-white/70 leading-relaxed text-lg">
                Criar um ecossistema tecnológico que compreenda profundamente a realidade dessas mulheres e as conecte a oportunidades verdadeiramente compatíveis com sua vida. Não apenas vagas de emprego — mas microtarefas, capacitações, redes de apoio e empresas que entendem que flexibilidade não é um benefício, é uma necessidade.
              </p>
            </div>
          </motion.div>

          {/* Nossa visão */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FFB020]/20 border border-[#FFB020]/40 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="text-[#FFB020]" size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-black mb-4 text-[#FFB020]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Nossa Visão Tecnológica</h2>
              <p className="text-white/70 leading-relaxed text-lg">
                A tecnologia deve ampliar escolhas sem julgar a rotina de uma mãe. Nesta versão, o Índice Girassol usa critérios fixos e explicáveis; o MentorGirassol oferece respostas locais. Não há IA treinada com dados de famílias. Evoluções futuras dependem de validação, consentimento e proteção de dados.
              </p>
            </div>
          </motion.div>

          {/* Impacto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FFB020]/20 border border-[#FFB020]/40 flex items-center justify-center flex-shrink-0">
              <Users className="text-[#FFB020]" size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-black mb-4 text-[#FFB020]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>O Impacto que Geramos</h2>
              <p className="text-white/70 leading-relaxed text-lg">
                Cada mãe que encontra uma oportunidade através da Aliança Girassol não apenas gera renda — ela recupera sua autonomia, sua identidade profissional e sua autoestima. E cada empresa parceira não apenas preenche uma vaga — ela constrói uma cultura mais humana, diversa e comprometida com o futuro.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0A1628]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <img src={LOGO_URL} alt="" className="w-14 h-14 mx-auto mb-6 girassol-glow float-animation" />
          <h2 className="text-3xl font-black mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Faça parte desta <span className="text-[#FFB020]">aliança</span>
          </h2>
          <p className="text-white/60 mb-8">Juntas somos mais fortes. Cada conexão é uma semente que floresce.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login/mae" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#FFB020] text-[#0A1628] font-bold hover:bg-[#FFC040] transition-all duration-200">
              <Heart size={18} /> Sou uma mãe cuidadora
            </Link>
            <Link href="/como-funciona" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-200">
              Como funciona <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
