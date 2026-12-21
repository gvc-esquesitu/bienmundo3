const $ = s => document.querySelector(s);
const musica = $('#musica'), player = $('#player'), tocar = $('#tocar');
const cenas = [...document.querySelectorAll('.cena')];
let atual = 0;
musica.volume = 0.8;

// o ícone acompanha o estado real do áudio
musica.onplay = () => { tocar.textContent = '❚❚'; player.hidden = false; };
musica.onpause = () => tocar.textContent = '▶';
const play = () => musica.play().catch(() => {});

// tenta tocar ao abrir; se o navegador bloquear, o botão de abertura resolve
play();

// troca de cena (a música nunca é recarregada)
function avancar() {
  cenas[atual].classList.remove('ativa');
  cenas[++atual].classList.add('ativa');
  cenas[atual].scrollTop = 0;
  if (atual === cenas.length - 1) document.body.classList.add('final');
}
document.querySelectorAll('.avancar').forEach(b => b.onclick = () => {
  if (b.id === 'comecar') { play(); player.hidden = false; }
  avancar();
});

tocar.onclick = () => musica.paused ? play() : musica.pause();
$('#volume').oninput = e => musica.volume = e.target.value; // no iPhone, o volume é o do aparelho

// presente: abre só um pouquinho
let toques = 0;
$('#presente').onclick = e => {
  toques++;
  if (toques === 1) { e.currentTarget.classList.add('p1'); $('#dica').textContent = 'o laço já foi… quer espiar?'; }
  else if (toques === 2) { e.currentTarget.classList.add('p2'); $('#dica').textContent = 'só até aqui. o resto é na quarta ♡'; }
  else $('#dica').textContent = 'curiosa, né? aguenta até quarta';
};
