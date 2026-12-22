# Diretrizes de UI/UX, Acessibilidade e Monetização

## Layout e Design System
- **Mobile-first:** Uma coluna fluida abaixo de `1024px`; grade principal + barra lateral de anúncio (`aside`) em telas `>= 1024px`.
- **Hierarquia visual limpa:** Paleta institucional sóbria com contraste mínimo **WCAG AA (4.5:1)** para texto normal e **3:1** para controles/bordas/foco.
- **Zero dependência de cor exclusiva:** Badges e alertas combinam ícone SVG + texto explícito + cor semântica.
- **Tipografia legível:** `Inter` com fallback do sistema, `font-size: max(1rem, 1em)` em campos de formulário (evita zoom automático no iOS), `tabular-nums` em valores monetários.

## Acessibilidade Obrigatória
- **Landmarks semânticos:** `<header>`, `<main>`, `<aside>`, `<footer>` (apenas um `<main>` e um `<h1>` principal na página).
- **Skip link:** Link `"Pular para o simulador"` visível ao receber foco de teclado.
- **Formulários:**
  - Sempre vincular `<label htmlFor="...">` a cada `<input>`.
  - Agrupar opções de rádio (2–5 escolhas) com `<fieldset>` e `<legend>`.
  - Validar no `blur` e no `submit`; limpar erros no `input`. Mover foco para o primeiro campo inválido quando o submit falhar.
  - Alvos de toque com `min-block-size: 48px`.
- **Modal nativo (`<dialog>`):**
  - Usar `.showModal()` via ref. **Nunca** adicionar `role="dialog"`, `aria-modal` ou focus trap manual.
  - Usar `closedby="any"` com fallback via coordenadas de `pointerdown`/`pointerup` para navegadores sem suporte.
  - Aplicar `overscroll-behavior: contain` em `dialog:modal` e `overflow: hidden; overscroll-behavior: contain;` em `dialog::backdrop`. **Nunca** aplicar `overflow: hidden` no `body`.
  - Não declarar `display` em `dialog` sem escopo — usar `dialog[open]`.
- **Visualização de dados:**
  - Gráficos em `<figure>` com `<figcaption>` acompanhados de `<table>` semântica (`<caption>`, `<th scope="col">`, `<th scope="row">`) como alternativa acessível.
- **Regiões vivas:** Um único `aria-live="polite"` para anunciar atualizações de resultado.

## Posicionamento e Segurança de Anúncios (Google AdSense)
- Todo espaço publicitário usa `<AdSlot slotId="..." format="..." />`.
- Reservar altura mínima fixa (`min-block-size`) por formato (`horizontal`: 90px, `rectangle`: 250px, `vertical`: 600px) para evitar **CLS (Cumulative Layout Shift)**.
- Posições permitidas:
  1. Banner horizontal abaixo do hero.
  2. Banner lateral (`aside`) no desktop.
  3. Banner horizontal após o comparativo e antes do rodapé.
- **Proibido:** Posicionar anúncios entre o botão de simular e o primeiro card de recomendação, ou com aparência que imite botões de ação do simulador.
