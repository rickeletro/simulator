import { useRef, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { EmailGateModal } from './components/EmailGateModal';
import { HomeEditorialSection } from './components/HomeEditorialSection';
import { LegalDisclaimer } from './components/LegalDisclaimer';
import { PrivacyNoticeBanner } from './components/PrivacyNoticeBanner';
import { RecommendationBanner } from './components/RecommendationBanner';
import { ScenarioCards } from './components/ScenarioCards';
import { SimulatorForm } from './components/SimulatorForm';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { TaxComparisonChart } from './components/TaxComparisonChart';
import { ADSENSE_CONFIG } from './config/adsense';
import { CNAE_CATALOG } from './data/cnaes';
import {
  simulateTaxScenarios,
  type SimulationInput,
  type SimulationResult,
} from './engine/taxEngine';
import { useEmailGate } from './hooks/useEmailGate';
import { useRoute } from './hooks/useRoute';
import { AboutPage } from './pages/AboutPage';
import {
  IrpfIbsCbsArticlePage,
  Mei2027ArticlePage,
  NanoArticlePage,
} from './pages/ArticlesPage';
import { ContactPage } from './pages/ContactPage';
import { GuidePage } from './pages/GuidePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import type { RouteId } from './routes';

const DEFAULT_CNAE =
  CNAE_CATALOG.find((item) => item.code === '4321-5/00') ?? CNAE_CATALOG[0]!;

interface AppProps {
  readonly initialRoute?: RouteId;
}

export function App({ initialRoute }: AppProps) {
  const { route, navigate } = useRoute(initialRoute);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const pendingInputRef = useRef<SimulationInput | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const {
    simulationCount,
    isUnlocked,
    isModalOpen,
    isSubmitting,
    requestSimulation,
    unlockWithEmail,
    closeModal,
  } = useEmailGate();

  const executeSimulation = (input: SimulationInput) => {
    const calculated = simulateTaxScenarios(input);
    setResult(calculated);
    setAnnouncement(
      `Simulação atualizada. Recomendação: ${calculated.recommendation.bestRegimeName}. ${calculated.recommendation.headline}`,
    );

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSimulate = (input: SimulationInput) => {
    pendingInputRef.current = input;
    requestSimulation(() => {
      executeSimulation(input);
    });
  };

  const handleUnlockEmail = async (email: string) => {
    const lastInput = pendingInputRef.current;
    await unlockWithEmail(email, {
      cnaeCode: lastInput?.cnae.code,
      cnaeName: lastInput?.cnae.name,
      rateScenario: lastInput?.rateScenario,
      billingPeriod: lastInput?.billingPeriod,
      grossRevenue: lastInput?.grossRevenue,
    });
  };

  const remainingFree = isUnlocked
    ? Number.POSITIVE_INFINITY
    : Math.max(0, 1 - simulationCount);

  return (
    <div className="app-shell">
      <a href="#conteudo-principal" className="skip-link visually-hidden">
        Pular para o conteúdo principal
      </a>

      <SiteHeader activeRoute={route} onNavigate={navigate} />

      <main id="conteudo-principal" tabIndex={-1} className="app-main">
        {route === 'home' && (
          <>
            <section className="hero" aria-label="Apresentação do simulador">
              <div className="container hero__inner">
                <div className="hero__eyebrow">Reforma Tributária · Base 2027</div>
                <h1 className="hero__title">Simulador Tributário 2027</h1>
                <p className="hero__tagline">
                  Abrir MEI, ficar no CPF ou virar Nano? Simule em 10 segundos e
                  descubra onde sobra mais dinheiro no seu bolso!
                </p>
                <p className="hero__subtitle">
                  Sem &ldquo;contabilês&rdquo;: veja na prática como a isenção
                  do <strong>IRPF até R$ 5.000/mês</strong> e os novos impostos
                  (<strong>IBS e CBS</strong>) impactam a sua profissão.
                </p>
                <ul className="hero__stats" aria-label="Principais parâmetros de 2027">
                  <li>
                    <strong>R$ 5.000/mês</strong>
                    <span>Isenção total IRPF</span>
                  </li>
                  <li>
                    <strong>&lt; R$ 55 mil/ano</strong>
                    <span>Teto Nanoempreendedor</span>
                  </li>
                  <li>
                    <strong>R$ 110 mil/ano</strong>
                    <span>Novo teto MEI 2027</span>
                  </li>
                  <li>
                    <strong>10,5%</strong>
                    <span>CBS + IBS Transição 2027</span>
                  </li>
                </ul>
              </div>
            </section>

            <div className="container top-ad-wrap">
              <AdSlot slotId={ADSENSE_CONFIG.slots.top} format="horizontal" />
            </div>

            <div className="container main-layout">
              <div className="main-content" id="simulador">
                <SimulatorForm
                  defaultCnae={DEFAULT_CNAE}
                  onSimulate={handleSimulate}
                  remainingFree={remainingFree}
                  isUnlocked={isUnlocked}
                />

                <div className="visually-hidden" aria-live="polite" role="status">
                  {announcement}
                </div>

                <div ref={resultsRef} className="results-anchor">
                  {result ? (
                    <div className="results-stack">
                      <RecommendationBanner result={result} />
                      <ScenarioCards result={result} />
                      <TaxComparisonChart result={result} />
                      <AdSlot
                        slotId={ADSENSE_CONFIG.slots.inContent}
                        format="horizontal"
                      />
                      <LegalDisclaimer text={result.disclaimer} />
                    </div>
                  ) : (
                    <section
                      className="empty-state"
                      aria-label="Como funciona a simulação"
                    >
                      <h2>Pronto para comparar seus impostos em 2027?</h2>
                      <p>
                        Escolha sua profissão, informe seu faturamento e clique
                        em <strong>Simular e Comparar Regimes 2027</strong>. Sua
                        primeira análise é 100% livre e instantânea.
                      </p>
                      <div className="empty-state__grid">
                        <div>
                          <h3>1. Fato gerador separado</h3>
                          <p>
                            IRPF olha para o quanto você <em>ganha</em>; IBS e
                            CBS olham para o quanto você <em>fatura</em>.
                          </p>
                        </div>
                        <div>
                          <h3>2. Trava do Nanoempreendedor</h3>
                          <p>
                            Isenção de IBS/CBS abaixo de R$ 55.000/ano só vale
                            para atividades permitidas no MEI.
                          </p>
                        </div>
                        <div>
                          <h3>3. Redutores por profissão</h3>
                          <p>
                            A LC 214/2025 aplica redutores de 30% (intelectuais)
                            e 60% (saúde) sobre IBS e CBS.
                          </p>
                        </div>
                      </div>
                    </section>
                  )}
                </div>

                <HomeEditorialSection onNavigate={navigate} />
              </div>

              <aside className="sidebar" aria-label="Informações úteis e publicidade">
                <AdSlot
                  slotId={ADSENSE_CONFIG.slots.sidebarTop}
                  format="rectangle"
                />
                <div className="sidebar-card">
                  <h2>Guia rápido: 2027</h2>
                  <dl className="sidebar-facts">
                    <div>
                      <dt>Isenção IRPF (Lei 15.270)</dt>
                      <dd>
                        Até R$ 5.000,00/mês; redução gradual até R$ 7.350,00/mês.
                      </dd>
                    </div>
                    <div>
                      <dt>Transição IBS/CBS 2027</dt>
                      <dd>
                        CBS efetiva 10,4% + IBS 0,1% = 10,5% (Res. SF nº 61/2026).
                      </dd>
                    </div>
                    <div>
                      <dt>Nanoempreendedor</dt>
                      <dd>
                        PF com CNAE permitido no MEI e receita abaixo de R$
                        55.000/ano.
                      </dd>
                    </div>
                    <div>
                      <dt>MEI 2027 (LC 238)</dt>
                      <dd>
                        Teto de R$ 110.000/ano com DAS fixo estimado de R$ 88 a
                        R$ 93/mês.
                      </dd>
                    </div>
                  </dl>
                </div>
                <AdSlot
                  slotId={ADSENSE_CONFIG.slots.sidebarVertical}
                  format="vertical"
                />
              </aside>
            </div>
          </>
        )}

        {route === 'guia' && <GuidePage onNavigate={navigate} />}
        {route === 'artigo-nano' && <NanoArticlePage onNavigate={navigate} />}
        {route === 'artigo-irpf' && (
          <IrpfIbsCbsArticlePage onNavigate={navigate} />
        )}
        {route === 'artigo-mei' && <Mei2027ArticlePage onNavigate={navigate} />}
        {route === 'sobre' && <AboutPage onNavigate={navigate} />}
        {route === 'contato' && <ContactPage />}
        {route === 'privacidade' && <PrivacyPage onNavigate={navigate} />}
        {route === 'termos' && <TermsPage onNavigate={navigate} />}
      </main>

      <SiteFooter onNavigate={navigate} />

      <PrivacyNoticeBanner onNavigate={navigate} />

      <EmailGateModal
        isOpen={isModalOpen}
        isSubmitting={isSubmitting}
        onSubmitEmail={handleUnlockEmail}
        onClose={closeModal}
      />
    </div>
  );
}
