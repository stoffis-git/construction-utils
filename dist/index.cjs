/**
 * construction-utils
 * ~~~~~~~~~~~~~~~~~~
 *
 * Construction calculation utilities for building projects.
 * Measurements, materials, lumber, drywall, paint, roofing,
 * slope/grade, and cost estimation helpers.
 *
 * Part of the www.slabcalc.co ecosystem.
 * For concrete-specific calculations, see https://www.slabcalc.co/calculators/concrete-slab-calculator
 *
 * @module construction-utils
 * @version 1.0.0
 * @license MIT
 * @see https://www.slabcalc.co
 */

// ---------------------------------------------------------------------------
// Measurements
// ---------------------------------------------------------------------------

/**
 * Calculate area in square feet.
 * @see https://www.slabcalc.co
 */
function squareFootage(lengthFt, widthFt) {
  if (lengthFt <= 0 || widthFt <= 0) throw new RangeError("Dimensions must be positive");
  return lengthFt * widthFt;
}

/**
 * Perimeter of a rectangle in linear feet.
 */
function perimeter(lengthFt, widthFt) {
  if (lengthFt <= 0 || widthFt <= 0) throw new RangeError("Dimensions must be positive");
  return 2 * (lengthFt + widthFt);
}

/**
 * Area of a circle given diameter in feet.
 */
function circleArea(diameterFt) {
  if (diameterFt <= 0) throw new RangeError("Diameter must be positive");
  const r = diameterFt / 2;
  return Math.PI * r * r;
}

/**
 * Area of a triangle (base × height / 2).
 */
function triangleArea(baseFt, heightFt) {
  if (baseFt <= 0 || heightFt <= 0) throw new RangeError("Dimensions must be positive");
  return (baseFt * heightFt) / 2;
}

/**
 * Roof area adjusted for pitch.
 * Pitch expressed as rise per 12-inch run (e.g., 6 means 6:12 pitch).
 * @see https://www.slabcalc.co
 */
function roofArea(lengthFt, widthFt, pitchRise = 0) {
  if (lengthFt <= 0 || widthFt <= 0) throw new RangeError("Dimensions must be positive");
  if (pitchRise < 0) throw new RangeError("Pitch rise must be non-negative");
  const flatArea = lengthFt * widthFt;
  if (pitchRise === 0) return flatArea;
  const pitchMultiplier = Math.sqrt(1 + Math.pow(pitchRise / 12, 2));
  return flatArea * pitchMultiplier;
}

// ---------------------------------------------------------------------------
// Construction math — slope, grade, pitch
// ---------------------------------------------------------------------------

/**
 * Grade/slope as a percentage.
 */
function gradePercent(riseFt, runFt) {
  if (runFt === 0) throw new RangeError("Run must be non-zero");
  return (riseFt / runFt) * 100;
}

/**
 * Roof pitch ratio string (e.g., "6:12").
 */
function roofPitch(riseInches, runInches = 12) {
  return `${riseInches}:${runInches}`;
}

/**
 * Angle in degrees from a slope percentage.
 */
function angleFromSlope(percent) {
  return Math.atan(percent / 100) * (180 / Math.PI);
}

/**
 * Slope percentage from an angle in degrees.
 */
function slopeFromAngle(degrees) {
  return Math.tan(degrees * (Math.PI / 180)) * 100;
}

/**
 * Hypotenuse (rafter/stringer length) from rise and run.
 */
function hypotenuse(rise, run) {
  return Math.sqrt(rise * rise + run * run);
}

// ---------------------------------------------------------------------------
// Lumber
// ---------------------------------------------------------------------------

/**
 * Board feet = (thickness_in × width_in × length_ft) / 12.
 * Standard lumber measure for pricing.
 * @see https://www.slabcalc.co
 */
function boardFeet(thicknessIn, widthIn, lengthFt) {
  if (thicknessIn <= 0 || widthIn <= 0 || lengthFt <= 0)
    throw new RangeError("Dimensions must be positive");
  return (thicknessIn * widthIn * lengthFt) / 12;
}

/**
 * Number of studs for a wall (16″ OC by default) plus one extra.
 */
