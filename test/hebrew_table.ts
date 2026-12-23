/*
 * Reference data for the Hebrew calendar, taken from the column "Jewish Date Scheme" in
 * the tables of first and last visibility of the lunar crescent in Jerusalem:
 *   https://www.gautschy.ch/~rita/archast/mond/jewcal.html
 *   R. Gautschy & J. Thomann, Dating historical Arabic observations,
 *   Astronomy in Focus Volume 1, 2018, 163-166.
 *
 * The rows cover every month in each of the six possible year lengths
 * (353, 354, 355, 383, 384 and 385 days) between 3000 BCE and 2000 CE.
 */

import { CalendarDate } from '../src/CalendarDate';
import { CalendarPeriod } from '../src/CalendarPeriod';
import { GregorianCalendarDate, HebrewCalendarDate, JulianCalendarDate } from '../src/JDNConvertibleCalendar';

const assert = require('assert');

// Civil dates are Julian up to 4 October 1582 and Gregorian from 15 October 1582.
// Years are astronomical: 0 = 1 BCE, -2999 = 3000 BCE.
// Months of the Hebrew calendar are numbered from Nisan = 1 (Tishri = 7, Veadar / Adar II = 13).
// Dates change at midnight: the Hebrew date is the one valid during daytime of the civil date.
//
// [civil year, month, day, Hebrew year, month, day]
const rows: [number, number, number, number, number, number][] = [
    [-2999,  1,  2,  761, 10,  1],  // Tevet, Tuesday, year of 354 days
    [-2799,  9,  3,  961,  5, 30],  // Av, Saturday, year of 384 days
    [-2785,  9, 27,  975,  6, 29],  // Elul, Friday, year of 383 days
    [-2737,  4, 13, 1023,  1, 30],  // Nisan, Wednesday, year of 353 days
    [-2641, 10, 27, 1120,  7, 30],  // Tishri, Friday, year of 354 days
    [-2629,  4, 20, 1131,  1, 30],  // Nisan, Friday, year of 355 days
    [-2613, 10, 17, 1148,  7, 30],  // Tishri, Tuesday, year of 383 days
    [-2609,  8,  5, 1151,  4, 29],  // Tammuz, Thursday, year of 385 days
    [-2589, 10, 22, 1172,  7, 30],  // Tishri, Tuesday, year of 353 days
    [-2579,  2,  6, 1181, 11, 30],  // Shevat, Tuesday, year of 385 days
    [-2532,  4, 26, 1228,  1, 30],  // Nisan, Sunday, year of 354 days
    [-2530,  4,  4, 1230, 13, 29],  // Veadar, Monday, year of 383 days
    [-2524, 10, 22, 1237,  7, 30],  // Tishri, Sunday, year of 355 days
    [-2481,  3,  5, 1279, 12, 30],  // Adar, Thursday, year of 384 days
    [-1881, 10, 25, 1880,  8,  1],  // Heshvan, Monday, year of 353 days
    [-1811, 10, 30, 1950,  8,  1],  // Heshvan, Wednesday, year of 355 days
    [-1785,  4, 19, 1975,  2,  1],  // Iyar, Tuesday, year of 355 days
    [-1784,  9,  2, 1976,  6,  1],  // Elul, Sunday, year of 384 days
    [-1768,  4, 10, 1992,  2,  1],  // Iyar, Monday, year of 354 days
    [-1758,  9, 14, 2003,  7,  1],  // Tishri, Tuesday, year of 384 days
    [-1754, 10, 30, 2007,  8,  1],  // Heshvan, Thursday, year of 354 days
    [-1748,  7, 27, 2012,  5,  1],  // Av, Monday, year of 385 days
    [-1742,  4, 23, 2018,  2,  1],  // Iyar, Thursday, year of 353 days
    [-1709, 10, 13, 2052,  8,  1],  // Heshvan, Monday, year of 383 days
    [-1691,  3, 30, 2069,  1,  1],  // Nisan, Tuesday, year of 383 days
    [-1662,  2,  9, 2098, 12,  1],  // Adar, Wednesday, year of 385 days
    [-1659,  3,  7, 2101, 13,  1],  // Veadar, Friday, year of 384 days
    [-1106, 10,  5, 2655,  7, 30],  // Tishri, Friday, year of 385 days
    [-1096, 12, 12, 2665,  9, 29],  // Kislev, Tuesday, year of 353 days
    [-1045,  5, 25, 2715,  2, 29],  // Iyar, Thursday, year of 383 days
    [ -976,  6, 11, 2784,  3, 30],  // Sivan, Wednesday, year of 354 days
    [ -970, 10, 30, 2791,  8, 29],  // Heshvan, Thursday, year of 384 days
    [ -968, 12,  6, 2793,  9, 29],  // Kislev, Tuesday, year of 383 days
    [ -937,  9, 27, 2823,  6, 29],  // Elul, Friday, year of 385 days
    [ -936,  6, 20, 2824,  3, 30],  // Sivan, Saturday, year of 355 days
    [ -912,  3, 28, 2848, 13, 29],  // Veadar, Monday, year of 385 days
    [ -882, 12, 17, 2879,  9, 30],  // Kislev, Monday, year of 354 days
    [ -863, 12, 17, 2898,  9, 30],  // Kislev, Thursday, year of 355 days
    [ -820,  4, 27, 2940,  1, 29],  // Nisan, Saturday, year of 384 days
    [ -585,  6,  9, 3175,  3, 30],  // Sivan, Saturday, year of 353 days
    [ -169,  4,  3, 3591,  1,  1],  // Nisan, Thursday, year of 385 days
    [ -142,  6,  2, 3618,  3,  1],  // Sivan, Sunday, year of 383 days
    [ -135, 12,  9, 3626, 10,  1],  // Tevet, Wednesday, year of 355 days
    [ -126, 10,  1, 3635,  8,  1],  // Heshvan, Monday, year of 385 days
    [ -107, 10, 30, 3654,  9,  1],  // Kislev, Friday, year of 384 days
    [ -106,  4, 26, 3654,  2,  1],  // Iyar, Monday, year of 384 days
    [  -86,  6, 13, 3674,  4,  1],  // Tammuz, Thursday, year of 354 days
    [  -77, 11, 28, 3684, 10,  1],  // Tevet, Monday, year of 383 days
    [  -74, 12, 24, 3687, 10,  1],  // Tevet, Wednesday, year of 353 days
    [  -73,  6, 19, 3687,  4,  1],  // Tammuz, Friday, year of 353 days
    [  -40, 12,  8, 3721, 10,  1],  // Tevet, Tuesday, year of 354 days
    [  -24,  6, 17, 3736,  4,  1],  // Tammuz, Tuesday, year of 355 days
    [    0,  1, 26, 3760, 12,  1],  // Adar, Monday, year of 385 days
    [  582,  2,  8, 4342, 11, 30],  // Shevat, Sunday, year of 353 days
    [  700,  7, 20, 4460,  4, 29],  // Tammuz, Tuesday, year of 383 days
    [  710,  2,  4, 4470, 11, 30],  // Shevat, Tuesday, year of 355 days
    [  715, 12, 29, 4476, 10, 29],  // Tevet, Sunday, year of 384 days
    [  722,  5, 21, 4482,  2, 29],  // Iyar, Thursday, year of 385 days
    [  723,  2, 11, 4483, 11, 30],  // Shevat, Thursday, year of 354 days
    [  780, 12,  2, 4541,  9, 30],  // Kislev, Saturday, year of 385 days
    [  805,  7, 31, 4565,  5, 30],  // Av, Thursday, year of 355 days
    [  811,  6, 25, 4571,  3, 30],  // Sivan, Wednesday, year of 384 days
    [  828,  8, 15, 4588,  5, 30],  // Av, Saturday, year of 354 days
    [  876,  1, 29, 4636, 11, 30],  // Shevat, Sunday, year of 383 days
    [  907,  8, 11, 4667,  5, 30],  // Av, Tuesday, year of 353 days
    [ 1421, 11, 26, 5182, 10,  1],  // Tevet, Wednesday, year of 385 days
    [ 1565,  2,  2, 5325, 12,  1],  // Adar, Friday, year of 354 days
    [ 1578,  2,  8, 5338, 12,  1],  // Adar, Saturday, year of 355 days
    [ 1580,  8, 12, 5340,  6,  1],  // Elul, Friday, year of 355 days
    [ 1581,  2,  4, 5341, 12,  1],  // Adar, Saturday, year of 353 days
    [ 1582,  6, 21, 5342,  4,  1],  // Tammuz, Thursday, year of 384 days
    [ 1582,  9, 18, 5343,  7,  2],  // Tishri, Tuesday, year of 355 days
    [ 1582, 10, 28, 5343,  8,  2],  // Heshvan, Thursday, year of 355 days
    [ 1590,  2,  5, 5350, 12,  1],  // Adar, Monday, year of 383 days
    [ 1598,  8,  3, 5358,  5,  1],  // Av, Monday, year of 383 days
    [ 1604,  5, 30, 5364,  3,  1],  // Sivan, Sunday, year of 385 days
    [ 1614,  8,  6, 5374,  6,  1],  // Elul, Wednesday, year of 353 days
    [ 1630,  8,  9, 5390,  6,  1],  // Elul, Friday, year of 354 days
    [ 1650,  1,  3, 5410, 11,  1],  // Shevat, Monday, year of 384 days
    [ 2000, 12, 27, 5761, 10,  1],  // Tevet, Wednesday, year of 353 days
];

const period = (year: number, month: number, day: number) =>
    new CalendarPeriod(new CalendarDate(year, month, day), new CalendarDate(year, month, day));

const ymd = (date: CalendarDate) => [date.year, date.month, date.day];

describe('Hebrew calendar: schematic dates from the Jerusalem lunar visibility tables', () => {

    for (const [y, m, d, hy, hm, hd] of rows) {
        const isGregorian = y * 10000 + m * 100 + d >= 15821015;
        const calendar = isGregorian ? 'Gregorian' : 'Julian';

        it(`${calendar} ${y}/${m}/${d} = Hebrew ${hy}/${hm}/${hd}`, () => {
            const civil = isGregorian ? new GregorianCalendarDate(period(y, m, d)) : new JulianCalendarDate(period(y, m, d));
            assert.deepStrictEqual(ymd(civil.convertCalendar('Hebrew').toCalendarPeriod().periodStart), [hy, hm, hd]);

            const hebrew = new HebrewCalendarDate(period(hy, hm, hd));
            assert.deepStrictEqual(ymd(hebrew.convertCalendar(calendar).toCalendarPeriod().periodStart), [y, m, d]);
        });
    }

});
