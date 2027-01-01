# timpim — site

A página do **timpim browser**, publicada em <https://enriquesouza.github.io/timpim/>.

A página é um `index.html` autocontido: CSS, JavaScript, fontes (Bricolage Grotesque e Nunito, SIL OFL 1.1)
e a captura da janela vão embutidos no arquivo. Abre direto do disco, sem servidor.

- `index.html` — a página inteira, com o texto-fonte em português.
- `i18n.js` — tradução para inglês, trocada em cima do HTML: botão PT/EN no topo, `?lang=en` ou `?lang=pt` na URL, preferência salva em `localStorage` e detecção pelo idioma do navegador (inglês abre em inglês; qualquer outro abre em português).
- `CNAME` — presente quando a página passa a responder em um domínio próprio.

O código do navegador não vive neste repositório; ele é um fork do [Servo](https://servo.org/)
mantido à parte. Tudo o que a página afirma sobre o navegador foi medido ou testado à mão;
os números vêm com a data e a máquina do teste.
