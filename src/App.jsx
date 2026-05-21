import React from 'react';
import SplashCursor from './components/SplashCursor';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack';
import ScrollReveal from './components/ScrollReveal/ScrollReveal';
import VariableProximity from './VariableProximity';
import { ReactSketchCanvas } from 'react-sketch-canvas';
import FinancialPlan from './components/FinancialPlan';

const App = () => {
  const containerRef = React.useRef(null);
  const [currentPath, setCurrentPath] = React.useState(window.location.hash || '#/');

  React.useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (currentPath === '#/plan-financiero') {
    return (
      <div className="min-h-screen bg-[#09090b] text-white selection:bg-emerald-600/40 pb-24 relative" ref={containerRef}>
        <SplashCursor />
        <div className="relative z-10 w-full max-w-[95vw] mx-auto px-4 py-8 md:py-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 bg-[#121214]/80 backdrop-blur-md p-6 md:p-8 rounded-[30px] border border-white/10 shadow-2xl">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <a href="#/" className="text-white/60 hover:text-white transition-colors text-xs font-black uppercase tracking-widest flex items-center gap-1.5 font-sans">
                  ← Volver al Inicio
                </a>
                <span className="text-white/20">|</span>
                <span className="text-emerald-400 text-xs font-black uppercase tracking-widest font-sans">Plan Financiero 2025</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight leading-none">
                whatdoidraw? <span className="text-emerald-500">Plan Financiero</span>
              </h1>
            </div>
            <a 
              href="#/"
              className="bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10 px-6 py-3.5 rounded-full font-sans text-xs font-black tracking-widest uppercase hover:scale-105 transition-all shadow-lg"
            >
              Volver al Documento
            </a>
          </div>

          {/* Financial Plan View */}
          <div className="bg-[#121214]/60 backdrop-blur-md rounded-[40px] border border-white/10 p-6 md:p-10 shadow-2xl">
            <FinancialPlan />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper selection:bg-ultramarine/40 pb-20 relative" ref={containerRef}>
      <SplashCursor />

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center backdrop-blur-md bg-paper/70 border-b border-border-pale/50">
          <div className="font-sans text-3xl font-extrabold tracking-tight text-white uppercase">wdid?</div>
          <div className="hidden md:flex gap-6 font-sans text-xs font-bold tracking-[0.2em] uppercase text-ink/60">
            <a href="#doc-descripcion" className="hover:text-ultramarine transition-colors">Descripción</a>
            <a href="#doc-evaluacion" className="hover:text-ultramarine transition-colors">Evaluación</a>
            <a href="#doc-perfil" className="hover:text-ultramarine transition-colors">Perfil</a>
            <a href="#doc-modelo" className="hover:text-ultramarine transition-colors">Modelo</a>
            <a href="#doc-financiacion" className="hover:text-ultramarine transition-colors">Financiación</a>
            <a href="#doc-viabilidad" className="hover:text-ultramarine transition-colors">Viabilidad</a>
            <a href="#doc-plan-financiero" className="hover:text-ultramarine transition-colors">Presupuesto y Viabilidad</a>
          </div>
          <div className="flex gap-4 items-center">
            <a 
              href="#/plan-financiero" 
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-full font-sans text-[11px] font-black tracking-widest uppercase hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/20 border border-emerald-500/30"
            >
              Ver Financiación 📊
            </a>
            <a href="#doc-descripcion" className="bg-ultramarine text-white px-5 py-3 rounded-full font-sans text-[11px] font-black tracking-widest uppercase hover:scale-105 transition-transform">
              Ver doc
            </a>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="pt-48 pb-16 px-8 max-w-7xl mx-auto flex flex-col items-center text-center gap-10">
          <div className="flex flex-col items-center">
            <div className="inline-block px-4 py-1.5 bg-cadmium/20 text-cadmium text-xs font-bold tracking-widest uppercase rounded-full mb-6">
              Rafael Robles García
            </div>
            <h1 className="text-6xl md:text-9xl leading-[0.9] mb-10 tracking-tighter uppercase font-black cursor-pointer">
              <VariableProximity
                label="whatdoidraw?"
                fromFontVariationSettings="'wght' 300"
                toFontVariationSettings="'wght' 900"
                containerRef={containerRef}
                radius={300}
                falloff="linear"
                className="text-ultramarine"
              />
            </h1>
            <div className="bg-zinc-900/40 backdrop-blur-sm p-6 px-12 rounded-[40px] border border-border-pale shadow-painterly inline-block">
              <p className="text-xl md:text-2xl font-sans leading-relaxed text-ink/60 font-medium">
                Proyecto para IPEII
              </p>
            </div>
          </div>

          {/* Interactive Canvas Area */}
          <div className="w-full max-w-4xl h-[400px] mt-8 relative rounded-[60px] overflow-hidden border border-border-pale shadow-2xl bg-[#18181B]">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.15]"
              style={{ backgroundImage: 'radial-gradient(circle at center, #3B82F6 2px, transparent 2.5px)', backgroundSize: '32px 32px' }}
            ></div>
            <ReactSketchCanvas
              style={{ border: 'none', background: 'transparent' }}
              strokeWidth={4}
              strokeColor="#E4E4E7"
              canvasColor="transparent"
            />
          </div>
        </header>

        <main className="px-4 md:px-8 max-w-6xl mx-auto">
          <ScrollStack
            itemDistance={500}
            itemStackDistance={40}
            stackPosition="15%"
            baseScale={0.94}
            blurAmount={0.8}
          >
            {/* Descripción de la Aplicación */}
            <ScrollStackItem id="descripcion" itemClassName="bg-[#18181B] border border-border-pale shadow-2xl">
              <div className="flex flex-col h-full">
                <div className="mb-10">
                  <h2 className="text-4xl md:text-5xl leading-tight mb-6 uppercase font-black">
                    ¿Qué es <span className="text-[#3B82F6]">whatdoidraw?</span>
                  </h2>
                  <div className="w-32 h-2 bg-[#3B82F6] rounded-full"></div>
                </div>
                <div className="flex-1 flex items-center">
                  <p className="text-2xl md:text-3xl leading-relaxed font-sans font-medium text-white/90 max-w-4xl">
                    "wdid? es una plataforma para compartir ideas en forma de bocetos (doodles), conectando mentes que buscan inspiración con artistas dispuestos a crear, cerrando el ciclo creativo de manera colaborativa."
                  </p>
                </div>
              </div>
            </ScrollStackItem>

            {/* Evaluación de la idea de negocio */}
            <ScrollStackItem id="evaluacion" itemClassName="bg-[#18181B] border border-border-pale shadow-2xl">
              <div className="space-y-10">
                <h2 className="text-5xl tracking-tight font-sans font-black uppercase text-center mb-8">Evaluación de Negocio</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 border-t-8 border-t-[#3B82F6]">
                    <h3 className="text-2xl mb-6 flex items-center gap-4 uppercase font-bold text-white">Necesidades</h3>
                    <ul className="space-y-4">
                      <li className="flex gap-4 items-start">
                        <div className="w-2 h-2 bg-[#3B82F6] mt-2 rounded-full shrink-0"></div>
                        <span className="text-white/60 font-medium">Superación del bloqueo creativo mediante ideas reales.</span>
                      </li>
                      <li className="flex gap-4 items-start">
                        <div className="w-2 h-2 bg-[#3B82F6] mt-2 rounded-full shrink-0"></div>
                        <span className="text-white/60 font-medium">Conexión humana auténtica, libre de presión y algoritmos.</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 border-t-8 border-t-[#8B5CF6]">
                    <h3 className="text-2xl mb-6 flex items-center gap-4 uppercase font-bold text-white">Innovación</h3>
                    <p className="text-white/60 font-medium">Digitalización y socialización del proceso intermedio (el boceto), diferenciándose de las redes sociales que solo valoran el producto final perfecto.</p>
                  </div>
                </div>
              </div>
            </ScrollStackItem>

            {/* Perfil del emprendedor */}
            <ScrollStackItem id="emprendedor" itemClassName="bg-[#1A1543] border border-[#3B82F6]/30 shadow-2xl">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl mb-10 underline decoration-[#3B82F6] decoration-4 underline-offset-8 font-sans font-black uppercase">Perfil del emprendedor</h2>
                <div className="grid md:grid-cols-2 gap-10 text-lg leading-relaxed text-white/80">
                  <p>Un enfoque técnico y creativo que busca solucionar un problema real: el bloqueo de los artistas. Se requiere resiliencia, iniciativa y conocimientos de desarrollo ágil para iterar sobre el producto.</p>
                  <div className="bg-black/40 p-8 rounded-[40px] border border-white/10 shadow-sm font-bold text-[#3B82F6] uppercase">
                    "Aplicación de la metodología Lean Startup: Validar un Producto Mínimo Viable (MVP) antes de desarrollar el ecosistema completo."
                  </div>
                </div>
              </div>
            </ScrollStackItem>

            {/* Modelo de negocio */}
            <ScrollStackItem id="modelo" itemClassName="bg-[#18181B] border border-border-pale shadow-2xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-5xl mb-8 text-white font-sans font-black uppercase leading-none">Modelo de Negocio</h2>
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-xl font-bold mb-3 flex items-center gap-4 text-white uppercase tracking-widest">
                        <span className="w-8 h-2 bg-[#3B82F6] rounded-full"></span>
                        Estructura Jurídica
                      </h4>
                      <p className="text-white/60 font-medium">Sociedad de Responsabilidad Limitada (S.R.L.) para proteger el patrimonio y facilitar la entrada de Venture Capital.</p>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-3 flex items-center gap-4 text-white uppercase tracking-widest">
                        <span className="w-8 h-2 bg-[#8B5CF6] rounded-full"></span>
                        Plan de Marketing
                      </h4>
                      <p className="text-white/60 font-medium">Modelo Freemium dirigido a jóvenes de 16 a 35 años ("early adopters" e ilustradores) como mercado objetivo principal.</p>
                    </div>
                  </div>
                </div>
                <div className="aspect-video border-2 border-white/10 rounded-[40px] flex flex-col items-center justify-center border-dashed bg-white/5">
                  <span className="font-sans text-xl font-black text-white/40 uppercase tracking-tighter block mb-2">Supabase BaaS</span>
                  <span className="font-sans text-sm font-bold text-[#3B82F6] uppercase tracking-widest">Tech Stack</span>
                </div>
              </div>
            </ScrollStackItem>

            {/* Financiación */}
            <ScrollStackItem id="financiacion" itemClassName="bg-[#18181B] border border-border-pale shadow-2xl">
              <h2 className="text-5xl mb-12 text-[#3B82F6] tracking-tight font-sans font-black uppercase">Estrategia de Financiación</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-white/5 rounded-[40px] border border-white/10">
                  <h4 className="text-xl font-extrabold mb-4 uppercase text-white">FFF (Friends, Family & Fools)</h4>
                  <p className="text-white/50 font-medium">Apoyo económico inicial de círculos cercanos para financiar el desarrollo del Producto Mínimo Viable (MVP) y mantener la flexibilidad operativa.</p>
                </div>
                <div className="p-8 bg-white/5 rounded-[40px] border border-white/10">
                  <h4 className="text-xl font-extrabold mb-4 uppercase text-white">Crowdfunding</h4>
                  <p className="text-white/50 font-medium">Campaña pública orientada al nicho creativo para validar la idea en el mercado, generar comunidad y levantar capital sin ceder participaciones.</p>
                </div>
              </div>
            </ScrollStackItem>

            {/* Viabilidad económica */}
            <ScrollStackItem id="viabilidad" itemClassName="bg-[#18181B] border border-border-pale shadow-2xl">
              <h2 className="text-5xl mb-12 font-sans font-black uppercase text-center">Viabilidad Económica</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-[30px] border border-white/10">
                  <div className="text-6xl font-sans font-black text-white/5 leading-none">01</div>
                  <h4 className="text-lg font-extrabold leading-tight uppercase text-white">Freemium</h4>
                  <p className="text-sm text-white/50 font-medium">Monetización mediante herramientas Pro (más colores, múltiples capas) tras un uso gratuito básico.</p>
                </div>
                <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-[30px] border border-white/10">
                  <div className="text-6xl font-sans font-black text-white/5 leading-none">02</div>
                  <h4 className="text-lg font-extrabold leading-tight uppercase text-white">Comisiones</h4>
                  <p className="text-sm text-white/50 font-medium">Marketplace interno de recompensas donde la plataforma retiene un porcentaje por la conexión artista-usuario.</p>
                </div>
                <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-[30px] border border-white/10">
                  <div className="text-6xl font-sans font-black text-white/5 leading-none">03</div>
                  <h4 className="text-lg font-extrabold leading-tight uppercase text-white">Patrocinios</h4>
                  <p className="text-sm text-white/50 font-medium">Publicidad nativa no intrusiva mediante "prompts patrocinados" por marcas de arte o escuelas de diseño.</p>
                </div>
              </div>
            </ScrollStackItem>
          </ScrollStack>

          {/* New ScrollReveal Section */}
          <section className="pt-48 pb-12 flex flex-col items-center">
            <ScrollReveal
              baseOpacity={0}
              baseRotation={20}
              enableBlur={true}
              blurStrength={15}
              containerClassName="max-w-4xl text-center"
              textClassName="text-6xl md:text-8xl font-black uppercase tracking-tighter text-white leading-[0.8]"
              wordAnimationEnd="bottom center"
            >
              Sobre "What Do I Draw?"
            </ScrollReveal>
          </section>

          {/* Full Document Section */}
          <div className="max-w-6xl mx-auto px-4 md:px-8 pb-32">
            <section id="documento-completo" className="pt-16 md:pt-24 pb-32 px-6 md:px-16 bg-[#121214] rounded-[40px] md:rounded-[60px] border border-white/10 relative z-20 shadow-2xl">
              <div className="max-w-4xl mx-auto space-y-24">

                {/* Descripción */}
                <div id="doc-descripcion" className="space-y-6 scroll-mt-28">
                  <div className="flex items-start gap-6">
                    <span className="text-[120px] font-black text-white/5 leading-none select-none shrink-0">01</span>
                    <div className="pt-6">
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6">Descripción de la Aplicación</h2>
                      <p className="text-lg md:text-xl leading-relaxed text-white/70">
                        Se trata de una aplicación para compartir ideas en forma de dibujos simples(doodles) o descripciones para artistas que estén buscando inspiración. En el caso de artistas, si deciden elaborar una pieza de arte a partir de una idea obtenida en la app, pueden publicarla en su red social habitual y compartirlo en esta aplicación. De esta manera, el usuario que inicialmente compartió su idea, puede ver un producto final.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Evaluación */}
                <div id="doc-evaluacion" className="space-y-10 scroll-mt-28">
                  <div className="flex items-start gap-6">
                    <span className="text-[120px] font-black text-white/5 leading-none select-none shrink-0">02</span>
                    <div className="pt-6 w-full">
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-10">Evaluación de la idea de negocio</h2>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-6 border-b border-white/5 pb-3">Qué necesidades satisface en nuestros clientes.</h3>
                      <div className="grid md:grid-cols-2 gap-4 mb-10">
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><p className="text-white/70 font-medium"><strong className="text-white block mb-1">Superación del bloqueo creativo.</strong> Al ofrecer no solo ideas, sino bocetos básicos, ayudaría a inspirar a artistas aún más.</p></div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><p className="text-white/70 font-medium"><strong className="text-white block mb-1">Conexión humana:</strong> Hay interacciones auténticas, sustituyendo los generadores aleatorios por ideas propuestas por personas reales.</p></div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><p className="text-white/70 font-medium"><strong className="text-white block mb-1">Reconocimiento y feedback:</strong> Ofrece notificaciones al usuario que valida su participación cuando su idea inspira a otros.</p></div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><p className="text-white/70 font-medium"><strong className="text-white block mb-1">Centralización de herramientas:</strong> Integraría en un solo lugar la inspiración, la comunidad y el producto final. Aunque para evitar complicaciones, el producto final se compartiría a partir de redes sociales externas.</p></div>
                      </div>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-6 border-b border-white/5 pb-3">Qué innovación supone tanto como producto como modelo productivo.</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-4"><strong className="text-white">Innovación del producto:</strong> Actualmente en el mercado existen herramientas similares, pero ninguna ofrece digitalizar y socializar el proceso intermedio que es un boceto. El que ofrece una idea o boceto, vería el resultado si alguien decide llevarlo a la práctica, todo en la misma plataforma. En el mercado no hay una herramienta que ofrezca simultáneamente estas funcionalidades:</p>
                      <ul className="space-y-3 pl-6 list-[circle] text-lg leading-relaxed text-white/60 mb-10">
                        <li>Existen generadores de prompts simples como "What to draw?". Sin embargo, son herramientas de un solo uso, no son sociales, no hay comunidad, no se puede guardar inspiración ni ver lo que otros han creado con el mismo prompt.</li>
                        <li>Los foros de arte parecen tener una funcionalidad similar. Sin embargo, su experiencia de usuario está limitada a un formato de foro. No es una plataforma móvil nativa, carece de perfiles de usuario dedicados, no tiene herramientas de dibujo integradas y el contenido es efímero y difícil de filtrar.</li>
                        <li>Las redes sociales de arte como DeviantArt, Pinterest, ArtStation permiten a los artistas mostrar su portfolio e inspirarse a través de otras obras publicadas. El problema es que no están diseñadas para el intercambio de ideas. Si alguien está buscando inspiración por ejemplo Pinterest sirve como "moodboard", pero no es una herramienta de creación colaborativa.</li>
                        <li>Existen juegos de dibujo social como DrawSomething y Gartic Phone, con un objetivo de adivinar una palabra a partir de un dibujo, pero el propósito de estas aplicaciones es lúdico y competitivo. Por tanto, estos juegos no ayudan con la creación artística libre o a superar el bloqueo creativo.</li>
                      </ul>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-6 border-b border-white/5 pb-3">Qué valor va a aportar mi idea a los clientes y a la sociedad.</h3>
                      <ul className="space-y-4 pl-6 list-disc text-lg leading-relaxed text-white/70">
                        <li><strong className="text-white">Para el artista</strong> se proporciona un entorno de baja presión donde se valoran las ideas y los garabatos, fomentando la práctica diaria sin la necesidad de perfección que exigen otras redes sociales. Además, el artista sabe que al menos va a existir una persona que va a apreciar en gran medida su trabajo.</li>
                        <li><strong className="text-white">Para la sociedad:</strong> Permite que personas que no desean practicar sus habilidades artísticas puedan participar en el proceso creativo aportando ideas.</li>
                        <li><strong className="text-white">Etica:</strong> Podría considerarse una alternativa ética y humana a la generación de imágenes mediante modelos de Inteligencia Artificial Generativa.</li>
                        <li>Fomenta la colaboración en lugar de la competición, reduciendo la frustración del creador independiente.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Perfil */}
                <div id="doc-perfil" className="space-y-6 scroll-mt-28">
                  <div className="flex items-start gap-6">
                    <span className="text-[120px] font-black text-white/5 leading-none select-none shrink-0">03</span>
                    <div className="pt-6 w-full">
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-8">Perfil del emprendedor</h2>
                      <div className="space-y-6 text-lg leading-relaxed text-white/70">
                        <p>El desarrollo de la aplicación "wdid?" se basa en un perfil emprendedor que combina habilidades personales y conocimientos técnicos para transformar una idea en un producto real. Según los conceptos de innovación, este perfil no solo busca ser creativo, sino que se enfoca en la ejecución práctica para generar valor y solucionar un problema específico: el bloqueo creativo en los artistas. El proyecto ocupa un nicho intermedio entre los generadores automáticos y las redes sociales de arte, lo que demuestra una visión estratégica para identificar necesidades no cubiertas en el mercado actual.</p>
                        <p>En el ámbito de las soft skills, el perfil destaca por su capacidad de iniciativa al reunir los recursos necesarios para poner en marcha la idea. El uso de una metodología ágil e iterativa refleja adaptabilidad y resiliencia, ya que permite aprender de los errores y ajustar el producto durante el proceso de creación. Además, se aplica la creatividad para encontrar soluciones originales a los problemas que presenta la competencia, como la falta de conexión humana en los generadores de ideas existentes.</p>
                        <p>Respecto a las hard skill, el perfil se apoya en conocimientos técnicos de programación y gestión. El análisis del mercado y la competencia permite posicionar el negocio de forma estratégica, asegurando que el producto final satisfaga una necesidad real de los usuarios.</p>
                        <div className="border-l-4 border-[#3B82F6] pl-5 bg-white/5 py-4 rounded-r-xl">
                          <p>Por último, el proyecto sigue la metodología Lean Startup, centrada en el aprendizaje validado. El perfil emprendedor diseña primero un Producto Mínimo Viable (MVP) para probar las funciones básicas, como el registro de usuarios y la publicación de ideas, antes de desarrollar el sistema completo. Este enfoque permite gestionar la incertidumbre y garantiza que el proyecto tenga mejores posibilidades de prosperar al enfocarse en dar un valor añadido a los clientes.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modelo de negocio */}
                <div id="doc-modelo" className="space-y-6 scroll-mt-28">
                  <div className="flex items-start gap-6">
                    <span className="text-[120px] font-black text-white/5 leading-none select-none shrink-0">04</span>
                    <div className="pt-6 w-full">
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-10">Modelo de negocio</h2>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-6 border-b border-white/5 pb-3">i. Forma jurídica y creación de la empresa</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-4">Para la puesta en marcha de "wdid?", la forma jurídica más adecuada es la de <strong className="text-white">Sociedad de Responsabilidad Limitada (S.R.L.)</strong>:</p>
                      <ul className="space-y-3 pl-6 list-disc text-lg leading-relaxed text-white/70 mb-4">
                        <li><strong className="text-white">Protección patrimonial:</strong> Permite proteger el patrimonio personal del emprendedor, limitando la responsabilidad únicamente al capital aportado a la sociedad.</li>
                        <li><strong className="text-white">Atracción de inversión:</strong> Esta estructura facilita la entrada de futuros socios capitalistas o entidades de <em>Venture Capital</em>.</li>
                        <li><strong className="text-white">Acceso a subvenciones:</strong> Es un requisito habitual para acceder a ayudas públicas como las de <strong className="text-white">Neotec</strong>, que exigen una estructura societaria clara.</li>
                      </ul>
                      <p className="text-lg leading-relaxed text-white/70 mb-10">El proceso de creación implicará la redacción de estatutos, la aportación del capital social mínimo, la firma de la escritura pública ante notario y la posterior inscripción en el Registro Mercantil para obtener la personalidad jurídica.</p>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-6 border-b border-white/5 pb-3">ii. Análisis del Entorno (PESTEL)</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-4">El análisis del entorno general identifica factores externos clave que afectan a la empresa por igual dentro de una región:</p>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
                        <div className="bg-white/5 rounded-2xl p-4 border border-white/10"><strong className="text-[#3B82F6] text-sm uppercase tracking-widest block mb-2">Político y Legal</strong><p className="text-white/60 text-base">La empresa debe cumplir con el Reglamento General de Protección de Datos (RGPD) y las leyes de propiedad intelectual, factores críticos al manejar perfiles de usuarios y contenidos multimedia.</p></div>
                        <div className="bg-white/5 rounded-2xl p-4 border border-white/10"><strong className="text-[#3B82F6] text-sm uppercase tracking-widest block mb-2">Económico</strong><p className="text-white/60 text-base">La viabilidad depende de la renta disponible de los jóvenes; no obstante, al ser un modelo mayoritariamente gratuito, se mitiga el impacto de variables como la inflación o el desempleo.</p></div>
                        <div className="bg-white/5 rounded-2xl p-4 border border-white/10"><strong className="text-[#3B82F6] text-sm uppercase tracking-widest block mb-2">Sociocultural</strong><p className="text-white/60 text-base">Existe una tendencia hacia la búsqueda de interacciones humanas auténticas, posicionando a la app como una alternativa ética frente a la automatización de la IA.</p></div>
                        <div className="bg-white/5 rounded-2xl p-4 border border-white/10"><strong className="text-[#3B82F6] text-sm uppercase tracking-widest block mb-2">Tecnológico</strong><p className="text-white/60 text-base">La infraestructura de Supabase (Backend as a Service) y la arquitectura de la app multiplataforma permiten la sincronización de <em>doodles</em> en tiempo real sin latencia.</p></div>
                        <div className="bg-white/5 rounded-2xl p-4 border border-white/10"><strong className="text-[#3B82F6] text-sm uppercase tracking-widest block mb-2">Ecológico</strong><p className="text-white/60 text-base">El modelo es sostenible, ya que fomenta procesos artísticos digitales.</p></div>
                      </div>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-6 border-b border-white/5 pb-3">iii. Plan de Marketing Estratégico</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-3">Para planificar la visión a largo plazo mediante la segmentación y el posicionamiento:</p>
                      <p className="text-lg leading-relaxed text-white/70 mb-3"><strong className="text-white">Segmentación y Target:</strong> El mercado se divide bajo criterios <strong className="text-white">demográficos</strong> (jóvenes de 16 a 35 años), <strong className="text-white">geográficos</strong> (usuarios con acceso tecnológico global) y <strong className="text-white">psicográficos</strong>, dirigiéndose a personas con una alta necesidad de expresión creativa y un estilo de vida digital activo. El <em>target</em> principal son los artistas digitales y estudiantes de arte que enfrentan el bloqueo creativo. Además, podría generar interés en los usuarios de inteligencia artificial generativa, ya que es una alternativa ética y humana.</p>
                      <p className="text-lg leading-relaxed text-white/70 mb-10"><strong className="text-white">Early Adopters:</strong> Como "early adopters", identificamos a la comunidad de ilustradores que ya participan en retos de dibujo en foros (como Reddit) y redes sociales. El posicionamiento busca que la marca sea percibida como el espacio único donde nace la idea, diferenciándose de las redes sociales que solo valoran el producto final.</p>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-6 border-b border-white/5 pb-3">iv. Plan de Marketing Operativo (4P)</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-4">El marketing operativo traduce el plan estratégico en acciones cotidianas a través del marketing mix:</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><strong className="text-white block mb-2">Producto (Product)</strong><p className="text-white/60 text-base leading-relaxed">Se define en tres niveles. El <strong>básico</strong> satisface la necesidad de inspiración; el <strong>real</strong> es la app con su lienzo y feeds; y el <strong>ampliado</strong> incluye servicios adicionales como notificaciones de impacto social y conexión con redes externas.</p></div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><strong className="text-white block mb-2">Precio (Price)</strong><p className="text-white/60 text-base leading-relaxed">Seguirá un modelo <em>freemium</em>. El precio máximo lo marcará la disposición de los usuarios a pagar por herramientas "Pro", mientras que el mínimo debe asegurar la rentabilidad cubriendo los costes de producción y mantenimiento.</p></div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><strong className="text-white block mb-2">Distribución (Place)</strong><p className="text-white/60 text-base leading-relaxed">Se realizará mediante un <strong>canal directo</strong> (tiendas oficiales como Google Play). Se aplicará una estrategia <strong>intensiva</strong> para garantizar que el producto esté disponible en todos los puntos de venta digitales posibles.</p></div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10"><strong className="text-white block mb-2">Promoción (Promotion)</strong><p className="text-white/60 text-base leading-relaxed">Combinará el marketing digital y las relaciones públicas. Se utilizará publicidad segmentada y la figura de <strong>prescriptores</strong> (profesores de arte o influencers) para validar la herramienta ante el público objetivo y estimular la demanda inmediata.</p></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Financiación */}
                <div id="doc-financiacion" className="space-y-6 scroll-mt-28">
                  <div className="flex items-start gap-6">
                    <span className="text-[120px] font-black text-white/5 leading-none select-none shrink-0">05</span>
                    <div className="pt-6 w-full">
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6">Financiación</h2>
                      <p className="text-lg leading-relaxed text-white/70 italic mb-8 border-l-4 border-[#3B82F6] pl-4">Realiza un trabajo de investigación donde descubras todas las fuentes de financiación (propias y ajenas) a las que puedes acudir a la hora de financiar tu negocio, de todas ellas selecciona aquellas que crees más adecuadas para ti en relación al proyecto que estas realizando, esta parte del trabajo la incorporaras a dicho proyecto.</p>

                      <p className="text-sm text-white/40 mb-6">Investigación basada en: <a href="https://www.impulsa-empresa.es/diccionario/financiacion-fff/" target="_blank" rel="noopener noreferrer" className="text-[#3B82F6] hover:underline">impulsa-empresa.es</a></p>

                      <div className="grid md:grid-cols-2 gap-4 mb-8">
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">FFF (Friends, Family and Fools)</strong>
                          <p className="text-white/60 text-base leading-relaxed">La financiación FFF es posiblemente la estrategia más común para startups. Ofrecen sus recursos o capital para financiar la empresa mediante aportaciones o préstamos. Por ejemplo, los familiares pueden ser bastante flexibles a la hora de financiar, pero puede generar tensión si no se cumplen objetivos. Lo mismo pasa con los amigos, que creyendo en el negocio decidan invertir, con unos beneficios y riesgos similares a los de la familia. Finalmente, Fools o ángeles inversores son personas ajenas que buscan obtener un retorno de lo que invierten, y suelen tener un alto patrimonio. Los Fools suelen querer participar en la empresa, aunque normalmente no tienen experiencia ni comprensión del mercado.</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">Crowdfunding</strong>
                          <p className="text-white/60 text-base leading-relaxed">El crowdfunding permite financiar proyectos gracias a aportaciones monetarias de personas a través de internet. Se muestra una idea o un producto mínimo viable y se ofrecen recompensas a quien financie según su aportación. Generalmente, si el proyecto no sale adelante o no se logra llegar a una cifra propuesta, se devuelve el dinero. Sin embargo, los inversores asumen el riesgo de que el proyecto no salga adelante y nunca reciban su dinero de vuelta si la empresa ya lo ha invertido. Es un tipo de financiación rápida que permite comprobar si la idea es atractiva antes de buscar otros tipos de financiación. Además, este tipo de campañas generan visibilidad y se puede crear una comunidad a partir de los inversores o usuarios que aporten al proyecto. Sin embargo, preparar estas campañas de crowdfunding requiere mucho trabajo y las propias plataformas pueden llevarse comisiones.</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">Bootstrapping</strong>
                          <p className="text-white/60 text-base leading-relaxed">Otra fuente sería Bootstrapping, que es un tipo de financiación interna: el empresario utiliza sus ahorros para empezar y reinvierte los ingresos obtenidos en el proyecto. Aunque no se pierde control sobre el proyecto, el crecimiento puede verse afectado.</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">Capital Social</strong>
                          <p className="text-white/60 text-base leading-relaxed">El capital social es una inversión que los socios hacen a una empresa a cambio de una participación, o acciones de la empresa. Pueden ser bienes o dinero que se aporta como base financiera inicial.</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">Venture Capital</strong>
                          <p className="text-white/60 text-base leading-relaxed">Venture Capital es otro tipo de financiación para startups. Empresas invierten en startups con alto potencial de crecimiento con dinero, experiencia y redes de contacto para facilitar el crecimiento. A cambio, normalmente piden acciones. A pesar de estos beneficios, suelen exigir mucho y presionar a los emprendedores. Además, normalmente solo invierten en empresas con un producto ya desarrollado y en las que ven la expansión como algo más cercano y realista.</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">Incubadoras</strong>
                          <p className="text-white/60 text-base leading-relaxed">Para empresas en etapas más tempranas, que no podrían optar a un tipo de Venture Capital, existen las incubadoras. Estas apoyan de manera similar, subvencionando, ofreciendo experiencia y contactos, pero también formación. En general, aseguran la base de la empresa, para que pueda arrancar exitosamente.</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">Subvenciones Públicas — Neotec</strong>
                          <p className="text-white/60 text-base leading-relaxed">Subvenciones públicas como Neotec (<a href="https://www.cdti.es/ayudas/ayudas-neotec" target="_blank" rel="noopener noreferrer" className="text-[#3B82F6] hover:underline">cdti.es</a>) que tienen de objetivo impulsar el emprendimiento tecnológico. Financian proyectos para pequeñas empresas innovadoras con menos de 3 años de antigüedad. El objetivo es fomentar el desarrollo tecnológico y no es reembolsable. Es una de las opciones más competitivas, ya que se necesita un proyecto tecnológico muy sólido con una planificación desarrollada. Además, la empresa ya tiene que tener un cierto capital social.</p>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                          <strong className="text-white block mb-2">Préstamos</strong>
                          <p className="text-white/60 text-base leading-relaxed">La opción de pedir préstamos también es bastante común. Algunos bancos tienen divisiones específicas para startups, como Santander o Caixabank, pero también hay otros como MicroBank o el Instituto de Crédito Oficial, que canaliza financiación de los bancos a los emprendedores. El problema de estos créditos es que quitan agilidad financiera, ya que hay que ir pagando cuotas mensuales desde el primer día para devolver el préstamo.</p>
                        </div>
                      </div>

                      <div className="border-l-4 border-[#3B82F6] pl-5 bg-white/5 py-4 rounded-r-xl">
                        <p className="text-white/70 leading-relaxed font-medium">Las dos técnicas más adecuadas para mi proyecto serían las FFF y Crowdfunding. En primer lugar, dependería de apoyo económico por parte de la familia y amigos mientras trabajo en lograr un producto mínimo viable que pueda enseñar. Entonces sería el turno del Crowdfunding. Idealmente invertiría tiempo y recursos en crear una campaña atractiva e invertiría algo en publicidad para que se llegara a conocer en el nicho de mercado objetivo, que en este caso son las personas creativas e interesadas en el arte creado por personas.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Viabilidad */}
                <div id="doc-viabilidad" className="space-y-6 scroll-mt-28">
                  <div className="flex items-start gap-6">
                    <span className="text-[120px] font-black text-white/5 leading-none select-none shrink-0">06</span>
                    <div className="pt-6 w-full">
                      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-10">Viabilidad económica</h2>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-4 border-b border-white/5 pb-3">1. Modelo Freemium con Herramientas Pro</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-10">Aunque el lienzo de dibujo básico es parte del núcleo gratuito, podría monetizar con herramientas avanzadas de dibujo. El modelo gratuíto ofrecería 2 colores, un borrador y 1 capa, mientras que con un pago único se desbloquearía el acceso a más colores y capas.</p>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-4 border-b border-white/5 pb-3">2. Marketplace de Comisiones</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-4">Dado que esta aplicación conecta inspiradores con creadores, la aplicación podría actuar como intermediario con un sistema de recompensas o propinas.</p>
                      <ul className="space-y-3 pl-6 list-disc text-lg leading-relaxed text-white/60 mb-10">
                        <li>Un usuario publica un prompt o doodle y ofrece una pequeña recompensa económica o moneda virtual de la app a quien haga el mejor doodle o artwork final. La plataforma se queda con una comisión por la transacción.</li>
                        <li>También se podrían permitir propinas a los artistas cuando a los usuarios les gusta cómo han interpretado su idea.</li>
                      </ul>

                      <h3 className="text-xl font-bold uppercase tracking-widest text-[#3B82F6] mb-4 border-b border-white/5 pb-3">3. Publicidad Nativa y Patrocinios</h3>
                      <p className="text-lg leading-relaxed text-white/70 mb-3">En lugar de banners molestos, podrían integrarse patrocinios mediante prompts o bocetos patrocinados. Por ejemplo, una marca publica un prompt oficial y la aplicación impulsa esa publicación.</p>
                      <p className="text-lg leading-relaxed text-white/70">También se podrían crear categorías en el área de "descubrimiento" patrocinadas por escuelas de arte o tiendas de materiales.</p>
                    </div>
                  </div>
                </div>

                {/* Plan Financiero */}
                <div id="doc-plan-financiero" className="space-y-6 scroll-mt-28">
                  <div className="flex items-start gap-6">
                    <span className="text-[120px] font-black text-white/5 leading-none select-none shrink-0">07</span>
                    <div className="pt-6 w-full">
                      {/* Premium Teaser Card */}
                      <div className="bg-[#18181b]/60 backdrop-blur-md rounded-[35px] border border-white/10 p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none"></div>
                        <div className="text-left relative z-10 flex-1">
                          <h3 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight">Presupuesto y Viabilidad</h3>
                        </div>
                        <div className="relative z-10 shrink-0">
                          <a 
                            href="#/plan-financiero" 
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4.5 rounded-full font-sans text-xs font-black tracking-widest uppercase hover:scale-110 transition-all whitespace-nowrap shadow-xl shadow-emerald-600/30 flex items-center gap-3 border border-emerald-500/40"
                          >
                            Ver Plan Completo ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>
          </div>
        </main>

        <footer className="mt-24 py-32 px-8 flex flex-col items-center">
          <div className="bg-zinc-900 p-12 rounded-[50px] border border-border-pale shadow-painterly flex flex-col items-center min-w-[300px]">
            <div className="font-sans text-5xl font-black text-white uppercase tracking-tighter mb-6">wdid?</div>
            <p className="font-sans text-xs font-bold tracking-[0.4em] uppercase opacity-40">© 2026 Rafael Robles García</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;


