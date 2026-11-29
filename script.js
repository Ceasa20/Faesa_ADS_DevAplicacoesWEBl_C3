// Validação do nome e eventos básicos.
function iniciarJogo(evento) {
  evento.preventDefault();
  let nome = document.getElementById('nome').value.trim();

  if (nome.length < 2 || nome.length > 20) {
    document.getElementById('erro').textContent = 'Digite um nome de 2 a 20 caracteres.';
    return;
  }

  document.getElementById('erro').textContent = '';
  document.getElementById('mensagem').textContent = 'Bem-vindo, ' + nome + '!';
  document.getElementById('inicio').hidden = true;
  document.getElementById('jogo').hidden = false;
  document.getElementById('reiniciar').focus();
}

function reiniciarJogo() {
  document.getElementById('jogo').hidden = true;
  document.getElementById('inicio').hidden = false;
  document.getElementById('nome').focus();
}

document.getElementById('formulario').addEventListener('submit', iniciarJogo);
document.getElementById('reiniciar').addEventListener('click', reiniciarJogo);
