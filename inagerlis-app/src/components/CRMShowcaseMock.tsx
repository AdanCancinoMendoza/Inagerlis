import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function CRMShowcaseMock() {
    const [activeTab, setActiveTab] = useState<'leads' | 'deals' | 'tasks'>('leads');

    const leadsData = [
        { name: 'Sofía Martínez', company: 'Inmobiliaria Norte', status: 'Nuevo', value: '$3,200', date: 'Hace 5m' },
        { name: 'Carlos Delgado', company: 'Logística Express', status: 'En Proceso', value: '$7,500', date: 'Hace 1h' },
        { name: 'Clínica Dental Sana', company: 'Salud Integral', status: 'Calificado', value: '$1,800', date: 'Hace 3h' },
    ];

    const dealsData = [
        { title: 'Migración Cloud', client: 'Banco Progreso', stage: 'Negociación', value: '$15,000', probability: '80%' },
        { title: 'Licencias CRM Anuales', client: 'Comercializadora Sur', stage: 'Propuesta', value: '$4,200', probability: '60%' },
        { title: 'Soporte Dedicado', client: 'Colegio Anglo', stage: 'Ganado', value: '$2,400', probability: '100%' },
    ];

    const tasksData = [
        { task: 'Llamar a Carlos Delgado', priority: 'Alta', due: 'Hoy, 4:00 PM', assignee: 'Asesor Inagerlis' },
        { task: 'Enviar cotización corregida - CRM', priority: 'Media', due: 'Mañana', assignee: 'Dev Team' },
        { task: 'Sesión onboarding - Demo gratis', priority: 'Alta', due: '12 Ago', assignee: 'Soporte Técnico' },
    ];

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Nuevo':
            case 'Ganado':
                return { backgroundColor: 'var(--color-green-lightest)', color: 'var(--color-green-dark)', border: '1px solid var(--color-green-pastel)' };
            case 'En Proceso':
            case 'Propuesta':
                return { backgroundColor: '#fef3c7', color: '#b45309', border: '1px solid #fde68a' };
            case 'Calificado':
            case 'Negociación':
                return { backgroundColor: '#e0f2fe', color: '#0369a1', border: '1px solid #bae6fd' };
            default:
                return { backgroundColor: '#f3f4f6', color: '#374151' };
        }
    };

    return (
        <div style={{
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            height: '420px',
            fontFamily: 'var(--font-sans)',
        }}>
            {/* Dashboard Top Header Bar */}
            <div style={{
                backgroundColor: 'var(--bg-secondary)',
                borderBottom: '1px solid var(--border-light)',
                padding: '0.85rem 1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Fake window controls & App logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ff5f56', display: 'inline-block' }} />
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ffbd2e', display: 'inline-block' }} />
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#27c93f', display: 'inline-block' }} />
                    </div>
                    <span style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--text-muted)',
                        backgroundColor: 'var(--bg-primary)',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        border: '1px solid var(--border-light)',
                        marginLeft: '0.5rem'
                    }}>
                        crm.inagerlis.com/dashboard/demo
                    </span>
                </div>

                {/* Fake User Profile */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-green-dark)', fontWeight: 600, backgroundColor: 'var(--color-green-lightest)', padding: '2px 8px', borderRadius: '999px' }}>
                        En Desarrollo Activo
                    </span>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-green-pastel)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 600 }}>
                        US
                    </div>
                </div>
            </div>

            {/* Main Section */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                {/* Sidebar */}
                <div style={{
                    width: '180px',
                    borderRight: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '1rem 0.75rem',
                    gap: '0.35rem',
                }} className="sidebar">
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', paddingLeft: '0.5rem', marginBottom: '0.4rem' }}>
                        Ventas
                    </span>
                    <button
                        onClick={() => setActiveTab('leads')}
                        style={{
                            padding: '0.5rem 0.75rem',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            background: activeTab === 'leads' ? 'var(--color-green-lightest)' : 'transparent',
                            color: activeTab === 'leads' ? 'var(--color-green-dark)' : 'var(--text-secondary)',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            textAlign: 'left',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        Leads Recientes
                    </button>

                    <button
                        onClick={() => setActiveTab('deals')}
                        style={{
                            padding: '0.5rem 0.75rem',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            background: activeTab === 'deals' ? 'var(--color-green-lightest)' : 'transparent',
                            color: activeTab === 'deals' ? 'var(--color-green-dark)' : 'var(--text-secondary)',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            textAlign: 'left',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><rect width="20" height="14" x="2" y="7" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                        Oportunidades
                    </button>

                    <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', paddingLeft: '0.5rem', marginTop: '0.8rem', marginBottom: '0.4rem' }}>
                        Operación
                    </span>
                    <button
                        onClick={() => setActiveTab('tasks')}
                        style={{
                            padding: '0.5rem 0.75rem',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            background: activeTab === 'tasks' ? 'var(--color-green-lightest)' : 'transparent',
                            color: activeTab === 'tasks' ? 'var(--color-green-dark)' : 'var(--text-secondary)',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                            textAlign: 'left',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="20 6 9 17 4 12" /></svg>
                        Tareas y Demo
                    </button>
                </div>

                {/* Content area */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.25rem', overflow: 'hidden' }}>
                    {/* Quick Metrics */}
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                        <div style={{ flex: 1, backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem 0.75rem' }}>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>Leads Clave</div>
                            <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-green-dark)' }}>24 Activos</div>
                        </div>
                        <div style={{ flex: 1, backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem 0.75rem' }}>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>Pipeline Estimado</div>
                            <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-green-dark)' }}>$24,600 USD</div>
                        </div>
                        <div style={{ flex: 1, backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem 0.75rem' }}>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>Próximas Demos</div>
                            <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-green-dark)' }}>4 Pendientes</div>
                        </div>
                    </div>

                    {/* Table Container */}
                    <div style={{ flex: 1, border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', overflowY: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'left' }} className="demo-table">
                            <thead>
                                <tr style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
                                    {activeTab === 'leads' && (
                                        <>
                                            <th style={{ padding: '8px 12px' }}>Nombre</th>
                                            <th style={{ padding: '8px 12px' }}>Empresa</th>
                                            <th style={{ padding: '8px 12px' }}>Estado</th>
                                            <th style={{ padding: '8px 12px' }}>Monto</th>
                                        </>
                                    )}
                                    {activeTab === 'deals' && (
                                        <>
                                            <th style={{ padding: '8px 12px' }}>Título Trato</th>
                                            <th style={{ padding: '8px 12px' }}>Cliente</th>
                                            <th style={{ padding: '8px 12px' }}>Etapa</th>
                                            <th style={{ padding: '8px 12px' }}>Valor</th>
                                        </>
                                    )}
                                    {activeTab === 'tasks' && (
                                        <>
                                            <th style={{ padding: '8px 12px' }}>Tarea</th>
                                            <th style={{ padding: '8px 12px' }}>Prioridad</th>
                                            <th style={{ padding: '8px 12px' }}>Límite</th>
                                            <th style={{ padding: '8px 12px' }}>Asignado</th>
                                        </>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence mode="wait">
                                    {activeTab === 'leads' && leadsData.map((row, idx) => (
                                        <motion.tr
                                            key={`l-${idx}`}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            style={{ borderBottom: '1px solid var(--border-light)' }}
                                        >
                                            <td style={{ padding: '10px 12px', fontWeight: 600 }}>{row.name}</td>
                                            <td style={{ padding: '10px 12px' }}>{row.company}</td>
                                            <td style={{ padding: '10px 12px' }}>
                                                <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '999px', fontWeight: 600, ...getStatusStyle(row.status) }}>
                                                    {row.status}
                                                </span>
                                            </td>
                                            <td style={{ padding: '10px 12px', fontWeight: 600, color: 'var(--color-green-dark)' }}>{row.value}</td>
                                        </motion.tr>
                                    ))}

                                    {activeTab === 'deals' && dealsData.map((row, idx) => (
                                        <motion.tr
                                            key={`d-${idx}`}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            style={{ borderBottom: '1px solid var(--border-light)' }}
                                        >
                                            <td style={{ padding: '10px 12px', fontWeight: 600 }}>{row.title}</td>
                                            <td style={{ padding: '10px 12px' }}>{row.client}</td>
                                            <td style={{ padding: '10px 12px' }}>
                                                <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '999px', fontWeight: 600, ...getStatusStyle(row.stage) }}>
                                                    {row.stage}
                                                </span>
                                            </td>
                                            <td style={{ padding: '10px 12px', fontWeight: 600, color: 'var(--color-green-dark)' }}>{row.value}</td>
                                        </motion.tr>
                                    ))}

                                    {activeTab === 'tasks' && tasksData.map((row, idx) => (
                                        <motion.tr
                                            key={`t-${idx}`}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            style={{ borderBottom: '1px solid var(--border-light)' }}
                                        >
                                            <td style={{ padding: '10px 12px', fontWeight: 600 }}>{row.task}</td>
                                            <td style={{ padding: '10px 12px' }}>
                                                <span style={{
                                                    fontSize: '0.75rem',
                                                    padding: '2px 8px',
                                                    borderRadius: '999px',
                                                    fontWeight: 600,
                                                    backgroundColor: row.priority === 'Alta' ? '#ffe4e6' : '#f3f4f6',
                                                    color: row.priority === 'Alta' ? '#9f1239' : '#374151',
                                                    border: row.priority === 'Alta' ? '1px solid #fecdd3' : '1px solid #e5e7eb'
                                                }}>
                                                    {row.priority}
                                                </span>
                                            </td>
                                            <td style={{ padding: '10px 12px' }}>{row.due}</td>
                                            <td style={{ padding: '10px 12px', color: 'var(--text-muted)' }}>{row.assignee}</td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <style>{`
        .demo-table tbody tr:hover {
          background-color: var(--color-green-lightest);
        }
        @media (max-width: 600px) {
          .sidebar {
            display: none !important;
          }
        }
      `}</style>
        </div>
    );
}
