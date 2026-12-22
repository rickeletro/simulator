import { useState } from 'react';
import { ROUTE_PATHS, type RouteId } from '../hooks/useHashRoute';
import { ShieldCheckIcon, TrashIcon } from '../components/Icons';

interface PrivacyPageProps {
  readonly onNavigate: (route: RouteId) => void;
}

const LOCAL_KEYS = [
  'sim2027_simulation_count',
  'sim2027_lead_unlocked',
  'sim2027_leads_local',
  'sim2027_contact_messages_local',
  'sim2027_cookie_notice_ack',
] as const;

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const [clearStatus, setClearStatus] = useState<string | null>(null);
  const publicEmail = import.meta.env.VITE_SITE_CONTACT_EMAIL?.trim();

  const handleClearLocalData = () => {
    try {
      for (const key of LOCAL_KEYS) {
        window.localStorage.removeItem(key);
      }
      setClearStatus(
        'Pronto! Todos os dados locais deste simulador foram apagados do seu navegador.',
      );
    } catch {
      setClearStatus(
        'Não foi possível acessar o armazenamento local neste navegador.',
      );
    }
  };

  return (
    <div className="container page-wrap">
      <article className="card page-article">
        <header className="page-article__header">
          <span className="editorial-eyebrow">LGPD & Transparência · Atualizada em 22/12/2026</span>
          <h1 className="page-article__title">Política de Privacidade</h1>
          <p className="page-article__lead">
            Esta Política de Privacidade explica de forma clara como o{' '}
            <strong>Simulador Tributário 2027</strong> trata informações,
            armazenamento local no navegador e cookies de publicidade, em
            conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº
            13.709/2018) e as políticas do Google AdSense.
          </p>
        </header>

        <section className="article-section">
          <h2>1. Dados inseridos no simulador</h2>
          <p>
            Os valores de faturamento bruto, despesas dedutíveis e profissão
            informados no formulário são processados{' '}
            <strong>exclusivamente no seu navegador</strong> (client-side). Não
            vendemos nem compartilhamos sua simulação financeira individual com
            terceiros.
          </p>
        </section>

        <section className="article-section">
          <h2>2. Armazenamento local (localStorage)</h2>
          <p>
            Utilizamos o armazenamento local do próprio navegador para oferecer
            uma experiência contínua, sem necessidade de criar senha:
          </p>
          <ul>
            <li>
              <code>sim2027_simulation_count</code>: contabiliza quantas
              simulações foram realizadas neste dispositivo.
            </li>
            <li>
              <code>sim2027_lead_unlocked</code>: registra quando o usuário
              liberou simulações ilimitadas informando seu e-mail.
            </li>
            <li>
              <code>sim2027_cookie_notice_ack</code>: lembra que você já fechou
              o aviso inicial de privacidade.
            </li>
          </ul>
        </section>

        <section className="article-section">
          <h2>3. Publicidade e Cookies de Terceiros (Google AdSense)</h2>
          <p>
            Este site utiliza (ou está preparado para utilizar) o{' '}
            <strong>Google AdSense</strong> para exibir anúncios que mantêm a
            ferramenta gratuita. Fornecedores terceiros, incluindo o Google,
            utilizam cookies para veicular anúncios com base nas visitas
            anteriores do usuário a este ou a outros sites na internet.
          </p>
          <ul>
            <li>
              Com o uso de cookies de publicidade, o Google e seus parceiros
              podem veicular anúncios personalizados ou não personalizados
              conforme suas preferências.
            </li>
            <li>
              Você pode gerenciar ou desativar a publicidade personalizada a
              qualquer momento em{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Configurações de Anúncios do Google
              </a>
              .
            </li>
            <li>
              Saiba mais sobre como o Google trata dados em sites parceiros em{' '}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
              >
                Políticas de Publicidade do Google
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="article-section">
          <h2>4. Formulário de e-mail e página de Contato</h2>
          <p>
            Quando você informa seu e-mail voluntariamente (para liberar
            simulações ilimitadas ou enviar uma mensagem de contato), o dado é
            utilizado exclusivamente para:
          </p>
          <ul>
            <li>Responder dúvidas, sugestões ou pedidos enviados por você;</li>
            <li>
              Enviar atualizações pontuais e relevantes sobre a Reforma
              Tributária 2027, caso você opte por receber comunicações;
            </li>
            <li>
              Cumprir solicitações de transparência ou exclusão sob a LGPD.
            </li>
          </ul>
          <p>
            Quando um endpoint de webhook está configurado em produção, o envio
            é feito por conexão segura (HTTPS) em formato JSON. Não
            comercializamos listas de e-mail.
          </p>
        </section>

        <section className="article-section">
          <h2>5. Seus direitos (LGPD — Art. 18)</h2>
          <p>
            Você pode solicitar confirmação de tratamento, acesso, correção ou
            exclusão de dados pessoais enviados por meio dos formulários usando
            a{' '}
            <a
              href={ROUTE_PATHS.contato}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contato');
              }}
            >
              página de Contato
            </a>
            {publicEmail ? (
              <>
                {' '}
                ou escrevendo para{' '}
                <a href={`mailto:${publicEmail}`}>{publicEmail}</a>.
              </>
            ) : (
              '.'
            )}
          </p>
        </section>

        <section className="article-section privacy-controls">
          <div className="privacy-controls__head">
            <ShieldCheckIcon />
            <h2>Gerenciar seus dados locais</h2>
          </div>
          <p>
            Quer zerar imediatamente o contador de simulações e limpar qualquer
            registro salvo localmente neste navegador?
          </p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={handleClearLocalData}
          >
            <TrashIcon />
            <span>Apagar dados salvos neste navegador</span>
          </button>
          {clearStatus && (
            <p className="alert alert--ok" role="status">
              {clearStatus}
            </p>
          )}
        </section>
      </article>
    </div>
  );
}
