# QUICK START - My Petz Veterinary Clinic
## Guia Rápido para Começar

---

## ⚡ 5 Minutos para Rodar o Site Localmente

### Passo 1: Descompacta os arquivos
```
d:\petzMini\
```

### Passo 2: Abre em VS Code
```powershell
cd d:\petzMini
code .
```

### Passo 3: Instala extensão "Live Server"
1. VS Code → Extensions (Ctrl+Shift+X)
2. Procura "Live Server"
3. Instala a extensão por Ritwick Dey

### Passo 4: Roda o servidor local
1. Clica com direito em `index.html`
2. Seleciona "Open with Live Server"
3. Browser abre em `http://localhost:5500`

✅ **Pronto!** Site rodando localmente.

---

## 📁 Estrutura de Arquivos

```
petzMini/
│
├── index.html                          ← Página Principal
├── css/
│   └── styles.css                     ← Estilos (CSS completo)
├── js/
│   └── main.js                        ← JavaScript (funcionalidades)
├── assets/                            ← Fotos/Imagens (adicionar depois)
│   ├── logo.png                       (criar)
│   ├── hero-background.jpg            (criar)
│   └── services/                      (criar)
│       └── consulta-geral.jpg         (e mais 8...)
├── pages/
│   └── sobre.html                     ← Página sobre (exemplo)
│
├── README.md                          ← Documentação completa
├── GUIA_ASSETS_DESIGN.md              ← Guia de imagens/design
├── GUIA_IMPLEMENTACAO_DEPLOYMENT.md   ← Deploy/Otimizações
└── QUICK_START.md                     ← Este arquivo
```

---

## 🎨 Personalize Agora

### 1. Mude o Nome da Clínica
**Em index.html** (linhas 50-51):
```html
<!-- ANTES -->
<a href="index.html" class="navbar-logo">
    <div class="logo-icon">🐾</div>
    <span>My Petz Clinic</span>
</a>

<!-- DEPOIS -->
<a href="index.html" class="navbar-logo">
    <div class="logo-icon">🐾</div>
    <span>SUA CLÍNICA</span>
</a>
```

### 2. Mude o Endereço
**Em index.html** (procure "Avenida Principal, 1234"):
```html
<!-- Linha 349 (contato) -->
<p>
    Avenida Principal, 1234<br>        ← MUDE AQUI
    Centro - São Paulo, SP<br>
    CEP: 01234-567<br>
</p>

<!-- Linha 361 (footer) -->
<p>
    📍 Avenida Principal, 1234          ← E AQUI
    São Paulo, SP - 01234-567<br>
</p>
```

### 3. Mude o Telefone
**Em index.html** (procure "(11) 3456-7890"):
```html
<!-- Linha 352 (contato) -->
<strong>Geral:</strong> (11) 3456-7890  ← MUDE AQUI

<!-- Linha 362 (footer) -->
📞 (11) 3456-7890                      ← E AQUI
```

### 4. Mude o Email
**Em index.html** (procure "contato@mypetzvet.com"):
```html
<!-- Linha 357 -->
<strong>Geral:</strong> contato@mypetzvet.com  ← MUDE AQUI

<!-- Linha 364 -->
✉️ contato@mypetzvet.com                       ← E AQUI
```

### 5. Mude as Cores (Opcional)
**Em css/styles.css** (linhas 11-24):
```css
:root {
    --primary-color: #2563eb;      ← Azul principal
    --secondary-color: #1e40af;    ← Azul escuro
    --accent-color: #f59e0b;       ← Âmbar/Destaque
    /* ... resto das cores ... */
}
```

Mudar cor é fácil! Use:
- https://colorpicker.com
- Ou copie um código hex simples

---

## 📞 Informações a Atualizar

Procure e atualize TUDO que está fictício:

| Item | Localização | Valor Fictício | Seu Valor |
|------|-------------|----------------|-----------|
| Nome da Clínica | Header + Footer | "My Petz Clinic" | ___________ |
| Rua | Contato + Footer | "Avenida Principal, 1234" | ___________ |
| Cidade | Contato + Footer | "São Paulo, SP" | ___________ |
| CEP | Contato | "01234-567" | ___________ |
| Telefone | Contato + Footer | "(11) 3456-7890" | ___________ |
| WhatsApp | Contato + Footer | "(11) 98765-4321" | ___________ |
| Email | Contato + Footer | "contato@mypetzvet.com" | ___________ |
| Horários | Agendamento + Footer | "Seg-Sex 8-7PM" | ___________ |

