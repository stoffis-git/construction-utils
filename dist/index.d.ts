/**
 * construction-utils — TypeScript declarations
 *
 * Construction calculation utilities for building projects.
 * Part of the www.slabcalc.co ecosystem.
 *
 * @see https://www.slabcalc.co
 */

// Measurements
export declare function squareFootage(lengthFt: number, widthFt: number): number;
export declare function perimeter(lengthFt: number, widthFt: number): number;
export declare function circleArea(diameterFt: number): number;
export declare function triangleArea(baseFt: number, heightFt: number): number;
export declare function roofArea(lengthFt: number, widthFt: number, pitchRise?: number): number;

// Construction math
export declare function gradePercent(riseFt: number, runFt: number): number;
export declare function roofPitch(riseInches: number, runInches?: number): string;
export declare function angleFromSlope(percent: number): number;
export declare function slopeFromAngle(degrees: number): number;
export declare function hypotenuse(rise: number, run: number): number;

// Lumber
export declare function boardFeet(thicknessIn: number, widthIn: number, lengthFt: number): number;
export declare function studsNeeded(wallLengthFt: number, spacingInches?: number): number;
export declare function plateLength(wallLengthFt: number, doublePlate?: boolean): number;

// Drywall
export declare function drywallSheets(sqft: number, wasteFactor?: number): number;
export declare function jointCompound(sqft: number): number;
export declare function drywallTape(sqft: number): number;

// Paint
export declare function paintGallons(sqft: number, coats?: number, coverageSqftPerGal?: number): number;
export declare function primerGallons(sqft: number, coverageSqftPerGal?: number): number;

// Flooring
export declare function flooringSqft(lengthFt: number, widthFt: number, wasteFactor?: number): number;
export declare function tileBoxes(sqft: number, sqftPerBox?: number): number;

// Insulation
export declare function insulationBatts(sqft: number, sqftPerBundle?: number): number;

// Unit conversions
export declare function feetToMeters(ft: number): number;
export declare function metersToFeet(m: number): number;
export declare function inchesToCm(inches: number): number;
export declare function cmToInches(cm: number): number;
export declare function sqftToSqm(sqft: number): number;
export declare function sqmToSqft(sqm: number): number;
export declare function psfToKpa(psf: number): number;
export declare function kpaToPsf(kpa: number): number;

// Pricing
export declare function addMarkup(cost: number, markupPercent: number): number;
export declare function tax(subtotal: number, taxPercent: number): number;
export declare function totalWithTax(subtotal: number, taxPercent: number): number;
export declare function unitCost(totalCost: number, quantity: number): number;

interface BulkDiscountTier {
  minQty: number;
  discountPercent: number;
}

interface BulkDiscountResult {
  discount: number;
  total: number;
  perUnit: number;
}

export declare function bulkDiscount(qty: number, thresholds: BulkDiscountTier[], unitPrice: number): BulkDiscountResult;

// Namespace bundles
export declare const measurements: {
  squareFootage: typeof squareFootage;
  perimeter: typeof perimeter;
  circleArea: typeof circleArea;
  triangleArea: typeof triangleArea;
  roofArea: typeof roofArea;
};

export declare const construction: {
  gradePercent: typeof gradePercent;
  roofPitch: typeof roofPitch;
  angleFromSlope: typeof angleFromSlope;
  slopeFromAngle: typeof slopeFromAngle;
  hypotenuse: typeof hypotenuse;
};

export declare const lumber: {
  boardFeet: typeof boardFeet;
  studsNeeded: typeof studsNeeded;
  plateLength: typeof plateLength;
};

export declare const drywall: {
  drywallSheets: typeof drywallSheets;
  jointCompound: typeof jointCompound;
  drywallTape: typeof drywallTape;
};

export declare const paint: {
  paintGallons: typeof paintGallons;
  primerGallons: typeof primerGallons;
};

export declare const flooring: {
  flooringSqft: typeof flooringSqft;
  tileBoxes: typeof tileBoxes;
};

export declare const insulation: {
  insulationBatts: typeof insulationBatts;
};

export declare const units: {
  feetToMeters: typeof feetToMeters;
  metersToFeet: typeof metersToFeet;
  inchesToCm: typeof inchesToCm;
  cmToInches: typeof cmToInches;
  sqftToSqm: typeof sqftToSqm;
  sqmToSqft: typeof sqmToSqft;
  psfToKpa: typeof psfToKpa;
  kpaToPsf: typeof kpaToPsf;
};

export declare const pricing: {
  addMarkup: typeof addMarkup;
  tax: typeof tax;
  totalWithTax: typeof totalWithTax;
  unitCost: typeof unitCost;
  bulkDiscount: typeof bulkDiscount;
};
