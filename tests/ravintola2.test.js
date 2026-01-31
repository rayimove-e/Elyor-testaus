import { describe, it, expect } from 'vitest';
import ravintola from '../Tehtava1/ravintola_updated';

describe('syoRavintolassa – Testitapaus 1', () => {
  it('returns an array when customer count is less than or equal to seat count', () => {
    const tulos = ravintola.syoRavintolassa(5); // 5 ≤ 15

    expect(Array.isArray(tulos)).toBe(true);
  });
});

describe('syoRavintolassa – Testitapaus 2', () => {
  it('fails when seats run out across multiple calls', () => {
    // First call uses 10 seats (should succeed)
    ravintola.syoRavintolassa(10);

    // Second call would exceed capacity (10 + 6 > 15)
    expect(() => {
      ravintola.syoRavintolassa(6);
    }).toThrowError();
  });
});

describe('ravintola.laskeLasku – Testitapaus 3', () => {
  it('returns 0 for an empty order', () => {
    expect(ravintola.laskeLasku([])).toBe(0);
  });

  it('sums prices correctly', () => {
    const ruoat = [
      { ruoka: 'Pääruoka', hinta: 6 },
      { ruoka: 'Alkuruoka', hinta: 4 },
      { ruoka: 'Juoma', hinta: 3 },
    ];

    expect(ravintola.laskeLasku(ruoat)).toBe(13);
  });

  it('throws TypeError if parameter is not an array', () => {
    expect(() => ravintola.laskeLasku('ei taulukko')).toThrow(TypeError);
  });

  it('throws TypeError if any item has invalid price', () => {
    const ruoat = [{ ruoka: 'Jäätelö', hinta: '4' }];
    expect(() => ravintola.laskeLasku(ruoat)).toThrow(TypeError);
  });
});
