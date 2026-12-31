import type { HomeContent } from '../types';

export const fr: HomeContent = {
  meta: {
    title: "Sélecteur de couleur — Sélecteur de couleur HEX, RGB et écran en ligne gratuit",
    description:
      "Sélecteur de couleur en ligne gratuit pour choisir des couleurs sur la roue, l'écran ou une image. Copiez les codes HEX, RGB, HSL, HSV et OKLCH, créez des palettes et vérifiez le contraste.",
    ogImageAlt: "Sélecteur de couleur — choisissez des couleurs en ligne et copiez les codes HEX, RGB et HSL",
  },
  hero: {
    title: "Sélecteur de couleur",
    subtitle:
      "Choisissez n'importe quelle couleur et copiez ses codes HEX, RGB, HSL, HSV et OKLCH. Utilisez ce sélecteur de couleur en ligne gratuit sur votre écran ou depuis une image — sans inscription, directement dans votre navigateur.",
    badges: ["Gratuit", "Sans inscription", "Fonctionne dans votre navigateur"],
  },
  imageCta: {
    heading: "Besoin de la couleur d'une photo ou d'une capture d'écran ?",
    text: "Importez, collez ou liez n'importe quelle image pour échantillonner des pixels exacts avec une loupe 11×11.",
    button: "Ouvrir le sélecteur de couleur d'image",
  },
  whatIs: {
    heading: "Qu'est-ce qu'un sélecteur de couleur ?",
    paragraphs: [
      "Un sélecteur de couleur est un outil interactif qui transforme les couleurs que vous voyez en valeurs numériques exactes. Utilisez ce sélecteur de couleur en ligne gratuit pour explorer la teinte, la saturation et la luminosité sur le champ de couleur, puis obtenez les codes HEX, RGB, HSL, HSV et OKLCH de n'importe quelle nuance. Que vous ayez besoin d'un sélecteur de couleur hexadécimal rapide pour un site ou d'un sélecteur de couleur RGB pour le CSS, chaque valeur se met à jour en direct pendant que vous faites glisser.",
      "Comme ce sélecteur de couleur en ligne fonctionne entièrement dans votre navigateur, rien de ce que vous sélectionnez n'est envoyé à un serveur. Il fonctionne sous Windows, macOS, Android et iOS, sans téléchargement ni compte. Designers, développeurs, étudiants et marketeurs peuvent associer des couleurs de marque, tester le contraste et créer des palettes en quelques secondes.",
    ],
    formatsHeading: "Formats de couleur pris en charge",
    formats: [
      {
        name: "HEX",
        description: "Codes hexadécimaux à six chiffres comme #FF5733, utilisés dans HTML, CSS et les outils de design.",
      },
      {
        name: "RGB",
        description: "Canaux Rouge, Vert et Bleu de 0 à 255, idéaux pour les graphiques canvas et les styles dynamiques.",
      },
      {
        name: "HSL",
        description: "Teinte, Saturation et Luminosité — faciles à ajuster pour créer des variantes et des thèmes d'interface.",
      },
      {
        name: "HSV",
        description: "Teinte, Saturation et Valeur, un modèle courant dans les outils graphiques et de théorie des couleurs.",
      },
      {
        name: "OKLCH",
        description: "Un espace colorimétrique CSS perceptuellement uniforme pour des palettes modernes, accessibles et équilibrées.",
      },
    ],
  },
  ways: {
    heading: "Façons de choisir une couleur en ligne",
    cards: [
      {
        title: "Sélecteur de couleur HEX et RGB",
        bodyHtml:
          'Tapez un code HEX de 3 ou 6 chiffres ou faites glisser le champ de saturation pour régler une nuance. Le sélecteur de couleur hexadécimal et le sélecteur de couleur RGB se mettent à jour ensemble, vous pouvez donc copier le format attendu par votre feuille de style. Besoin de changer de format ? Ouvrez le convertisseur <a href="/hex-to-rgb" class="text-link hover:underline">HEX en RGB</a> ou <a href="/rgb-to-hex" class="text-link hover:underline">RGB en HEX</a>.',
      },
      {
        title: "Sélecteur de couleur aléatoire",
        bodyHtml:
          "En panne d'inspiration ? Cliquez sur Aléatoire pour générer instantanément une nouvelle couleur. Utilisez le sélecteur de couleur aléatoire pour explorer des combinaisons inattendues, puis enregistrez les nuances qui vous plaisent dans votre palette et exportez-les en CSS, Tailwind, SVG ou PNG.",
      },
      {
        title: "Sélecteur de couleur depuis l'écran",
        bodyHtml:
          'Cliquez sur Pipette pour échantillonner n\'importe quel pixel de votre écran dans les navigateurs compatibles comme Chrome et Edge. Si la pipette n\'est pas disponible, ouvrez le <a href="/image-color-picker" class="text-link hover:underline">sélecteur de couleur d\'image</a> pour importer, coller ou lier une image et zoomer avec une loupe 11×11.',
      },
      {
        title: "Alternative au sélecteur de couleur Google",
        bodyHtml:
          "Rechercher un sélecteur de couleur Google affiche souvent un widget basique dans les résultats. Cela donne un code HEX rapide, tandis que ce sélecteur de couleur en ligne ajoute les sorties RGB, HSL, HSV et OKLCH, la vérification du contraste WCAG, une palette enregistrée et des options d'export — sans inscription.",
      },
    ],
  },
  howTo: {
    heading: "Comment utiliser Hey Color Picker",
    intro:
      "Suivez trois étapes rapides pour obtenir le code couleur exact dont vous avez besoin. Le sélecteur se met à jour en temps réel et vérifie le contraste du texte blanc et noir pour vous.",
    steps: [
      {
        step: "ÉTAPE 1",
        title: "Choisissez une couleur",
        text: "Faites glisser dans le champ de couleur, déplacez la barre de teinte, tapez un code HEX ou cliquez sur Aléatoire.",
      },
      {
        step: "ÉTAPE 2",
        title: "Copiez le code",
        text: "Copiez les valeurs HEX, RGB, HSL, HSV ou OKLCH en un clic et vérifiez le contraste avec le blanc et le noir.",
      },
      {
        step: "ÉTAPE 3",
        title: "Créez une palette",
        text: "Enregistrez vos nuances préférées dans la palette et exportez en CSS, Tailwind v4, SVG ou PNG.",
      },
    ],
  },
  otherTools: {
    heading: "Autres outils de couleur gratuits",
    cards: [
      {
        title: "Sélecteur de couleur d'image",
        description: "Importez, collez ou liez une image pour échantillonner des pixels exacts et extraire les palettes dominantes.",
      },
      {
        title: "Convertisseur de couleurs",
        description: "Convertissez entre HEX, RGB, HSL, CMYK et OKLCH avec des formules et des exemples détaillés.",
      },
      {
        title: "Codes de couleur",
        description: "Parcourez des palettes nommées avec des valeurs HEX, RGB et HSL prêtes à copier en un clic.",
      },
    ],
  },
  faq: {
    heading: "Questions fréquentes",
    items: [
      {
        question: "Qu'est-ce qu'un sélecteur de couleur ?",
        answer:
          "Un sélecteur de couleur est un outil interactif qui transforme les couleurs en valeurs numériques exactes. Faites glisser sur le champ de couleur, ajustez le curseur de teinte ou saisissez un code, et le sélecteur affiche instantanément les valeurs HEX, RGB, HSL, HSV et OKLCH correspondantes à copier dans votre design ou votre code.",
      },
      {
        question: "À quoi sert un sélecteur de couleur ?",
        answer:
          "Un sélecteur de couleur sert à choisir, associer et convertir des couleurs pour des sites web, applications, identités visuelles, illustrations et documents. Les designers et développeurs l'utilisent pour trouver la valeur HEX ou RGB exacte d'une couleur, créer des palettes, vérifier le contraste du texte et garder des couleurs cohérentes dans un projet.",
      },
      {
        question: "Comment utiliser un sélecteur de couleur ?",
        answer:
          "Faites glisser n'importe où dans le champ de saturation et de luminosité, déplacez le curseur de teinte ou saisissez un code HEX de 3 ou 6 chiffres. Cliquez sur Aléatoire pour l'inspiration ou utilisez le bouton Pipette dans les navigateurs compatibles pour prélever une couleur sur votre écran. Tous les formats se mettent à jour en direct pour copier la valeur souhaitée.",
      },
      {
        question: "Existe-t-il un sélecteur de couleur gratuit ?",
        answer:
          "Oui. Ce sélecteur de couleur en ligne est entièrement gratuit et ne nécessite aucune inscription. Il fonctionne directement dans votre navigateur : vos couleurs restent sur votre appareil et rien n'est envoyé à un serveur.",
      },
      {
        question: "Qu'est-ce qu'un code couleur HSL ?",
        answer:
          "Un code couleur HSL définit une couleur par sa Teinte (son angle sur le cercle chromatique, 0–360°), sa Saturation (0–100 %) et sa Luminosité (0–100 %). Par exemple, hsl(11, 100%, 60%) correspond à #FF5733, et HSL est souvent plus facile à ajuster pour créer des teintes, des ombres et des thèmes d'interface accessibles.",
      },
      {
        question: "Qu'est-ce qu'un code couleur HEX ?",
        answer:
          "Un code couleur HEX est une représentation en base 16 à six caractères d'une couleur sRGB, précédée de #, comme #FF5733. Les deux premiers chiffres définissent le Rouge, les deux du milieu le Vert et les deux derniers le Bleu, chacun de 00 à FF (0 à 255).",
      },
      {
        question: "Qu'est-ce qu'un code couleur RGB ?",
        answer:
          "Un code couleur RGB définit une couleur par ses canaux de lumière Rouge, Vert et Bleu, chacun étant un nombre de 0 à 255. Par exemple, rgb(255, 87, 51) est le même orange que #FF5733 en HEX, ce qui rend RGB idéal pour le CSS, les graphiques canvas et les styles dynamiques.",
      },
      {
        question: "Puis-je l'utiliser comme sélecteur de couleur depuis l'écran ?",
        answer:
          "Oui. Cliquez sur Pipette dans Chrome, Edge ou un autre navigateur prenant en charge l'API EyeDropper pour prélever n'importe quel pixel de votre écran. Si votre navigateur ne la prend pas en charge, collez une capture d'écran dans le sélecteur de couleur d'image.",
      },
      {
        question: "Fonctionne-t-il sur mobile ?",
        answer:
          "Oui. Le champ du sélecteur, le bloc de couleur sélectionnée et la bande de palette s'empilent proprement sur les écrans mobiles, et toucher une nuance copie son code HEX dans le presse-papiers.",
      },
    ],
  },
};
