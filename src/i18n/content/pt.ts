import type { HomeContent } from '../types';

export const pt: HomeContent = {
  meta: {
    title: "Seletor de cores — Seletor de cores HEX, RGB e de tela online grátis",
    description:
      "Seletor de cores online grátis para escolher cores da roda, da tela ou de imagens. Copie códigos HEX, RGB, HSL, HSV e OKLCH, monte paletas e verifique o contraste.",
    ogImageAlt: "Seletor de cores — escolha cores online e copie códigos HEX, RGB e HSL",
  },
  hero: {
    title: "Seletor de cores",
    subtitle:
      "Escolha qualquer cor e copie seus códigos HEX, RGB, HSL, HSV e OKLCH. Use este seletor de cores online grátis na tela ou a partir de uma imagem — sem cadastro, direto no seu navegador.",
    badges: ["Grátis", "Sem cadastro", "Funciona no seu navegador"],
  },
  imageCta: {
    heading: "Precisa da cor de uma foto ou captura de tela?",
    text: "Envie, cole ou vincule qualquer imagem para amostrar pixels exatos com uma lupa 11×11.",
    button: "Abrir seletor de cor de imagem",
  },
  whatIs: {
    heading: "O que é um seletor de cores?",
    paragraphs: [
      "Um seletor de cores é uma ferramenta interativa que transforma as cores que você vê em valores digitais exatos. Use este seletor de cores online grátis para explorar matiz, saturação e brilho no campo de cor e obter os códigos HEX, RGB, HSL, HSV e OKLCH de qualquer tom. Seja um seletor de cor HEX rápido para um site ou um seletor de cor RGB para CSS, todos os valores são atualizados em tempo real enquanto você arrasta.",
      "Como este seletor de cores online funciona totalmente no seu navegador, nada do que você seleciona é enviado a um servidor. Ele funciona no Windows, macOS, Android e iOS sem download nem conta. Designers, desenvolvedores, estudantes e profissionais de marketing podem igualar cores de marca, testar contraste e montar paletas em segundos.",
    ],
    formatsHeading: "Formatos de cor compatíveis",
    formats: [
      {
        name: "HEX",
        description: "Códigos hexadecimais de seis dígitos como #FF5733, usados em HTML, CSS e ferramentas de design.",
      },
      {
        name: "RGB",
        description: "Canais Vermelho, Verde e Azul de 0 a 255, ideais para gráficos em canvas e estilos dinâmicos.",
      },
      {
        name: "HSL",
        description: "Matiz, Saturação e Luminosidade — fáceis de ajustar ao criar tons e temas de interface.",
      },
      {
        name: "HSV",
        description: "Matiz, Saturação e Valor, um modelo comum em gráficos e ferramentas de teoria das cores.",
      },
      {
        name: "OKLCH",
        description: "Um espaço de cor CSS perceptual uniforme para paletas modernas, acessíveis e equilibradas.",
      },
    ],
  },
  ways: {
    heading: "Formas de escolher uma cor online",
    cards: [
      {
        title: "Seletor de cores HEX e RGB",
        bodyHtml:
          'Digite um código HEX de 3 ou 6 dígitos ou arraste o campo de saturação para ajustar um tom. O seletor de cores HEX e o seletor de cores RGB são atualizados juntos, então você pode copiar o formato que sua folha de estilo precisa. Precisa trocar de formato? Abra o conversor <a href="/hex-to-rgb" class="text-link hover:underline">HEX para RGB</a> ou <a href="/rgb-to-hex" class="text-link hover:underline">RGB para HEX</a>.',
      },
      {
        title: "Seletor de cores aleatório",
        bodyHtml:
          "Sem ideias? Clique em Aleatório para gerar uma cor nova na hora. Use o seletor de cores aleatório para explorar combinações inesperadas e salve as amostras de que gostar na paleta para exportar em CSS, Tailwind, SVG ou PNG.",
      },
      {
        title: "Seletor de cores da tela",
        bodyHtml:
          'Clique em Conta-gotas para amostrar qualquer pixel da sua tela em navegadores compatíveis como Chrome e Edge. Se o conta-gotas não estiver disponível, abra o <a href="/image-color-picker" class="text-link hover:underline">seletor de cor de imagem</a> para enviar, colar ou vincular uma imagem e ampliá-la com uma lupa 11×11.',
      },
      {
        title: "Alternativa ao seletor de cores do Google",
        bodyHtml:
          "Pesquisar por seletor de cores do Google costuma mostrar um widget básico nos resultados. Isso dá um valor HEX rápido, enquanto este seletor de cores online adiciona saídas RGB, HSL, HSV e OKLCH, verificação de contraste WCAG, paleta salva e opções de exportação — sem cadastro.",
      },
    ],
  },
  howTo: {
    heading: "Como usar o Hey Color Picker",
    intro:
      "Siga três passos rápidos para obter o código de cor exato de que precisa. O seletor atualiza em tempo real e verifica o contraste do texto branco e preto para você.",
    steps: [
      {
        step: "PASSO 1",
        title: "Escolha uma cor",
        text: "Arraste no campo de cor, mova a barra de matiz, digite um código HEX ou clique em Aleatório.",
      },
      {
        step: "PASSO 2",
        title: "Copie o código",
        text: "Copie valores HEX, RGB, HSL, HSV ou OKLCH com um clique e confira o contraste com branco/preto.",
      },
      {
        step: "PASSO 3",
        title: "Monte uma paleta",
        text: "Salve amostras favoritas na paleta e exporte CSS, Tailwind v4, SVG ou PNG.",
      },
    ],
  },
  otherTools: {
    heading: "Outras ferramentas de cor grátis",
    cards: [
      {
        title: "Seletor de cor de imagem",
        description: "Envie, cole ou vincule uma imagem para amostrar pixels exatos e extrair paletas dominantes.",
      },
      {
        title: "Conversor de cores",
        description: "Converta entre HEX, RGB, HSL, CMYK e OKLCH com fórmulas e exemplos resolvidos.",
      },
      {
        title: "Códigos de cor",
        description: "Navegue por paletas nomeadas com valores HEX, RGB e HSL prontos para copiar com um clique.",
      },
    ],
  },
  faq: {
    heading: "Perguntas frequentes",
    items: [
      {
        question: "O que é um seletor de cores?",
        answer:
          "Um seletor de cores é uma ferramenta interativa que transforma cores em valores digitais exatos. Arraste no campo de cor, ajuste o controle de matiz ou digite um código, e o seletor mostra na hora os valores HEX, RGB, HSL, HSV e OKLCH correspondentes para copiar no seu design ou código.",
      },
      {
        question: "Para que serve um seletor de cores?",
        answer:
          "Um seletor de cores serve para escolher, igualar e converter cores para sites, aplicativos, marcas, ilustrações e documentos. Designers e desenvolvedores o usam para encontrar o valor HEX ou RGB exato de uma cor, montar paletas, verificar o contraste do texto e manter cores consistentes em um projeto.",
      },
      {
        question: "Como usar um seletor de cores?",
        answer:
          "Arraste em qualquer ponto do campo de saturação e brilho, mova o controle de matiz ou digite um código HEX de 3 ou 6 dígitos. Clique em Aleatório para inspiração ou use o botão Conta-gotas em navegadores compatíveis para capturar uma cor da tela. Todos os formatos atualizam ao vivo para você copiar o valor desejado.",
      },
      {
        question: "Existe um seletor de cores grátis?",
        answer:
          "Sim. Este seletor de cores online é totalmente grátis e não exige cadastro. Ele funciona direto no seu navegador, então suas cores ficam no seu dispositivo e nada é enviado a um servidor.",
      },
      {
        question: "O que é um código de cor HSL?",
        answer:
          "Um código de cor HSL define uma cor por Matiz (o ângulo no círculo cromático, 0–360°), Saturação (o quão vívida é, 0–100%) e Luminosidade (o quão escura ou clara é, 0–100%). Por exemplo, hsl(11, 100%, 60%) corresponde a #FF5733, e HSL costuma ser mais fácil de ajustar ao criar tons, sombras e temas de interface acessíveis.",
      },
      {
        question: "O que é um código de cor HEX?",
        answer:
          "Um código de cor HEX é uma representação de seis caracteres em base 16 de uma cor sRGB, precedida por #, como #FF5733. Os dois primeiros dígitos definem o Vermelho, os dois do meio o Verde e os dois últimos o Azul, cada um de 00 a FF (0 a 255).",
      },
      {
        question: "O que é um código de cor RGB?",
        answer:
          "Um código de cor RGB define uma cor pelos canais de luz Vermelho, Verde e Azul, cada um como um número de 0 a 255. Por exemplo, rgb(255, 87, 51) é o mesmo laranja que #FF5733 em HEX, o que torna o RGB ideal para CSS, gráficos em canvas e estilos dinâmicos.",
      },
      {
        question: "Posso usá-lo como seletor de cores da tela?",
        answer:
          "Sim. Clique em Conta-gotas no Chrome, Edge ou outro navegador compatível com a API EyeDropper para amostrar qualquer pixel da tela. Se seu navegador não tiver suporte, cole uma captura de tela no seletor de cor de imagem.",
      },
      {
        question: "Funciona no celular?",
        answer:
          "Sim. O campo do seletor, o bloco de cor selecionada e a faixa de paleta se empilham de forma limpa em telas de celular, e tocar em qualquer amostra copia seu código HEX para a área de transferência.",
      },
    ],
  },
};
