# 🎵 1001 Discos para Ouvir Antes de Morrer — Coleção Interativa

Uma aplicação web moderna e interativa baseada na famosa lista do livro *"1001 Albums You Must Hear Before You Die"*. Este projeto permite explorar a coleção, ouvir prévias, avaliar e anotar cada álbum, e acompanhar seu progresso — tudo com uma interface elegante e responsiva.

> A lista reúne **1040 álbuns**, somando as edições revisadas do livro.

## 🚀 Demonstração

Visualize o projeto ao vivo aqui: <a href="https://eusouleoandrade.github.io/1001-discos/" target="_blank">https://eusouleoandrade.github.io/1001-discos/</a>

## ✨ Funcionalidades

### Explorar
- **Coleção completa**: navegue pelos 1040 discos com capas, ano e posição na lista.
- **Busca em tempo real**: sem se preocupar com acentos ou ordem das palavras, encontre por álbum, artista, ano, `#número` ou pelo conteúdo das suas anotações.
- **Filtros**: por década (1950 até 2010+), 17 gêneros musicais, destaque **Brasil** (12 álbuns) e status.
- **Status**: todos, não ouvidos, já ouvidos, curtidos, avaliados ou com anotação.
- **Ordenação**: ordem do livro, mais antigos, mais recentes, artista (A–Z), álbum (A–Z) ou melhor avaliados.
- **Disco sorteado**: a página abre com uma sugestão ainda não ouvida; toque em **Sortear** para trocar.

### Ouvir
- **Player de prévias**: mini-player fixo com trechos de 30s, controles de play/pause, faixa anterior/próxima e barra de progresso.
- **Tela bloqueada**: mostra faixa, artista e capa, com os comandos de tocar, pausar e trocar de faixa.
- **Lista de faixas**: tracklist completa com duração, clicável para tocar a prévia.
- **Abrir em streaming**: links diretos para o álbum completo no Deezer, Spotify, Apple Music, YouTube Music e Qobuz (no Qobuz, o link abre a busca pelo álbum).

### Acompanhar
- **Marcar como ouvido** e acompanhar o progresso na barra do topo.
- **Curtir** (♥) e **avaliar de 1 a 5 estrelas** (★).
- **Resumos e anotações**: escreva suas impressões, contexto histórico ou faixa favorita — salvo automaticamente.
- **Backup**: baixe seu progresso em um arquivo e restaure em outro aparelho; restaurar soma ao que já existe, sem apagar nada.
- **Painel de estatísticas**: totais de ouvidos, curtidos, avaliados e com resumo.

### Compartilhar
- **Link direto para cada disco**: o botão de compartilhar, nos detalhes, abre o menu do celular ou copia o link no computador. Quem recebe já cai no disco.

### Interface
- **Feita para o celular**: barra de navegação inferior, filtros em folha deslizante, detalhes que fecham arrastando ou com o botão voltar.
- **Animações**: o vinil sai da capa, a capa gira como disco enquanto toca, e tudo respeita a opção de reduzir movimento do sistema.
- **Na tela inicial**: use "Adicionar à Tela de Início" para abrir em tela cheia, com ícone próprio.
- **Sem internet**: depois da primeira visita, a lista, suas marcações e anotações abrem offline (as prévias precisam de conexão).
- **Modo escuro/claro** com alternância manual.
- **Persistência local**: todo o seu progresso fica salvo no navegador (LocalStorage), sem necessidade de login ou backend.
- **Design responsivo**: otimizado para desktop e dispositivos móveis.

## 🛠️ Tecnologias Utilizadas

- **HTML5**: estrutura semântica, em arquivo único.
- **Vanilla CSS**: estilização personalizada com variáveis CSS para suporte a temas.
- **JavaScript (ES6+)**: lógica de filtragem, busca, player e manipulação do DOM — sem frameworks nem build step.
- **LocalStorage API**: salva progresso, curtidas, notas e avaliações sem backend.
- **API do Deezer** (via JSONP): fornece capas, listas de faixas e as prévias de 30s.
- **API de busca do iTunes** (via JSONP): reserva para capas que o Deezer não encontra e fonte dos links diretos do Apple Music.
- **Google Fonts**: Bricolage Grotesque (títulos) e Figtree (interface).

> ⚠️ As capas e prévias vêm da API pública do Deezer, então o app **precisa de conexão com a internet** para carregá-los. Sem rede, a lista continua navegável e suas anotações seguem acessíveis, mas as capas aparecem como vinis genéricos. O botão **Recarregar capas**, no rodapé, força uma nova tentativa.

## 📦 Como rodar localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/eusouleoandrade/1001-discos.git
   ```
2. Navegue até a pasta do projeto:
   ```bash
   cd 1001-discos
   ```
3. Abra o arquivo `index.html` em seu navegador.

Para servir via HTTP local (recomendado, evita restrições do protocolo `file://`):

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## 🌐 Deploy no GitHub Pages

Este projeto está configurado para ser servido via GitHub Pages. Para atualizar o deploy:

1. Certifique-se de que o arquivo principal se chama `index.html`.
2. Faça o push para a branch `main`.
3. Ative o GitHub Pages em **Settings > Pages** no seu repositório.

## ✒️ Créditos

Projeto feito para entusiastas de música, com foco em usabilidade no celular. Inspirado no livro *1001 Albums You Must Hear Before You Die*, editado por Robert Dimery. Capas, faixas e prévias fornecidas pela [API do Deezer](https://developers.deezer.com/api), com a API de busca do iTunes como reserva para capas e fonte dos links do Apple Music.

---
Desenvolvido por [Leandro Andrade](https://github.com/eusouleoandrade)
