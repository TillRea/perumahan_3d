export type UnitStatus = "available" | "sold" | "booked";

export type SitePlanUnit = {
  id: string;
  block: string;
  number: number;
  type: "Tipe 36/72" | "Tipe 45/90";
  landSize: string;
  buildingSize: string;
  status: UnitStatus;
  price: number;
};

export const SITE_PLAN_DATA: SitePlanUnit[] = [];

export const BLOCKS = ['A', 'B', 'C', 'D', 'E', 'F'];

BLOCKS.forEach((block) => {
  for (let i = 1; i <= 8; i++) {
    let status: UnitStatus = 'available';
    // Rules from prompt: A & B available, C & D sold, E booked, F available
    if (block === 'C' || block === 'D') {
      status = 'sold';
    } else if (block === 'E') {
      status = 'booked';
    }

    const isOdd = i % 2 !== 0;
    
    SITE_PLAN_DATA.push({
      id: `${block}${i}`,
      block,
      number: i,
      type: isOdd ? "Tipe 36/72" : "Tipe 45/90",
      landSize: isOdd ? "72 m²" : "90 m²",
      buildingSize: isOdd ? "36 m²" : "45 m²",
      status,
      price: isOdd ? 350000000 : 450000000
    });
  }
});