---

## 🖼️ Adicione Imagens (Próximo Passo)

### Passo 1: Obter Imagens
Opções:
- Fotografar sua clínica real
- Usar stock photos: Unsplash, Pexels
- Contratar fotógrafo profissional
- Usar AI image generator: Midjourney, DALL-E

### Passo 2: Otimizar Imagens
1. Ir em https://tinypng.com
2. Drag & drop as imagens
3. Download das versões comprimidas

### Passo 3: Adicionar ao Projeto
```
Pasta assets/:
├── logo.png                 (40x40px, <20KB)
├── favicon.ico              (32x32px, <5KB)
├── hero-background.jpg      (1920x1080px, <500KB)
├── services/
│   ├── consulta-geral.jpg   (400x300px, <100KB cada)
│   ├── vacinacao.jpg
│   ├── laboratorio.jpg
│   └── ... (6 mais)
└── team/
    ├── dra-ana-silva.jpg    (300x350px, <150KB cada)
    ├── dr-carlos.jpg
    ├── dra-marina.jpg
    └── dra-patricia.jpg
```

### Passo 4: Implementar no HTML

**Exemplo - Hero Image**:
```html
<!-- Em styles.css, adicione: -->
.hero {
    background: 
        linear-gradient(135deg, rgba(37, 99, 235, 0.85), rgba(30, 64, 175, 0.85)),
        url('../assets/hero-background.jpg') center/cover no-repeat;
}
```

**Exemplo - Service Cards**:
```html
<!-- Em index.html, adicione imagens aos cards: -->
<div class="service-card">
    <img src="assets/services/consulta-geral.jpg" alt="Consulta Geral" class="service-image">
    <div class="service-icon">🏥</div>
    <h3>Consulta Geral</h3>
    <p>...</p>
</div>
```

**Exemplo - Team Photos**:
```html
<!-- Em pages/sobre.html: -->
<div class="team-card">
    <img src="../assets/team/dra-ana-silva.jpg" alt="Dra. Ana Silva" class="team-image">
    <h3>Dra. Ana Silva, MVD</h3>
    ...
</div>
```

---

## 🚀 Deploy em 10 Minutos (Netlify)

### Método 1: Arrastar e Soltar (Mais Fácil)

1. Ir em https://app.netlify.com/drop
2. Arrastar pasta `petzMini` para a página
3. Aguardar upload
4. Site fica online em URL aleatória

### Método 2: Git + GitHub (Automático)

```bash
# 1. Criar repositório GitHub (github.com/new)

# 2. Terminal local:
cd d:\petzMini
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/mypetzvet.git
git push -u origin main

# 3. No Netlify (app.netlify.com):
# Conectar GitHub → selecionar repo → Deploy

# 4. Ganhar domínio grátis (.netlify.com)
# Ou comprar domínio customizado
```

---

## 🔍 Testando o Site

### Checklist Rápido

```
[ ] Todos links funcionam (clica em Header, Footer)
[ ] Menu mobile abre/fecha
[ ] Formulário valida campos obrigatórios
[ ] Botões CTA levam aos destinos
[ ] Sem erros no console (F12)
[ ] Responsivo em mobile (F12 → Toggle device)
[ ] Imagens carregam
[ ] Sem links quebrados
```

### Testes Online Gratuitos

```
Mobile Friendly: 
https://search.google.com/test/mobile-friendly

PageSpeed Insights: 
https://pagespeed.web.dev

Wave (Acessibilidade): 
https://wave.webaim.org
```

---

## 📱 Testar em Variados Tamanhos

### Usar DevTools (F12)

```
Chrome/Edge:
1. Pressiona F12
2. Clica "Toggle device toolbar" (Ctrl+Shift+M)
3. Escolhe dispositivo: iPhone 12, iPad, Galaxy S21
4. Testa scroll e interações
```

### Tamanhos Recomendados

- **320px** (iPhone 5S)
- **375px** (iPhone 8/X)
- **768px** (iPad)
- **1024px** (Desktop pequena)
- **1920px** (Desktop grande)

---

## 🔒 Antes de Publicar

