export type PriceItem = {
  n: string;
  p: string;
  d?: string;
};

export type PriceCategory = {
  title: string;
  items: PriceItem[];
};

export const highlights = [
  { t: "Épilation au fil", s: "dès 5 €" },
  { t: "Cire chaude traditionnelle", s: "dès 10 €" },
  { t: "Beauté des mains", s: "dès 10 €" },
  { t: "Beauté des pieds", s: "dès 12 €" },
];

export const cats: PriceCategory[] = [
  {
    title: "Épilation au Fil",
    items: [
      { n: "Sourcils au fil", p: "6 €" },
      { n: "Sourcils à la cire", p: "7 €" },
      { n: "Lèvre", p: "5 €" },
      { n: "Menton", p: "5 €" },
      { n: "Joues", p: "5 €" },
      { n: "Front", p: "5 €" },
      { n: "Cou", p: "5 €" },
      { n: "Forfait épilation du visage", d: "Sourcils, lèvres, menton", p: "12 €" },
      {
        n: "Forfait visage complet",
        d: "Sourcils, lèvres, menton, joues, front",
        p: "20 €",
      },
      { n: "Forfait visage complet (avec cire)", p: "20 €" },
      { n: "Couleurs sourcils", p: "7 €" },
    ],
  },
  {
    title: "Épilation Cire Chaude Traditionnelle",
    items: [
      { n: "Jambes entières", p: "23 €" },
      { n: "Demi-jambes", p: "15 €" },
      { n: "Bras entiers", p: "15 €" },
      { n: "Demi-bras", p: "12 €" },
      { n: "Aisselles", p: "10 €" },
      { n: "Maillot intégral", p: "25 €" },
      { n: "Maillot semi-intégral", p: "18 €" },
      { n: "Maillot simple", p: "10 €" },
      { n: "Ventre", p: "10 €" },
      { n: "Dos complet / demi-dos", p: "20 € / 10 €" },
    ],
  },
  {
    title: "Forfaits Épilation",
    items: [
      {
        n: "Forfait épilation complet",
        d: "Demi-jambes + aisselles + maillot simple",
        p: "30 €",
      },
      {
        n: "Forfait épilation complet",
        d: "Demi-jambes + aisselles + maillot complet",
        p: "40 €",
      },
      {
        n: "Forfait épilation complet",
        d: "Jambes entières + aisselles + maillot complet",
        p: "50 €",
      },
      {
        n: "Forfait épilation complet",
        d: "Jambes entières + aisselles + maillot complet + bras entiers",
        p: "60 €",
      },
    ],
  },
  {
    title: "Beauté des Mains (Manucure)",
    items: [
      { n: "Pose de vernis simple / semi-permanent", p: "10 € / 20 €" },
      { n: "French manucure simple / semi-permanent", p: "15 € / 25 €" },
      { n: "Manucure simple", d: "Limage, nettoyage, gommage", p: "15 €" },
      {
        n: "Manucure complète",
        d: "Limage, nettoyage, gommage, vernis simple",
        p: "20 €",
      },
      { n: "Manucure complète + French", p: "25 €" },
      { n: "Manucure complète + vernis semi-permanent", p: "30 €" },
      { n: "Manucure complète + French semi-permanent", p: "35 €" },
      { n: "Dépose semi-permanent", p: "5 €" },
    ],
  },
  {
    title: "Beauté des Pieds",
    items: [
      { n: "Pose de vernis simple / semi-permanent", p: "12 € / 22 €" },
      { n: "Pose de vernis french / semi-permanent", p: "15 € / 25 €" },
      { n: "Beauté des pieds", p: "25 €" },
      { n: "Beauté des pieds + vernis simple", p: "30 €" },
      { n: "Beauté des pieds + vernis french", p: "35 €" },
      { n: "Beauté des pieds + vernis semi-permanent", p: "40 €" },
      { n: "Beauté des pieds + semi-permanent French", p: "45 €" },
    ],
  },
  {
    title: "Forfaits Mains + Pieds",
    items: [
      { n: "Mains + pieds avec vernis simple", p: "43 €" },
      { n: "Mains + pieds avec French simple", p: "48 €" },
      { n: "Mains + pieds avec semi-permanent", p: "65 €" },
      { n: "Mains + pieds avec French permanent", p: "70 €" },
    ],
  },
];
