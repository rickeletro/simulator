import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { CNAE_CATEGORIES, searchCnaes, type CnaeItem } from '../data/cnaes';
import { BanIcon, CheckCircleIcon, SearchIcon } from './Icons';

interface CnaeSearchSelectProps {
  readonly value: CnaeItem | null;
  readonly onChange: (item: CnaeItem) => void;
  readonly error?: string;
  readonly inputRef?: React.RefObject<HTMLInputElement | null>;
}

const REDUCTION_LABELS = {
  none: null,
  intellectual_30: '−30% IBS/CBS',
  health_education_60: '−60% IBS/CBS',
} as const;

export function CnaeSearchSelect({
  value,
  onChange,
  error,
  inputRef: externalRef,
}: CnaeSearchSelectProps) {
  const internalRef = useRef<HTMLInputElement | null>(null);
  const inputRef = externalRef ?? internalRef;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const inputId = useId();
  const listboxId = useId();
  const errorId = useId();
  const hintId = useId();

  const [query, setQuery] = useState<string>(value ? value.name : '');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (value && !isOpen) {
      setQuery(value.name);
    }
  }, [value, isOpen]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        if (value) {
          setQuery(value.name);
        }
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [value]);

  const results = useMemo(() => {
    // Quando o input ainda mostra exatamente o nome da profissão selecionada e o usuário abriu a lista, mostra todas da categoria
    const effectiveQuery =
      value && query === value.name ? '' : query;
    return searchCnaes(effectiveQuery, selectedCategory);
  }, [query, selectedCategory, value]);

  const clampedActiveIndex =
    results.length > 0 ? Math.min(activeIndex, results.length - 1) : -1;

  const selectItem = (item: CnaeItem) => {
    onChange(item);
    setQuery(item.name);
    setIsOpen(false);
    setActiveIndex(0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setActiveIndex((prev) =>
        results.length === 0 ? 0 : (prev + 1) % results.length,
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setActiveIndex((prev) =>
        results.length === 0 ? 0 : (prev - 1 + results.length) % results.length,
      );
    } else if (event.key === 'Enter' && isOpen) {
      const activeItem =
        clampedActiveIndex >= 0 ? results[clampedActiveIndex] : undefined;
      if (activeItem) {
        event.preventDefault();
        selectItem(activeItem);
      }
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
      if (value) {
        setQuery(value.name);
      }
    }
  };

  const describedBy = [hintId, error ? errorId : null].filter(Boolean).join(' ');

  return (
    <div className="field" ref={containerRef}>
      <label className="field__label" htmlFor={inputId}>
        Profissão ou CNAE <span aria-hidden="true" className="field__req">*</span>
      </label>
      <span id={hintId} className="field__hint">
        Busque por atividade, profissão ou código (ex.: eletricista, programador, médico).
      </span>

      <div className="combobox">
        <SearchIcon className="combobox__icon" />
        <input
          ref={inputRef}
          id={inputId}
          name="cnaeSearch"
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            isOpen && clampedActiveIndex >= 0
              ? `${listboxId}-opt-${clampedActiveIndex}`
              : undefined
          }
          aria-describedby={describedBy}
          aria-invalid={error ? 'true' : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className={`input combobox__input ${error ? 'input--error' : ''}`}
          placeholder="Digite sua profissão ou código CNAE..."
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
        />

        {isOpen && (
          <div className="combobox__panel">
            <div className="combobox__categories" aria-label="Filtrar por categoria">
              {['Todas', ...CNAE_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill ${selectedCategory === cat ? 'pill--active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveIndex(0);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <ul
              id={listboxId}
              role="listbox"
              aria-label="Resultados de profissões e CNAEs"
              className="combobox__list"
            >
              {results.length === 0 ? (
                <li className="combobox__empty">
                  Nenhuma profissão encontrada para &ldquo;{query}&rdquo;.
                </li>
              ) : (
                results.map((item, idx) => {
                  const reductionLabel = REDUCTION_LABELS[item.ivaReductionTier];
                  const isSelected = value?.code === item.code;
                  const isActive = idx === clampedActiveIndex;
                  return (
                    <li
                      key={item.code}
                      id={`${listboxId}-opt-${idx}`}
                      role="option"
                      aria-selected={isSelected}
                      className={`combobox__option ${isActive ? 'combobox__option--active' : ''} ${isSelected ? 'combobox__option--selected' : ''}`}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onMouseDown={(event) => {
                        event.preventDefault();
                        selectItem(item);
                      }}
                    >
                      <div className="combobox__option-main">
                        <span className="combobox__option-name">{item.name}</span>
                        <span className="combobox__option-meta">
                          {item.code} · {item.category}
                        </span>
                      </div>
                      <div className="combobox__option-badges">
                        <span
                          className={`badge badge--sm ${item.isMeiAllowed ? 'badge--ok' : 'badge--danger'}`}
                        >
                          {item.isMeiAllowed ? (
                            <CheckCircleIcon />
                          ) : (
                            <BanIcon />
                          )}
                          {item.isMeiAllowed ? 'MEI permitido' : 'Vedado ao MEI'}
                        </span>
                        {reductionLabel && (
                          <span className="badge badge--sm badge--info">
                            {reductionLabel}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        )}
      </div>

      {value && (
        <div className="selected-cnae">
          <span className="selected-cnae__code">{value.code}</span>
          <span
            className={`badge badge--sm ${value.isMeiAllowed ? 'badge--ok' : 'badge--danger'}`}
          >
            {value.isMeiAllowed ? <CheckCircleIcon /> : <BanIcon />}
            {value.isMeiAllowed
              ? 'Permitido no MEI / Nano'
              : 'Vedado ao MEI / Nano'}
          </span>
          {REDUCTION_LABELS[value.ivaReductionTier] && (
            <span className="badge badge--sm badge--info">
              {REDUCTION_LABELS[value.ivaReductionTier]}
            </span>
          )}
        </div>
      )}

      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
