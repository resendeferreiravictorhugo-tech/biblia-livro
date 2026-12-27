# Bíblia Livro

Bíblia em português em forma de livro físico para o Galaxy Z Fold8:
duas páginas com o aparelho aberto, uma fechado, páginas que viram
com a biblioteca StPageFlip, leitura contínua atravessando capítulos
e livros em sequência (terminou um livro, o próximo já começa).

- Abertura direta onde parou, índice dos 66 livros, busca por
  referência (ex.: João 3:16), tamanho de letra ajustável, marcadores.
- Audiobook: botão "Ouvir" lê os versículos em voz alta em português
  (voz do aparelho), com play/pausa, velocidade, destaque do
  versículo e virada automática, atravessando os 66 livros.
- Grifos: toque num versículo e escolha a cor do marca-texto;
  ficam salvos no aparelho, com lista em "Grifos".
- PWA instalável e offline: o texto completo (66 livros, 1.189
  capítulos) vai embutido em `biblia.json`; manifest, ícones e
  service worker guardam aplicativo + texto no aparelho, com botão
  "Baixar para ler offline" no índice. Tela cheia ao instalar.

Texto bíblico: Nova Bíblia Viva, edição aberta (Biblica® Open Nova
Bíblia Viva 2007, CC BY-SA 4.0), obtido via bible-api.com e
embutido no aplicativo — não é a NVI.

## Dados offline (v4)

O texto vai dividido por livro (`livro-00.json` … `livro-65.json`),
um arquivo pequeno por livro, para nenhum capítulo depender de baixar
a Bíblia inteira de uma vez. O service worker (`biblia-livro-v4`) busca
o `index.html` sempre na rede primeiro, guarda os livros em cache e
apaga caches de versões antigas na ativação.