**Checklist Final**:

```
✓ Personalizações: Nome, endereço, telefone, email
✓ Imagens: Logo, hero, serviços, equipe (otimizadas)
✓ Conteúdo: Revisar gramática, atualizações
✓ Links: Todos funcionam, abrem em nova aba
✓ Formulários: Validação funciona
✓ Mobile: Testado em 3+ tamanhos
✓ Velocidade: PageSpeed > 90
✓ Google My Business: Criado e verificado
✓ Analytics: Código adicionado
✓ HTTPS: Ativado no hosting
```

---

## 📚 Guias Adicionais

| Arquivo | Conteúdo |
|---------|----------|
| **README.md** | Documentação técnica completa |
| **GUIA_ASSETS_DESIGN.md** | Fotos, ícones, cores, tipografia |
| **GUIA_IMPLEMENTACAO_DEPLOYMENT.md** | Deploy, SEO, integração serviços |
| **QUICK_START.md** | Este guia rápido |

---

## ❓ FAQs Rápidas

### P: Como adicionar nova página?
**R**: Copiar `index.html`, renomear como `nova-pagina.html`, colar em `pages/`, atualizar o nav.

```html
<li><a href="pages/nova-pagina.html" class="nav-link">Nova</a></li>
```

### P: Como mudar cor do header?
**R**: Em `css/styles.css`, linha 28: `--primary-color: #2563eb;`

### P: Como integrar formulário real?
**R**: Ver `GUIA_IMPLEMENTACAO_DEPLOYMENT.md` → Emailjs ou PHP

### P: Preciso de banco de dados?
**R**: Não! Site é completamente estático. Apenas adicione quando precisar de agendamento automático.

### P: Como otimizar para Google?
**R**: Ver `GUIA_IMPLEMENTACAO_DEPLOYMENT.md` → Google My Business + Schema Markup

### P: Quanto custa alojar?
**R**: 
- Netlify/Vercel: Free (grátis)
- Hostinger: $2-3/mês
- Domínio: $10-15/ano (Google Domains, Namecheap)

---

## 🎓 Recursos Úteis

### Aprender HTML/CSS
- https://codecademy.com
- https://www.w3schools.com
- https://developer.mozilla.org

### Otimizar Imagens
- https://tinypng.com
- https://squoosh.app
- https://imageoptim.com

### Testar Performance
- https://pagespeed.web.dev
- https://gtmetrix.com
- https://webpagetest.org

### SEO
- https://seoquake.com
- https://www.ubersuggest.com (grátis limitado)
- https://www.semrush.com/login

---

## 📞 Próximos Passos

### Esta Semana:
1. ✓ Ler este guia
2. ✓ Rodar site localmente
3. ✓ Atualizar textos/contatos
4. ✓ Adicionar logo (temporário ou final)

### Próximas 2 Semanas:
1. Fotografar clínica ou obter imagens
2. Otimizar imagens (TinyPNG)
3. Implementar imagens no site
4. Testar em múltiplos dispositivos
5. Corrigir qualquer erro

### Próximo Mês:
1. Deploy em Netlify/Vercel
2. Registrar domínio customizado
3. Configurar Google My Business
4. Setup Google Analytics
5. Ir live!

---

## 🎯 Success Checklist

```
□ Site rodando localmente
□ Informações personalizadas
□ Imagens adicionadas
□ Mobile testado
□ Publicado online
□ Google My Business ativo
□ Primeiro agendamento recebido
□ Primeiro comentário clientes
```

---

## 📧 Suporte

**Dúvidas sobre o código?**
- Procure em `README.md`
- Ou em `GUIA_ASSETS_DESIGN.md`
- Ou em `GUIA_IMPLEMENTACAO_DEPLOYMENT.md`

**Bloqueado em algo?**
- Google o erro
- Stack Overflow (tag: html, css, javascript)
- ChatGPT (prompt: descrevendo o problema)

---

## 🎉 Parabéns!

Você tem um website de clínica veterinária profissional pronto para uso.

**Agora é só:**
1. Personalizar
2. Adicionar fotos
3. Deploy
4. Começar a receber agendamentos!

---

**Status**: ✅ Pronto para Início
**Data**: Fevereiro 2026
**Versão**: 1.0 - Quick Start

**Transforme este blueprint em sua clínica veterinária! 🐾**