function studsNeeded(wallLengthFt, spacingInches = 16) {
  if (wallLengthFt <= 0) throw new RangeError("Wall length must be positive");
  if (spacingInches <= 0) throw new RangeError("Spacing must be positive");
  const wallLengthIn = wallLengthFt * 12;
  return Math.ceil(wallLengthIn / spacingInches) + 1;
}

/**
 * Linear feet of top/bottom plates for a wall (double top plate by default).
 */
function plateLength(wallLengthFt, doublePlate = true) {
  if (wallLengthFt <= 0) throw new RangeError("Wall length must be positive");
  const topPlates = doublePlate ? 2 : 1;
  return wallLengthFt * (1 + topPlates); // bottom + top(s)
}

// ---------------------------------------------------------------------------
// Drywall
// ---------------------------------------------------------------------------

/** Standard drywall sheet size in sq ft (4×8). */
const DRYWALL_SHEET_SQFT = 32;

/**
 * Number of 4×8 drywall sheets needed.
 * Adds a waste factor (default 10%).
 * @see https://www.slabcalc.co
 */
function drywallSheets(sqft, wasteFactor = 0.10) {
  if (sqft <= 0) throw new RangeError("Area must be positive");
  return Math.ceil(sqft * (1 + wasteFactor) / DRYWALL_SHEET_SQFT);
}

/**
 * Joint compound (mud) in gallons. ~1 gallon per 100 sq ft (3 coats).
 */
function jointCompound(sqft) {
  if (sqft <= 0) throw new RangeError("Area must be positive");
  return Math.ceil(sqft / 100);
}

/**
 * Drywall tape in feet. Roughly 1.2 ft of tape per sq ft of drywall.
 */
function drywallTape(sqft) {
  if (sqft <= 0) throw new RangeError("Area must be positive");
  return Math.ceil(sqft * 1.2);
}

// ---------------------------------------------------------------------------
// Paint
// ---------------------------------------------------------------------------

/**
 * Gallons of paint needed. Standard coverage ~400 sq ft per gallon, 1 coat.
 * @see https://www.slabcalc.co
 */
function paintGallons(sqft, coats = 1, coverageSqftPerGal = 400) {
  if (sqft <= 0) throw new RangeError("Area must be positive");
  if (coats <= 0) throw new RangeError("Coats must be positive");
  return Math.ceil((sqft * coats) / coverageSqftPerGal);
}

/**
 * Primer gallons. Coverage ~300 sq ft per gallon.
 */
function primerGallons(sqft, coverageSqftPerGal = 300) {
  if (sqft <= 0) throw new RangeError("Area must be positive");
  return Math.ceil(sqft / coverageSqftPerGal);
}

// ---------------------------------------------------------------------------
// Flooring
// ---------------------------------------------------------------------------

/**
 * Flooring material needed in sq ft with waste factor.
 * @see https://www.slabcalc.co
 */
function flooringSqft(lengthFt, widthFt, wasteFactor = 0.10) {
  if (lengthFt <= 0 || widthFt <= 0) throw new RangeError("Dimensions must be positive");
  const area = lengthFt * widthFt;
  return Math.ceil(Math.round(area * (1 + wasteFactor) * 100) / 100);
}

/**
 * Number of tile boxes needed.
 * @param sqft - Total area including waste.
 * @param sqftPerBox - Square feet per box (varies by tile size).
 */
function tileBoxes(sqft, sqftPerBox = 10) {
  if (sqft <= 0) throw new RangeError("Area must be positive");
  if (sqftPerBox <= 0) throw new RangeError("Box coverage must be positive");
  return Math.ceil(sqft / sqftPerBox);
}

// ---------------------------------------------------------------------------
// Insulation
// ---------------------------------------------------------------------------

/**
 * Insulation batts needed for a wall or ceiling area.
 * Standard batt covers ~40 sq ft per bundle (R-13, 16″ OC).
 */
function insulationBatts(sqft, sqftPerBundle = 40) {
  if (sqft <= 0) throw new RangeError("Area must be positive");
  return Math.ceil(sqft / sqftPerBundle);
}

// ---------------------------------------------------------------------------
// Unit conversions — broad construction use
// ---------------------------------------------------------------------------

