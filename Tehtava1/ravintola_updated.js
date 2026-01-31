/*
TIKO RAVINTOLA
OHJELMAKOODI
*/

const Ravintola = function () {
  this.alkuruoat = [
    { ruoka: 'Tomaattikeitto', hinta: 4 },
    { ruoka: 'Leipä', hinta: 4 },
    { ruoka: 'Vihersalaatti', hinta: 4 },
    { ruoka: 'Salsa', hinta: 4 },
  ];
  this.paaruoat = [
    { ruoka: 'Kalakeitto', hinta: 6 },
    { ruoka: 'Makaroonilaatikko', hinta: 6 },
    { ruoka: 'Kasvispihvi', hinta: 6 },
    { ruoka: 'Kanasalaatti', hinta: 6 },
  ];
  this.jalkiruoat = [
    { ruoka: 'Hedelmäsalaatti', hinta: 4 },
    { ruoka: 'Jäätelö', hinta: 4 },
    { ruoka: 'Pulla', hinta: 4 },
    { ruoka: 'Donitsi', hinta: 4 },
  ];
  this.juomat = [
    { ruoka: 'Tee', hinta: 3 },
    { ruoka: 'Kahvi', hinta: 3 },
    { ruoka: 'Maito', hinta: 3 },
    { ruoka: 'Mehu', hinta: 3 },
  ];
  /*
  * Hintojen asettelun jälkeen me emme tarvi enää tämå   
  this.alkuruokaHinta = 4;
  this.paaruokaHinta = 6;
  this.jalkiruokaHinta = 4;
  this.juomaHinta = 3;*/

  this.paikkojenMaara = 15;
  this.paikat; // Tähän muuttujaan paikkojen taulukko
};

/**
 * Palauttaa satunnaisen boolean arvon
 * @return {boolean} Randomized boolean
 */
function generoiBoolean() {
  return Math.random() < 0.5;
}

/**
 * Jos 'asiakkaidenMaara' on pienempi tai yhtäsuuri kuin 'paikkojenMaara', luo taulukon 'tilaukset'
 * johon tallennetaan yksittäisen asiakkaan tilaus. tilaaAteria-funktiolle annetaan satunnaiset boolean arvot
 * argumentteina.
 *
 * Palauttaa päätteeksi 'tilaukset' taulukon.
 * @param {number} asiakkaidenMaara
 * @return {object} object array
 */
Ravintola.prototype.syoRavintolassa = function (asiakkaidenMaara) {
  const onnistuiko = this.varaaPaikat(asiakkaidenMaara);
  if (!onnistuiko) {
    throw new Error('Ei tarpeeksi paikkoja');
  }

  const tilaukset = [];

  for (let i = 0; i < asiakkaidenMaara; i++) {
    console.log('-------------------------------------------------------');
    console.log(
      'Tarjoillaan asiakasta numero ' + (i + 1) + '. Mitä teille saisi olla?',
    );
    tilaukset.push(
      this.tilaaAteria(generoiBoolean(), generoiBoolean(), generoiBoolean()),
    );
    console.log('Asiakkaalle tarjoiltu. Hyvää ruokahalua!');
  }
  console.log('-------------------------------------------------------');
  console.log('Kaikille asiakkaille tarjoiltu!');

  return tilaukset;
};

/**
 * Tarkistaa, että 'asiakkaidenMaara' on suurempi kuin 0, mutta pienempi tai yhtäsuuri kuin 'paikkojenMaara'.
 *
 * Kirjoittaa konsoliin tulosteen tilanteesta, ja palauttaa onnistumisen boolean arvona.
 *
 * Jos 'asiakkaidenMaara' ei ole numero, heittää TypeErrorin.
 * @param {number} asiakkaidenMaara
 * @return {boolean} Onnistuminen
 */
Ravintola.prototype.tarkistaPaikkojenMaara = function (asiakkaidenMaara) {
  if (typeof asiakkaidenMaara !== 'number') {
    throw new TypeError();
  }
  if (asiakkaidenMaara <= 0) {
    console.log(
      'Ikävä kyllä emme voi tarjoilla ' + asiakkaidenMaara + ' asiakkaalle.',
    );
    return false;
  } else if (asiakkaidenMaara <= this.paikkojenMaara) {
    console.log(
      'Tilaa on ' +
        asiakkaidenMaara +
        ' asiakkaalle. Tervetuloa ravintolaamme!',
    );
    return true;
  } else {
    console.log(
      'Ikävä kyllä ravintolaamme ei mahdu ' + asiakkaidenMaara + ' asiakasta.',
    );
    return false;
  }
};

/**
 * Luo Ravintolan paikat-muuttujaan uuden taulukon, jonka koko määräytyy paikkojenMaara-muuttujan mukaisesti,
 * ja täyttää taulukon boolean arvolla false.
 */
Ravintola.prototype.generoiPaikat = function () {
  this.paikat = new Array(this.paikkojenMaara).fill(false);
  //Koodisi tänne
};

