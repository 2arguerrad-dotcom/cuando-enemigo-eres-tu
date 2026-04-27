import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  CheckCircle2, 
  BookOpen, 
  Target, 
  Brain, 
  Sparkles,
  Shield,
  Download,
  ChevronDown,
  CircleSlash,
  RefreshCw,
  Scale,
  AlertTriangle,
  Battery,
  AlertCircle
} from 'lucide-react';

const LandingPage = () => {
  const [email, setEmail] = useState('');

  const handlePurchase = () => {
    // Redirect to Hotmart payment page
    window.open('https://pay.hotmart.com/R104501508U?checkoutMode=10', '_blank');
  };

  const handleLearnMore = () => {
    document.getElementById('problem-section').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-eyebrow">UN LIBRO PARA QUIENES LUCHAN CONTRA SÍ MISMOS</p>
            <h1 className="hero-title">
              <span className="hero-title-gold">Cuando el Enemigo</span>
              <span className="hero-title-white">Eres Tú</span>
            </h1>
            <p className="hero-subtitle">
              Rompe el autosabotaje, vence la procrastinación y recupera tu impulso
            </p>
            <p className="hero-description">
              No eres perezoso. Estás luchando contra algo más profundo. Algo que ningún consejo 
              de productividad puede resolver — porque el obstáculo no está afuera. Está dentro de ti.
            </p>
            <div className="hero-ctas">
              <Button onClick={handlePurchase} className="cta-primary">
                <Download className="mr-2" size={20} />
                Descargar ahora — $9.99
              </Button>
              <Button onClick={handleLearnMore} variant="outline" className="cta-secondary">
                Leer más <ChevronDown className="ml-2" size={18} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Amplification Section */}
      <section id="problem-section" className="section problem-section">
        <div className="container">
          <h2 className="section-title">¿Te suena familiar?</h2>
          <div className="problem-grid">
            <Card className="problem-card">
              <CardContent className="problem-content">
                <CircleSlash className="problem-icon" size={40} />
                <h3>La Barrera Invisible</h3>
                <p>
                  Sabes exactamente lo que debes hacer, pero cuando llega el momento de actuar, 
                  algo te paraliza. No es falta de conocimiento. Es algo más visceral.
                </p>
              </CardContent>
            </Card>

            <Card className="problem-card">
              <CardContent className="problem-content">
                <RefreshCw className="problem-icon" size={40} />
                <h3>El Ciclo Interminable</h3>
                <p>
                  Empiezas con entusiasmo. Pero a los pocos días, te detienes. Te juzgas. 
                  Prometes que esta vez será diferente. Y vuelve a pasar.
                </p>
              </CardContent>
            </Card>

            <Card className="problem-card">
              <CardContent className="problem-content">
                <Scale className="problem-icon" size={40} />
                <h3>Culpa y Autocrítica</h3>
                <p>
                  Te llamas perezoso, indisciplinado, incapaz. Pero en el fondo sabes que 
                  no es así. El problema es que no entiendes por qué sigues tropezando.
                </p>
              </CardContent>
            </Card>

            <Card className="problem-card">
              <CardContent className="problem-content">
                <AlertTriangle className="problem-icon" size={40} />
                <h3>Miedo Paralizado</h3>
                <p>
                  Miedo al fracaso. Miedo al éxito. Miedo a decepcionar. Miedo a ser visto. 
                  Todo se convierte en una razón para quedarte donde estás.
                </p>
              </CardContent>
            </Card>

            <Card className="problem-card">
              <CardContent className="problem-content">
                <Battery className="problem-icon" size={40} />
                <h3>Agotamiento Mental</h3>
                <p>
                  No es cansancio físico. Es ese peso emocional constante de sentir que 
                  siempre estás luchando contigo mismo.
                </p>
              </CardContent>
            </Card>

            <Card className="problem-card">
              <CardContent className="problem-content">
                <AlertCircle className="problem-icon" size={40} />
                <h3>Perfeccionismo Paralizante</h3>
                <p>
                  Si no puedes hacerlo perfecto, prefieres no empezar. Y así, los días 
                  pasan y tus metas siguen en tu cabeza, nunca en la realidad.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Truth Section */}
      <section className="section truth-section">
        <div className="container">
          <div className="truth-content">
            <div className="truth-text">
              <h2 className="section-title gold-title">La verdad que nadie te dice</h2>
              <div className="truth-points">
                <div className="truth-point">
                  <Sparkles className="truth-icon" />
                  <div>
                    <h3>La procrastinación no es pereza</h3>
                    <p>
                      Es una respuesta emocional. Tu cerebro está tratando de protegerte 
                      de algo que percibe como amenaza: el fracaso, el juicio, la vulnerabilidad.
                    </p>
                  </div>
                </div>

                <div className="truth-point">
                  <Shield className="truth-icon" />
                  <div>
                    <h3>El autosabotaje es protección</h3>
                    <p>
                      No te saboteas porque seas débil. Lo haces porque en algún momento 
                      aprendiste que quedarte pequeño era más seguro que brillar.
                    </p>
                  </div>
                </div>

                <div className="truth-point">
                  <Brain className="truth-icon" />
                  <div>
                    <h3>El cambio real requiere reprogramación</h3>
                    <p>
                      No necesitas más técnicas de productividad. Necesitas entender las 
                      creencias y patrones emocionales que están dirigiendo tu comportamiento.
                    </p>
                  </div>
                </div>
              </div>

              <div className="truth-bridge">
                <p>
                  <strong>"Cuando el Enemigo Eres Tú"</strong> es el puente entre la psicología 
                  y la acción. No es motivación vacía. Es comprensión profunda que genera 
                  transformación real.
                </p>
              </div>
            </div>
            <div className="truth-image">
              <img 
                src="https://images.unsplash.com/photo-1627880804520-e0faac8c682f" 
                alt="Reflexión personal" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section benefits-section">
        <div className="container">
          <h2 className="section-title">Lo que aprenderás</h2>
          <p className="section-subtitle">
            No son trucos de productividad. Es transformación desde la raíz.
          </p>
          
          <div className="benefits-grid">
            <div className="benefit-item">
              <CheckCircle2 className="benefit-check" />
              <div>
                <h3>Identifica tus patrones de autosabotaje ocultos</h3>
                <p>
                  Descubre los mecanismos inconscientes que te mantienen atrapado en el mismo ciclo
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <CheckCircle2 className="benefit-check" />
              <div>
                <h3>Rompe la parálisis del perfeccionismo</h3>
                <p>
                  Aprende a actuar desde la suficiencia, no desde la perfección inalcanzable
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <CheckCircle2 className="benefit-check" />
              <div>
                <h3>Construye resiliencia emocional real</h3>
                <p>
                  Desarrolla la capacidad de mantenerte en acción incluso cuando surja la incomodidad
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <CheckCircle2 className="benefit-check" />
              <div>
                <h3>Crea productividad sostenible</h3>
                <p>
                  Estructuras que funcionan con tu psicología, no contra ella
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <CheckCircle2 className="benefit-check" />
              <div>
                <h3>Reconstruye la confianza en ti mismo</h3>
                <p>
                  Recupera la fe en tu capacidad de cumplir lo que te propones
                </p>
              </div>
            </div>

            <div className="benefit-item">
              <CheckCircle2 className="benefit-check" />
              <div>
                <h3>Transforma tu relación con el miedo</h3>
                <p>
                  Deja de huir de la incomodidad y aprende a usarla como combustible
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiator Section */}
      <section className="section differentiator-section">
        <div className="container">
          <h2 className="section-title">Por qué este libro es diferente</h2>
          
          <div className="diff-grid">
            <Card className="diff-card">
              <CardContent className="diff-content">
                <Target className="diff-icon" />
                <h3>Profundidad terapéutica</h3>
                <p>
                  Fundamentado en psicología real, no en frases motivacionales que duran tres días
                </p>
              </CardContent>
            </Card>

            <Card className="diff-card">
              <CardContent className="diff-content">
                <BookOpen className="diff-icon" />
                <h3>Marcos prácticos</h3>
                <p>
                  Herramientas concretas que puedes aplicar inmediatamente, no teoría abstracta
                </p>
              </CardContent>
            </Card>

            <Card className="diff-card">
              <CardContent className="diff-content">
                <Brain className="diff-icon" />
                <h3>Ejercicios reales</h3>
                <p>
                  Reflexiones guiadas que te ayudan a descubrir tus propios patrones únicos
                </p>
              </CardContent>
            </Card>

            <Card className="diff-card">
              <CardContent className="diff-content">
                <Sparkles className="diff-icon" />
                <h3>Progresión estructurada</h3>
                <p>
                  Cada capítulo construye sobre el anterior, creando transformación gradual y sostenible
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="premium-note">
            <p>
              Este no es un libro de autoayuda genérico. Es un recurso premium y accesible 
              para personas que están listas para hacer el trabajo interno real.
            </p>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="section audience-section">
        <div className="container">
          <h2 className="section-title">Este libro es para ti si...</h2>
          
          <div className="audience-list">
            <div className="audience-item">
              <div className="audience-bullet"></div>
              <p>Eres emprendedor o profesional atrapado en ciclos de inicio y abandono</p>
            </div>
            <div className="audience-item">
              <div className="audience-bullet"></div>
              <p>Tienes estándares altos pero te paralizan en lugar de impulsarte</p>
            </div>
            <div className="audience-item">
              <div className="audience-bullet"></div>
              <p>Piensas demasiado las cosas antes de actuar (y a menudo nunca actúas)</p>
            </div>
            <div className="audience-item">
              <div className="audience-bullet"></div>
              <p>Estás cansado de culparte y quieres entender qué está pasando realmente</p>
            </div>
            <div className="audience-item">
              <div className="audience-bullet"></div>
              <p>Te sientes capaz pero bloqueado, como si algo invisible te detuviera</p>
            </div>
            <div className="audience-item">
              <div className="audience-bullet"></div>
              <p>Has probado métodos de productividad pero nada crea cambio duradero</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">Lo que dicen los lectores</h2>
          
          <div className="testimonials-grid">
            <Card className="testimonial-card">
              <CardContent className="testimonial-content">
                <div className="testimonial-text">
                  "Llevo años leyendo libros de desarrollo personal, pero este fue el primero 
                  que realmente me ayudó a entender POR QUÉ me saboteaba. No es motivación 
                  superficial. Es comprensión real. Cambió mi relación con mis proyectos."
                </div>
                <div className="testimonial-author">
                  <strong>— María C.</strong>
                  <span>Emprendedora digital</span>
                </div>
              </CardContent>
            </Card>

            <Card className="testimonial-card">
              <CardContent className="testimonial-content">
                <div className="testimonial-text">
                  "Como consultor, siempre he sido productivo hacia fuera, pero mis propios 
                  proyectos los dejaba para después. Este libro me mostró que no era pereza, 
                  era miedo disfrazado. Finalmente entiendo mis patrones."
                </div>
                <div className="testimonial-author">
                  <strong>— Javier R.</strong>
                  <span>Consultor de negocios</span>
                </div>
              </CardContent>
            </Card>

            <Card className="testimonial-card">
              <CardContent className="testimonial-content">
                <div className="testimonial-text">
                  "Me identifico con cada página. La forma en que explica el perfeccionismo 
                  y la procrastinación es increíblemente precisa. No te hace sentir culpable, 
                  te hace sentir comprendido. Y desde ahí, el cambio es posible."
                </div>
                <div className="testimonial-author">
                  <strong>— Ana S.</strong>
                  <span>Diseñadora creativa</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="section package-section">
        <div className="container">
          <h2 className="section-title">Qué incluye</h2>
          
          <div className="package-content-grid">
            <div className="package-image-wrapper">
              <img 
                src="https://customer-assets.emergentagent.com/job_cuando-enemigo/artifacts/8vpuy24e_Imag_pv_web.webp" 
                alt="Cuando el Enemigo Eres Tú - Disponible en todos tus dispositivos"
                className="package-image"
              />
            </div>

            <div className="package-card-wrapper">
              <Card className="package-card">
                <CardContent className="package-details">
                  <div className="package-items">
                    <div className="package-item">
                      <CheckCircle2 className="package-icon" />
                      <span>Ebook completo en formato PDF de alta calidad</span>
                    </div>
                    <div className="package-item">
                      <CheckCircle2 className="package-icon" />
                      <span>Capítulos estructurados con progresión clara</span>
                    </div>
                    <div className="package-item">
                      <CheckCircle2 className="package-icon" />
                      <span>Tabla de Estrategias y Conceptos para Superar el Autosabotaje y la Procrastinación</span>
                    </div>
                    <div className="package-item">
                      <CheckCircle2 className="package-icon" />
                      <span>Ejercicios prácticos de reflexión e implementación</span>
                    </div>
                    <div className="package-item">
                      <CheckCircle2 className="package-icon" />
                      <span>Prompts de autoevaluación y seguimiento</span>
                    </div>
                    <div className="package-item">
                      <CheckCircle2 className="package-icon" />
                      <span>Descarga inmediata después de la compra</span>
                    </div>
                    <div className="package-item">
                      <CheckCircle2 className="package-icon" />
                      <span>Acceso de por vida al contenido</span>
                    </div>
                  </div>

                  <div className="package-price">
                    <div className="price-tag">
                      <span className="price-amount">$9.99</span>
                      <span className="price-note">Una inversión en ti mismo</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="section bonus-section">
        <div className="container">
          <h2 className="section-title">Descarga tu eBook hoy y llévate 2 bonos especiales</h2>
          <p className="bonus-subtitle">
            Completamente gratis que complementan tu transformación
          </p>
          <div className="bonus-value">
            <span className="bonus-value-text">Valor total de los bonos:</span>
            <span className="bonus-value-amount">$15.99</span>
          </div>
          
          <div className="bonus-content-grid">
            <div className="bonus-image-wrapper">
              <div className="bonus-image-placeholder">
                <div className="bonus-image-content">
                  <Sparkles size={64} className="bonus-sparkle-icon" />
                  <h3 className="bonus-image-title">Bonos Especiales</h3>
                  <p className="bonus-image-text">Valor $15.99</p>
                </div>
              </div>
            </div>

            <div className="bonus-cards-wrapper">
              <Card className="bonus-card">
                <CardContent className="bonus-content">
                  <div className="bonus-badge">Bono 1</div>
                  <h3 className="bonus-title">Guía Estratégica de Gestión de Talento: Superando el Autosabotaje para el Alto Rendimiento</h3>
                  <p className="bonus-description">
                    Un recurso de alto valor que revela cómo superar el autosabotaje desde la 
                    psicología y la neurociencia aplicada, con estrategias concretas para elevar 
                    el enfoque, la disciplina y el rendimiento sostenible.
                  </p>
                  <a 
                    href="https://drive.google.com/file/d/1IgrKYPa-Ytx7bCpKN9woH--dQQC-3He3/view?usp=sharing" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bonus-preview-link"
                  >
                    <BookOpen size={18} />
                    Ver vista previa
                  </a>
                </CardContent>
              </Card>

              <Card className="bonus-card">
                <CardContent className="bonus-content">
                  <div className="bonus-badge">Bono 2</div>
                  <h3 className="bonus-title">Kit de Reprogramación Mental</h3>
                  <p className="bonus-description">
                    Una guía práctica y transformadora diseñada para ayudarte a desactivar el 
                    autosabotaje, vencer la procrastinación y reconstruir una mentalidad más fuerte, 
                    clara y orientada a la acción. Incluye herramientas efectivas para identificar 
                    patrones mentales limitantes y reemplazarlos por nuevos enfoques que impulsen 
                    tu progreso personal y profesional.
                  </p>
                  <a 
                    href="https://customer-assets.emergentagent.com/job_cuando-enemigo/artifacts/84k4rlai_Kit%20de%20reprogr.%20mental-final%20%281%29.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bonus-preview-link"
                  >
                    <BookOpen size={18} />
                    Ver vista previa
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bonus-cta">
            <p className="bonus-cta-text">
              Estos bonos se incluyen automáticamente con tu compra. Sin costos adicionales.
            </p>
            <Button onClick={handlePurchase} className="cta-primary">
              <Download className="mr-2" size={20} />
              Descargar ahora — $9.99
            </Button>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="section guarantee-section">
        <div className="container">
          <div className="guarantee-content">
            <Shield className="guarantee-icon" size={48} />
            <h2 className="guarantee-title">Compra sin riesgo</h2>
            <p className="guarantee-text">
              Satisfacción garantizada. Si dentro de 7 días sientes que el libro no cumple 
              con lo que promete, contáctanos y te devolveremos tu inversión. Sin preguntas incómodas.
            </p>
            <p className="guarantee-subtext">
              Queremos que te sientas seguro al tomar esta decisión.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-content">
            <h2 className="final-cta-title">
              Esto no es sobre disciplina.<br />
              Es sobre alineación.
            </h2>
            <p className="final-cta-text">
              No necesitas ser más fuerte, más disciplinado o más motivado. Necesitas 
              entender qué está pasando en tu interior y cómo trabajar con ello, no contra ello.
            </p>
            <p className="final-cta-text">
              La única diferencia entre donde estás ahora y donde quieres estar no es 
              la fuerza de voluntad. Es la comprensión.
            </p>
            <p className="final-cta-closing">
              Es hora de dejar de luchar contra ti mismo y empezar a trabajar a tu favor.
            </p>
            
            <div className="final-cta-action">
              <Button onClick={handlePurchase} className="cta-final-button" size="lg">
                <Download className="mr-2" size={24} />
                Descargar ahora — $9.99
              </Button>
              <p className="cta-assurance">
                Descarga inmediata • Acceso de por vida • Satisfacción garantizada
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-book">
              <h3>Cuando el Enemigo Eres Tú</h3>
              <p>Rompe el autosabotaje y recupera tu impulso</p>
            </div>
            <div className="footer-links">
              <a onClick={scrollToTop} className="footer-link">Volver arriba</a>
              <span className="footer-divider">•</span>
              <span className="footer-copyright">© 2025 Todos los derechos reservados</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