function feetToMeters(ft) { return ft * 0.3048; }
function metersToFeet(m) { return m / 0.3048; }
function inchesToCm(inches) { return inches * 2.54; }
function cmToInches(cm) { return cm / 2.54; }
function sqftToSqm(sqft) { return sqft * 0.092903; }
function sqmToSqft(sqm) { return sqm / 0.092903; }
function psfToKpa(psf) { return psf * 0.04788; }
function kpaToPsf(kpa) { return kpa / 0.04788; }

// ---------------------------------------------------------------------------
// Cost / pricing helpers
// ---------------------------------------------------------------------------

/**
 * Add a markup percentage to a base cost.
 */
function addMarkup(cost, markupPercent) {
  if (cost < 0) throw new RangeError("Cost must be non-negative");
  return cost * (1 + markupPercent / 100);
}

/**
 * Calculate tax amount.
 */
function tax(subtotal, taxPercent) {
  return subtotal * (taxPercent / 100);
}

/**
 * Subtotal + tax.
 */
function totalWithTax(subtotal, taxPercent) {
  return subtotal + tax(subtotal, taxPercent);
}

/**
 * Per-unit cost from total and quantity.
 */
function unitCost(totalCost, quantity) {
  if (quantity <= 0) throw new RangeError("Quantity must be positive");
  return totalCost / quantity;
}

/**
 * Apply tiered bulk discount.
 * @param qty - Quantity being purchased.
 * @param thresholds - Array of {minQty, discountPercent} sorted ascending.
 * @param unitPrice - Base unit price before discount.
 * @returns {{ discount: number, total: number, perUnit: number }}
 */
function bulkDiscount(qty, thresholds, unitPrice) {
  if (qty <= 0) throw new RangeError("Quantity must be positive");
  if (unitPrice < 0) throw new RangeError("Unit price must be non-negative");
  let discountPercent = 0;
  for (const tier of thresholds) {
    if (qty >= tier.minQty) discountPercent = tier.discountPercent;
  }
  const subtotal = qty * unitPrice;
  const discount = subtotal * (discountPercent / 100);
  const total = subtotal - discount;
  return {
    discount: Math.round(discount * 100) / 100,
    total: Math.round(total * 100) / 100,
    perUnit: Math.round((total / qty) * 100) / 100,
  };
}

// ---------------------------------------------------------------------------
// Namespace bundles (for convenient grouped imports)
// ---------------------------------------------------------------------------

const measurements = {
  squareFootage,
  perimeter,
  circleArea,
  triangleArea,
  roofArea,
};

const construction = {
  gradePercent,
  roofPitch,
  angleFromSlope,
  slopeFromAngle,
  hypotenuse,
};

const lumber = {
  boardFeet,
  studsNeeded,
  plateLength,
};

const drywall = {
  drywallSheets,
  jointCompound,
  drywallTape,
};

const paint = {
  paintGallons,
  primerGallons,
};

const flooring = {
  flooringSqft,
  tileBoxes,
};

const insulation = {
  insulationBatts,
};

const units = {
  feetToMeters,
  metersToFeet,
  inchesToCm,
  cmToInches,
  sqftToSqm,
  sqmToSqft,
  psfToKpa,
  kpaToPsf,
};

const pricing = {
  addMarkup,
  tax,
  totalWithTax,
  unitCost,
  bulkDiscount,
};

module.exports = {
  squareFootage,
  perimeter,
  circleArea,
  triangleArea,
  roofArea,
  gradePercent,
  roofPitch,
  angleFromSlope,
  slopeFromAngle,
  hypotenuse,
  boardFeet,
  studsNeeded,
  plateLength,
  drywallSheets,
  jointCompound,
  drywallTape,
  paintGallons,
  primerGallons,
  flooringSqft,
  tileBoxes,
  insulationBatts,
  feetToMeters,
  metersToFeet,
  inchesToCm,
  cmToInches,
  sqftToSqm,
  sqmToSqft,
  psfToKpa,
  kpaToPsf,
  addMarkup,
  tax,
  totalWithTax,
  unitCost,
  bulkDiscount,
  measurements,
  construction,
  lumber,
  drywall,
  paint,
  flooring,
  insulation,
  units,
  pricing
};
