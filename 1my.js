<style>
  /* إجبار المشغل والفيديو الداخلي على ملء الكادر بالكامل */
  #jw-player,
  #jw-player.jwplayer,
  #jw-player .jw-wrapper,
  #jw-player video.jw-video {
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    max-height: 100% !important;
    object-fit: fill !important; /* أو contain للحفاظ على التناسب */
  }
  /* ضبط أبعاد الحاوية الخارجية */
  .player-container {
    width: 900px;
    max-width: 100%;
    height: 500px;
    background: #000;
  }
</style>

<div class="player-container">
  <div id="jw-player"></div>
</div>

<script src="https://content.jwplatform.com/libraries/AeXnLRNE.js"></script>
<script>
  jwplayer("jw-player").setup({
    key: "eNFaXCjyURVoCCGiHp7HTQ3hDhE/AfL0g8VE1fRbL84=",
    file: "https://vavoo1.vercel.app/api/proxy?url=https%3A%2F%2Fgeil.to%2Flive%2Fresolve%3Flanguage%3Den%26url%3Dhttps://geil.to/live/play/235859680",
    type: "hls",
    width: "100%",
    height: "100%",
    aspectratio: false, // مهم جدًا لإلغاء قيد 16:9 الموجود في المكتبة
    stretching: "exactfit", // يملأ الإطار الداخلي بالكامل
    controls: true,
    autostart: true
  });
</script>
