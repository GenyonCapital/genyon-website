'use client';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0,1], [0,-80]);

  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="relative min-h-[92vh] hero overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-6xl px-6 pt-28">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="flex items-center gap-3">
              <span className="badge">Cápsulas vegetais</span>
              <span className="badge">Clean label</span>
              <span className="badge">GMP / ISO</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-semibold leading-[1.05]">
              GENYON — <span className="opacity-90">Sistema biológico inteligente</span>
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted)] max-w-2xl">
              Medicina antes da medicina. Desenvolvido com ciência de ponta e potenciado por IA.
            </p>
            <div className="flex gap-3 mt-2">
              <a href="#cta" className="btn btn-primary">Quero resultados reais</a>
              <a href="#science" className="btn btn-ghost">Saber mais</a>
            </div>
          </div>
        </div>
      </section>

      {/* SCIENCE + SEALS */}
      <section id="science" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Não corrige. Prevê. Não repara. Previne.</h2>
            <p className="text-[var(--muted)]">
              A GENYON combina bioativos de elevada pureza com modelos de IA para otimizar resposta
              metabólica, saciedade e inflamação de baixo grau.
            </p>
            <div className="flex gap-6 mt-8 opacity-80">
              <img src="/selo_gmp.svg" alt="GMP" className="h-12"/>
              <img src="/selo_iso.svg" alt="ISO" className="h-12"/>
              <img src="/selo_haccp.svg" alt="HACCP" className="h-12"/>
              <img src="/selo_glp1.svg" alt="GLP-1" className="h-12"/>
              <img src="/selo_ai.svg" alt="AI" className="h-12"/>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="card p-5">
              <h4 className="font-semibold">Saciedade inteligente</h4>
              <p className="text-sm text-[var(--muted)]">Regulação do apetite</p>
            </motion.div>
            <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="card p-5">
              <h4 className="font-semibold">Metabolismo ativo</h4>
              <p className="text-sm text-[var(--muted)]">Oxidação lipídica</p>
            </motion.div>
            <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="card p-5">
              <h4 className="font-semibold">Inflamação baixa</h4>
              <p className="text-sm text-[var(--muted)]">Homeostase intestinal</p>
            </motion.div>
            <motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="card p-5">
              <h4 className="font-semibold">Sono & energia</h4>
              <p className="text-sm text-[var(--muted)]">Estabilidade e foco</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRODUCTS mockup */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h3 className="text-3xl md:text-4xl font-semibold mb-10">Duo inteligente</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { name:'SLIMPRO', img:'/slimpro.svg', desc:'Gestão do apetite, metabolismo de lípidos, energia estável.' },
            { name:'RESETPRO', img:'/resetpro.svg', desc:'Reset digestivo, microbiota, redução de inchaço e cravings.' }
          ].map((p,i)=>(
            <motion.div key={i} initial={{opacity:0, y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
              className="card p-6 flex flex-col md:flex-row gap-6 items-center">
              <img src={p.img} alt={p.name} className="w-44 h-44 rounded-xl border border-white/10 object-contain bg-[var(--card)]" />
              <div>
                <h4 className="text-2xl font-semibold">{p.name}</h4>
                <p className="text-[var(--muted)] mt-1">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-[var(--muted)] mt-6"><strong>Duo inteligente:</strong> sinergia diária para perda de peso fácil e natural.</p>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-4xl px-6 pb-24">
        <div className="card p-8 text-center">
          <h3 className="text-3xl font-semibold mb-2">Pronto para começar?</h3>
          <p className="text-[var(--muted)] mb-6">Entra na lista privada ou agenda uma chamada de 10 minutos.</p>
          <form action="https://formspree.io/f/xbjwzqyz" method="POST" className="flex flex-col sm:flex-row gap-3 justify-center">
            <input name="email" required placeholder="O teu melhor e-mail"
              className="px-4 py-3 rounded-lg bg-transparent border border-white/15 outline-none"/>
            <button className="btn btn-primary" type="submit">Entrar na lista</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-10 grid md:grid-cols-2 gap-6">
          <div className="text-sm text-[var(--muted)]">
            <div className="flex gap-3 mb-2">
              <span className="badge">GMP</span>
              <span className="badge">ISO 22000</span>
              <span className="badge">HACCP</span>
              <span className="badge">EU • US • CA • AU</span>
            </div>
            Suplemento alimentar. Não substitui um regime equilibrado. Consulte profissionais de saúde quando necessário.
          </div>
          <div className="text-sm md:text-right text-[var(--muted)]">
            © {new Date().getFullYear()} Genyon Group — Todos os direitos reservados
          </div>
        </div>
      </footer>
    </main>
  );
}