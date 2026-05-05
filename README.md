# [NOME DO CURSO] — Página de Vendas

Página de vendas mobile-first, alta conversão, pronta para deploy.
Stack zero-custo: **Framer (ou Carrd) + ConvertKit + Gumroad + Meta Pixel + GA4**.

---

## 📁 Arquivos

```
croche-sales-page/
├── index.html      # Página completa, com Schema FAQ + Course
├── styles.css      # Design system (paleta off-white / bege / terracota)
├── script.js       # Accordion, carrossel, tracking, A/B test
├── og-image.svg    # Imagem Open Graph 1200x630
└── README.md       # Este arquivo
```

Para visualizar localmente:
```bash
cd croche-sales-page && python3 -m http.server 8080
# abra http://localhost:8080
```

---

## 🔧 Placeholders a substituir

Procure (Ctrl+F) e troque em `index.html` e nos arquivos auxiliares:

| Placeholder              | Onde aparece                              | Exemplo                                  |
|--------------------------|-------------------------------------------|------------------------------------------|
| `[NOME DO CURSO]`        | title, og, hero, footer                   | `Crochê do Zero ao Atelier`             |
| `[INSTRUTOR(A)]`         | seção "sobre", schema, og                 | `Marina Costa`                           |
| `[CIDADE]`               | bio                                       | `Petrópolis`                             |
| `[PRECO]`                | bloco de preço, schema                    | `497`                                    |
| `[PRECO_DE]`             | preço "de" riscado                        | `997`                                    |
| `[PRECO_PARCELADO]`      | parcelamento 12x                          | `49,70`                                  |
| `[LINK_CHECKOUT_GUMROAD]`| botões de compra (hero, oferta, final)    | `https://[user].gumroad.com/l/croche`    |
| `[EMAIL DE SUPORTE]`     | FAQ, footer                               | `ola@dominio.com`                        |
| `[SEU-DOMINIO]`          | canonical, og:url                         | `crochezero.com.br`                      |
| `[META_PIXEL_ID]`        | bloco de tracking no `<head>`             | `1234567890`                             |
| `[GA_ID]`                | bloco do Google Analytics (descomentar)   | `G-XXXXXXX`                              |

---

## 🚀 Deploy (3 opções)

### 1. Framer (recomendado — grátis para 1 página)
1. Crie conta em [framer.com](https://framer.com)
2. Novo site → "Import HTML" (cole `index.html`)
3. Cole `styles.css` em **Site Settings → Custom CSS**
4. Cole `script.js` em **Site Settings → Custom Code → End of `<body>`**
5. Faça upload de `og-image.svg` (ou exporte para PNG 1200×630)
6. Conecte domínio próprio em **Site Settings → Domain**

### 2. Carrd (alternativa minimalista)
- Use o plano Pro Standard (US$ 19/ano) → suporta HTML embed completo
- Cole o conteúdo de `index.html` em **Embed → Code**
- Inclua CSS e JS no mesmo bloco entre `<style>` / `<script>`

### 3. Hospedagem estática (mais flexível, ainda grátis)
- **Cloudflare Pages**, **Netlify** ou **Vercel** — arraste a pasta inteira
- Conecte domínio → SSL automático → carregamento <2s globalmente

---

## 📧 Captura de e-mail (ConvertKit)
1. Crie um **Form** em ConvertKit → copie o `embed code`
2. Cole-o como pop-up de saída ou substitua qualquer botão "Quero o módulo grátis" pelo link do form
3. Crie a sequência de 5 e-mails (Boas-vindas → Aula 1 → Prova social → Oferta → Última chamada)

---

## 💳 Checkout (Gumroad)
1. Crie produto em [gumroad.com](https://gumroad.com) → cole link em `[LINK_CHECKOUT_GUMROAD]`
2. Em **Content** → faça upload das aulas (ou link Vimeo/Bunny)
3. Em **Settings → Refund policy** → defina 7 dias
4. Habilite **Pix** (BR), Stripe e PayPal nas configurações de pagamento
5. Copie o **Pixel/Conversion API** ID do Gumroad para integrar com Meta Pixel

---

## 📊 Tracking & Analytics

O código já dispara automaticamente nestes eventos:

| Evento             | Quando acontece                          |
|--------------------|------------------------------------------|
| `PageView`         | Carregamento da página (Pixel padrão)    |
| `ViewContent`      | Usuário rola 50% da página               |
| `Lead`             | Clique em qualquer CTA                   |
| `InitiateCheckout` | Clique em CTA de compra                  |
| `ABAssign`         | Variante A ou B atribuída                |
| `PriceRevealed`    | Preço revelado (variante B)              |

**Para ativar:**
1. Descomente o bloco do **Meta Pixel** no `<head>` e troque `[META_PIXEL_ID]`
2. Descomente o bloco do **GA4** e troque `[GA_ID]`

---

## 🔬 Teste A/B (já implementado)

- **Variante A:** preço visível acima da dobra (controle)
- **Variante B:** preço só aparece após 60% de scroll OU clique em CTA

Distribuição automática 50/50 via `localStorage`.
Resultado disponível em GA4 (parâmetro `variant`) e em Meta Events Manager.

Para forçar uma variante (debug):
```js
localStorage.setItem("croche_ab_variant", "A"); // ou "B"
```

---

## ✅ Checklist antes de publicar

- [ ] Substituir todos os `[PLACEHOLDERS]`
- [ ] Trocar gradientes das peças (`.p1`–`.p8` em `styles.css`) por fotos reais em WebP
- [ ] Trocar `.hero-photo-1/2/3`, `.instr-photo` e `.a1`–`.a4` por fotos reais
- [ ] Subir `og-image.svg` exportado como PNG (`og-image.png`) e atualizar `<meta property="og:image">`
- [ ] Validar o **Schema FAQ** em <https://search.google.com/test/rich-results>
- [ ] Validar a velocidade em <https://pagespeed.web.dev> (alvo: LCP < 2s)
- [ ] Testar checkout completo com cartão real (estornar depois)
- [ ] Disparar 3 cliques em cada CTA e confirmar evento no Pixel Helper

---

## 🎨 Design System (resumo)

| Token        | Valor       | Uso                                |
|--------------|-------------|------------------------------------|
| `--bg`       | `#faf6f1`   | Fundo principal                    |
| `--bg-soft`  | `#f1eadf`   | Faixas alternadas                  |
| `--ink`      | `#2a221c`   | Texto principal                    |
| `--terracota`| `#b65a3c`   | Acento, headlines, preço           |
| `--gold`     | `#c9a35a`   | Selo de garantia, estrelas         |
| `--cta`      | `#4a6b3a`   | Botão principal (verde-musgo)      |
| Serif        | Cormorant   | H1 / H2 / blockquotes              |
| Sans         | Inter       | Body, botões, FAQ                  |

Mobile-first, breakpoints em **720px** (tablet) e **980px** (desktop).

---

## 💡 Próximos passos sugeridos

1. **VSL de 90s** acima do hero (Vimeo + autoplay muted)
2. **Pop-up de exit-intent** com cupom de 10%
3. **Versão em espanhol/inglês** para mercado externo
4. **Página de obrigado** com upsell de mentoria

Bons resultados. 🧶
