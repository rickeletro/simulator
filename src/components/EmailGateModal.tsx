import { useEffect, useId, useRef, useState } from 'react';
import { isValidEmail } from '../services/leadService';
import { CloseIcon, SparkleIcon } from './Icons';

interface EmailGateModalProps {
  readonly isOpen: boolean;
  readonly isSubmitting: boolean;
  readonly onSubmitEmail: (email: string) => Promise<void>;
  readonly onClose: () => void;
}

export function EmailGateModal({
  isOpen,
  isSubmitting,
  onSubmitEmail,
  onClose,
}: EmailGateModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const titleId = useId();
  const descId = useId();
  const emailId = useId();
  const errorId = useId();

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      setError(null);
      emailInputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback de light-dismiss para navegadores sem suporte nativo a closedby="any" (ex.: Safari)
    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
      }
    };
  }, [onClose]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Digite seu e-mail para liberar as simulações ilimitadas.');
      emailInputRef.current?.focus();
      return;
    }

    if (!isValidEmail(trimmed)) {
      setError('Ops! Informe um e-mail válido (ex.: voce@dominio.com.br).');
      emailInputRef.current?.focus();
      return;
    }

    setError(null);
    await onSubmitEmail(trimmed);
  };

  return (
    <dialog
      ref={dialogRef}
      className="gate-dialog"
      aria-labelledby={titleId}
      aria-describedby={descId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="gate-dialog__inner">
        <button
          type="button"
          className="gate-dialog__close"
          aria-label="Fechar janela"
          onClick={() => dialogRef.current?.close()}
        >
          <CloseIcon />
        </button>

        <div className="gate-dialog__icon">
          <SparkleIcon />
        </div>

        <h1 id={titleId} className="gate-dialog__title">
          Uau, você está fazendo contas como um CFO!
        </h1>
        <p id={descId} className="gate-dialog__desc">
          Para liberar <strong>simulações ilimitadas</strong> e não perder suas
          análises tributárias de 2027, conta pra gente seu melhor e-mail:
        </p>

        <form onSubmit={handleSubmit} noValidate className="gate-dialog__form">
          <div className="field">
            <label htmlFor={emailId} className="field__label">
              Seu melhor e-mail <span aria-hidden="true" className="field__req">*</span>
            </label>
            <input
              ref={emailInputRef}
              id={emailId}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              required
              autoFocus
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? errorId : undefined}
              className={`input ${error ? 'input--error' : ''}`}
              placeholder="voce@empresa.com.br"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) {
                  setError(null);
                }
              }}
            />
            {error && (
              <p id={errorId} className="field__error" role="alert">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn--primary btn--lg btn--full"
          >
            {isSubmitting
              ? 'Liberando simulações...'
              : 'Liberar Simulações Ilimitadas'}
          </button>

          <p className="gate-dialog__privacy">
            Sem spam. Seu e-mail é salvo apenas uma vez neste navegador para
            liberar acesso contínuo ao simulador.
          </p>
        </form>
      </div>
    </dialog>
  );
}
