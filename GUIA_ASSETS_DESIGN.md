# GUIA DE ASSETS E DESIGN VISUAL
# My Petz Veterinary Clinic

## 📋 Sumário
1. Imagens Necessárias
2. Ícones e Elementos Visuais
3. Diretrizes de Fotografia
4. Guia de Marca
5. Cores e Tipografia
6. Implementação de Imagens

---

## 📸 Imagens Necessárias

### 1. Logotipo (Header)
**Localização**: `assets/logo.png` ou `assets/logo.svg`

**Especificações**:
- Formato: PNG (com transparência) ou SVG
- Tamanho recomendado: 200x200px mínimo
- Usos:
  - Logo principal no header (40x40px)
  - Favicon (16x16px, 32x32px)
  - Social media (200x200px)

**Descrição Visual**:
- Pata de animal (🐾)
- Incorporar cores primárias (azul #2563eb e âmbar #f59e0b)
- Estilo: Moderno, profissional, amigável

**Alternativas**:
- Logo com texto
- Logo sem texto (apenas símbolo)
- Versão vertical
- Versão para fundo escuro

---

### 2. Hero Image (Banner Principal)
**Localização**: `assets/hero-background.jpg`

**Especificações**:
- Dimensões: 1920x1080px mínimo
- Peso: < 500KB (otimizado)
- Formato: JPEG comprimido

**Descrição Visual**:
**Opção A - Clínica Moderna**:
- Foto da clínica por dentro com equipamentos modernos
- Recepção limpa e bem iluminada
- Cores: Tons brancos, azuis claros

**Opção B - Pets Felizes**:
- Cachorro e gato juntos em ambiente clínico
- Veterinária atendendo com cuidado
- Expressão de confiança e segurança

**Opção C - Abstrato/Gradiente**:
- Gradiente azul (#2563eb → #1e40af)
- Overlay com padrão geométrico suave
- Elementos de pata/médico distribuídos

**CSS Alternativo** (sem imagem):
```css
.hero {
    background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
    /* Já implementado no CSS */
}
```

---

### 3. Imagens de Serviços
**Localização**: `assets/services/`

**Imagens Necessárias** (9 serviços):

#### 3.1 Consulta Geral
- `consulta-geral.jpg`
- Veterinária consultando cão/gato
- Estetoscópio, ambiente clínico
- Dimensão: 400x300px

#### 3.2 Vacinação
- `vacinacao.jpg`
- Injeção segura de vacinação
- Pet tranquilo
- Dimensão: 400x300px

#### 3.3 Exames Laboratoriais
- `laboratorio.jpg`
- Microscópio, tubos de ensaio
- Equipamento de análise
- Dimensão: 400x300px

#### 3.4 Cirurgias
- `cirurgia.jpg`
- Centro cirúrgico com equipamento
- Não mostrar sangue/procedimento íntimo
- Profissionalismo e limpeza
- Dimensão: 400x300px

#### 3.5 Limpeza Dentária
- `limpeza-dental.jpg`
- Dentes limpos de cão
- Ferramentas odontológicas
- Sorriso feliz
- Dimensão: 400x300px

#### 3.6 Ultrassom e Radiografia
- `ultrassom.jpg`
- Máquina de ultrassom em uso
- Monitor mostrando imagem
- Cão tranquilo
- Dimensão: 400x300px

#### 3.7 Banho e Tosa
- `banho-tosa.jpg`
- Pet sendo higienizado
- Secador, tesoura, produtos
- Após banho: pet feliz
- Dimensão: 400x300px

#### 3.8 Internação
- `internacao.jpg`
- Jaula/acomodação confortável
- Ambiente limpo e bem iluminado
- Pet descansando
- Dimensão: 400x300px

#### 3.9 Emergência
- `emergencia.jpg`
- Veterinária atendendo urgência
- Dedição e profissionalismo
- Ambiente bem equipado
- Dimensão: 400x300px

---

### 4. Fotos de Equipe
**Localização**: `assets/team/`

**Por Veterinário**:
- `dra-ana-silva.jpg` - Tamanho: 300x350px
- `dr-carlos-mendes.jpg` - Tamanho: 300x350px
- `dra-marina-costa.jpg` - Tamanho: 300x350px
- `dra-patricia-oliveira.jpg` - Tamanho: 300x350px

**Especificações de Foto**:
- Headshot profissional
- Fondomínimo branco ou neutro
- Olhar para câmera, sorriso genuíno
- Tipo: JPEG, qualidade alta
- Peso: < 200KB por imagem
- Usar em cards da equipe

---

### 5. Business Location / Google Maps Thumbnail
**Localização**: `assets/location.jpg`

**Especificações**:
- Fachada da clínica
- Placa com nome bem visível
- Entrada clara
- Iluminação natural boa
- Dimensão: 800x600px

---

### 6. Certificações e Acreditações
**Localização**: `assets/certificates/` (futura)

**Recomendados**:
- Logo CRMV (Conselho Regional de Medicina Veterinária)
- Certificações de especialização
- Selos de qualidade
- Tamanho: 100x100px a 200x200px

---

### 7. Favicon
**Localização**: `assets/favicon.ico`

**Especificações**:
- Tamanho: 16x16px, 32x32px, 64x64px
- Formato: ICO ou PNG
- Deve ser versão pequena do logo
- Tema: Pata ou símbolo clínico

**Como gerar**:
```html
<!-- No <head> de index.html -->
<link rel="icon" type="image/png" href="assets/favicon-32x32.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
```

---

## 🎨 Ícones e Elementos Visuais

### Abordagens Implementadas

#### Abordagem 1 - Emoji (ATUAL)
```javascript
// Utiliza emojis diretamente
🏥 💊 🔬 ⚕️ 🦷 🖼️ 🛁 🏠 👨‍⚕️
📍 📞 📧 🕐 ❤️ ⭐ 🤝 🚀
```

**Vantagens**:
- Sem necessidade de arquivos externos
- Carregamento instantâneo
- Funciona em todos navegadores
- SEO-friendly

**Desvantagens**:
- Menos customizável
- Aparência pode variar por SO

#### Abordagem 2 - Ícones SVG (RECOMENDADO)
**Bibliotecas**:
- [Font Awesome](https://fontawesome.com/)
- [Feather Icons](https://feathericons.com/)
- [Material Design Icons](https://fonts.google.com/icons)

**Exemplo de Implementação**:
```html
<!-- Adicionar no <head> -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- Usar no HTML -->
<i class="fas fa-hospital"></i>         <!-- 🏥 Ícone hospital -->
<i class="fas fa-syringe"></i>          <!-- 💊 Ícone seringa -->
<i class="fas fa-microscope"></i>       <!-- 🔬 Ícone microscópio -->
```

**Alternativa - Icons8**:
```html
<img src="https://img.icons8.com/color/96/000000/veterinarian.png" alt="Veterinário">
```

---

### Ícones Recomendados por Serviço

| Serviço | Emoji | Font Awesome | Descrição |
|---------|-------|--------------|-----------|
| Consulta | 🏥 | `fa-hospital` | Hospital/clínica |
| Vacinação | 💊 | `fa-syringe` | Seringa/vacina |
| Exames | 🔬 | `fa-microscope` | Microscópio |
| Cirurgia | ⚕️ | `fa-stethoscope` | Estetoscópio |
| Dentária | 🦷 | `fa-tooth` | Dente |
| Radiografia | 🖼️ | `fa-x-ray` | Raio-X |
| Banho/Tosa | 🛁 | `fa-water` | Água |
| Internação | 🏠 | `fa-bed` | Cama |
| Emergência | 👨‍⚕️ | `fa-user-doctor` | Médico |

---

## 📷 Diretrizes de Fotografia

### 1. Fotografia de Clínica
**O que Fotografar**:
- Recepção acolhedora
- Sala de atendimento limpa
- Centro cirúrgico profissional
- Equipamentos modernos
- Área de internação confortável
- Equipe trabalhando

**O QUE NÃO Fotografar**:
- Proprietários sem consentimento escrito
- Animais em sofrimento
- Procedimentos invasivas em detalhe
- Ambiente desorganizado
- Lixo ou materiais utilizados

**Melhores Horários**:
- Manhã (luz natural boa)
- Evitar contraluz
- Usar tripé para evitar desfoque

---

### 2. Fotografia de Animais
**Pose**:
- Rosto para câmera ou em perfil
- Expressão natural/calma
- Pet descansado e confortável

**Iluminação**:
- Luz natural preferencialmente
- 3/4 frontal (flattering)
- Evitar sombras duras

**Background**:
- Ambiente clínico limpo
- Cor neutra or degradê suave
- Foco no animal (blur background)

---

### 3. Fotografia da Equipe
**Dress Code**:
- Uniforme clínico (jaleco branco)
- Visual profissional
- Nametag opcional

**Pose**:
- Olhar direto para câmera
- Sorriso genuíno
- Relaxado, não rígido

**Estúdio**:
- Background branco ou cinza claro
- Iluminação profissional (3 pontos)
- Altura dos olhos do fotógrafo

---

## 🏷️ Guia de Marca

### Nome da Marca
**Nome Oficial**: "My Petz Veterinary Clinic"
**Abreviação**: "My Petz Vet" ou "MPVC"
**Tagline**: "Cuidado Especializado para Seus Pets" (opcional)

### Variações de Logo

#### Logo Primário
- Completo com texto e símbolo
- Uso padrão para web e print
- Cores completas

#### Logo Secundário
- Apenas símbolo (pata ou iniciais)
- Favicon, app icon, social media
- Tipicamente quadrado

#### Logo Monocolor
- Versão em preto (para documentos)
- Versão em branco (para fundos escuros)
- Sem variação de cores

---

### Espaço em Branco (Clearspace)
Manter mínimo de 20px de espaço vazio ao redor do logo em web.

---

### Aplicações de Marca

#### Papel Timbrado
- Logo no topo esquerdo
- Dados de contato no rodapé
- Tamanho A4

#### Cartão de Visita
- Logo 1cm x 1cm
- Dados: nome, especialidade, contato
- Tamanho padrão: 9cm x 5cm

#### Uniforme/Jaleco
- Logo 8cm x 8cm no peito esquerdo
- Disponível em branco/azul

#### Carro/Ambulância
- Logo lateral + telefone em adesivo
- Contato bem visível

---

## 🎨 Cores e Tipografia (Implementada)

### Sistema de Cores CSS
```css
:root {
    --primary-color: #2563eb;        /* Azul confiança */
    --secondary-color: #1e40af;      /* Azul profundo */
    --accent-color: #f59e0b;         /* Âmbar destaque */
    --text-dark: #1f2937;            /* Texto primário */
    --text-light: #6b7280;           /* Texto secundário */
    --bg-light: #f9fafb;             /* Fundo claro */
    --bg-white: #ffffff;             /* Branco puro */
    --border-color: #e5e7eb;         /* Bordas */
    --success-color: #10b981;        /* Sucesso/Aprovado */
    --warning-color: #ef4444;        /* Aviso/Erro */
}
```

### Escala Tipográfica
```
H1 (Seção): 2.5rem / 40px
H2 (Título): 2rem / 32px
H3 (Subtítulo): 1.5rem / 24px
Body (Padrão): 1rem / 16px
Small (Legenda): 0.875rem / 14px
```

---

## 💻 Implementação de Imagens

### 1. Adicionar Imagens ao CSS Hero

**Substitua**:
```css
.hero {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
}
```

**Por**:
```css
.hero {
    background: 
        linear-gradient(135deg, rgba(37, 99, 235, 0.85), rgba(30, 64, 175, 0.85)),
        url('assets/hero-background.jpg') center/cover no-repeat;
}
```

### 2. Adicionar Imagens aos Service Cards

**HTML Modificado**:
```html
<div class="service-card">
    <img src="assets/services/consulta-geral.jpg" alt="Consulta Geral" class="service-image">
    <div class="service-icon">🏥</div>
    <h3>Consulta Geral</h3>
    <p>...</p>
</div>
```

**CSS Adicional**:
```css
.service-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 0.75rem 0.75rem 0 0;
    margin: -2rem -2rem 1rem -2rem;
}
```

### 3. Adicionar Fotos da Equipe

**HTML Modificado**:
```html
<div class="team-card">
    <img src="assets/team/dra-ana-silva.jpg" alt="Dra. Ana Silva" class="team-image">
    <h3>Dra. Ana Silva, MVD</h3>
    <p class="team-specialty">Clínica Geral e Cirurgias</p>
    ...
</div>
```

**CSS Adicional**:
```css
.team-image {
    width: 200px;
    height: 200px;
    object-fit: cover;
    border-radius: 50%;
    margin: -2rem auto 1rem;
    border: 4px solid var(--accent-color);
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}
```

### 4. Lazy Loading (Performance)

**HTML**:
```html
<img 
    src="assets/services/consulta.jpg" 
    alt="Consulta" 
    loading="lazy"
    width="400" 
    height="300"
>
```

### 5. Otimização de Imagens

**Ferramentas Recomendadas**:
- **TinyPNG/TinyJPG**: https://tinypng.com
- **Squoosh**: https://squoosh.app
- **ImageOptim**: https://imageoptim.com

**Targets**:
- Hero: < 500KB
- Service Cards: < 100KB cada
- Team Photos: < 150KB cada

---

## 🎯 Checklist de Assets

### Antes de Publicar
- [ ] Logo em PNG e SVG criado
- [ ] Favicon gerado
- [ ] Hero image (1920x1080) otimizado
- [ ] 9 imagens de serviços (400x300) criadas
- [ ] 4 fotos de equipe (300x350) profissionais
- [ ] Foto de localização externa 800x600
- [ ] Todas imagens comprimidas
- [ ] Alt text adicionado em todas imagens
- [ ] Dimensões corretas em CSS
- [ ] Responsive images testadas
- [ ] Mobile loading test executado

---

## 📊 Resumo de Dimensões

| Item | Dimensão | Peso | Formato |
|------|----------|------|---------|
| Logo Principal | 200x200 | <50KB | PNG/SVG |
| Favicon | 32x32 | <10KB | ICO/PNG |
| Hero Image | 1920x1080 | <500KB | JPEG |
| Service Cards | 400x300 | <100KB | JPEG |
| Team Photos | 300x350 | <150KB | JPEG |
| Location Photo | 800x600 | <200KB | JPEG |

---

## 🔗 Links Úteis

- **Design Tools**: Figma, Adobe XD, Canva
- **Image Optimization**: TinyPNG, Squoosh, ImageOptim
- **Icon Libraries**: Font Awesome, Feather, Material Icons
- **Stock Photos**: Unsplash, Pexels, Pixabay

---

**Última Atualização**: Fevereiro 2026
**Status**: Guia Completo | Pronto para Implementação
