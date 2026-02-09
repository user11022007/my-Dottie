const content = document.getElementById("content");
const teapot = document.getElementById("teapot");
const audio = document.getElementById("audio");

teapot.addEventListener("click", () => {
  steam();
});

function steam() {
  content.innerHTML = `
    <p>
      some things warm you<br>
      without being held<br><br>
      🫖
    </p>
  `;
}

function memory() {
  content.innerHTML = `
    <p>
      dottie,<br><br>
      distance never cooled this.<br>
      it only taught patience.<br><br>
      every quiet moment still had you in it.
    </p>
  `;
}

function secret() {
  content.innerHTML = `
    <p>
      i calm without words<br>
      i warm without fire<br><br>
      <input id="answer" placeholder="answer"
        style="padding:8px;border-radius:12px;border:none;margin-top:10px;">
      <br><br>
      <button onclick="unlock()">steep</button>
    </p>
  `;
}

function unlock() {
  const a = document.getElementById("answer").value.toLowerCase();
  if (a.includes("tea")) {
    content.innerHTML = `
      <p>
        you always knew.<br><br>
        happy birthday, dottie.<br>
        this exists because you do 🫖
      </p>
    `;
  }
}

function music() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}
