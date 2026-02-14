import {
  squareFootage, perimeter, circleArea, triangleArea, roofArea,
  gradePercent, roofPitch, angleFromSlope, slopeFromAngle, hypotenuse,
  boardFeet, studsNeeded, plateLength,
  drywallSheets, jointCompound, drywallTape,
  paintGallons, primerGallons,
  flooringSqft, tileBoxes,
  insulationBatts,
  feetToMeters, metersToFeet, inchesToCm, cmToInches,
  sqftToSqm, sqmToSqft, psfToKpa, kpaToPsf,
  addMarkup, tax, totalWithTax, unitCost, bulkDiscount,
  measurements, construction, lumber, drywall, paint, flooring, insulation, units, pricing,
} from "../dist/index.mjs";

let passed = 0;
let failed = 0;

function assert(condition, name) {
  if (condition) { passed++; }
  else { failed++; console.error(`FAIL: ${name}`); }
}

function approx(a, b, tol = 0.01) {
  return Math.abs(a - b) < tol;
}

// Measurements
assert(squareFootage(20, 10) === 200, "squareFootage");
assert(perimeter(20, 10) === 60, "perimeter");
assert(approx(circleArea(10), 78.54), "circleArea");
assert(triangleArea(10, 5) === 25, "triangleArea");
assert(roofArea(20, 10, 0) === 200, "roofArea flat");
assert(roofArea(20, 10, 6) > 200, "roofArea pitched > flat");
assert(approx(roofArea(20, 10, 12), 200 * Math.sqrt(2)), "roofArea 12:12");

// Construction math
assert(gradePercent(1, 10) === 10, "gradePercent");
assert(roofPitch(6) === "6:12", "roofPitch default");
assert(roofPitch(6, 12) === "6:12", "roofPitch explicit");
assert(approx(angleFromSlope(100), 45), "angleFromSlope 100%=45°");
assert(approx(slopeFromAngle(45), 100), "slopeFromAngle 45°=100%");
assert(approx(hypotenuse(3, 4), 5), "hypotenuse 3-4-5");

// Lumber
assert(boardFeet(1, 12, 1) === 1, "boardFeet 1×12×1");
assert(boardFeet(2, 6, 8) === 8, "boardFeet 2×6×8");
assert(studsNeeded(8) === 7, "studsNeeded 8ft@16OC");
assert(plateLength(10) === 30, "plateLength double top");
assert(plateLength(10, false) === 20, "plateLength single top");

// Drywall
assert(drywallSheets(320) === 11, "drywallSheets 320sqft 10% waste");
assert(drywallSheets(320, 0) === 10, "drywallSheets 320sqft no waste");
assert(jointCompound(500) === 5, "jointCompound 500sqft");
assert(drywallTape(100) === 120, "drywallTape 100sqft");

// Paint
assert(paintGallons(800) === 2, "paintGallons 1 coat");
assert(paintGallons(800, 2) === 4, "paintGallons 2 coats");
assert(primerGallons(600) === 2, "primerGallons");

// Flooring
assert(flooringSqft(10, 10) === 110, "flooringSqft 10% waste");
assert(flooringSqft(10, 10, 0) === 100, "flooringSqft no waste");
assert(tileBoxes(100) === 10, "tileBoxes default");
assert(tileBoxes(100, 15) === 7, "tileBoxes 15sqft/box");

// Insulation
assert(insulationBatts(400) === 10, "insulationBatts");

// Unit conversions
assert(approx(feetToMeters(1), 0.3048), "feetToMeters");
assert(approx(metersToFeet(1), 3.2808, 0.001), "metersToFeet");
assert(approx(inchesToCm(1), 2.54), "inchesToCm");
assert(approx(cmToInches(2.54), 1), "cmToInches");
assert(approx(sqftToSqm(1), 0.0929, 0.001), "sqftToSqm");
assert(approx(sqmToSqft(1), 10.7639, 0.01), "sqmToSqft");
assert(approx(psfToKpa(1), 0.04788, 0.0001), "psfToKpa");
assert(approx(kpaToPsf(1), 20.885, 0.01), "kpaToPsf");

// Pricing
assert(addMarkup(100, 20) === 120, "addMarkup 20%");
assert(tax(100, 8.5) === 8.5, "tax 8.5%");
assert(totalWithTax(100, 10) === 110, "totalWithTax");
assert(unitCost(500, 10) === 50, "unitCost");

const bd = bulkDiscount(50, [
  { minQty: 10, discountPercent: 5 },
  { minQty: 25, discountPercent: 10 },
  { minQty: 100, discountPercent: 15 },
], 10);
assert(bd.total === 450, "bulkDiscount total");
assert(bd.discount === 50, "bulkDiscount discount");
assert(bd.perUnit === 9, "bulkDiscount perUnit");

// Namespace bundles
assert(typeof measurements.squareFootage === "function", "measurements namespace");
assert(typeof construction.gradePercent === "function", "construction namespace");
assert(typeof lumber.boardFeet === "function", "lumber namespace");
assert(typeof drywall.drywallSheets === "function", "drywall namespace");
assert(typeof paint.paintGallons === "function", "paint namespace");
assert(typeof flooring.flooringSqft === "function", "flooring namespace");
assert(typeof insulation.insulationBatts === "function", "insulation namespace");
assert(typeof units.feetToMeters === "function", "units namespace");
assert(typeof pricing.addMarkup === "function", "pricing namespace");

// Error handling
let threw = false;
try { squareFootage(-1, 10); } catch (e) { threw = true; }
assert(threw, "squareFootage throws on negative");

threw = false;
try { gradePercent(1, 0); } catch (e) { threw = true; }
assert(threw, "gradePercent throws on zero run");

console.log(`\n${passed} passed, ${failed} failed out of ${passed + failed} tests`);
process.exit(failed > 0 ? 1 : 0);
