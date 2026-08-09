import { motion, type Variants } from 'motion/react';

export default function MottoCard() {
    const steps = [
        {
            number: '01',
            title: 'Desarrollo a la Medida',
            description: 'Analizamos tus necesidades y construimos una solución de software exclusiva para tu negocio. Cero plantillas genéricas.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                    <circle cx="12" cy="12" r="3" />
                </svg>
            ),
            color: 'var(--color-green-lightest)'
        },
        {
            number: '02',
            title: 'Prueba Gratis de 3 Meses',
            description: 'Implementamos el sistema en tu negocio para que lo uses activamente durante 3 meses sin pagar absolutamente nada.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
            ),
            color: 'var(--color-green-light)'
        },
        {
            number: '03',
            title: 'Asesoría y Soporte Gratis',
            description: 'Te acompañamos paso a paso con capacitación para ti y tu equipo, resolviendo cada duda en el proceso.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
            color: 'var(--color-green-pastel)'
        },
        {
            number: '04',
            title: 'Suscripción o Pago',
            description: '¿Te convenció el resultado y los beneficios? A partir del segundo mes activas la licencia/pago por el servicio.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="14" x="2" y="5" rx="2" />
                    <line x1="2" x2="22" y1="10" y2="10" />
                </svg>
            ),
            color: 'var(--color-green-accent)'
        }
    ];

    const cardsContainerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants: Variants = {
        hidden: { y: 40, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: 'easeOut' }
        }
    };

    return (
        <section
            id="metodo"
            style={{
                backgroundColor: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border-light)',
                borderBottom: '1px solid var(--border-light)'
            }}
        >
            <div className="container">
                {/* Section Header */}
                <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '700px', marginInline: 'auto' }}>
                    <span className="section-tag">Nuestras Reglas de Oro</span>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>
                        La Fórmula Inagerlis
                    </h2>
                    <p>
                        Creemos tanto en la calidad de nuestro trabajo que eliminamos todo el riesgo para ti.
                        Te entregamos software de alto valor bajo un modelo transparente y sin condiciones ocultas.
                    </p>
                </div>

                {/* Steps Grid */}
                <motion.div
                    variants={cardsContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    className="grid-4"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '1.5rem'
                    }}
                >
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            variants={cardVariants}
                            whileHover={{ y: -8, boxShadow: 'var(--shadow-lg)' }}
                            style={{
                                backgroundColor: 'var(--bg-primary)',
                                border: '1px solid var(--border-light)',
                                borderRadius: 'var(--radius-md)',
                                padding: '2.5rem 1.75rem',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.25rem',
                                transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                                height: '100%'
                            }}
                        >
                            {/* Card Step Badge */}
                            <div style={{
                                position: 'absolute',
                                top: '1.5rem',
                                right: '1.5rem',
                                fontSize: '2.5rem',
                                fontWeight: 800,
                                color: 'var(--color-green-light)',
                                opacity: 0.6,
                                fontFamily: 'var(--font-heading)',
                                userSelect: 'none'
                            }}>
                                {step.number}
                            </div>

                            {/* Icon Circle */}
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '16px',
                                backgroundColor: step.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.75rem',
                                boxShadow: 'var(--shadow-sm)',
                                color: 'var(--color-green-deep)'
                            }}>
                                {step.icon}
                            </div>

                            {/* Title & Description */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                    {step.title}
                                </h3>
                                <p style={{ fontSize: '0.925rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Motto Slogan Callout */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    style={{
                        marginTop: '4rem',
                        backgroundColor: 'var(--color-green-lightest)',
                        border: '1.5px dashed var(--color-green-pastel)',
                        borderRadius: 'var(--radius-lg)',
                        padding: '2rem',
                        textAlign: 'center',
                        maxWidth: '850px',
                        marginInline: 'auto'
                    }}
                >
                    <h3 style={{ color: 'var(--color-green-dark)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
                        Nuestra Promesa Cero Riesgos
                    </h3>
                    <p style={{ fontWeight: 500, fontSize: '1.05rem', color: 'var(--color-green-deep)' }}>
                        "Lo creamos, lo instalamos, te asesoramos gratis por 3 meses, y decides pagar solo si el software realmente soluciona tus necesidades."
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
