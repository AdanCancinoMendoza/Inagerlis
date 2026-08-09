import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function ContactSection() {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        service: 'software',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formState.name || !formState.email) return;
        setSubmitted(true);
    };

    return (
        <section id="contacto" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div
                    style={{
                        border: '1px solid var(--border-medium)',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-lg)',
                        overflow: 'hidden',
                        display: 'grid',
                        gridTemplateColumns: '1.2fr 1fr',
                        backgroundColor: '#ffffff'
                    }}
                    className="contact-card"
                >
                    {/* Left: Contact Info / Branding */}
                    <div style={{
                        backgroundColor: 'var(--color-green-lightest)',
                        padding: '3rem 2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        borderRight: '1px solid var(--border-light)'
                    }} className="contact-info">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <span style={{
                                alignSelf: 'flex-start',
                                backgroundColor: 'var(--color-green-light)',
                                color: 'var(--color-green-dark)',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                padding: '4px 10px',
                                borderRadius: '4px',
                                textTransform: 'uppercase'
                            }}>
                                Ponte en Contacto
                            </span>

                            <h3 style={{ fontSize: '1.75rem', color: 'var(--color-green-deep)' }}>
                                ¿Listo para iniciar tu prueba gratuita?
                            </h3>

                            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                                Cuéntanos sobre tu idea o negocio. Te cotizaremos a la medida y activaremos tu mes gratis sin compromisos de pago.
                            </p>
                        </div>

                        {/* Bullet list of promises */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '2rem' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', alignItems: 'center' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-green-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                <span>Desarrollo 100% hecho a la medida</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', alignItems: 'center' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-green-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                <span>Un mes de prueba + Inducción sin costos</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', alignItems: 'center' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-green-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                <span>Soporte en directo por asesores</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Interactive Form */}
                    <div style={{ padding: '3rem 2.5rem' }} className="contact-form">
                        {!submitted ? (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {/* Name */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                    <label htmlFor="name" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Nombre Completo</label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={formState.name}
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                        placeholder="Ej. Juan Pérez"
                                        style={{
                                            padding: '0.75rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1.5px solid var(--border-medium)',
                                            fontFamily: 'var(--font-sans)',
                                            outline: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'border-color 0.2s'
                                        }}
                                        className="form-input"
                                    />
                                </div>

                                {/* Email */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                    <label htmlFor="email" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Correo Electrónico</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formState.email}
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                        placeholder="juan@empresa.com"
                                        style={{
                                            padding: '0.75rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1.5px solid var(--border-medium)',
                                            fontFamily: 'var(--font-sans)',
                                            outline: 'none',
                                            fontSize: '0.9rem',
                                            transition: 'border-color 0.2s'
                                        }}
                                        className="form-input"
                                    />
                                </div>

                                {/* Service of Interest */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                    <label htmlFor="service" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Servicio de Interés</label>
                                    <select
                                        id="service"
                                        value={formState.service}
                                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                                        style={{
                                            padding: '0.75rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1.5px solid var(--border-medium)',
                                            fontFamily: 'var(--font-sans)',
                                            outline: 'none',
                                            fontSize: '0.9rem',
                                            backgroundColor: '#ffffff'
                                        }}
                                    >
                                        <option value="software">Software a la Medida + 1 Mes Gratis</option>
                                        <option value="crm">Interés en Inagerlis CRM</option>
                                        <option value="asesoria">Asesoría / Consultoría Técnica</option>
                                    </select>
                                </div>

                                {/* Message */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                                    <label htmlFor="message" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Cuéntanos sobre tu Proyecto</label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        value={formState.message}
                                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                        placeholder="¿Qué tipo de proceso te gustaría facilitar o automatizar?"
                                        style={{
                                            padding: '0.75rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1.5px solid var(--border-medium)',
                                            fontFamily: 'var(--font-sans)',
                                            outline: 'none',
                                            fontSize: '0.9rem',
                                            resize: 'none'
                                        }}
                                    />
                                </div>

                                {/* Submit */}
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                                    Enviar Solicitud
                                </button>
                            </form>
                        ) : (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    height: '100%',
                                    textAlign: 'center',
                                    gap: '1rem'
                                }}
                            >
                                <div style={{
                                    width: '64px',
                                    height: '64px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--color-green-lightest)',
                                    border: '2px solid var(--color-green-accent)',
                                    color: 'var(--color-green-dark)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2.25rem'
                                }}>
                                    ✓
                                </div>
                                <h4 style={{ fontSize: '1.25rem', color: 'var(--color-green-dark)' }}>¡Mensaje Recibido!</h4>
                                <p style={{ fontSize: '0.85rem' }}>
                                    Gracias <strong>{formState.name}</strong>, nos pondremos en contacto contigo a <strong>{formState.email}</strong> para agendar tu asesoría gratuita.
                                </p>
                                <button
                                    onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', service: 'software', message: '' }); }}
                                    className="btn btn-outline"
                                    style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                                >
                                    Enviar otro mensaje
                                </button>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
            <style>{`
        .form-input:focus {
          border-color: var(--color-green-accent) !important;
        }
        @media (max-width: 768px) {
          .contact-card {
            grid-template-columns: 1fr !important;
          }
          .contact-info {
            padding: 2rem 1.5rem !important;
          }
          .contact-form {
            padding: 2rem 1.5rem !important;
          }
        }
      `}</style>
        </section>
    );
}
