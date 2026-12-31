import type { HomeContent } from '../types';

export const de: HomeContent = {
  meta: {
    title: "Farbwähler — Kostenloser Online-Farbwähler für HEX, RGB und Bildschirmfarben",
    description:
      "Kostenloser Online-Farbwähler zum Auswählen von Farben aus Farbkreis, Bildschirm oder Bildern. HEX-, RGB-, HSL-, HSV- und OKLCH-Codes kopieren, Paletten erstellen und Kontrast prüfen.",
    ogImageAlt: "Farbwähler — Farben online auswählen und HEX-, RGB- und HSL-Codes kopieren",
  },
  hero: {
    title: "Farbwähler",
    subtitle:
      "Wählen Sie eine beliebige Farbe und kopieren Sie ihre HEX-, RGB-, HSL-, HSV- und OKLCH-Codes. Nutzen Sie diesen kostenlosen Online-Farbwähler auf dem Bildschirm oder aus einem Bild – ohne Anmeldung, direkt im Browser.",
    badges: ["Kostenlos", "Keine Anmeldung", "Läuft im Browser"],
  },
  imageCta: {
    heading: "Farbe aus einem Foto oder Screenshot benötigt?",
    text: "Laden Sie ein Bild hoch, fügen Sie es ein oder verlinken Sie es, um exakte Pixel mit einer 11×11-Lupe zu erfassen.",
    button: "Bild-Farbwähler öffnen",
  },
  whatIs: {
    heading: "Was ist ein Farbwähler?",
    paragraphs: [
      "Ein Farbwähler ist ein interaktives Werkzeug, das die Farben, die Sie sehen, in exakte digitale Werte umwandelt. Mit diesem kostenlosen Online-Farbwähler erkunden Sie Farbton, Sättigung und Helligkeit im Farbfeld und erhalten die HEX-, RGB-, HSL-, HSV- und OKLCH-Codes für jeden Farbton. Ob Sie einen schnellen HEX-Farbwähler für eine Website oder einen RGB-Farbwähler für CSS brauchen – alle Werte aktualisieren sich live beim Ziehen.",
      "Da dieser Online-Farbwähler vollständig in Ihrem Browser läuft, wird nichts, was Sie auswählen, auf einen Server hochgeladen. Er funktioniert unter Windows, macOS, Android und iOS ohne Download oder Konto. Designer, Entwickler, Studierende und Marketer können Markenfarben abgleichen, Kontraste prüfen und in Sekunden Paletten erstellen.",
    ],
    formatsHeading: "Unterstützte Farbformate",
    formats: [
      {
        name: "HEX",
        description: "Sechsstellige Hexadezimalcodes wie #FF5733, verwendet in HTML, CSS und Design-Tools.",
      },
      {
        name: "RGB",
        description: "Rot-, Grün- und Blaukanäle von 0 bis 255, ideal für Canvas-Grafiken und dynamische Styles.",
      },
      {
        name: "HSL",
        description: "Farbton, Sättigung und Helligkeit – einfach abzustimmen beim Erstellen von Tönen und UI-Themes.",
      },
      {
        name: "HSV",
        description: "Farbton, Sättigung und Wert, ein Modell, das häufig in Grafik- und Farbtheorie-Tools verwendet wird.",
      },
      {
        name: "OKLCH",
        description: "Ein wahrnehmungsmäßig gleichmäßiger CSS-Farbraum für barrierefreie, ausgewogene, moderne Paletten.",
      },
    ],
  },
  ways: {
    heading: "Möglichkeiten, eine Farbe online auszuwählen",
    cards: [
      {
        title: "HEX- und RGB-Farbwähler",
        bodyHtml:
          'Geben Sie einen 3- oder 6-stelligen HEX-Code ein oder ziehen Sie im Sättigungsfeld, um einen Farbton einzustellen. HEX-Farbwähler und RGB-Farbwähler aktualisieren sich gemeinsam, sodass Sie das Format kopieren können, das Ihr Stylesheet benötigt. Format wechseln? Öffnen Sie den <a href="/hex-to-rgb" class="text-link hover:underline">HEX-zu-RGB</a>- oder <a href="/rgb-to-hex" class="text-link hover:underline">RGB-zu-HEX</a>-Konverter.',
      },
      {
        title: "Zufalls-Farbwähler",
        bodyHtml:
          "Keine Ideen? Klicken Sie auf Zufällig, um sofort eine neue Farbe zu erzeugen. Nutzen Sie den Zufalls-Farbwähler für unerwartete Kombinationen und speichern Sie passende Farben im Palettenstreifen, um sie als CSS, Tailwind, SVG oder PNG zu exportieren.",
      },
      {
        title: "Farbwähler vom Bildschirm",
        bodyHtml:
          'Klicken Sie auf Pipette, um in unterstützten Browsern wie Chrome und Edge jeden Pixel auf dem Bildschirm abzutasten. Ist die Pipette nicht verfügbar, öffnen Sie den <a href="/image-color-picker" class="text-link hover:underline">Bild-Farbwähler</a>, um ein Bild hochzuladen, einzufügen oder zu verlinken und mit einer 11×11-Lupe hineinzuzoomen.',
      },
      {
        title: "Alternative zum Google Farbwähler",
        bodyHtml:
          "Bei der Suche nach einem Google Farbwähler erscheint oft ein einfaches Widget in den Suchergebnissen. Das liefert schnell einen HEX-Wert, während dieser Online-Farbwähler zusätzlich RGB-, HSL-, HSV- und OKLCH-Ausgaben, WCAG-Kontrastprüfungen, eine gespeicherte Palette und Exportoptionen bietet – ohne Anmeldung.",
      },
    ],
  },
  howTo: {
    heading: "So nutzen Sie Hey Color Picker",
    intro:
      "In drei schnellen Schritten erhalten Sie den genauen Farbcode, den Sie brauchen. Der Wähler aktualisiert sich in Echtzeit und prüft den Kontrast für weißen und schwarzen Text.",
    steps: [
      {
        step: "SCHRITT 1",
        title: "Farbe wählen",
        text: "Ziehen Sie im Farbfeld, bewegen Sie den Farbtonregler, geben Sie einen HEX-Code ein oder klicken Sie auf Zufällig.",
      },
      {
        step: "SCHRITT 2",
        title: "Code kopieren",
        text: "Kopieren Sie HEX-, RGB-, HSL-, HSV- oder OKLCH-Werte mit einem Klick und prüfen Sie den Kontrast mit Weiß/Schwarz.",
      },
      {
        step: "SCHRITT 3",
        title: "Palette erstellen",
        text: "Speichern Sie Lieblingsfarben im Palettenstreifen und exportieren Sie CSS, Tailwind v4, SVG oder PNG.",
      },
    ],
  },
  otherTools: {
    heading: "Weitere kostenlose Farbwerkzeuge",
    cards: [
      {
        title: "Bild-Farbwähler",
        description: "Laden Sie ein Bild hoch, fügen Sie es ein oder verlinken Sie es, um exakte Pixel zu erfassen und dominante Paletten zu extrahieren.",
      },
      {
        title: "Farbkonverter",
        description: "Konvertieren Sie zwischen HEX, RGB, HSL, CMYK und OKLCH mit Formeln und ausführlichen Beispielen.",
      },
      {
        title: "Farbcodes",
        description: "Durchsuchen Sie benannte Paletten mit fertigen HEX-, RGB- und HSL-Werten zum Ein-Klick-Kopieren.",
      },
    ],
  },
  faq: {
    heading: "Häufig gestellte Fragen",
    items: [
      {
        question: "Was ist ein Farbwähler?",
        answer:
          "Ein Farbwähler ist ein interaktives Werkzeug, das Farben in exakte digitale Werte umwandelt. Ziehen Sie im Farbfeld, stellen Sie den Farbtonregler ein oder geben Sie einen Code ein – der Wähler zeigt sofort die passenden HEX-, RGB-, HSL-, HSV- und OKLCH-Werte an, die Sie in Design oder Code kopieren können.",
      },
      {
        question: "Wofür wird ein Farbwähler verwendet?",
        answer:
          "Ein Farbwähler wird verwendet, um Farben für Websites, Apps, Branding, Illustrationen und Dokumente auszuwählen, abzugleichen und umzuwandeln. Designer und Entwickler nutzen ihn, um den genauen HEX- oder RGB-Wert einer Farbe zu finden, Paletten zu erstellen, Textkontraste zu prüfen und Farben im Projekt konsistent zu halten.",
      },
      {
        question: "Wie benutze ich einen Farbwähler?",
        answer:
          "Ziehen Sie an eine beliebige Stelle im Sättigungs- und Helligkeitsfeld, bewegen Sie den Farbtonregler oder geben Sie einen 3- oder 6-stelligen HEX-Code ein. Klicken Sie auf Zufällig für Inspiration oder nutzen Sie die Pipette in unterstützten Browsern, um eine Farbe vom Bildschirm aufzunehmen. Alle Formate aktualisieren sich live, sodass Sie den gewünschten Wert kopieren können.",
      },
      {
        question: "Gibt es einen kostenlosen Farbwähler?",
        answer:
          "Ja. Dieser Online-Farbwähler ist völlig kostenlos und erfordert keine Anmeldung. Er läuft direkt in Ihrem Browser, sodass Ihre Farben auf dem Gerät bleiben und nichts auf einen Server hochgeladen wird.",
      },
      {
        question: "Was ist ein HSL-Farbcode?",
        answer:
          "Ein HSL-Farbcode definiert eine Farbe über Farbton (Winkel auf dem Farbkreis, 0–360°), Sättigung (0–100 %) und Helligkeit (0–100 %). Zum Beispiel entspricht hsl(11, 100%, 60%) dem Wert #FF5733, und HSL lässt sich beim Erstellen von Tönen, Schattierungen und barrierefreien UI-Themes oft leichter anpassen.",
      },
      {
        question: "Was ist ein HEX-Farbcode?",
        answer:
          "Ein HEX-Farbcode ist eine sechsstellige Hexadezimaldarstellung einer sRGB-Farbe mit vorangestelltem #, zum Beispiel #FF5733. Die ersten zwei Ziffern stehen für Rot, die mittleren zwei für Grün und die letzten zwei für Blau, jeweils von 00 bis FF (0 bis 255).",
      },
      {
        question: "Was ist ein RGB-Farbcode?",
        answer:
          "Ein RGB-Farbcode definiert eine Farbe über ihre Rot-, Grün- und Blaukanäle, jeweils als Zahl von 0 bis 255. Beispielsweise ist rgb(255, 87, 51) dasselbe Orange wie #FF5733 in HEX, weshalb RGB ideal für CSS, Canvas-Grafiken und dynamische Styles ist.",
      },
      {
        question: "Kann ich es als Farbwähler vom Bildschirm nutzen?",
        answer:
          "Ja. Klicken Sie in Chrome, Edge oder einem anderen Browser mit EyeDropper-API-Unterstützung auf Pipette, um jeden Pixel auf dem Bildschirm abzutasten. Falls Ihr Browser das nicht unterstützt, fügen Sie einen Screenshot in den Bild-Farbwähler ein.",
      },
      {
        question: "Funktioniert es auf Mobilgeräten?",
        answer:
          "Ja. Farbfeld, ausgewählter Farbblock und Palettenstreifen stapeln sich sauber auf mobilen Bildschirmen, und ein Tippen auf eine Farbe kopiert ihren HEX-Code in die Zwischenablage.",
      },
    ],
  },
};
