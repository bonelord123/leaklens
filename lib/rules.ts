export function getRules() {
  return [
    {
      title: "Nincs kosár jelzés",
      keyword: "cart",
      description:
        "Nem találtunk egyértelmű kosár vagy checkout jelzést.",
      risk: 25
    },

    {
      title: "Nincs szállítási információ",
      keyword: "shipping",
      description:
        "Nem találtunk szállítási információt.",
      risk: 15
    },

    {
      title: "Nincs vásárlói vélemény",
      keyword: "review",
      description:
        "Nem találtunk review vagy értékelési blokkot.",
      risk: 12
    },

    {
      title: "Nincs bizalmi jelzés",
      keyword: "guarantee",
      description:
        "Nem láttunk garancia vagy bizalomépítő elemet.",
      risk: 10
    }
  ];
}