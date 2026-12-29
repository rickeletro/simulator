import { useId, useRef, useState } from 'react';
import { CheckCircleIcon, InfoIcon } from '../components/Icons';
import { SITE_CONFIG } from '../config/site';
import { submitContactMessage } from '../services/contactService';
import { isValidEmail } from '../services/leadService';

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

const SUBJECT_OPTIONS = [
  'Dúvida sobre cálculo',
  'Sugerir novo CNAE / profissão',
  'Reportar erro ou atualização legal',
  'Parcerias e publicidade',
  'Privacidade e LGPD',
] as const;

export function ContactPage() {
  const headingId = useId();
  const nameId = useId();
  const nameErrorId = useId();
  const emailId = useId();
  const emailErrorId = useId();
  const subjectId = useId();
  const messageId = useId();
  const messageErrorId = useId();

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const publicEmail = SITE_CONFIG.contactEmail;

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Informe seu nome (mínimo de 2 caracteres).';
    }
    if (!email.trim()) {
      next.email = 'Informe seu e-mail para podermos responder.';
    } else if (!isValidEmail(email)) {
      next.email = 'Digite um endereço de e-mail válido.';
    }
    if (message.trim().length < 10) {
      next.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedNotice(null);
    setMailtoHref(null);

    const nextErrors = validate();
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const currentName = name.trim();
    const currentEmail = email.trim();
    const currentSubject = subject;
    const currentMessage = message.trim();

    setIsSubmitting(true);
    try {
      const result = await submitContactMessage({
        name: currentName,
        email: currentEmail,
        subject: currentSubject,
        message: currentMessage,
      });
      setName('');
      setEmail('');
      setSubject(SUBJECT_OPTIONS[0]);
      setMessage('');

      if (result.mode === 'webhook') {
        setSubmittedNotice(
          'Mensagem enviada com sucesso! Obrigado pelo contato — responderemos em até 2 dias úteis.',
        );
      } else {
        const subjectParam = encodeURIComponent(
          `[Simulador 2027] ${currentSubject} — ${currentName}`,
        );
        const bodyParam = encodeURIComponent(
          `Nome: ${currentName}\nE-mail: ${currentEmail}\n\n${currentMessage}`,
        );
        setMailtoHref(`mailto:${publicEmail}?subject=${subjectParam}&body=${bodyParam}`);
        setSubmittedNotice(
          `Mensagem registrada com sucesso! Se preferir agilizar o atendimento, você também pode enviar diretamente para ${publicEmail}.`,
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container page-wrap">
      <div className="contact-grid">
        <section className="card page-article" aria-labelledby={headingId}>
          <header className="page-article__header">
            <span className="editorial-eyebrow">Fale Conosco</span>
            <h1 id={headingId} className="page-article__title">
              Contato
            </h1>
            <p className="page-article__lead">
              Dúvidas sobre os cálculos de 2027, sugestão de novo CNAE, aviso de
              atualização legislativa ou solicitações de privacidade (LGPD)?
              Envie sua mensagem abaixo ou escreva diretamente para{' '}
              <a href={`mailto:${publicEmail}`}>{publicEmail}</a>.
            </p>
          </header>

          {submittedNotice && (
            <div className="alert alert--ok contact-confirmation" role="status">
              <CheckCircleIcon />
              <div>
                <p>{submittedNotice}</p>
                {mailtoHref && (
                  <a href={mailtoHref} className="btn btn--secondary contact-mailto-btn">
                    Abrir no seu aplicativo de e-mail
                  </a>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate aria-labelledby={headingId}>
            <div className="field">
              <label htmlFor={nameId} className="field__label">
                Nome <span aria-hidden="true" className="field__req">*</span>
              </label>
              <input
                ref={nameRef}
                id={nameId}
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? nameErrorId : undefined}
                className={`input ${errors.name ? 'input--error' : ''}`}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
              />
              {errors.name && (
                <p id={nameErrorId} className="field__error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor={emailId} className="field__label">
                E-mail <span aria-hidden="true" className="field__req">*</span>
              </label>
              <input
                ref={emailRef}
                id={emailId}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? emailErrorId : undefined}
                className={`input ${errors.email ? 'input--error' : ''}`}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
              />
              {errors.email && (
                <p id={emailErrorId} className="field__error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor={subjectId} className="field__label">
                Assunto
              </label>
              <select
                id={subjectId}
                name="subject"
                className="input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {SUBJECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor={messageId} className="field__label">
                Mensagem <span aria-hidden="true" className="field__req">*</span>
              </label>
              <textarea
                ref={messageRef}
                id={messageId}
                name="message"
                rows={5}
                required
                aria-invalid={errors.message ? 'true' : undefined}
                aria-describedby={errors.message ? messageErrorId : undefined}
                className={`input input--textarea ${errors.message ? 'input--error' : ''}`}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
              />
              {errors.message && (
                <p id={messageErrorId} className="field__error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn--primary btn--lg"
            >
              {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
            </button>
          </form>
        </section>

        <aside className="card contact-aside" aria-label="Informações de atendimento">
          <h2>Canais e prazos</h2>
          <dl className="sidebar-facts">
            <div>
              <dt>E-mail direto</dt>
              <dd>
                <a href={`mailto:${publicEmail}`}>{publicEmail}</a>
              </dd>
            </div>
            <div>
              <dt>Tempo estimado de resposta</dt>
              <dd>Até 2 dias úteis em horário comercial (horário de Brasília).</dd>
            </div>
            <div>
              <dt>Sugestão de CNAE</dt>
              <dd>
                Informe o nome da profissão e, se souber, o código CNAE para
                avaliarmos inclusão no catálogo.
              </dd>
            </div>
          </dl>
          <div className="alert alert--info">
            <InfoIcon />
            <p>
              Não enviamos aconselhamento contábil individual. Para decisões
              fiscais ou abertura de empresa, procure um contador (CRC).
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
