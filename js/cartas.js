// VARIÁVEIS
var cartaVira;
var cartasJogador;
var cartasComputador;
var pontosEmJogo = 1;
var jogadorPediuTruco = false;
var computadorPediuTruco = false;
var cartaVirada = false;

// CONSTANTES
const forcaZap = 400;
const forcaSeteCopas = 300;
const forcaSeteEspadas = 200;
const forcaSeteOuros = 100;

// VETORES
const cartas = [
  { carta: "4", forca: 1, antecessor: "3" },
  { carta: "5", forca: 2, antecessor: "4" },
  { carta: "6", forca: 3, antecessor: "5" },
  { carta: "7", forca: 4, antecessor: "6" },
  { carta: "Q", forca: 5, antecessor: "7" },
  { carta: "J", forca: 6, antecessor: "Q" },
  { carta: "K", forca: 7, antecessor: "J" },
  { carta: "A", forca: 8, antecessor: "K" },
  { carta: "2", forca: 9, antecessor: "A" },
  { carta: "3", forca: 10, antecessor: "2" },
];
const nipes = [
  { nipe: "paus", simbolo: "♣️" },
  { nipe: "copas", simbolo: "♥️" },
  { nipe: "espadas", simbolo: "♠️" },
  { nipe: "ouros", simbolo: "♦️" },
];

// FUNÇÕES
function darAsCartas() {
  function escolherVira() {
    let vira = [];
    let carta = cartas[Math.floor(Math.random() * cartas.length)].carta;
    let nipe = nipes[Math.floor(Math.random() * nipes.length)].nipe;
    let simpolo = nipes.find((n) => n.nipe === nipe).simbolo;

    vira.push({ carta, nipe, simbolo: simpolo });

    return vira;
  }
  cartaVira = escolherVira();

  function escolherCartasJogador() {
    let cartasJogador = [];
    let cartasUsadas = new Set([`${cartaVira[0].carta}-${cartaVira[0].nipe}`]);

    for (let i = 0; i < 3; i++) {
      let randomCarta = cartas[Math.floor(Math.random() * cartas.length)];
      let randomNipe = nipes[Math.floor(Math.random() * nipes.length)];
      let cartaKey = `${randomCarta.carta}-${randomNipe.nipe}`;

      if (cartasUsadas.has(cartaKey)) {
        i--;
        continue;
      }

      if (
        randomCarta.carta === cartaVira.carta &&
        randomNipe === cartaVira.nipe
      ) {
        i--;
        continue;
      }

      cartasUsadas.add(cartaKey);
      cartasJogador[i] = {
        carta: randomCarta.carta,
        forca: randomCarta.forca,
        nipe: randomNipe.nipe,
        simbolo: randomNipe.simbolo,
      };
    }

    return cartasJogador;
  }
  cartasJogador = escolherCartasJogador();

  function escolherCartasComputador() {
    let cartasComputador = [];
    let cartasUsadas = new Set([`${cartaVira[0].carta}-${cartaVira[0].nipe}`]);

    cartasJogador.forEach((carta) => {
      cartasUsadas.add(`${carta.carta}-${carta.nipe}`);
    });

    for (let i = 0; i < 3; i++) {
      let randomCarta = cartas[Math.floor(Math.random() * cartas.length)];
      let randomNipe = nipes[Math.floor(Math.random() * nipes.length)];
      let cartaKey = `${randomCarta.carta}-${randomNipe.nipe}`;

      if (cartasUsadas.has(cartaKey)) {
        i--;
        continue;
      }

      if (
        randomCarta.carta === cartaVira.carta &&
        randomNipe === cartaVira.nipe
      ) {
        i--;
        continue;
      }

      if (
        cartasJogador.some(
          (carta) =>
            carta.carta === randomCarta.carta && carta.nipe === randomNipe,
        )
      ) {
        i--;
        continue;
      }

      cartasUsadas.add(cartaKey);
      cartasComputador[i] = {
        carta: randomCarta.carta,
        forca: randomCarta.forca,
        nipe: randomNipe.nipe,
        simbolo: randomNipe.simbolo,
      };
    }

    return cartasComputador;
  }
  cartasComputador = escolherCartasComputador();

  formarCartas();

  verificarManilhas();
}

function verificarManilhas() {
  let viraCarta = cartaVira[0].carta;

  let manilhas = cartas
    .filter((c) => c.antecessor == viraCarta)
    .map((c) => c.carta);
  let manilha = manilhas[0];

  let manilhasJogador =
    cartasJogador.filter((c) => manilhas.includes(c.carta)).length > 0;

  let manilhasComputador =
    cartasComputador.filter((c) => manilhas.includes(c.carta)).length > 0;

  if (manilhasJogador) {
    cartasJogador.forEach((carta) => {
      if (carta.carta !== manilha) return;
      switch (carta.nipe) {
        case "paus":
          carta.forca += forcaZap;
          break;
        case "copas":
          carta.forca += forcaSeteCopas;
          break;
        case "espadas":
          carta.forca += forcaSeteEspadas;
          break;
        case "ouros":
          carta.forca += forcaSeteOuros;
          break;
      }
    });
  }

  if (manilhasComputador) {
    cartasComputador.forEach((carta) => {
      if (carta.carta !== manilha) return;
      switch (carta.nipe) {
        case "paus":
          carta.forca += forcaZap;
          break;
        case "copas":
          carta.forca += forcaSeteCopas;
          break;
        case "espadas":
          carta.forca += forcaSeteEspadas;
          break;
        case "ouros":
          carta.forca += forcaSeteOuros;
          break;
      }
    });
  }
}

function formarCartas() {
  // CARTA VIRA
  let cartaVira_carta = document.querySelector("#carta-vira .carta-carta");
  let cartaVira_nipe = document.querySelector("#carta-vira .nipe-carta");
  let carta_vira = cartaVira[0].carta;
  let nipe_vira = cartaVira[0].simbolo;
  cartaVira_carta.textContent = carta_vira;
  cartaVira_nipe.textContent = nipe_vira;

  // CARTAS JOGADOR
  let cartasJogador_carta = document.querySelectorAll(
    "#cartas-jogador .carta-carta",
  );
  let cartasJogador_nipe = document.querySelectorAll(
    "#cartas-jogador .nipe-carta",
  );
  cartasJogador.forEach((carta, index) => {
    cartasJogador_carta[index].textContent = carta.carta;
    cartasJogador_nipe[index].textContent = carta.simbolo;
  });
}

// VERIFICAÇÕES
if (!jogadorPediuTruco) {
  let btnTruco = document.getElementById("truco");
  btnTruco.classList.remove("btn-disabled");
}
