# 📌 Onde paramos — Página de vendas crochê

> **Última sessão:** 04/05/2026 · noite

---

## 🌐 LINK ATIVO AGORA (até desligar o PC)

# 👉 https://centers-existing-wings-lexington.trycloudflare.com

- ✅ Funciona no iPhone, qualquer navegador, qualquer rede
- ✅ Pode mandar no WhatsApp pra alguém testar
- ⚠️ **Se reiniciar o PC, o link muda.** Veja "Como religar" abaixo.

---

## ✅ O que já está pronto

Pasta: `/home/coelho/croche-sales-page/`

| Arquivo | O que é |
|---|---|
| `index.html` | Página completa (hero, 12 módulos, depoimentos, FAQ, CTA, garantia) |
| `styles.css` | Design mobile-first, paleta off-white/bege/terracota |
| `script.js` | Accordion, carrossel, tracking, A/B test |
| `og-image.svg` | Imagem 1200×630 para WhatsApp/Facebook |
| `README.md` | Manual de deploy completo |

**Status técnico:** HTML válido, CSS balanceado, JSON-LD parseável, HTTP 200, carregamento <1s.

---

## 🎯 O QUE FAZER AMANHÃ — Próximos passos

### 1. Ver de novo (1 min)
Abra: https://big-signals-webmasters-victoria.trycloudflare.com
(Se mudou a URL, rode os comandos da seção "Como religar" abaixo.)

### 2. Decidir os dados reais do curso (10 min)
Defina:
- Nome do curso: `__________________`
- Seu nome: `__________________`
- Sua cidade: `__________________`
- Preço final (à vista): R$ `_______`
- Preço "de" (riscado): R$ `_______`
- 12x de: R$ `_______`
- E-mail de suporte: `__________________`

### 3. Substituir placeholders no index.html
Use Ctrl+H no editor pra trocar:
- `[NOME DO CURSO]` → seu nome do curso
- `[INSTRUTOR(A)]` → seu nome
- `[CIDADE]` → sua cidade
- `[PRECO]`, `[PRECO_DE]`, `[PRECO_PARCELADO]` → valores
- `[EMAIL DE SUPORTE]` → seu e-mail
- `[SEU-DOMINIO]` → domínio (depois)

### 4. Melhorias que você quer fazer (anote aqui o que pensar)
- [ ] _______________________________________________
- [ ] _______________________________________________
- [ ] _______________________________________________

### 5. Criar conta nas ferramentas (depois que a página estiver com seu texto)
- [ ] **Gumroad** (pagamento + entrega) — gumroad.com
- [ ] **ConvertKit** (e-mail) — convertkit.com
- [ ] **Meta Pixel** (rastreio) — business.facebook.com

### 6. Publicar online (de verdade, com domínio)
- [ ] **Cloudflare Pages** — drag & drop, sai link tipo `.pages.dev`
- [ ] OU **Framer** se preferir editar visual

---

## 🔄 Como religar tudo amanhã (depois de reiniciar o PC)

Abra um terminal e cole estes 3 comandos, **um de cada vez**:

```bash
# 1) Sobe o servidor da página
cd /home/coelho/croche-sales-page && setsid python3 -m http.server 8080 --bind 0.0.0.0 < /dev/null > /tmp/croche.log 2>&1 &
```

```bash
# 2) Liga o túnel público
setsid /home/coelho/bin/cloudflared tunnel --url http://localhost:8080 --no-autoupdate < /dev/null > /tmp/tunnel.log 2>&1 &
```

```bash
# 3) Mostra o novo link público (espera 10 segundos antes)
sleep 10 && grep -oE "https://[a-z0-9-]+\.trycloudflare\.com" /tmp/tunnel.log | head -1
```

Pronto — copia o link que aparece e abre onde quiser.

---

## ⏹️ Como desligar tudo

```bash
pkill -f cloudflared
pkill -f "http.server 8080"
```

---

## 🛠️ Status atual dos processos (sessão de hoje)

- ✅ Servidor HTTP rodando em `0.0.0.0:8080`
- ✅ Cloudflare Tunnel ativo (PID 17170)
- ✅ Cloudflared instalado em `/home/coelho/bin/cloudflared`

---

## 💬 Pra retomar comigo amanhã

Diz só: **"continua a página de crochê, vamos melhorar"**

Que eu leio este arquivo e a gente segue exatamente de onde parou. Não precisa explicar nada de novo.

Boa noite. 🌙🧶
