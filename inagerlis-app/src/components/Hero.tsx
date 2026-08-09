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
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number] },
        },
    };

    return (
        <section
            id="inicio"
            style={{
                overflow: 'hidden',
                minHeight: '85vh',
                display: 'flex',
                alignItems: 'center',
                padding: '5rem 0',
                backgroundColor: 'var(--bg-primary)'
            }}
        >
            {/* Decorative Pastel Background Blobs */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '500px',
                height: '500px',
                backgroundColor: 'var(--color-green-lightest)',
                filter: 'blur(100px)',
                borderRadius: '50%',
                zIndex: 0,
                pointerEvents: 'none'
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-5%',
                width: '400px',
                height: '400px',
                backgroundColor: 'var(--color-green-lightest)',
                filter: 'blur(80px)',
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
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                    >
                        <motion.span
                            variants={itemVariants}
                            style={{
                                color: 'var(--color-green-dark)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                marginBottom: '1.25rem'
                            }}
                        >
                            <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-green-accent)', borderRadius: '50%', display: 'inline-block' }} />
                            Desarrollo a la Medida & CRM
                        </motion.span>

                        <motion.h1
                            variants={itemVariants}
                            style={{ textAlign: 'left', marginBottom: '1.5rem', lineHeight: '1.15' }}
                        >
                            Creamos el software de tu negocio <br />
                            <span style={{
                                color: 'var(--color-green-dark)',
                                backgroundImage: 'linear-gradient(120deg, var(--color-green-light), var(--color-green-pastel) 100%)',
                                backgroundRepeat: 'no-repeat',
                                backgroundSize: '100% 0.3em',
                                backgroundPosition: '0 88%'
                            }}>
                                y te regalamos 1 mes
                            </span> de prueba
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            style={{
                                textAlign: 'left',
                                fontSize: '1.15rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '2.5rem',
                                maxWidth: '540px'
                            }}
                        >
                            En <strong>Inagerlis</strong> impulsamos tu empresa con soluciones digitales hechas a tu medida.
                            Desarrollamos tu sistema ideal y te brindamos <strong>un mes completo de prueba gratuita con capacitación y asesoría 100% incluida</strong>. Comienzas a pagar solo si te convence el resultado.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            style={{
                                display: 'flex',
                                gap: '1rem',
                                flexWrap: 'wrap',
                                width: '100%'
                            }}
                        >
                            <button onClick={onContactClick} className="btn btn-primary">
                                Comenzar Prueba Gratis
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </button>
                            <a href="#crm" className="btn btn-secondary">
                                Ver Nuestro CRM
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Hero Right Graphic */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
                        style={{
                            position: 'relative',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <div style={{
                            width: '100%',
                            maxWidth: '480px',
                            backgroundColor: 'var(--bg-primary)',
                            borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--border-medium)',
                            boxShadow: 'var(--shadow-lg)',
                            padding: '2rem',
                            backgroundImage: 'radial-gradient(var(--border-light) 1px, transparent 1px)',
                            backgroundSize: '16px 16px',
                        }}>
                            {/* Feature Cards Floating mockup inside the Hero */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {/* Custom software badge card */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    style={{
                                        backgroundColor: 'var(--bg-secondary)',
                                        border: '1px solid var(--color-green-pastel)',
                                        borderRadius: 'var(--radius-md)',
                                        padding: '1.25rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}
                                >
                                    <div style={{
                                        minWidth: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--color-green-light)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-green-dark)',
                                    }}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect width="18" height="14" x="3" y="4" rx="2" />
                                            <path d="M12 18v4M8 22h8M10 8l-2 2 2-2M14 8l2 2-2-2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.05rem', margin: 0, color: 'var(--color-green-dark)' }}>Software a la Medida</h4>
                                        <p style={{ fontSize: '0.85rem', margin: 0 }}>Desarrollo adaptado al 100% de tus procesos.</p>
                                    </div>
                                </motion.div>

                                {/* CRM badge card */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    style={{
                                        backgroundColor: 'var(--bg-secondary)',
                                        border: '1px solid var(--border-light)',
                                        borderRadius: 'var(--radius-md)',
                                        padding: '1.25rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}
                                >
                                    <div style={{
                                        minWidth: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        backgroundColor: '#e3f2fd',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#1565c0',
                                    }}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.05rem', margin: 0, color: '#1565c0' }}>Inagerlis CRM</h4>
                                        <p style={{ fontSize: '0.85rem', margin: 0 }}>Gestiona cotizaciones, clientes y ventas sin esfuerzo.</p>
                                    </div>
                                </motion.div>

                                {/* Free advisory badge card */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    style={{
                                        backgroundColor: 'var(--bg-secondary)',
                                        border: '1px solid var(--color-green-pastel)',
                                        borderRadius: 'var(--radius-md)',
                                        padding: '1.25rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}
                                >
                                    <div style={{
                                        minWidth: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--color-green-lightest)',
                                        border: '1px dashed var(--color-green-accent)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-green-dark)',
                                    }}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.05rem', margin: 0, color: 'var(--color-green-dark)' }}>Fórmula 1-Mes Gratis</h4>
                                        <p style={{ fontSize: '0.85rem', margin: 0 }}>Garantía total de valor. Soporte e inducción gratis.</p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
