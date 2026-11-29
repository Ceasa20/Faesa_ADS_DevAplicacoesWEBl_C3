// Variáveis que guardam o estado da partida.
let vidaHeroi = 100;
let vidaInimigo = 40;
let ataqueInimigo = 10;
let fase = 1;
let pocoes = 3;
let habilidadeUsada = false;
let batalhaTerminou = false;

function iniciarJogo(evento) {
  evento.preventDefault();
  let nome = document.getElementById('nome').value.trim();

  if (nome.length < 2 || nome.length > 20) {
    document.getElementById('erro').textContent = 'Digite um nome de 2 a 20 caracteres.';
    return;
  }

  document.getElementById('erro').textContent = '';
  document.getElementById('nomeHeroi').textContent = nome;
  document.getElementById('inicio').hidden = true;
  document.getElementById('jogo').hidden = false;
  prepararFase();
  document.getElementById('atacar').focus();
}

function prepararFase() {
  // Cada fase tem um inimigo com vida e ataque diferentes.
  if (fase === 1) {
    vidaInimigo = 40;
    ataqueInimigo = 10;
    document.getElementById('nomeInimigo').textContent = 'Slime da floresta';
    document.getElementById('imagemInimigo').src = 'imagens/slime.png';
  } else if (fase === 2) {
    vidaInimigo = 60;
    ataqueInimigo = 15;
    document.getElementById('nomeInimigo').textContent = 'Guardião de pedra';
    document.getElementById('imagemInimigo').src = 'imagens/elemental.png';
  } else {
    vidaInimigo = 90;
    ataqueInimigo = 20;
    document.getElementById('nomeInimigo').textContent = 'Dragão das brasas';
    document.getElementById('imagemInimigo').src = 'imagens/dragao.png';
  }

  habilidadeUsada = false;
  batalhaTerminou = false;
  document.getElementById('proximo').hidden = true;
  document.getElementById('mensagem').textContent = 'Sua vez! Escolha uma ação.';
  atualizarTela();
}

function atualizarTela() {
  // Mostra os valores das variáveis na página.
  document.getElementById('fase').textContent = 'Desafio ' + fase + ' de 3';
  document.getElementById('vidaHeroi').textContent = vidaHeroi;
  document.getElementById('vidaInimigo').textContent = vidaInimigo;
  document.getElementById('pocoes').textContent = pocoes;
  document.getElementById('atacar').disabled = batalhaTerminou;
  document.getElementById('defender').disabled = batalhaTerminou;
  document.getElementById('habilidade').disabled = batalhaTerminou || habilidadeUsada;
  document.getElementById('pocao').disabled = batalhaTerminou || pocoes === 0 || vidaHeroi === 100;
}

function atacar() {
  if (batalhaTerminou) return;
  vidaInimigo = vidaInimigo - 20;
  document.getElementById('mensagem').textContent = 'Você causou 20 de dano. ';
  terminarTurno(false);
}

function defender() {
  if (batalhaTerminou) return;
  document.getElementById('mensagem').textContent = 'Você se defendeu. ';
  terminarTurno(true);
}

function usarHabilidade() {
  if (batalhaTerminou || habilidadeUsada) return;
  vidaInimigo = vidaInimigo - 35;
  habilidadeUsada = true;
  document.getElementById('mensagem').textContent = 'Chama arcana! Você causou 35 de dano. ';
  terminarTurno(false);
}

function usarPocao() {
  if (batalhaTerminou || pocoes === 0 || vidaHeroi === 100) return;
  vidaHeroi = vidaHeroi + 30;
  if (vidaHeroi > 100) vidaHeroi = 100;
  pocoes = pocoes - 1;
  document.getElementById('mensagem').textContent = 'Você bebeu uma poção. ';
  terminarTurno(false);
}

function terminarTurno(defendeu) {
  if (vidaInimigo <= 0) {
    vidaInimigo = 0;
    batalhaTerminou = true;

    if (fase === 3) {
      document.getElementById('mensagem').textContent += 'Vitória! Você salvou o vale!';
    } else {
      document.getElementById('mensagem').textContent += 'Inimigo derrotado! Vá para o próximo desafio.';
      document.getElementById('proximo').hidden = false;
    }
  } else {
    // O inimigo responde somente se sobreviveu à ação do herói.
    let dano = ataqueInimigo;
    if (defendeu) dano = Math.floor(dano / 2);
    vidaHeroi = vidaHeroi - dano;
    document.getElementById('mensagem').textContent += 'O inimigo causou ' + dano + ' de dano.';

    if (vidaHeroi <= 0) {
      vidaHeroi = 0;
      batalhaTerminou = true;
      document.getElementById('mensagem').textContent = 'Você perdeu! Tente novamente.';
    }
  }

  atualizarTela();
  if (batalhaTerminou) document.getElementById('reiniciar').focus();
}

function proximaFase() {
  if (!batalhaTerminou || vidaInimigo > 0 || vidaHeroi === 0 || fase === 3) return;
  fase = fase + 1;
  vidaHeroi = vidaHeroi + 20;
  if (vidaHeroi > 100) vidaHeroi = 100;
  prepararFase();
  document.getElementById('atacar').focus();
}

function reiniciarJogo() {
  // Reinicia a partida sem recarregar a página.
  vidaHeroi = 100;
  fase = 1;
  pocoes = 3;
  habilidadeUsada = false;
  batalhaTerminou = false;
  document.getElementById('jogo').hidden = true;
  document.getElementById('inicio').hidden = false;
  document.getElementById('erro').textContent = '';
  document.getElementById('nome').focus();
}

// Cada evento de clique chama uma função.
document.getElementById('formulario').addEventListener('submit', iniciarJogo);
document.getElementById('atacar').addEventListener('click', atacar);
document.getElementById('defender').addEventListener('click', defender);
document.getElementById('habilidade').addEventListener('click', usarHabilidade);
document.getElementById('pocao').addEventListener('click', usarPocao);
document.getElementById('proximo').addEventListener('click', proximaFase);
document.getElementById('reiniciar').addEventListener('click', reiniciarJogo);
