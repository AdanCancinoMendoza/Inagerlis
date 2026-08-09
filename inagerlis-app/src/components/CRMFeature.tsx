import { motion } from 'motion/react';
import CRMShowcaseMock from './CRMShowcaseMock';

export default function CRMFeature() {
    const features = [
        {
            title: 'Embudos de Venta Claros',
            desc: 'Visualiza en qué etapa está cada prospecto para cerrar tratos más rápido.',
            badge: 'Eficiencia'
        },
        {
            title: 'Seguimiento Automatizado',
            desc: 'Genera alarmas y tareas para no perder contacto con ningún cliente potencial.',
            badge: 'Productividad'
        },
        {
            title: 'Métricas en Tiempo Real',
            desc: 'Conoce tus ventas estimadas y el rendimiento de tus asesores al instante.',
            badge: 'Analítica'
        }
    ];

    return (
        <section id="crm" style={{ backgroundColor: 'var(--bg-primary)', position: 'relative', padding: 'clamp(3rem, 7vw, 5rem) 0' }}>
            <div className="container">
                <div className="grid-2">
                    {/* CRM Info Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minWidth: 0, maxWidth: '100%' }}
                    >
                        <span className="section-tag" style={{ border: '1px solid #bae6fd', backgroundColor: '#e0f2fe', color: '#0369a1' }}>
                            En Desarrollo Activo
                        </span>
                        <h2 style={{ fontSize: 'clamp(1.4rem, 4.5vw, 2.25rem)', marginBottom: '1.25rem', textAlign: 'left', wordBreak: 'break-word', width: '100%' }}>
                            Nuestro Propio CRM <br className="desktop-only" />
                            <span style={{ color: 'var(--color-green-dark)' }}>Hecho para Crecer</span>
                        </h2>
                        <p style={{ textAlign: 'left', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
                            Estamos construyendo un CRM intuitivo pensado para eliminar el desorden en la gestión comercial.
                            Si te conviertes en cliente de Inagerlis, podrás probarlo gratis con asesoramiento personalizado y adaptaciones sin costo a tus operaciones diarias.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%' }}>
                            {features.map((feat, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        gap: '1rem',
                                        alignItems: 'flex-start',
                                        borderLeft: '3px solid var(--color-green-accent)',
                                        paddingLeft: '1rem',
                                        minWidth: 0
                                    }}
                                >
                                    <div>
                                        <h3 style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {feat.title}
                                            <span style={{
                                                fontSize: '0.65rem',
                                                fontWeight: 700,
                                                backgroundColor: 'var(--color-green-lightest)',
                                                border: '1px solid var(--color-green-pastel)',
                                                color: 'var(--color-green-dark)',
                                                padding: '1px 6px',
                                                borderRadius: '4px',
                                                textTransform: 'uppercase'
                                            }}>
                                                {feat.badge}
                                            </span>
                                        </h3>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: 1.5 }}>
                                            {feat.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Interactive Mock Dashboard Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.7 }}
                        style={{ width: '100%', minWidth: 0, maxWidth: '100%' }}
                    >
                        <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                                Haz clic en las pestañas de abajo para simular el CRM:
                            </span>
                        </div>
                        <CRMShowcaseMock />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
