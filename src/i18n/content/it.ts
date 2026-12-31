import type { HomeContent } from '../types';

export const it: HomeContent = {
  meta: {
    title: "Selettore di colori — Selettore di colori HEX, RGB e da schermo online gratuito",
    description:
      "Selettore di colori online gratuito per scegliere colori dalla ruota, dallo schermo o da immagini. Copia codici HEX, RGB, HSL, HSV e OKLCH, crea palette e verifica il contrasto.",
    ogImageAlt: "Selettore di colori — scegli colori online e copia codici HEX, RGB e HSL",
  },
  hero: {
    title: "Selettore di colori",
    subtitle:
      "Scegli qualsiasi colore e copia i suoi codici HEX, RGB, HSL, HSV e OKLCH. Usa questo selettore di colori online gratuito sullo schermo o da un'immagine — senza registrazione, direttamente nel browser.",
    badges: ["Gratuito", "Senza registrazione", "Funziona nel browser"],
  },
  imageCta: {
    heading: "Ti serve il colore di una foto o di uno screenshot?",
    text: "Carica, incolla o collega qualsiasi immagine per campionare pixel esatti con una lente 11×11.",
    button: "Apri selettore colore da immagine",
  },
  whatIs: {
    heading: "Cos'è un selettore di colori?",
    paragraphs: [
      "Un selettore di colori è uno strumento interattivo che trasforma i colori che vedi in valori digitali esatti. Usa questo selettore di colori online gratuito per esplorare tonalità, saturazione e luminosità sul campo colore, poi ottieni i codici HEX, RGB, HSL, HSV e OKLCH di qualsiasi sfumatura. Che tu abbia bisogno di un selettore di colore HEX rapido per un sito o di un selettore di colore RGB per il CSS, ogni valore si aggiorna in tempo reale mentre trascini.",
      "Poiché questo selettore di colori online funziona interamente nel browser, nulla di ciò che selezioni viene caricato su un server. Funziona su Windows, macOS, Android e iOS senza download né account. Designer, sviluppatori, studenti e marketer possono abbinare colori di brand, verificare il contrasto e creare palette in pochi secondi.",
    ],
    formatsHeading: "Formati di colore supportati",
    formats: [
      {
        name: "HEX",
        description: "Codici esadecimali a sei cifre come #FF5733, usati in HTML, CSS e strumenti di design.",
      },
      {
        name: "RGB",
        description: "Canali Rosso, Verde e Blu da 0 a 255, ideali per grafica canvas e stili dinamici.",
      },
      {
        name: "HSL",
        description: "Tonalità, Saturazione e Luminosità — facili da regolare quando crei sfumature e temi UI.",
      },
      {
        name: "HSV",
        description: "Tonalità, Saturazione e Valore, un modello comune in grafica e strumenti di teoria del colore.",
      },
      {
        name: "OKLCH",
        description: "Uno spazio colore CSS percettivamente uniforme per palette moderne, accessibili ed equilibrate.",
      },
    ],
  },
  ways: {
    heading: "Modi per scegliere un colore online",
    cards: [
      {
        title: "Selettore di colori HEX e RGB",
        bodyHtml:
          'Digita un codice HEX a 3 o 6 cifre o trascina il campo di saturazione per regolare una sfumatura. Il selettore di colore HEX e il selettore di colore RGB si aggiornano insieme, così puoi copiare il formato che serve al tuo foglio di stile. Devi cambiare formato? Apri il convertitore <a href="/hex-to-rgb" class="text-link hover:underline">HEX in RGB</a> o <a href="/rgb-to-hex" class="text-link hover:underline">RGB in HEX</a>.',
      },
      {
        title: "Selettore di colori casuale",
        bodyHtml:
          "Non hai idee? Fai clic su Casuale per generare subito un nuovo colore. Usa il selettore di colori casuale per esplorare combinazioni inattese, poi salva i campioni che preferisci nella palette ed esportali in CSS, Tailwind, SVG o PNG.",
      },
      {
        title: "Selettore di colori da schermo",
        bodyHtml:
          'Fai clic su Contagocce per campionare qualsiasi pixel dello schermo nei browser supportati come Chrome ed Edge. Se il contagocce non è disponibile, apri il <a href="/image-color-picker" class="text-link hover:underline">selettore colore da immagine</a> per caricare, incollare o collegare un\'immagine e ingrandirla con una lente 11×11.',
      },
      {
        title: "Alternativa al selettore di colori Google",
        bodyHtml:
          "Cercare un selettore di colori Google mostra spesso un widget di base nei risultati. Quello dà un valore HEX rapido, mentre questo selettore di colori online aggiunge output RGB, HSL, HSV e OKLCH, controllo del contrasto WCAG, palette salvata e opzioni di esportazione — senza registrazione.",
      },
    ],
  },
  howTo: {
    heading: "Come usare Hey Color Picker",
    intro:
      "Segui tre rapidi passaggi per ottenere il codice colore esatto che ti serve. Il selettore si aggiorna in tempo reale e controlla per te il contrasto del testo bianco e nero.",
    steps: [
      {
        step: "PASSAGGIO 1",
        title: "Scegli un colore",
        text: "Trascina nel campo colore, muovi la barra della tonalità, digita un codice HEX o fai clic su Casuale.",
      },
      {
        step: "PASSAGGIO 2",
        title: "Copia il codice",
        text: "Copia i valori HEX, RGB, HSL, HSV o OKLCH con un clic e verifica il contrasto con bianco e nero.",
      },
      {
        step: "PASSAGGIO 3",
        title: "Crea una palette",
        text: "Salva i campioni preferiti nella palette ed esporta CSS, Tailwind v4, SVG o PNG.",
      },
    ],
  },
  otherTools: {
    heading: "Altri strumenti colore gratuiti",
    cards: [
      {
        title: "Selettore colore da immagine",
        description: "Carica, incolla o collega un'immagine per campionare pixel esatti ed estrarre palette dominanti.",
      },
      {
        title: "Convertitore di colori",
        description: "Converti tra HEX, RGB, HSL, CMYK e OKLCH con formule ed esempi svolti.",
      },
      {
        title: "Codici colore",
        description: "Esplora palette con nomi e valori HEX, RGB e HSL pronti da copiare con un clic.",
      },
    ],
  },
  faq: {
    heading: "Domande frequenti",
    items: [
      {
        question: "Cos'è un selettore di colori?",
        answer:
          "Un selettore di colori è uno strumento interattivo che trasforma i colori in valori digitali esatti. Trascina nel campo colore, regola il cursore della tonalità o inserisci un codice: il selettore mostra subito i valori HEX, RGB, HSL, HSV e OKLCH corrispondenti da copiare nel tuo design o codice.",
      },
      {
        question: "A cosa serve un selettore di colori?",
        answer:
          "Un selettore di colori serve a scegliere, abbinare e convertire colori per siti web, app, branding, illustrazioni e documenti. Designer e sviluppatori lo usano per trovare il valore HEX o RGB esatto di un colore, creare palette, verificare il contrasto del testo e mantenere colori coerenti in un progetto.",
      },
      {
        question: "Come si usa un selettore di colori?",
        answer:
          "Trascina in qualsiasi punto del campo di saturazione e luminosità, muovi il cursore della tonalità o digita un codice HEX a 3 o 6 cifre. Fai clic su Casuale per ispirarti o usa il pulsante Contagocce nei browser supportati per prelevare un colore dallo schermo. Ogni formato si aggiorna in tempo reale così puoi copiare il valore che ti serve.",
      },
      {
        question: "Esiste un selettore di colori gratuito?",
        answer:
          "Sì. Questo selettore di colori online è completamente gratuito e non richiede registrazione. Funziona direttamente nel browser, quindi i tuoi colori restano sul dispositivo e nulla viene caricato su un server.",
      },
      {
        question: "Cos'è un codice colore HSL?",
        answer:
          "Un codice colore HSL definisce un colore tramite Tonalità (l'angolo sulla ruota cromatica, 0–360°), Saturazione (quanto è vivido, 0–100%) e Luminosità (quanto è scuro o chiaro, 0–100%). Ad esempio, hsl(11, 100%, 60%) corrisponde a #FF5733, e HSL è spesso più facile da regolare quando crei sfumature, ombre e temi UI accessibili.",
      },
      {
        question: "Cos'è un codice colore HEX?",
        answer:
          "Un codice colore HEX è una rappresentazione esadecimale di sei caratteri di un colore sRGB, preceduta da #, come #FF5733. Le prime due cifre indicano il Rosso, quelle centrali il Verde e le ultime due il Blu, ciascuna da 00 a FF (0 a 255).",
      },
      {
        question: "Cos'è un codice colore RGB?",
        answer:
          "Un codice colore RGB definisce un colore tramite i canali di luce Rosso, Verde e Blu, ciascuno come numero da 0 a 255. Ad esempio, rgb(255, 87, 51) è lo stesso arancione di #FF5733 in HEX, il che rende RGB ideale per CSS, grafica canvas e stili dinamici.",
      },
      {
        question: "Posso usarlo come selettore di colori da schermo?",
        answer:
          "Sì. Fai clic su Contagocce in Chrome, Edge o un altro browser che supporta l'API EyeDropper per campionare qualsiasi pixel dello schermo. Se il browser non lo supporta, incolla uno screenshot nel selettore colore da immagine.",
      },
      {
        question: "Funziona su mobile?",
        answer:
          "Sì. Il campo del selettore, il blocco del colore selezionato e la striscia della palette si impilano in modo ordinato sugli schermi mobile, e toccare un campione ne copia il codice HEX negli appunti.",
      },
    ],
  },
};
