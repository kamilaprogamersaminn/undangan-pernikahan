function btn() {
  window.location.href= "halaman.html";
  const audio = document.getElementById("audio");
  audio.onplay().catch(() => {
    console.log("klik dibutuhkan untuk memutar musik");
  });
}

conts.audio = document.getElementById("audio");

if (localStorage.getItem("playmusic")==="yes") {
  audio.play().catch(() => {
    console.log("Autoplay diblokir,tunggu interaksi user");
  });
};

      function btnkembali() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
    audio.pause();
    audio.currentTime = 0;
}