/**
 * JSDoc tänne
 * Varaa paikkoja ravintolasta.
 *
 * Varmistaa, että this.paikat on olemassa oleva taulukko; jos ei ole,
 * luo sen kutsumalla generoiPaikat()-funktiota.
 *
 * Jos varauksenMaara puuttuu (undefined), käytetään oletuksena arvoa 1.
 *
 * Laskee vapaat paikat (false). Jos vapaita paikkoja on vähemmän kuin varauksenMaara,
 * palauttaa false eikä tee varauksia.
 *
 * Muuten käy paikat-taulukkoa läpi ja muuttaa varauksenMaara kappaletta false-arvoja trueksi,
 * jonka jälkeen palauttaa true.
 *
 * @param {number} [varauksenMaara=1] - Kuinka monta paikkaa varataan.
 * @returns {boolean} true jos varaus onnistui, muuten false.
 */
Ravintola.prototype.varaaPaikat = function (varauksenMaara) {
  if (!Array.isArray(this.paikat)) {
    this.generoiPaikat();
  }
  if (typeof varauksenMaara === 'undefined') {
    varauksenMaara = 1;
  }
  const vapaatPaikat = this.paikat.filter((paikka) => paikka === false).length;

  if (vapaatPaikat < varauksenMaara) {
    return false;
  }
  let varatut = 0;

  for (let i = 0; i < this.paikat.length; i++) {
    if (this.paikat[i] === false) {
      this.paikat[i] = true;
      varatut++;

      if (varatut === varauksenMaara) {
        break;
      }
    }
  }
  return true;
  //Koodisi tänne
};

/**
 * Ottaa parametreina 3 boolean arvoa, joiden avulla määritellään mitä ruokia asiakas tilaa.
 * Jos parametrit eivät ole tyyppiä boolean, heitetään TypeError.
 *
 * Tilaukset tallennetaan 'ruoat' taulukkoon boolean parametrien mukaisesti.
 *
 * Lopuksi kutsutaan 'laskeLasku' funktiota, jolla lasketaan tilauksen lasku.
 *
 * Palauttaa objektin, joka sisältää numeron ja string-taulukon
 *
 * @param {boolean} ottaaAlkuruoan
 * @param {boolean} ottaaJalkiruoan
 * @param {boolean} ottaaJuoman
 * @return {object} object - number, string[]
 */
Ravintola.prototype.tilaaAteria = function (
  ottaaAlkuruoan,
  ottaaJalkiruoan,
  ottaaJuoman,
) {
  if (
    typeof ottaaAlkuruoan !== 'boolean' ||
    typeof ottaaJalkiruoan !== 'boolean' ||
    typeof ottaaJuoman !== 'boolean'
  ) {
    throw new TypeError();
  }

  const ruoat = [];
  let annos;

  if (ottaaAlkuruoan) {
    annos = this.palautaTaulukonSatunnainenArvo(this.alkuruoat);
    console.log('Ottaisin alkuruoaksi: ' + annos.ruoka);
    ruoat.push(annos);
  }

  annos = this.palautaTaulukonSatunnainenArvo(this.paaruoat);
  console.log('Ottaisin pääruoaksi: ' + annos.ruoka);
  ruoat.push(annos);

  if (ottaaJalkiruoan) {
    annos = this.palautaTaulukonSatunnainenArvo(this.jalkiruoat);
    console.log('Ottaisin jälkiruoaksi: ' + annos.ruoka);
    ruoat.push(annos);
  }

  if (ottaaJuoman) {
    annos = this.palautaTaulukonSatunnainenArvo(this.juomat);
    console.log('Ottaisin juomaksi: ' + annos.ruoka);
    ruoat.push(annos);
  }

  const summa = this.laskeLasku(ruoat);

  return { summa, ruoat };
};

/**
 * Palauttaa satunnaisen arvon annetusta taulukosta
 * @param {string[]} taulukko
 * @return {string}
 */
Ravintola.prototype.palautaTaulukonSatunnainenArvo = function (taulukko) {
  return taulukko[Math.floor(Math.random() * taulukko.length)];
};

/**
 * Laskee summan annettujen boolean parametrien mukaisesti.
 * Jos parametrit eivät ole tyyppiä boolean, heittää TypeErrorin.
 *
 * 'loppuSumma' muuttujaan lisätään automaattisesti 'paaruokaHinta', ja loput hinnat sitten parametrien mukaisesti.
 *
 * Palauttaa lopussa 'loppuSumma'.
 *
 * @param {boolean} ottiAlkuruoan
 * @param {boolean} ottiJalkiruoan
 * @param {boolean} ottiJuoman
 * @return {number}
 */
Ravintola.prototype.laskeLasku = function (ruoat) {
  if (!Array.isArray(ruoat)) {
    throw new TypeError();
  }

  let loppuSumma = 0;

  for (const annos of ruoat) {
    if (!annos || typeof annos.hinta !== 'number') {
      throw new TypeError();
    }
    loppuSumma += annos.hinta;
  }

  return loppuSumma;
};

const ravintola = new Ravintola();

export default ravintola;
