import React, { useState } from 'react';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';

export default function ContactSection() {
    const [formState, setFormState] = useState({
        name: '', email: '', phone: '', service: 'software', message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formState.name || !formState.email) return;

        const { error } = await supabase
            .from('contact_requests')
            .insert({
                name: formState.name,
                email: formState.email,
                phone: formState.phone,
                service: formState.service,
                message: formState.message,
            });

        if (error) {
            console.error('Error al guardar solicitud:', error);
            alert('Ocurrió un error al enviar tu solicitud.');
            return;
        }

        setSubmitted(true);
    };

    const inputStyle: React.CSSProperties = {
        padding: '0.75rem',
        borderRadius: 'var(--radius-sm)',
        border: '1.5px solid var(--border-medium)',
        fontFamily: 'var(--font-sans)',
        fontSize: '16px',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box',
        transition: 'border-color 0.2s',
    };

    return (
        <section id="contacto" style={{ backgroundColor: 'var(--bg-secondary)', padding: 'clamp(3rem, 7vw, 5rem) 0' }}>
            <div className="container">

                {/* Section header */}
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <span className="section-tag">Ponte en Contacto</span>
                    <h2 style={{ marginBottom: '0.75rem' }}>¿Listo para iniciar tu prueba gratuita?</h2>
                    <p style={{ fontSize: '1rem', maxWidth: '540px', margin: '0 auto', lineHeight: 1.6 }}>
                        Cuéntanos sobre tu negocio. Te cotizaremos a la medida y activaremos tus 3 meses gratis sin compromisos de pago.
                    </p>
                </div>

                {/* Card */}
                <div style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                    overflow: 'visible',
                    maxWidth: '860px',
                    margin: '0 auto',
                }}>

                    {/* Two-column layout using .grid-2 */}
                    <div className="grid-2" style={{ gap: 0, alignItems: 'stretch' }}>

                        {/* Left: Benefits */}
                        <div style={{
                            backgroundColor: 'var(--color-green-lightest)',
                            padding: 'clamp(1.75rem, 5vw, 2.5rem)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem',
                            borderRadius: 'var(--radius-lg) 0 0 var(--radius-lg)',
                        }} className="contact-info-col">
                            <h3 style={{ color: 'var(--color-green-deep)', lineHeight: 1.3 }}>
                                Tu empresa merece software que funcione de verdad
                            </h3>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                                Si te conviertes en cliente de Inagerlis, activaremos tus 3 meses de prueba completos con capacitación incluida.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {[
                                    'Desarrollo 100% hecho a la medida',
                                    'Tres meses de prueba + Inducción sin costos',
                                    'Soporte en directo por asesores',
                                    'Pagas solo si te convence el resultado',
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.875rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-green-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div style={{ padding: 'clamp(1.75rem, 5vw, 2.5rem)' }}>
                            {!submitted ? (
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                                        <label htmlFor="name" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Nombre Completo</label>
                                        <input id="name" type="text" required value={formState.name}
                                            onChange={e => setFormState({ ...formState, name: e.target.value })}
                                            placeholder="Ej. Juan Pérez" style={inputStyle} className="form-input" />
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                                        <label htmlFor="email" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Correo Electrónico</label>
                                        <input id="email" type="email" required value={formState.email}
                                            onChange={e => setFormState({ ...formState, email: e.target.value })}
                                            placeholder="juan@empresa.com" style={inputStyle} className="form-input" />
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                                        <label htmlFor="phone" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Número de Teléfono</label>
                                        <input id="phone" type="tel" value={formState.phone}
                                            onChange={e => setFormState({ ...formState, phone: e.target.value })}
                                            placeholder="Ej. +52 55 1234 5678" style={inputStyle} className="form-input" />
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                                        <label htmlFor="service" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Servicio de Interés</label>
                                        <select id="service" value={formState.service}
                                            onChange={e => setFormState({ ...formState, service: e.target.value })}
                                            style={{ ...inputStyle, backgroundColor: '#ffffff' }}>
                                            <option value="software">Software a la Medida + 3 Meses Gratis</option>
                                            <option value="crm">Interés en Inagerlis CRM</option>
                                            <option value="asesoria">Asesoría / Consultoría Técnica</option>
                                        </select>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                                        <label htmlFor="message" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Cuéntanos sobre tu Proyecto</label>
                                        <textarea id="message" rows={4} value={formState.message}
                                            onChange={e => setFormState({ ...formState, message: e.target.value })}
                                            placeholder="¿Qué proceso te gustaría facilitar o automatizar?"
                                            style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }} />
                                    </div>

                                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.25rem' }}>
                                        Enviar Solicitud
                                    </button>
                                </form>
                            ) : (
                                <motion.div
                                    initial={{ scale: 0.85, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    style={{
                                        display: 'flex', flexDirection: 'column',
                                        alignItems: 'center', justifyContent: 'center',
                                        minHeight: '300px', textAlign: 'center', gap: '1rem'
                                    }}
                                >
                                    <div style={{
                                        width: '64px', height: '64px', borderRadius: '50%',
                                        backgroundColor: 'var(--color-green-lightest)',
                                        border: '2px solid var(--color-green-accent)',
                                        color: 'var(--color-green-dark)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '2rem',
                                    }}>✓</div>
                                    <h4 style={{ fontSize: '1.2rem', color: 'var(--color-green-dark)' }}>¡Mensaje Recibido!</h4>
                                    <p style={{ fontSize: '0.875rem' }}>
                                        Gracias <strong>{formState.name}</strong>, te contactaremos a <strong>{formState.email}</strong>{formState.phone ? <> o al <strong>{formState.phone}</strong></> : ''} para agendar tu asesoría.
                                    </p>
                                    <button
                                        onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', phone: '', service: 'software', message: '' }); }}
                                        className="btn btn-outline"
                                        style={{ marginTop: '0.5rem', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                                    >
                                        Enviar otro mensaje
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .form-input:focus { border-color: var(--color-green-accent) !important; }
                @media (max-width: 900px) {
                    .contact-info-col {
                        border-radius: var(--radius-lg) var(--radius-lg) 0 0 !important;
                    }
                }
            `}</style>
        </section>
    );
}
