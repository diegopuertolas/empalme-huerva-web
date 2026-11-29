import players from '../data/players.json';

const params = new URLSearchParams(window.location.search);
const playerId = params.get('id');

const player = players.find(p => String(p.id) === playerId);

if (!player) window.location.replace('index.html');
else {
  const title = `${player.fullName} · ${player.number}`;
  document.title = title;

  const imgElement = document.getElementById('player-img');
  imgElement.src = player.image;
  imgElement.alt = `Imágen de ${player.fullName}`;

  document.getElementById('player-fullname').textContent = `${player.fullName}`;
  document.getElementById('player-nickname').textContent = `${player.nickname}`;
  document.getElementById('player-description').textContent = `${player.description}`;
  document.getElementById('player-number').textContent = `${player.number}`;
  document.getElementById('player-position').textContent = `${player.position}`;
  document.getElementById('player-goals').textContent = `${player.goals}`;
  document.getElementById('player-assists').textContent = `${player.assists}`;
}