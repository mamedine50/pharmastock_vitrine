import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Sparkles } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  nom: string;
  pharmacie: string;
  telephone: string;
  ville: string;
}

const INITIAL: FormData = { nom: '', pharmacie: '', telephone: '', ville: '' };

const inputBase: React.CSSProperties = {
  width: '100%',
  border: '1.5px solid #E5E7EB',
  borderRadius: '10px',
  padding: '12px 16px',
  fontSize: '15px',
  color: '#0F1B14',
  backgroundColor: '#FAFAFA',
  fontFamily: 'inherit',
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s, background-color 0.15s',
};

const Field: React.FC<{ label: string; required?: boolean; children: React.ReactNode }> = ({ label, required, children }) => (
  <div>
    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', letterSpacing: '0.01em' }}>
      {label}{required && <span style={{ color: '#DC2626', marginLeft: '2px' }}>*</span>}
    </label>
    {children}
  </div>
);

const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      const t = setTimeout(() => { setSubmitted(false); setForm(INITIAL); setLoading(false); }, 350);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  const isValid = form.nom.trim() && form.pharmacie.trim() && form.telephone.trim() && form.ville.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => { console.log('PharmaStock Demo Request:', form); setLoading(false); setSubmitted(true); }, 900);
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement>) => { e.currentTarget.style.borderColor = '#7C3AED'; e.currentTarget.style.backgroundColor = '#FFFFFF'; };
  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.backgroundColor = '#FAFAFA'; };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 500,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '20px',
            backgroundColor: 'rgba(10,20,9,0.72)',
            backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          }}
          onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="modal-container"
            style={{
              backgroundColor: '#FFFFFF', borderRadius: '20px',
              width: '100%', maxWidth: '480px',
              boxShadow: '0 32px 80px rgba(0,0,0,0.22)',
              border: '1px solid rgba(0,0,0,0.06)',
              overflow: 'hidden', position: 'relative',
            }}
          >
            <style>{`
              @media (max-width: 480px) {
                .modal-body { padding: 24px 18px 20px !important; }
                .modal-container { border-radius: 16px !important; }
              }
            `}</style>

            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Fermer"
              style={{
                position: 'absolute', top: '20px', right: '20px',
                background: 'none', border: '1px solid #E5E7EB',
                borderRadius: '8px', width: '32px', height: '32px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#6B7280', cursor: 'pointer', transition: 'border-color 0.15s, color 0.15s', zIndex: 10,
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#9CA3AF'; (e.currentTarget as HTMLButtonElement).style.color = '#374151'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#E5E7EB'; (e.currentTarget as HTMLButtonElement).style.color = '#6B7280'; }}
            >
              <X size={16} />
            </button>

            <div className="modal-body" style={{ padding: '36px 36px 32px' }}>
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    {/* AI badge in modal */}
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      background: 'linear-gradient(135deg, #F5F3FF, #FAF5FF)',
                      border: '1px solid #DDD6FE', borderRadius: '999px',
                      padding: '5px 12px', fontSize: '12px', fontWeight: 500, color: '#7C3AED',
                      marginBottom: '16px',
                    }}>
                      <Sparkles size={11} />
                      L'IA est prête pour vous
                    </div>

                    <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#0F1B14', marginBottom: '4px', letterSpacing: '-0.01em', paddingRight: '24px' }}>
                      Réservez votre démo IA gratuite
                    </h3>
                    <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: 1.5, marginBottom: '24px' }}>
                      On vous appelle sous 2h. L'IA est prête.
                    </p>

                    <form onSubmit={handleSubmit}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <Field label="Nom complet" required>
                          <input type="text" value={form.nom} onChange={e => setForm(v => ({ ...v, nom: e.target.value }))}
                            placeholder="Dr. Moussa Diallo" required style={inputBase} onFocus={onFocus} onBlur={onBlur} />
                        </Field>
                        <Field label="Pharmacie" required>
                          <input type="text" value={form.pharmacie} onChange={e => setForm(v => ({ ...v, pharmacie: e.target.value }))}
                            placeholder="Pharmacie du Plateau" required style={inputBase} onFocus={onFocus} onBlur={onBlur} />
                        </Field>
                        <Field label="Téléphone" required>
                          <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '14px', fontWeight: 600, color: '#6B7280', pointerEvents: 'none', userSelect: 'none' }}>+221</div>
                            <input type="tel" value={form.telephone} onChange={e => setForm(v => ({ ...v, telephone: e.target.value }))}
                              placeholder="77 000 00 00" required style={{ ...inputBase, paddingLeft: '54px' }} onFocus={onFocus} onBlur={onBlur} />
                          </div>
                        </Field>
                        <Field label="Ville" required>
                          <input type="text" value={form.ville} onChange={e => setForm(v => ({ ...v, ville: e.target.value }))}
                            placeholder="Dakar" required style={inputBase} onFocus={onFocus} onBlur={onBlur} />
                        </Field>
                      </div>

                      <button
                        type="submit"
                        disabled={loading || !isValid}
                        style={{
                          marginTop: '24px', width: '100%',
                          background: isValid && !loading ? 'linear-gradient(135deg, #7C3AED 0%, #1B7A3E 100%)' : '#E5E7EB',
                          color: isValid && !loading ? '#FFFFFF' : '#9CA3AF',
                          border: 'none', borderRadius: '10px', padding: '14px',
                          fontSize: '16px', fontWeight: 600, cursor: isValid && !loading ? 'pointer' : 'not-allowed',
                          fontFamily: 'inherit', minHeight: '52px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                          transition: 'opacity 0.2s',
                        }}
                      >
                        {isValid && !loading && <Sparkles size={15} />}
                        {loading ? 'Envoi en cours…' : 'Réserver ma démo ✓'}
                      </button>

                      <p style={{ marginTop: '12px', fontSize: '12px', color: '#9CA3AF', textAlign: 'center', lineHeight: 1.6 }}>
                        Vos données restent confidentielles. RGPD compliant.
                      </p>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} style={{ textAlign: 'center', padding: '20px 0' }}>
                    <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.05 }} style={{ display: 'inline-block', marginBottom: '20px' }}>
                      <CheckCircle size={72} color="#1B7A3E" strokeWidth={1.5} />
                    </motion.div>
                    <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#0F1B14', marginBottom: '12px', letterSpacing: '-0.01em' }}>
                      C'est noté !
                    </h3>
                    <p style={{ fontSize: '16px', color: '#4B5563', lineHeight: 1.6, marginBottom: '32px' }}>
                      Merci {form.nom.trim().split(' ')[0]}. Nous vous contactons sous 2h pour planifier votre démo IA personnalisée.
                    </p>
                    <button
                      onClick={onClose}
                      style={{ backgroundColor: '#F9FAFB', color: '#0F1B14', border: '1.5px solid #E5E7EB', borderRadius: '10px', padding: '12px 28px', fontSize: '15px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'background-color 0.15s' }}
                      onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F3F4F6')}
                      onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F9FAFB')}
                    >
                      Fermer
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DemoModal;
