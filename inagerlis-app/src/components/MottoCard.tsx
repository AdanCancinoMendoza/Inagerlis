import { useState } from 'react';
import { motion } from 'motion/react';

interface MottoCardProps {
    mascotImageSrc?: string;
    guaranteeSealSrc?: string;
}

export default function MottoCard({
    mascotImageSrc = '/images/mascota.png',
    guaranteeSealSrc
}: MottoCardProps) {
    const [mascotError, setMascotError] = useState(false);
    const [sealError, setSealError] = useState(false);

    const steps = [
        {
            number: '01',
            title: 'Entendemos Tu Idea',
            description: 'Analizamos tus operaciones, tus necesidades específicas y los retos clave de tu modelo de negocio.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
            )
        },
        {
            number: '02',
            title: 'Construcción a Medida',
            description: 'Diseñamos y programamos la arquitectura exacta que tu empresa necesita para crecer.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="m9 8 3 3-3 3" />
                    <path d="M12 17h3" />
                </svg>
            )
        },
        {
            number: '03',
            title: 'Inducción e Instalación',
            description: 'Desplegamos el sistema y capacitamos a tu equipo de trabajo sin ningún costo inicial.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            )
        },
        {
            number: '04',
            title: '3 Meses Gratis Completos',
            description: 'Pruebas el software en producción. Si no cumple tus expectativas, no pagas absolutamente nada.',
            icon: (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            )
        }
    ];

    return (
        <section
            id="metodo"
            style={{
                backgroundColor: 'var(--bg-primary)',
                position: 'relative',
                padding: 'clamp(2.5rem, 6vw, 5rem) 0'
            }}
        >
            <div className="container">

                {/* ===== HEADER: text + mascot side by side on desktop, text only on mobile ===== */}
                <div className="grid-2" style={{ marginBottom: 'clamp(2rem, 5vw, 3.5rem)' }}>

                    {/* Left: Text content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                    >
                        <span className="section-tag">Nuestras Reglas de Oro</span>

                        <h2 style={{ marginBottom: '1rem', lineHeight: 1.15 }}>
                            La Fórmula{' '}
                            <span style={{
                                color: 'var(--color-green-dark)',
                                backgroundImage: 'linear-gradient(120deg, var(--color-green-light), var(--color-green-pastel) 100%)',
                                backgroundRepeat: 'no-repeat',
                                backgroundSize: '100% 0.3em',
                                backgroundPosition: '0 88%'
                            }}>
                                Inagerlis
                            </span>
                        </h2>

                        <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'var(--text-secondary)', maxWidth: '540px' }}>
                            Creemos en la transparencia total. Desarrollamos tu proyecto a la medida
                            y te entregamos <strong>3 meses gratis</strong> para que tu empresa valide
                            el impacto real antes de pagar.
                        </p>
                    </motion.div>

                    {/* Right: Mascot — hidden on mobile */}
                    <motion.div
                        className="desktop-only"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            position: 'relative',
                        }}
                    >
                        <div style={{
                            position: 'relative',
                            width: '280px',
                            height: '280px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <div style={{
                                position: 'absolute', inset: 0, borderRadius: '50%',
                                background: 'radial-gradient(circle, var(--color-green-lightest) 0%, rgba(255,255,255,0) 70%)',
                            }} />
                            <div style={{
                                position: 'relative', width: '90%', height: '90%',
                                borderRadius: '50%', backgroundColor: '#ffffff',
                                border: '2px solid var(--color-green-pastel)',
                                boxShadow: '0 20px 40px rgba(46,102,51,0.12)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                overflow: 'hidden',
                            }}>
                                {!mascotError && mascotImageSrc ? (
                                    <img
                                        src={mascotImageSrc}
                                        alt="Mascota 3D Inagerlis"
                                        onError={() => setMascotError(true)}
                                        style={{ width: '85%', height: '85%', objectFit: 'contain', display: 'block' }}
                                    />
                                ) : (
                                    <div style={{
                                        display: 'flex', flexDirection: 'column',
                                        alignItems: 'center', textAlign: 'center',
                                        padding: '1rem', color: 'var(--color-green-dark)'
                                    }}>
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '0.5rem', opacity: 0.5 }}>
                                            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                                            <circle cx="9" cy="9" r="2" />
                                            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                                        </svg>
                                        <span style={{ fontSize: '0.7rem', fontWeight: 700, opacity: 0.6 }}>Mascota 3D</span>
                                    </div>
                                )}
                            </div>
                            <motion.div
                                animate={{ y: [-4, 4, -4] }}
                                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                                style={{
                                    position: 'absolute', top: '5px', right: '-10px',
                                    backgroundColor: '#ffffff', padding: '4px 10px',
                                    borderRadius: '20px', border: '1px solid var(--border-medium)',
                                    boxShadow: 'var(--shadow-sm)', fontSize: '0.7rem',
                                    fontWeight: 700, color: 'var(--color-green-dark)',
                                    display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap'
                                }}
                            >
                                <span style={{ color: '#eab308' }}>★</span> Garantizado
                            </motion.div>
                            <motion.div
                                animate={{ y: [4, -4, 4] }}
                                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                                style={{
                                    position: 'absolute', bottom: '5px', left: '-10px',
                                    backgroundColor: 'var(--color-green-dark)', color: '#ffffff',
                                    padding: '4px 10px', borderRadius: '20px',
                                    boxShadow: 'var(--shadow-sm)', fontSize: '0.7rem',
                                    fontWeight: 700, display: 'flex', alignItems: 'center',
                                    gap: '4px', whiteSpace: 'nowrap'
                                }}
                            >
                                3 Meses Gratis
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* ===== 4 STEPS GRID ===== */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1.25rem',
                    marginBottom: '2.5rem'
                }}>
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.08 }}
                            style={{
                                backgroundColor: '#ffffff',
                                borderRadius: 'var(--radius-lg)',
                                border: '1.5px solid var(--border-medium)',
                                padding: '1.3rem 1.1rem',
                                boxShadow: 'var(--shadow-sm)',
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '0.9rem'
                            }}>
                                <span style={{
                                    fontSize: '1.25rem', fontWeight: 800,
                                    color: 'var(--color-green-dark)', opacity: 0.8
                                }}>
                                    {step.number}
                                </span>
                                <div style={{
                                    width: '38px', height: '38px', borderRadius: '50%',
                                    backgroundColor: '#e0f2fe', color: '#0284c7',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    border: '1px solid #bae6fd'
                                }}>
                                    {step.icon}
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
                                {step.title}
                            </h3>
                            <div style={{ width: '28px', height: '3px', backgroundColor: 'var(--color-green-accent)', borderRadius: '2px', marginBottom: '0.7rem' }} />
                            <p style={{ fontSize: '0.85rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* ===== PROMISE BANNER ===== */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        backgroundColor: 'var(--color-green-lightest)',
                        border: '1.5px solid var(--color-green-pastel)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'clamp(1.25rem, 4vw, 2rem)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1.25rem',
                        flexWrap: 'wrap',
                        boxShadow: 'var(--shadow-sm)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: '1 1 240px', minWidth: 0 }}>
                        <div style={{
                            width: '46px', height: '46px', borderRadius: '50%',
                            backgroundColor: '#ffffff', border: '2px solid var(--color-green-accent)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'var(--color-green-dark)', flexShrink: 0
                        }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path d="m9 12 2 2 4-4" />
                            </svg>
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-green-dark)', marginBottom: '0.3rem' }}>
                                Promesa Cero Riesgos
                            </h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                                Tendrás soporte directo de nuestros desarrolladores durante los 30 días. Si el software no supera tus expectativas, no habrá cobro alguno.
                            </p>
                        </div>
                    </div>

                    {/* Seal */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, margin: '0 auto' }}>
                        {!sealError && guaranteeSealSrc ? (
                            <img src={guaranteeSealSrc} alt="Sello de Garantía" onError={() => setSealError(true)}
                                style={{ width: '84px', height: '84px', objectFit: 'contain' }} />
                        ) : (
                            <div style={{
                                width: '84px', height: '84px', borderRadius: '50%',
                                backgroundColor: 'var(--color-green-dark)',
                                border: '3px dashed var(--color-green-accent)',
                                display: 'flex', flexDirection: 'column',
                                alignItems: 'center', justifyContent: 'center',
                                color: '#ffffff', textAlign: 'center', padding: '6px',
                                transform: 'rotate(-5deg)'
                            }}>
                                <span style={{ fontSize: '0.45rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-green-pastel)' }}>GARANTÍA</span>
                                <span style={{ fontSize: '0.95rem', fontWeight: 800, lineHeight: 1, margin: '2px 0' }}>0 RIESGOS</span>
                                <span style={{ fontSize: '0.45rem', opacity: 0.9 }}>3 MESES GRATIS</span>
                            </div>
                        )}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
