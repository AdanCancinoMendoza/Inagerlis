import { motion, type Variants } from 'motion/react';

interface HeroProps {
    onContactClick: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number] },
        },
    };

    return (
        <section
            id="inicio"
            className="hero-section"
        >
            {/* Decorative Pastel Background Blobs */}
            <div style={{
                position: 'absolute',
                top: '-5%',
                right: '0',
                width: 'clamp(240px, 40vw, 450px)',
                height: 'clamp(240px, 40vw, 450px)',
                backgroundColor: 'var(--color-green-lightest)',
                filter: 'blur(90px)',
                borderRadius: '50%',
                zIndex: 0,
                pointerEvents: 'none'
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-5%',
                left: '0',
                width: 'clamp(200px, 30vw, 350px)',
                height: 'clamp(200px, 30vw, 350px)',
                backgroundColor: 'var(--color-green-lightest)',
                filter: 'blur(70px)',
                borderRadius: '50%',
                zIndex: 0,
                pointerEvents: 'none',
                opacity: 0.8
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="grid-2">
                    {/* Hero Left Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0, maxWidth: '100%' }}
                    >
                        <motion.span
                            variants={itemVariants}
                            style={{
                                color: 'var(--color-green-dark)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontWeight: 700,
                                fontSize: 'clamp(0.75rem, 2.5vw, 0.85rem)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                marginBottom: '1.25rem',
                                flexWrap: 'wrap'
                            }}
                        >
                            <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-green-accent)', borderRadius: '50%', display: 'inline-block', flexShrink: 0 }} />
                            Desarrollo a la Medida & CRM
                        </motion.span>

                        <motion.h1
                            variants={itemVariants}
                            style={{ textAlign: 'left', marginBottom: '1.5rem', lineHeight: '1.15', wordBreak: 'break-word', width: '100%' }}
                        >
                            Creamos el software de tu negocio <br className="desktop-only" />{' '}
                            <span style={{
                                color: 'var(--color-green-dark)',
                                backgroundImage: 'linear-gradient(120deg, var(--color-green-light), var(--color-green-pastel) 100%)',
                                backgroundRepeat: 'no-repeat',
                                backgroundSize: '100% 0.3em',
                                backgroundPosition: '0 88%'
                            }}>
                                y te regalamos 3 meses
                            </span> de prueba
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            style={{
                                textAlign: 'left',
                                fontSize: '1.05rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '2.25rem',
                                maxWidth: '540px',
                                lineHeight: 1.6
                            }}
                        >
                            En <strong>Inagerlis</strong> impulsamos tu empresa con soluciones digitales hechas a tu medida.
                            Desarrollamos tu sistema ideal y te brindamos <strong>tres meses completos de prueba gratuita con capacitación y asesoría 100% incluida</strong>. Comienzas a pagar solo si te convence el resultado.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="hero-buttons"
                            style={{
                                display: 'flex',
                                gap: '1rem',
                                flexWrap: 'wrap',
                                width: '100%'
                            }}
                        >
                            <button onClick={onContactClick} className="btn btn-primary hero-btn">
                                Comenzar Prueba Gratis
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </button>
                            <a href="#crm" className="btn btn-secondary hero-btn">
                                Ver Nuestro CRM
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Hero Right Graphic */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                        style={{
                            position: 'relative',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            width: '100%',
                            minWidth: 0
                        }}
                    >
                        <div
                            className="hero-card-box"
                            style={{
                                width: '100%',
                                maxWidth: '480px',
                                backgroundColor: 'var(--bg-primary)',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid var(--border-medium)',
                                boxShadow: 'var(--shadow-lg)',
                                padding: 'clamp(1rem, 3.5vw, 1.75rem)',
                                backgroundImage: 'radial-gradient(var(--border-light) 1px, transparent 1px)',
                                backgroundSize: '16px 16px',
                                minWidth: 0
                            }}
                        >
                            {/* Feature Cards Floating mockup inside the Hero */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                {/* Custom software badge card */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    style={{
                                        backgroundColor: 'var(--bg-secondary)',
                                        border: '1px solid var(--color-green-pastel)',
                                        borderRadius: 'var(--radius-md)',
                                        padding: '0.85rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.85rem',
                                        boxShadow: 'var(--shadow-sm)',
                                        minWidth: 0
                                    }}
                                >
                                    <div style={{
                                        minWidth: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--color-green-light)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-green-dark)',
                                        flexShrink: 0
                                    }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect width="18" height="14" x="3" y="4" rx="2" />
                                            <path d="M12 18v4M8 22h8M10 8l-2 2 2-2M14 8l2 2-2-2" />
                                        </svg>
                                    </div>
                                    <div style={{ minWidth: 0 }}>
                                        <h4 style={{ fontSize: '0.95rem', margin: 0, color: 'var(--color-green-dark)', wordBreak: 'break-word' }}>Software a la Medida</h4>
                                        <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.4 }}>Desarrollo adaptado al 100% de tus procesos.</p>
                                    </div>
                                </motion.div>

                                {/* CRM badge card */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    style={{
                                        backgroundColor: 'var(--bg-secondary)',
                                        border: '1px solid var(--border-light)',
                                        borderRadius: 'var(--radius-md)',
                                        padding: '0.85rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.85rem',
                                        boxShadow: 'var(--shadow-sm)',
                                        minWidth: 0
                                    }}
                                >
                                    <div style={{
                                        minWidth: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        backgroundColor: '#e3f2fd',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#1565c0',
                                        flexShrink: 0
                                    }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
                                        </svg>
                                    </div>
                                    <div style={{ minWidth: 0 }}>
                                        <h4 style={{ fontSize: '0.95rem', margin: 0, color: '#1565c0', wordBreak: 'break-word' }}>Inagerlis CRM</h4>
                                        <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.4 }}>Gestiona cotizaciones, clientes y ventas sin esfuerzo.</p>
                                    </div>
                                </motion.div>

                                {/* Free advisory badge card */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    style={{
                                        backgroundColor: 'var(--bg-secondary)',
                                        border: '1px solid var(--color-green-pastel)',
                                        borderRadius: 'var(--radius-md)',
                                        padding: '0.85rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.85rem',
                                        boxShadow: 'var(--shadow-sm)',
                                        minWidth: 0
                                    }}
                                >
                                    <div style={{
                                        minWidth: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--color-green-lightest)',
                                        border: '1px dashed var(--color-green-accent)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-green-dark)',
                                        flexShrink: 0
                                    }}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        </svg>
                                    </div>
                                    <div style={{ minWidth: 0 }}>
                                        <h4 style={{ fontSize: '0.95rem', margin: 0, color: 'var(--color-green-dark)', wordBreak: 'break-word' }}>Fórmula 3-Meses Gratis</h4>
                                        <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.4 }}>Garantía total de valor. Soporte e inducción gratis.</p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <style>{`
                .hero-section {
                    min-height: calc(100vh - 70px);
                    display: flex;
                    align-items: center;
                    padding: clamp(3.5rem, 6vw, 5rem) 0;
                    background-color: var(--bg-primary);
                    position: relative;
                }
                @media (max-width: 900px) {
                    .hero-section {
                        min-height: auto !important;
                        display: block !important;
                        padding-top: clamp(4rem, 9vw, 5.5rem) !important;
                        padding-bottom: clamp(2.5rem, 6vw, 4rem) !important;
                    }
                }
                @media (max-width: 580px) {
                    .hero-buttons {
                        flex-direction: column !important;
                    }
                    .hero-btn {
                        width: 100% !important;
                    }
                }
            `}</style>
        </section>
    );
}
