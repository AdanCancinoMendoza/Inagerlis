import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function CRMShowcaseMock() {
    const [activeTab, setActiveTab] = useState<'leads' | 'deals' | 'tasks'>('leads');

    const leadsData = [
        { name: 'Sofía Martínez', company: 'Inmobiliaria Norte', status: 'Nuevo', value: '$3,200' },
        { name: 'Carlos Delgado', company: 'Logística Express', status: 'En Proceso', value: '$7,500' },
        { name: 'Clínica Dental Sana', company: 'Salud Integral', status: 'Calificado', value: '$1,800' },
    ];

    const dealsData = [
        { title: 'Migración Cloud', client: 'Banco Progreso', stage: 'Negociación', value: '$15,000' },
        { title: 'Licencias CRM Anuales', client: 'Comercializadora Sur', stage: 'Propuesta', value: '$4,200' },
        { title: 'Soporte Dedicado', client: 'Colegio Anglo', stage: 'Ganado', value: '$2,400' },
    ];

    const tasksData = [
        { task: 'Llamar a Carlos Delgado', priority: 'Alta', due: 'Hoy, 4:00 PM' },
        { task: 'Enviar cotización corregida – CRM', priority: 'Media', due: 'Mañana' },
        { task: 'Sesión onboarding – Demo gratis', priority: 'Alta', due: '12 Ago' },
    ];

    const statusColor = (s: string) => {
        if (['Nuevo', 'Ganado'].includes(s)) return { bg: 'var(--color-green-lightest)', color: 'var(--color-green-dark)', border: '1px solid var(--color-green-pastel)' };
        if (['En Proceso', 'Propuesta'].includes(s)) return { bg: '#fef3c7', color: '#b45309', border: '1px solid #fde68a' };
        if (['Calificado', 'Negociación'].includes(s)) return { bg: '#e0f2fe', color: '#0369a1', border: '1px solid #bae6fd' };
        return { bg: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb' };
    };

    const Badge = ({ label, s }: { label: string; s: string }) => {
        const c = statusColor(s);
        return (
            <span style={{
                fontSize: '0.7rem', fontWeight: 700, padding: '2px 9px',
                borderRadius: '999px', backgroundColor: c.bg, color: c.color,
                border: c.border, whiteSpace: 'nowrap',
            }}>{label}</span>
        );
    };

    const tabs: { key: 'leads' | 'deals' | 'tasks'; label: string }[] = [
        { key: 'leads', label: 'Leads' },
        { key: 'deals', label: 'Tratos' },
        { key: 'tasks', label: 'Tareas' },
    ];

    return (
        <div style={{
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden',
            fontFamily: 'var(--font-sans)',
        }}>
            {/* Header bar */}
            <div style={{
                backgroundColor: 'var(--bg-secondary)',
                borderBottom: '1px solid var(--border-light)',
                padding: '0.6rem 1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#ff5f56', display: 'inline-block' }} />
                    <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#ffbd2e', display: 'inline-block' }} />
                    <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#27c93f', display: 'inline-block' }} />
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', backgroundColor: 'var(--bg-primary)', padding: '1px 8px', borderRadius: '4px', border: '1px solid var(--border-light)', marginLeft: 4 }}>
                        crm.inagerlis.com
                    </span>
                </div>
                <span style={{ fontSize: '0.7rem', color: 'var(--color-green-dark)', fontWeight: 700, backgroundColor: 'var(--color-green-lightest)', padding: '1px 8px', borderRadius: '999px', whiteSpace: 'nowrap' }}>
                    En Desarrollo
                </span>
            </div>

            {/* Tab bar (always visible, replaces sidebar on mobile) */}
            <div style={{
                display: 'flex',
                borderBottom: '1px solid var(--border-light)',
                backgroundColor: 'var(--bg-secondary)',
            }}>
                {tabs.map(t => (
                    <button
                        key={t.key}
                        onClick={() => setActiveTab(t.key)}
                        style={{
                            flex: 1,
                            padding: '0.6rem 0.5rem',
                            border: 'none',
                            borderBottom: activeTab === t.key ? '2px solid var(--color-green-accent)' : '2px solid transparent',
                            backgroundColor: 'transparent',
                            color: activeTab === t.key ? 'var(--color-green-dark)' : 'var(--text-secondary)',
                            fontWeight: activeTab === t.key ? 700 : 500,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Quick Metrics */}
            <div style={{ display: 'flex', gap: '0.6rem', padding: '0.75rem 1rem', overflowX: 'auto' }}>
                {[
                    { label: 'Leads', value: '24 Activos' },
                    { label: 'Pipeline', value: '$24,600' },
                    { label: 'Demos', value: '4 Pendientes' },
                ].map((m, i) => (
                    <div key={i} style={{ flex: '0 0 auto', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.4rem 0.75rem', minWidth: '100px' }}>
                        <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>{m.label}</div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-green-dark)' }}>{m.value}</div>
                    </div>
                ))}
            </div>

            {/* Content: cards layout works on all sizes */}
            <div style={{ padding: '0 1rem 1rem' }}>
                <AnimatePresence mode="wait">
                    {activeTab === 'leads' && (
                        <motion.div key="leads" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                            {leadsData.map((r, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0', borderBottom: i < leadsData.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'var(--color-green-lightest)', color: 'var(--color-green-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', flexShrink: 0 }}>
                                        {r.name[0]}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.company}</div>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px', flexShrink: 0 }}>
                                        <Badge label={r.status} s={r.status} />
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-green-dark)' }}>{r.value}</span>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'deals' && (
                        <motion.div key="deals" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                            {dealsData.map((r, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0', borderBottom: i < dealsData.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                                    <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', flexShrink: 0 }}>
                                        {r.title[0]}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.client}</div>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px', flexShrink: 0 }}>
                                        <Badge label={r.stage} s={r.stage} />
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-green-dark)' }}>{r.value}</span>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'tasks' && (
                        <motion.div key="tasks" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                            {tasksData.map((r, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0', borderBottom: i < tasksData.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                                    <div style={{
                                        width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                                        backgroundColor: r.priority === 'Alta' ? '#ffe4e6' : '#f3f4f6',
                                        color: r.priority === 'Alta' ? '#9f1239' : '#374151',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '0.7rem', fontWeight: 800
                                    }}>
                                        {r.priority === 'Alta' ? '!' : '—'}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.task}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Límite: {r.due}</div>
                                    </div>
                                    <span style={{
                                        fontSize: '0.7rem', fontWeight: 700, padding: '2px 9px', borderRadius: '999px', whiteSpace: 'nowrap', flexShrink: 0,
                                        backgroundColor: r.priority === 'Alta' ? '#ffe4e6' : '#f3f4f6',
                                        color: r.priority === 'Alta' ? '#9f1239' : '#374151',
                                        border: r.priority === 'Alta' ? '1px solid #fecdd3' : '1px solid #e5e7eb',
                                    }}>{r.priority}</span>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
