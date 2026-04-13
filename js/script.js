document.addEventListener("DOMContentLoaded", () => {
  // VARIÁVEIS ----------
  var pontosJogador = localStorage.getItem("pontosJogador") || 0;
  var pontosComputador = localStorage.getItem("pontosComputador") || 0;
  var quemDaInicio = "jogador";
  var jogadorComeca = true;
  var jogadorFezJogada = false;
  var cartaSelecionadaComputador;
  var jogoRolando = localStorage.getItem("jogoRolando") || false;
  var maos = [];
  var quemVenceu;
  var jogoTerminou = false;
  // --------------------

  // INICIO DO JOGO ----------
  if (jogoRolando) {
    comecarJogo();

    document.querySelector("header").style.display = "none";
    document.querySelector(".mesa").style.display = "block";
  }
  // -------------------------

  // COMPUTAR PLACAR ----------
  document.getElementById("placar-computador").textContent =
    localStorage.getItem("pontosComputador") || 0;
  document.getElementById("placar-jogador").textContent =
    localStorage.getItem("pontosJogador") || 0;
  // --------------------------

  // FUNÇÕES ----------
  function comecarJogo() {
    retirarTruco();
    verificarFimDeJogo();
    if (jogoTerminou) return;

    // verificar se o jogo já está rolando para não resetar o placar
    if (!jogoRolando) {
      localStorage.setItem("jogoRolando", true);

      document.querySelector("header").style.display = "none";
      document.querySelector(".mesa").style.display = "block";
    }

    // resetando as cartas, as mãos e as jogadas
    darAsCartas();
    jogadorFezJogada = false;
    maos = [];
    document.querySelectorAll(".btn-carta-jogador").forEach((carta) => {
      carta.style.opacity = "1";
    });

    // resetando a mesa
    document.querySelectorAll(".btn-carta-jogador").forEach((carta) => {
      carta.style.display = "flex";
    });
    document.getElementById("carta-computador").style.opacity = "0";
    document.getElementById("carta-jogador").style.opacity = "0";
    document.getElementById("virarCarta").style.display = "none";
    cartaVirada = false;
    document.getElementById("virarCarta").classList.remove("active");

    // resetando as vitórias das mãos
    for (let i = 1; i <= 3; i++) {
      document.getElementById(`vitoria-mao-${i}`).textContent = "[ ]";
    }

    // verifica se o jogo está com mão de onze
    verificarMaoDeOnze(verificarQuemTemMaoDeOnze());

    // vendo quem começa
    if (quemDaInicio == "jogador") {
      jogadorComeca = true;
    } else {
      jogadorComeca = false;
    }
    verificarQuemJoga();

    quemDaInicio == "jogador" ? "computador" : "jogador";
  }

  function verificarQuemJoga() {
    if (!jogadorComeca) {
      jogadaComputador(null);
    }
  }

  function jogadaComputador(jogadaJogador) {
    let cartaComputador;
    let cartaJogada = document.getElementById("carta-computador");
    let cartaCarta = cartaJogada.querySelector(".carta-carta");
    let cartaNipe = cartaJogada.querySelector(".nipe-carta");

    if (jogadaJogador) {
      // responder à jogada do jogador: tenta usar a menor carta que
      // o faça, senão descarta a menor carta disponível
      const cartasQueVencem = cartasComputador.filter(
        (c) => c.forca > jogadaJogador.forca,
      );

      if (cartasQueVencem.length > 0) {
        cartaComputador = cartasQueVencem.reduce((prev, curr) =>
          prev.forca < curr.forca ? prev : curr,
        );
      } else {
        cartaComputador = cartasComputador.reduce((prev, curr) =>
          prev.forca < curr.forca ? prev : curr,
        );
      }

      cartasComputador = cartasComputador.filter((c) => c !== cartaComputador);

      setTimeout(() => {
        cartaJogada.style.opacity = "1";
        cartaCarta.textContent = cartaComputador.carta;
        cartaNipe.textContent = cartaComputador.simbolo;

        if (
          !computadorPediuTruco &&
          !jogadorPediuTruco &&
          maos.length === 1 &&
          maos[0] === "D" &&
          cartaComputador.forca > 6
        ) {
          computadorPedeTruco();
        }

        verificaQuemGanhouMao(jogadaJogador, cartaComputador);
      }, 750);
    } else {
      // computador inicia a mão
      cartaComputador = cartasComputador.reduce((prev, curr) => {
        return prev.forca > curr.forca ? prev : curr;
      });

      cartasComputador = cartasComputador.filter(
        (carta) => carta !== cartaComputador,
      );

      setTimeout(() => {
        cartaJogada.style.opacity = "1";
        cartaCarta.textContent = cartaComputador.carta;
        cartaNipe.textContent = cartaComputador.simbolo;

        if (
          !computadorPediuTruco &&
          maos.length === 1 &&
          maos[0] === "D" &&
          cartaComputador.forca > 6
        ) {
          computadorPedeTruco();
        }
      }, 250);

      cartaSelecionadaComputador = cartaComputador;
    }
  }

  function verificaQuemGanhouMao(cartaJogador, cartaComputador) {
    if (cartaJogador.forca > cartaComputador.forca) {
      maos.push("V");
      quemVenceu = "jogador";
    } else if (cartaJogador.forca < cartaComputador.forca) {
      maos.push("D");
      quemVenceu = "computador";
    } else {
      maos.push("E");
      quemVenceu = "empate";
    }

    document.getElementById(`vitoria-mao-${maos.length}`).textContent =
      maos[maos.length - 1];

    verificarVencedor();
  }

  function verificarVencedor() {
    if (maos.length == 2) {
      // VITÓRIAS DO JOGADOR
      if (
        (maos[0] == "V" && maos[1] == "V") ||
        (maos[0] == "V" && maos[1] == "E") ||
        (maos[0] == "E" && maos[1] == "V")
      ) {
        computarPontos("jogador");
        return;
      }

      // VITÓRIAS DO COMPUTADOR
      if (
        (maos[0] == "D" && maos[1] == "D") ||
        (maos[0] == "D" && maos[1] == "E") ||
        (maos[0] == "E" && maos[1] == "D")
      ) {
        computarPontos("computador");
        return;
      }

      // EMPATE
      setTimeout(() => {
        proximaMao("empate");
      }, 3000);
    } else if (maos.length == 3) {
      let jogadorVenceu = maos.filter((m) => m == "V").length;
      let computadorVenceu = maos.filter((m) => m == "D").length;

      // VITÓRIAS JOGADOR
      if (jogadorVenceu > computadorVenceu) {
        computarPontos("jogador");
        return;
      }

      // VITÓRIAS COMPUTADOR
      if (computadorVenceu > jogadorVenceu) {
        computarPontos("computador");
        return;
      }

      // EMPATE
      setTimeout(() => {
        comecarJogo();
      }, 3000);
    } else {
      setTimeout(() => {
        proximaMao(quemVenceu);
      }, 3000);
    }
  }

  function computarPontos(quemVenceu) {
    let placarComputador = document.getElementById("placar-computador");
    let placarJogador = document.getElementById("placar-jogador");

    document.querySelectorAll(".btn-carta-jogador").forEach((carta) => {
      carta.style.opacity = "0";
    });

    if (quemVenceu == "jogador") {
      localStorage.setItem(
        "pontosJogador",
        parseInt(pontosJogador) + pontosEmJogo,
      );
      pontosJogador = localStorage.getItem("pontosJogador");
      placarJogador.textContent = pontosJogador;
    } else if (quemVenceu == "computador") {
      localStorage.setItem(
        "pontosComputador",
        parseInt(pontosComputador) + pontosEmJogo,
      );
      pontosComputador = localStorage.getItem("pontosComputador");
      placarComputador.textContent = pontosComputador;
    }

    setTimeout(() => {
      comecarJogo();
    }, 3000);
  }

  function proximaMao(quemVenceu) {
    document.getElementById("carta-jogador").style.opacity = "0";
    document.getElementById("carta-computador").style.opacity = "0";
    document.getElementById("virarCarta").style.display = "flex";
    cartaVirada = false;
    document.getElementById("virarCarta").classList.remove("active");

    jogadorFezJogada = false;
    if (quemVenceu == "jogador") {
      jogadorComeca = true;
    } else if (quemVenceu == "computador") {
      jogadorComeca = false;
    } else {
      jogadorComeca = !jogadorComeca;
    }
    verificarQuemJoga();
  }

  function computadorPedeTruco() {
    if (computadorPediuTruco) return;
    computadorPediuTruco = true;
    let modalTruco = document.getElementById("modal-aceite-truco");
    modalTruco.style.display = "flex";

    let botaoDecisao = document.querySelectorAll(".decisao-truco");

    botaoDecisao.forEach((botao) => {
      botao.addEventListener("click", () => {
        if (botao.id == "aceitarTruco") {
          pedidoTruco();
          modalTruco.style.display = "none";

          let descTruco = document.getElementById("desc-truco");
          let btnTruco = document.getElementById("truco");
          descTruco.textContent = "O computador pediu TRUCO!";
          btnTruco.classList.remove("btn-disabled");
          jogadorPediuTruco = false;
        } else {
          modalTruco.style.display = "none";
          computarPontos("computador");
        }
      });
    });
  }

  // FUNÇÕES TRUCO
  function pedidoTruco() {
    let descTruco = document.getElementById("desc-truco");
    let btnTruco = document.getElementById("truco");
    if (pontosEmJogo == 1) {
      pontosEmJogo = 3;
      descTruco.style.display = "block";
      descTruco.textContent = "TRUCO!!!";
      btnTruco.textContent = "Seis!";
    } else if (pontosEmJogo == 3) {
      pontosEmJogo = 6;
      descTruco.textContent = "SEIS!!!";
      btnTruco.textContent = "Nove!";
    } else if (pontosEmJogo == 6) {
      pontosEmJogo = 9;
      descTruco.textContent = "NOVE!!!";
      btnTruco.textContent = "Doze!";
    } else if (pontosEmJogo == 9) {
      pontosEmJogo = 12;
      descTruco.textContent = "DOZE!!!";
      btnTruco.style.display = "none";
    }
  }

  function retirarTruco() {
    pontosEmJogo = 1;
    let descTruco = document.getElementById("desc-truco");
    let btnTruco = document.getElementById("truco");
    descTruco.style.display = "none";
    btnTruco.textContent = "Truco!";
    btnTruco.style.display = "block";
    jogadorPediuTruco = false;
    computadorPediuTruco = false;
  }

  // CARTA VIRADA
  document.getElementById("virarCarta").addEventListener("click", (event) => {
    if (cartaVirada) {
      cartaVirada = false;
      event.target.classList.remove("active");
    } else {
      cartaVirada = true;
      event.target.classList.add("active");
    }
  });

  // AÇÕES BOTÕES
  // botão começar jogo ----------
  document.getElementById("btn-comecar").addEventListener("click", () => {
    jogoTerminou = false;
    comecarJogo();
  });
  // -----------------------------

  document.querySelectorAll(".btn-carta-jogador").forEach((carta) => {
    carta.addEventListener("click", () => {
      if (!jogadorFezJogada) {
        let cartaJogada = document.getElementById("carta-jogador");

        if (cartaVirada) {
          carta.style.display = "none";
          cartaJogada.style.opacity = "1";
          cartaJogada.classList.add("carta-virada");
          jogadorFezJogada = true;

          setTimeout(() => {
            jogadaComputador({
              carta: "virada",
              forca: 0,
              nipe: "vira",
              simbolo: "❓",
            });
          }, 1000);

          return;
        } else {
          cartaJogada.classList.remove("carta-virada");
        }

        let cartaCarta = cartaJogada.querySelector(".carta-carta");
        let cartaNipe = cartaJogada.querySelector(".nipe-carta");

        let dadosDaCarta = cartasJogador[carta.id];

        carta.style.display = "none";
        cartaJogada.style.opacity = "1";

        cartaCarta.textContent = dadosDaCarta.carta;
        cartaNipe.textContent = dadosDaCarta.simbolo;

        jogadorFezJogada = true;

        if (jogadorComeca) {
          setTimeout(() => {
            jogadaComputador(dadosDaCarta);
          }, 1000);
        } else {
          verificaQuemGanhouMao(dadosDaCarta, cartaSelecionadaComputador);
        }
      }
    });
  });

  // BOTÃO PEDIR TRUCO
  document.getElementById("truco").addEventListener("click", () => {
    // ver se o computador tem zap
    computadorTemZap =
      cartasComputador.filter((carta) => carta.forca > 400).length > 0;
    // ver se o computador tem manilha
    cartasManilhaComputador = cartasComputador.filter(
      (carta) => carta.forca > 100,
    );
    // ver se o computador tem cartas fortes
    cartasFortesComputador = cartasComputador.filter(
      (carta) => carta.forca >= 9,
    );
    // ver se o computador tem cartas médias
    cartasMediasComputador = cartasComputador.filter(
      (carta) => carta.forca >= 7,
    );

    if (!jogadorPediuTruco) {
      if (pontosEmJogo == 1) {
        if (
          (maos.length == 0 && cartasMediasComputador.length > 1) ||
          (maos.length == 1 &&
            maos[0] == "D" &&
            cartasMediasComputador.length >= 1) ||
          (maos.length == 1 &&
            maos[0] != "D" &&
            cartasFortesComputador.length > 1) ||
          (maos.length > 1 && cartasManilhaComputador.length > 0)
        ) {
          computadorAceitouTruco();
        } else {
          computadorRecusouTruco();
        }
      } else if (pontosEmJogo == 3) {
        if (
          (maos.length == 0 && cartasFortesComputador.length > 1) ||
          (maos.length == 1 &&
            maos[0] == "D" &&
            cartasFortesComputador.length >= 1) ||
          (maos.length == 1 &&
            maos[0] != "D" &&
            (cartasManilhaComputador.length >= 1 ||
              cartasFortesComputador.length > 1)) ||
          (maos.length > 1 && computadorTemZap)
        ) {
          computadorAceitouTruco();
        } else {
          computadorRecusouTruco();
        }
      } else if (pontosEmJogo == 6) {
        if (
          (maos.length == 1 &&
            maos[0] == "D" &&
            cartasFortesComputador.length >= 1) ||
          (maos.length == 1 &&
            maos[0] != "D" &&
            cartasManilhaComputador.length >= 1) ||
          (maos.length > 1 && computadorTemZap)
        ) {
          computadorAceitouTruco();
        } else {
          computadorRecusouTruco();
        }
      } else {
        if (computadorTemZap) {
          computadorAceitouTruco();
        } else {
          computadorRecusouTruco();
        }
      }
    }
  });

  function computadorAceitouTruco() {
    let btnTruco = document.getElementById("truco");
    alert("Computador diz: bora marreco!!!");
    pedidoTruco();
    btnTruco.classList.add("btn-disabled");
    jogadorPediuTruco = true;
    computadorPediuTruco = false;
  }

  function computadorRecusouTruco() {
    alert("Computador diz: ta louco? To fora!");
    computarPontos("jogador");
  }

  // RESTART DO GAME ----------
  document.getElementById("restart").addEventListener("click", () => {
    restartGame();
  });
  document.getElementById("restart-endgame").addEventListener("click", () => {
    restartGame();
  });

  function restartGame() {
    localStorage.removeItem("pontosJogador");
    localStorage.removeItem("pontosComputador");
    localStorage.removeItem("jogoRolando");
    localStorage.removeItem("cartasComputador");
    localStorage.removeItem("cartasJogador");
    localStorage.removeItem("cartaVira");
    location.reload();
  }
  // --------------------------

  // MÃO DE ONZE ----------
  function verificarQuemTemMaoDeOnze() {
    if (pontosComputador == 11 && pontosJogador == 11) return "os dois";
    if (pontosJogador == 11) return "jogador;";
    if (pontosComputador == 11) return "computador";
    return "";
  }

  function verificarMaoDeOnze(quemTemMaoDeOnze) {
    if (quemTemMaoDeOnze == "") return;

    document.getElementById("truco").style.opacity = "0";
    document.getElementById("truco").style.display = "none";

    if (quemTemMaoDeOnze == "jogador") {
      if (confirm("Você aceita jogar com essa mão?")) {
        pontosEmJogo == 3;
        return;
      } else {
        computarPontos("computador");
      }
    } else if (quemTemMaoDeOnze == "computador") {
      // ver se o computador tem zap
      computadorTemZap =
        cartasComputador.filter((carta) => carta.forca > 400).length > 0;
      // ver se o computador tem manilha
      cartasManilhaComputador = cartasComputador.filter(
        (carta) => carta.forca > 100,
      );
      // ver se o computador tem cartas fortes
      cartasFortesComputador = cartasComputador.filter(
        (carta) => carta.forca >= 9,
      );
      // ver se o computador tem cartas médias
      cartasMediasComputador = cartasComputador.filter(
        (carta) => carta.forca >= 7,
      );

      if (
        (computadorTemZap && cartasMediasComputador > 0) ||
        cartasFortesComputador > 2 ||
        cartasManilhaComputador > 1 ||
        (cartasManilhaComputador > 0 && cartasFortesComputador > 0)
      ) {
        pontosEmJogo == 3;
        alert("Bora nessa p0rr4!");
        return;
      } else {
        alert("É ruim é, bora pra próxima");
        computarPontos("jogador");
      }
    } else return;
  }
  // ----------------------

  // FIM DE JOGO ----------
  function verificarFimDeJogo() {
    const placarJogador = parseInt(localStorage.getItem("pontosJogador")) || 0;
    const placarComputador =
      parseInt(localStorage.getItem("pontosComputador")) || 0;
    const vitoria = 12;

    if (placarJogador >= vitoria || placarComputador >= vitoria) {
      const resultadoFinal = document.getElementById("resultado-final");
      const descResultado = document.querySelector(".desc-resultado-final");
      const vencedor = placarJogador >= vitoria ? "Jogador" : "Computador";

      descResultado.textContent = `${vencedor} venceu o jogo!`;
      resultadoFinal.style.display = "block";
      jogoTerminou = true;
    }
  }
});

/*
OBS PARA ARRUMAR:
- FUNÇÃO TRUCO: não está funcionando corretamente e o computador ainda não está pedindo truco
- CARTAS ESCONDIDAS: não está funcionando corretamente
- NÃO ESTÁ LIMITANDO A 12 (VITÓRIA COMPLETA)
- NÃO ESTÁ FAZENDO O ESQUEMA DO 11
*/
