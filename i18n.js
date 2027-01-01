/* timpim landing page — English translations for the Portuguese source.
 * The HTML keeps Portuguese as the source of truth; this script swaps text
 * nodes, a few attributes, the title and the meta description when the
 * visitor picks English (button, ?lang=en or an English browser locale).
 * Exposes window.timpimT(pt) for strings set from JavaScript (copy button).
 */
(function () {
  'use strict';

  var EN = {
    'timpim — um navegador que não é Chromium': 'timpim — a browser that is not Chromium',
    'Pular para o conteúdo': 'Skip to content',
    'Por que': 'Why',
    'Na prática': 'In practice',
    'Comparativo': 'Comparison',
    'Estado atual': 'Current state',
    'Perguntas': 'Questions',
    'timpim · navegador · versão 0.2': 'timpim · browser · version 0.2',
    'Um navegador': 'A browser',
    'que não é': 'that is not',
    'O timpim é construído sobre o Servo, um motor independente escrito em Rust. Ele foi feito para gastar pouca memória, devolver o que não está usando e não pedir nada em troca: nem conta, nem anúncios, nem telemetria.': 'timpim is built on Servo, an independent engine written in Rust. It is made to use little memory, give back what it is not using and ask for nothing in return: no account, no ads, no telemetry.',
    'Ver o que muda na prática': 'See what changes in practice',
    'Por que não ser mais um Chromium': 'Why not be another Chromium',
    'A aba nova do timpim, capturada do aplicativo rodando.': "timpim's new tab, captured from the running app.",
    'Por que mais um navegador': 'Why another browser',
    'Trocar de navegador quase nunca é trocar de motor.': 'Switching browsers almost never means switching engines.',
    'Chrome, Edge, Brave, Opera e Vivaldi são interfaces diferentes sobre o mesmo motor, o Blink do Chromium. Quando um motor só decide como a web inteira funciona, todo mundo herda as mesmas escolhas.': "Chrome, Edge, Brave, Opera and Vivaldi are different interfaces over the same engine, Chromium's Blink. When a single engine decides how the whole web works, everyone inherits the same choices.",
    'motor Blink': 'Blink engine',
    'motor Servo, escrito em Rust': 'Servo engine, written in Rust',
    'independente': 'independent',
    'Firefox (Gecko) e Safari (WebKit) são os outros dois motores em uso. O timpim é o quarto caminho: um navegador construído sobre um motor independente e de código aberto, cujo código se compila no próprio computador.': 'Firefox (Gecko) and Safari (WebKit) are the other two engines in use. timpim is the fourth path: a browser built on an independent, open-source engine whose code compiles on your own computer.',
    'O que o timpim faz diferente hoje.': 'What timpim does differently today.',
    'Nada aqui é plano: é comportamento do navegador rodando no Mac do autor, com os números medidos.': "Nothing here is a plan: it is the behaviour of the browser running on the author's Mac, with measured numbers.",
    '01 · Memória': '01 · Memory',
    'A memória volta para o sistema quando a aba para.': 'Memory goes back to the system when the tab stops.',
    'Um minuto sem tocar, sem som e sem carregar, e a aba é descartada: a página sai da memória e o sistema fica com esse espaço de volta. Quando você volta, ela recarrega na mesma página em que estava.': 'A minute untouched, silent and not loading, and the tab is discarded: the page leaves memory and the system gets that space back. When you return, it reloads on the same page where you left it.',
    'de heap depois do descarte': 'of heap after discarding',
    'teste interno de 30/12/2026, em um MacBook Pro M3 Max; em 01/01/2027, o repouso depois de cinco páginas caiu de 1,88 GB para 821 MB': 'internal test 30/12/2026, on a MacBook Pro M3 Max; on 01/01/2027, the idle footprint after five pages dropped from 1.88 GB to 821 MB',
    '02 · Rede': '02 · Network',
    'Sua rede local não fica exposta.': 'Your local network is not exposed.',
    'Uma página de fora não alcança a impressora, a câmera nem o roteador da sua rede: pedidos feitos por sites a endereços da rede local são recusados por padrão. Só chega lá um endereço que você abrir você mesmo.': 'A page from outside cannot reach the printer, the camera or the router on your network: requests made by sites to local network addresses are refused by default. Only an address you open yourself gets there.',
    '03 · Privacidade': '03 · Privacy',
    'Sem conta, sem anúncios, sem telemetria.': 'No account, no ads, no telemetry.',
    'Não pede login, não tem loja de anúncios nem programa de recompensas, e não há módulo de telemetria no código. O histórico fica no seu computador.': 'No login, no ad store or rewards programme, and no telemetry module in the code. History stays on your computer.',
    '04 · Motor': '04 · Engine',
    'Independente e escrito em Rust.': 'Independent and written in Rust.',
    'Fora do Blink. São cerca de': 'Outside Blink. There are about',
    '620 mil': '620 thousand',
    'linhas de Rust, sem contar dependências externas, numa linguagem que elimina em tempo de compilação os erros de memória mais comuns, como usar memória já liberada.': 'lines of Rust, excluding external dependencies, in a language that eliminates at compile time the most common memory errors, such as use-after-free.',
    '05 · Licença': '05 · License',
    'Motor de código aberto.': 'Open-source engine.',
    'O Servo é MPL-2.0, e não há acordo de usuário nem serviço de nuvem por trás. O código do fork está publicado em github.com/enriquesouza/timpim-browser; o instalador ainda não é público.': "Servo is MPL-2.0, and there is no user agreement or cloud service behind it. The fork's code is published at github.com/enriquesouza/timpim-browser; the installer is not public yet.",
    'O que acontece com uma aba parada': 'What happens to an idle tab',
    'Agora': 'Now',
    'Aba ativa': 'Active tab',
    'A página fica inteira na memória, pronta para responder.': 'The whole page stays in memory, ready to respond.',
    '1 minuto': '1 minute',
    'Aba descartada': 'Tab discarded',
    'Sem toque, sem som e sem carregamento, ela sai da memória.': 'Without touch, sound or loading, it leaves memory.',
    '+ 3 segundos': '+ 3 seconds',
    'Memória devolvida': 'Memory returned',
    'O navegador pede ao sistema que recolha as páginas liberadas.': 'The browser asks the system to reclaim the freed pages.',
    'Quando você volta': 'When you return',
    'Recarrega do histórico': 'Reloads from history',
    'A aba reaparece na página em que você a deixou.': 'The tab reappears on the page where you left it.',
    'Antes do descarte': 'Before discarding',
    'Depois do descarte': 'After discarding',
    'Heap de uma aba com 150 mil elementos, antes e depois de ser descartada. Uma execução, medida com a ferramenta': 'Heap of a tab with 150 thousand elements, before and after being discarded. One run, measured with the',
    'do macOS; o método está nas perguntas, abaixo.': 'tool on macOS; the method is in the questions below.',
    'O que muda de um para o outro.': 'What changes from one to the other.',
    'Só o que dá para conferir. Onde o timpim perde, está escrito do mesmo jeito.': 'Only what can be checked. Where timpim loses, it is written the same way.',
    'Chrome, Edge, Opera e Vivaldi compartilham o motor; o Chrome e o Brave representam esse grupo na tabela.': 'Chrome, Edge, Opera and Vivaldi share the engine; Chrome and Brave represent that group in the table.',
    'Critério': 'Criterion',
    'Motor': 'Engine',
    'Linguagem do motor': 'Engine language',
    'C++ e Rust': 'C++ and Rust',
    'Quem mantém': 'Maintained by',
    'Projeto independente': 'Independent project',
    'Anúncios dentro do navegador': 'Ads inside the browser',
    'Não tem': 'None',
    'Opcional (Brave Ads)': 'Optional (Brave Ads)',
    'Sugestões patrocinadas, desativáveis': 'Sponsored suggestions, can be turned off',
    'Conta para usar': 'Account required',
    'Não precisa': 'Not required',
    'Sincronização na nuvem': 'Cloud sync',
    'Ainda não tem': 'Not yet',
    'Tem, com conta Google': 'Yes, with a Google account',
    'Tem, sem conta': 'Yes, without an account',
    'Tem, com conta Mozilla': 'Yes, with a Mozilla account',
    'Extensões': 'Extensions',
    'Ainda não rodam': 'Not supported yet',
    'Aba parada devolve memória': 'Idle tab returns memory',
    'Sim, após 1 minuto': 'Yes, after 1 minute',
    'Sim (Economia de memória)': 'Yes (Memory Saver)',
    'Sim, quando a memória está baixa': 'Yes, when memory is low',
    'Sistemas com versão pronta hoje': 'Systems with a build today',
    'O que já funciona, e o que ainda não.': 'What works already, and what does not yet.',
    'Versão 0.2: um navegador de verdade, ainda longe de substituir o principal. Cada item abaixo foi testado no Mac do autor em 1º de janeiro de 2027.': "Version 0.2: a real browser, still far from replacing the main one. Each item below was tested on the author's Mac on 1 January 2027.",
    'Já funciona': 'Works already',
    'Navegar, usar abas, formulários e menus suspensos': 'Browsing, tabs, forms and dropdown menus',
    'YouTube com som e busca, X/Twitter, vídeo e áudio': 'YouTube with sound and search, X/Twitter, video and audio',
    'WebGL, mapas (MapLibre) e Canvas 2D': 'WebGL, maps (MapLibre) and Canvas 2D',
    'IndexedDB, WebStorage e cofre de senhas em redb (Rust)': 'IndexedDB, WebStorage and password vault on redb (Rust)',
    'Abas descartadas, com a memória devolvida ao sistema': 'Discarded tabs, with memory returned to the system',
    'CSS moderno: :has(), text-wrap, line-clamp, aspect-ratio e backdrop-filter': 'Modern CSS: :has(), text-wrap, line-clamp, aspect-ratio and backdrop-filter',
    'Recém-chegado, em teste manual: geolocalização pelo CoreLocation do macOS.': 'New arrival, under manual testing: geolocation through macOS CoreLocation.',
    'Ainda não': 'Not yet',
    'JavaScript tão rápido quanto o do Chrome: hoje é a maior distância': 'JavaScript as fast as Chrome: today the biggest gap',
    'Extensões (as do Chrome não rodam)': 'Extensions (Chrome extensions do not run)',
    'Sincronizar senhas, histórico e abas entre dispositivos': 'Syncing passwords, history and tabs across devices',
    'Partes do CSS moderno: consultas de contêiner, mask-image, scroll-snap, content-visibility, color-mix e múltiplas colunas': 'Parts of modern CSS: container queries, mask-image, scroll-snap, content-visibility, color-mix and multiple columns',
    'APIs recentes: WebGPU, WebCodecs, visualViewport': 'Recent APIs: WebGPU, WebCodecs, visualViewport',
    'Versões para Windows e Linux, e instalador assinado para Mac': 'Windows and Linux versions, and a signed Mac installer',
    'A seguir': 'Next',
    'O caminho até virar o navegador principal.': 'The road to becoming the main browser.',
    'Sem datas prometidas. A ordem é o compromisso.': 'No promised dates. The order is the commitment.',
    'Instalador para Mac.': 'Mac installer.',
    'Baixar, arrastar para Aplicativos, abrir.': 'Download, drag to Applications, open.',
    'Menos memória por aba.': 'Less memory per tab.',
    'A meta é 50 MB por aba; hoje ainda não chegamos lá.': 'The goal is 50 MB per tab; we are not there yet.',
    'JavaScript mais rápido.': 'Faster JavaScript.',
    'Fechar a distância para o Chrome.': 'Close the gap to Chrome.',
    'CSS moderno e as APIs que faltam.': 'Modern CSS and the missing APIs.',
    'Os itens da lista ao lado.': 'The items in the list beside it.',
    'Extensões e sincronização.': 'Extensions and sync.',
    'Sem conta obrigatória.': 'No account required.',
    'Windows e Linux.': 'Windows and Linux.',
    'O motor já tem versões para esses sistemas; empacotar e testar o timpim neles é o que falta.': 'The engine already has builds for those systems; packaging and testing timpim on them is what is left.',
    'Escrito em Rust': 'Written in Rust',
    'O que é Rust, e o que não é.': 'What is Rust, and what is not.',
    'Existem navegadores se anunciando como “100%” isto ou aquilo. Preferimos mostrar as camadas.': 'Some browsers advertise themselves as “100%” this or that. We prefer to show the layers.',
    'O motor e a maior parte da mídia': 'The engine and most of the media stack',
    'Layout, CSS, HTML, rede, composição na GPU, interface, armazenamento em redb e o caminho Rust de mídia: demux MP4, Symphonia, cpal, VideoToolbox e AVFoundation.': 'Layout, CSS, HTML, networking, GPU compositing, UI, redb storage and the Rust media path: MP4 demux, Symphonia, cpal, VideoToolbox and AVFoundation.',
    'a maior parte': 'most of it',
    'O SpiderMonkey, o mesmo motor de JavaScript do Firefox, com o ICU.': 'SpiderMonkey, the same JavaScript engine as Firefox, with ICU.',
    'um componente': 'one component',
    'O que ainda falta migrar': 'What still has to move to Rust',
    'O GStreamer para formatos sem caminho em Rust (VP9, Opus, WebM, MSE), o TLS (aws-lc), o SQLite só para ler dados antigos e o jemalloc.': 'GStreamer for formats without a Rust path (VP9, Opus, WebM, MSE), TLS (aws-lc), SQLite only to read old data, and jemalloc.',
    'o resto': 'the rest',
    'Ficha técnica': 'Technical sheet',
    'Versão': 'Version',
    'Identificador': 'Identifier',
    'Requer': 'Requires',
    'macOS 13 ou mais novo, com chip Apple Silicon': 'macOS 13 or newer, on Apple Silicon',
    'Perfil': 'Profile',
    'Uma pasta própria, separada de qualquer outro navegador': 'Its own folder, separate from any other browser',
    'Aparece': 'It says',
    'porque os sites escolhem a página que servem pelo user agent; dizer que é da família do Firefox evita receber versões feitas só para o Chrome. O': 'because sites choose the page they serve based on the user agent; claiming to be in the Firefox family avoids getting versions made only for Chrome. The',
    'é o que identifica o navegador de verdade.': 'is what identifies the real browser.',
    'Copiar': 'Copy',
    'A linha timpim': 'The timpim line',
    'Dois produtos, o mesmo fantasminha.': 'Two products, the same little ghost.',
    'O timpim nasceu como assistente de IA. O navegador é o segundo da linha: um para perguntar, outro para navegar, feitos para trabalhar sem pedir os seus dados.': 'timpim was born as an AI assistant. The browser is the second in the line: one to ask, one to browse, both made to work without asking for your data.',
    'O assistente de IA da linha: ele busca a resposta nos grandes modelos e traz para o seu aparelho.': 'The AI assistant of the line: it brings the answer from the large models to your device.',
    'Visitar aizzy.ai': 'Visit aizzy.ai',
    'Este. Um navegador independente, escrito em Rust, que devolve a memória e não pede nada em troca.': 'This one. An independent browser, written in Rust, that returns memory and asks for nothing in return.',
    'Você está aqui': 'You are here',
    'O que costumam perguntar.': 'What people usually ask.',
    'Já dá para usar como navegador principal?': 'Can I use it as my main browser yet?',
    'Para a maioria das pessoas, ainda não. Falta o que está na lista “Ainda não”: velocidade de JavaScript, extensões e sincronização pesam no dia a dia. E há sites que o autor ainda não testou, como bancos, Google Docs, WhatsApp Web e serviços com vídeo protegido por DRM. Hoje ele serve como segundo navegador, para acompanhar de perto um motor que não é o de sempre.': 'For most people, not yet. What is in the “Not yet” list is missing: JavaScript speed, extensions and sync weigh heavily day to day. And there are sites the author has not tested yet, such as banks, Google Docs, WhatsApp Web and DRM-protected video services. Today it works as a second browser, to follow closely an engine that is not the usual one.',
    'É 100% Rust?': 'Is it 100% Rust?',
    'Não. O motor, o armazenamento (redb no lugar do SQLite) e boa parte da mídia já são Rust. O JavaScript roda no SpiderMonkey (C++), o GStreamer (C) ainda cobre formatos sem caminho em Rust (VP9, Opus, WebM), e sobra C/C++ no TLS (aws-lc), no ANGLE, no jemalloc e na sanitização de fontes (OTS). Dizer “100% Rust” seria bonito e falso.': 'No. The engine, the storage (redb in place of SQLite) and most of the media stack are already Rust. JavaScript runs in SpiderMonkey (C++), GStreamer (C) still covers formats without a Rust path (VP9, Opus, WebM), and C/C++ remains in TLS (aws-lc), ANGLE, jemalloc and font sanitisation (OTS). Calling it “100% Rust” would be pretty and false.',
    'Como a memória foi medida?': 'How was memory measured?',
    'Com a ferramenta': 'With the',
    'do macOS, olhando o heap do processo do navegador (a parte gerida pelo alocador) numa página de teste com 150 mil elementos. A aba ficou um minuto parada, foi descartada, e três segundos depois a memória foi medida de novo: 901 MB antes, 200 MB depois. Foi uma execução só, em um MacBook Pro M3 Max, em 30 de dezembro de 2026. Em 1º de janeiro de 2027, medimos de novo: depois de cinco páginas pesadas e voltar ao branco, o processo ficou em 821 MB contra 1,88 GB antes dos ajustes. Não é média, nem benchmark de laboratório: é o número que saiu.': 'tool on macOS, looking at the browser process heap (the part managed by the allocator) on a test page with 150 thousand elements. The tab sat idle for a minute, was discarded, and three seconds later memory was measured again: 901 MB before, 200 MB after. It was a single run, on a MacBook Pro M3 Max, on 30 December 2026. On 1 January 2027 we measured again: after five heavy pages and returning to about:blank, the process settled at 821 MB against 1.88 GB before the fixes. Not an average, not a lab benchmark: it is the number that came out.',
    'Como sei que não tem telemetria?': 'How do I know there is no telemetry?',
    'Procuramos módulos de telemetria e endereços de coleta no código-fonte e não há nenhum: os únicos endereços são de documentação e a página inicial do navegador. É uma conferida de quem escreveu o código, não uma auditoria independente.': "We searched the source for telemetry modules and collection endpoints and found none: the only addresses are documentation and the browser's home page. This is a check by the person who wrote the code, not an independent audit.",
    'Quanto de memória uma aba usa?': 'How much memory does a tab use?',
    'Depende da página. A meta é 50 MB por aba, e ainda não chegamos lá: no Mac do autor, uma janela vazia parte de cerca de 240 MB, e uma página de teste com 150 mil elementos passou de 900 MB. O que já funciona é devolver essa memória ao sistema quando a aba fica parada: no mesmo teste, o heap caiu de 901 MB para 200 MB.': "It depends on the page. The goal is 50 MB per tab, and we are not there yet: on the author's Mac, an empty window starts at around 240 MB, and a test page with 150 thousand elements went above 900 MB. What already works is returning that memory to the system when the tab sits idle: in the same test, the heap fell from 901 MB to 200 MB.",
    'Por que não simplesmente usar o Chrome?': 'Why not just use Chrome?',
    'Pode usar. O ponto do timpim é outro: quase todo navegador conhecido roda no mesmo motor, mantido por uma empresa. Um motor independente, pequeno e de código aberto é a forma de existir uma web que não dependa de uma decisão só.': "You can. timpim's point is another one: almost every well-known browser runs on the same engine, maintained by one company. An independent, small, open-source engine is how a web exists that does not depend on a single decision.",
    'Tem extensões?': 'Does it have extensions?',
    'Ainda não. As extensões do Chrome não rodam no timpim, e não há loja própria. Está no caminho, depois de memória e velocidade de JavaScript.': 'Not yet. Chrome extensions do not run in timpim, and there is no store of its own. It is on the road, after memory and JavaScript speed.',
    'É gratuito? É de código aberto?': 'Is it free? Is it open source?',
    'É gratuito. O motor, o Servo, é código aberto sob a MPL-2.0: qualquer pessoa pode usar, estudar, modificar e redistribuir. O código do timpim também está publicado, em github.com/enriquesouza/timpim-browser; o instalador ainda não é público.': "It is free. The engine, Servo, is open source under MPL-2.0: anyone can use, study, modify and redistribute it. timpim's code is also published, at github.com/enriquesouza/timpim-browser; the installer is not public yet.",
    'Tem relação com a Mozilla ou com o Servo Project?': 'Is it related to Mozilla or the Servo Project?',
    'Não. O timpim é um fork independente do Servo, feito sem afiliação com a Mozilla ou com o Servo Project.': 'No. timpim is an independent fork of Servo, made without affiliation with Mozilla or the Servo Project.',
    'Ainda não há instalador público.': 'There is no public installer yet.',
    'Quando houver, ele aparece nesta página e no GitHub. Até lá, o que existe é o navegador rodando, o estado dele escrito sem enfeite e o código aberto no GitHub.': 'When there is one, it will appear on this page and on GitHub. Until then, what exists is the browser running, its state written without decoration and the open code on GitHub.',
    'Acompanhar no GitHub': 'Follow on GitHub',
    'Conhecer o timpim ai': 'Meet timpim ai',
    'timpim é um projeto independente, sem afiliação com a Mozilla nem com o Servo Project. O motor Servo é licenciado sob a MPL-2.0. As fontes Bricolage Grotesque e Nunito são distribuídas sob a SIL Open Font License 1.1.': 'timpim is an independent project, with no affiliation with Mozilla or the Servo Project. The Servo engine is licensed under MPL-2.0. The Bricolage Grotesque and Nunito fonts are distributed under the SIL Open Font License 1.1.',

    /* Head metadata */
    'O timpim é um navegador independente construído sobre o Servo, um motor em Rust. Feito para gastar pouca memória, devolver o que não usa e não pedir nada em troca.': 'timpim is an independent browser built on Servo, an engine written in Rust. Made to use little memory, give back what it does not use and ask for nothing in return.',

    /* Strings set from JavaScript (copy button) */
    'Copiado': 'Copied',
    'Copie à mão': 'Copy it manually',
    'User agent copiado para a área de transferência.': 'User agent copied to the clipboard.',
    'Não foi possível copiar sozinho. O texto do user agent está selecionado: use Copiar.': 'Could not copy automatically. The user agent text is selected: use Copy.'
  };

  var ATTR_EN = {
    'timpim, início da página': 'timpim, top of page',
    'Seções da página': 'Page sections',
    'Janela do navegador timpim no macOS mostrando a aba nova: o fantasminha da marca sobre fundo marfim, um campo de busca e o botão Ir.': 'timpim browser window on macOS showing the new tab: the brand ghost on an ivory background, a search field and the Go button.',
    'O mascote do timpim: um fantasminha branco de contorno lavanda, acenando, com uma faísca dourada': 'The timpim mascot: a white little ghost with a lavender outline, waving, with a golden spark',
    'Comparativo entre navegadores': 'Browser comparison'
  };

  var ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  var SKIP_TAGS = { script: 1, style: 1, svg: 1, code: 1, pre: 1, noscript: 1, textarea: 1 };
  var current = 'pt';
  var trackedTexts = [];
  var trackedAttrs = [];
  var originalTitle = document.title;
  var meta = document.querySelector('meta[name="description"]');
  var originalMeta = meta ? meta.getAttribute('content') : '';

  function inSkipped(node) {
    var p = node.parentNode;
    while (p && p.nodeType === 1) {
      if (SKIP_TAGS[p.tagName.toLowerCase()] || p.hasAttribute('data-no-i18n')) {
        return true;
      }
      p = p.parentNode;
    }
    return false;
  }

  function collect() {
    if (!document.body || !window.NodeFilter) {
      return;
    }
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      if (inSkipped(node)) {
        continue;
      }
      var trimmed = node.nodeValue.trim();
      if (!trimmed || !Object.prototype.hasOwnProperty.call(EN, trimmed)) {
        continue;
      }
      var start = node.nodeValue.indexOf(trimmed);
      var en = node.nodeValue.slice(0, start) + EN[trimmed] + node.nodeValue.slice(start + trimmed.length);
      trackedTexts.push({ node: node, pt: node.nodeValue, en: en });
    }
    var elements = document.body.querySelectorAll('[aria-label], [alt], [title], [placeholder]');
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      for (var j = 0; j < ATTRS.length; j++) {
        var name = ATTRS[j];
        var value = el.getAttribute(name);
        if (value && Object.prototype.hasOwnProperty.call(ATTR_EN, value.trim())) {
          trackedAttrs.push({ el: el, name: name, pt: value, en: ATTR_EN[value.trim()] });
        }
      }
    }
  }

  function apply(lang) {
    current = lang === 'en' ? 'en' : 'pt';
    document.documentElement.lang = current === 'en' ? 'en' : 'pt-BR';
    document.documentElement.setAttribute('data-lang', current);
    for (var i = 0; i < trackedTexts.length; i++) {
      trackedTexts[i].node.nodeValue = current === 'en' ? trackedTexts[i].en : trackedTexts[i].pt;
    }
    for (var j = 0; j < trackedAttrs.length; j++) {
      trackedAttrs[j].el.setAttribute(trackedAttrs[j].name, current === 'en' ? trackedAttrs[j].en : trackedAttrs[j].pt);
    }
    document.title = current === 'en' && Object.prototype.hasOwnProperty.call(EN, originalTitle) ? EN[originalTitle] : originalTitle;
    if (meta) {
      meta.setAttribute('content', current === 'en' && Object.prototype.hasOwnProperty.call(EN, originalMeta) ? EN[originalMeta] : originalMeta);
    }
    var buttons = document.querySelectorAll('.lang-btn');
    for (var k = 0; k < buttons.length; k++) {
      var active = buttons[k].getAttribute('data-lang') === current;
      buttons[k].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function store(lang) {
    try { window.localStorage.setItem('timpim-lang', lang); } catch (e) { /* file:// or private mode */ }
  }

  function readStored() {
    try { return window.localStorage.getItem('timpim-lang'); } catch (e) { return null; }
  }

  function initialLang() {
    var match = /[?&]lang=(en|pt)(?:&|$)/i.exec(window.location.search || '');
    if (match) {
      return match[1].toLowerCase();
    }
    var stored = readStored();
    if (stored === 'en' || stored === 'pt') {
      return stored;
    }
    var nav = (navigator.language || navigator.userLanguage || 'pt').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'pt';
  }

  function onButton(event) {
    var lang = event.currentTarget.getAttribute('data-lang');
    apply(lang);
    store(current);
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', current);
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* ignore */ }
  }

  window.timpimT = function (pt) {
    return current === 'en' && Object.prototype.hasOwnProperty.call(EN, pt) ? EN[pt] : pt;
  };

  collect();
  var buttons = document.querySelectorAll('.lang-btn');
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].addEventListener('click', onButton);
  }
  apply(initialLang());
})();
