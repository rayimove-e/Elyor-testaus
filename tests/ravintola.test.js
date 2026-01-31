import { describe, it, expect } from 'vitest';
import ravintola from '../Tehtava1/ravintola';

describe('ravintola.laskeLasku', () => {
  it('throws TypeError if any param is not boolean', () => {
    expect(() => ravintola.laskeLasku('true', false, false)).toThrow(TypeError);
    expect(() => ravintola.laskeLasku(true, 1, false)).toThrow(TypeError);
    expect(() => ravintola.laskeLasku(true, false, null)).toThrow(TypeError);
  });
  it('main course only (all false) costs 6', () => {
    expect(ravintola.laskeLasku(false, false, false)).toBe(6);
  });

  it('main + starter costs 10', () => {
    expect(ravintola.laskeLasku(true, false, false)).toBe(10);
  });

  it('main + dessert costs 10', () => {
    expect(ravintola.laskeLasku(false, true, false)).toBe(10);
  });
});

describe('palautaTaulukonSatunnainenArvo', () => {
  it('returns a value that exists in the given array', () => {
    const taulukko = ravintola.alkuruoat;

    const tulos = ravintola.palautaTaulukonSatunnainenArvo(taulukko);

    expect(taulukko.includes(tulos)).toBe(true);
  });
});

describe('ravintola.syoRavintolassa', () => {
  it('returns an array when there is enough space', () => {
    const tulos = ravintola.syoRavintolassa(1);

    expect(Array.isArray(tulos)).toBe(true);
  });
});
