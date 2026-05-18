
const data = {
  user: {
    name: "Julie",
    avatar: "https://i.pravatar.cc/100?img=5",
    xp: 4580
  },

  ranking: [
    { name: "Mariana Silva", xp: 6450, avatar: "https://i.pravatar.cc/100?img=1" },
    { name: "Julie", xp: 4580, avatar: "https://i.pravatar.cc/100?img=5" },
    { name: "João Pedro", xp: 3980, avatar: "https://i.pravatar.cc/100?img=3" },
    { name: "Ana Beatriz", xp: 3560, avatar: "https://i.pravatar.cc/100?img=4" },
    { name: "Pedro Henrique", xp: 2800, avatar: "https://i.pravatar.cc/100?img=6" }
  ]
};

function $(id) {
  return document.getElementById(id);
}

function updateAllAvatars() {
  const avatar = data.user.avatar;

  if ($('headerAvatar')) {
    $('headerAvatar').src = avatar;
  }
  document.querySelectorAll(".user-avatar").forEach(img => {
    img.src = avatar;
  });
}

function renderRanking() {
  const container = $('ranking');
  if (!container) return;

  container.innerHTML = data.ranking.map((user, index) => {

    const avatar = user.name === data.user.name
      ? data.user.avatar
      : user.avatar;

    return `
      <div class="flex items-center gap-3 p-4 rounded-xl bg-[#0f172a] mb-2">
        <span class="text-lg font-bold w-6">${index + 1}</span>

        <img src="${avatar}" class="w-10 h-10 rounded-full">

        <div>
          <p class="font-semibold">${user.name}</p>
          <p class="text-sm opacity-70">${user.xp} XP</p>
        </div>
      </div>
    `;
  }).join('');
}

function changeAvatar(newUrl) {
  data.user.avatar = newUrl;

  data.ranking = data.ranking.map(user => {
    if (user.name === data.user.name) {
      return { ...user, avatar: newUrl };
    }
    return user;
  });

  updateAllAvatars();
  renderRanking();
}
function init() {
  updateAllAvatars();
  renderRanking();
}
init();