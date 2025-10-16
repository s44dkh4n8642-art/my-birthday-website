document.addEventListener('DOMContentLoaded', () => {
  // ===================== Birthday Text =====================
  const textContainer = document.getElementById('birthdayText');
  textContainer.textContent = "🎉 Happy Birthday HaYaTi! 🎉";

  // ===================== Floating Balloons & Emojis =====================
  const emojiList = ['🎈','🎈','🎈','💖','💕','✨','🌟'];
  const container = document.getElementById('floatingEmojis');

  function createFloatingEmoji() {
    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.textContent = emojiList[Math.floor(Math.random()*emojiList.length)];
    emoji.style.left = Math.random()*100 + 'vw';
    emoji.style.fontSize = (20 + Math.random()*30) + 'px';
    emoji.style.animationDuration = (6 + Math.random()*6) + 's';
    container.appendChild(emoji);
    setTimeout(() => emoji.remove(), 12000);
  }
  setInterval(createFloatingEmoji, 250);

  // ===================== Canvas Setup =====================
  const fireworksCanvas = document.getElementById('fireworks');
  const sprinkleCanvas = document.getElementById('sprinkles');
  const confettiCanvas = document.getElementById('confetti');

  const ctxFire = fireworksCanvas.getContext('2d');
  const ctxSprinkle = sprinkleCanvas.getContext('2d');
  const ctxConfetti = confettiCanvas.getContext('2d');

  function resizeCanvases() {
    fireworksCanvas.width = sprinkleCanvas.width = confettiCanvas.width = window.innerWidth;
    fireworksCanvas.height = sprinkleCanvas.height = confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();

  // ===================== Confetti =====================
  let confettiPieces = [];
  for(let i=0; i<200; i++) {
    confettiPieces.push({
      x: Math.random()*confettiCanvas.width,
      y: Math.random()*confettiCanvas.height,
      r: Math.random()*8 + 5,
      d: Math.random()*150,
      color: `hsl(${Math.random()*360},70%,60%)`,
      tilt: Math.floor(Math.random()*10) - 5
    });
  }

  function drawConfetti() {
    ctxConfetti.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
    confettiPieces.forEach(p => {
      ctxConfetti.beginPath();
      ctxConfetti.moveTo(p.x + p.tilt + p.r/2, p.y);
      ctxConfetti.lineTo(p.x + p.tilt, p.y + p.r);
      ctxConfetti.lineTo(p.x + p.tilt + p.r/2, p.y + p.r);
      ctxConfetti.fillStyle = p.color;
      ctxConfetti.fill();
    });
    updateConfetti();
  }

  function updateConfetti() {
    confettiPieces.forEach(p => {
      p.y += Math.cos(0.01 + p.d) + 2 + p.r/2;
      p.x += Math.sin(0.01) * 2;
      if(p.y > confettiCanvas.height) {
        p.y = -10;
        p.x = Math.random()*confettiCanvas.width;
      }
    });
  }
  setInterval(drawConfetti, 20);

  // ===================== Fireworks =====================
  let fireworks = [];
  function Firework() {
    this.x = Math.random()*fireworksCanvas.width;
    this.y = fireworksCanvas.height;
    this.targetY = Math.random()*fireworksCanvas.height/2;
    this.color = `hsl(${Math.random()*360}, 100%, 50%)`;
    this.particles = [];
    this.exploded = false;
  }

  Firework.prototype.update = function() {
    if(!this.exploded) {
      this.y -= 7;
      if(this.y <= this.targetY){
        this.exploded = true;
        for(let i=0;i<60;i++){
          this.particles.push({
            x: this.x,
            y: this.y,
            vx: (Math.random()-0.5)*10,
            vy: (Math.random()-0.5)*10,
            alpha: 1,
            color: this.color
          });
        }
      }
    } else {
      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.alpha -= 0.02;
      });
      this.particles = this.particles.filter(p => p.alpha > 0);
    }
  };

  Firework.prototype.draw = function() {
    if(!this.exploded){
      ctxFire.beginPath();
      ctxFire.arc(this.x,this.y,6,0,Math.PI*2);
      ctxFire.fillStyle = this.color;
      ctxFire.fill();
    } else {
      this.particles.forEach(p => {
        ctxFire.beginPath();
        ctxFire.arc(p.x,p.y,3,0,Math.PI*2);
        ctxFire.fillStyle = p.color;
        ctxFire.globalAlpha = p.alpha;
        ctxFire.fill();
        ctxFire.globalAlpha = 1;
      });
    }
  };

  setInterval(() => fireworks.push(new Firework()), 800);

  function animateFireworks() {
    ctxFire.clearRect(0,0,fireworksCanvas.width,fireworksCanvas.height);
    fireworks.forEach(f => { f.update(); f.draw(); });
    fireworks = fireworks.filter(f => !f.exploded || f.particles.length > 0);
    requestAnimationFrame(animateFireworks);
  }
  animateFireworks();

  // ===================== Golden Sprinkles =====================
  let sprinkles = [];
  function createSprinkle(x,y){
    sprinkles.push({
      x: x,
      y: y,
      vx: (Math.random()-0.5)*2,
      vy: -Math.random()*5 - 2,
      alpha: 1,
      color: `hsl(${Math.random()*60 + 50}, 100%, 60%)`
    });
  }

  function drawSprinkles() {
    ctxSprinkle.clearRect(0,0,sprinkleCanvas.width,sprinkleCanvas.height);
    sprinkles.forEach(s => {
      ctxSprinkle.beginPath();
      ctxSprinkle.arc(s.x,s.y,3,0,Math.PI*2);
      ctxSprinkle.fillStyle = s.color;
      ctxSprinkle.globalAlpha = s.alpha;
      ctxSprinkle.fill();
      ctxSprinkle.globalAlpha = 1;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= 0.02;
    });
    sprinkles = sprinkles.filter(s => s.alpha > 0);
  }

  setInterval(() => {
    createSprinkle(window.innerWidth*0.25, window.innerHeight);
    createSprinkle(window.innerWidth*0.75, window.innerHeight);
  }, 50);

  setInterval(drawSprinkles, 20);

  // ===================== Surprise Button Countdown =====================
  const surpriseBtn = document.getElementById('surpriseBtn');
  let timer = 10;
  surpriseBtn.disabled = true;

  const countdownInterval = setInterval(() => {
    timer--;
    surpriseBtn.textContent = `💌 Open Your Surprise (${timer})`;
    if(timer <= 0){
      clearInterval(countdownInterval);
      surpriseBtn.textContent = '💌 Open Your Surprise';
      surpriseBtn.disabled = false;
    }
  }, 1000);

  surpriseBtn.addEventListener('click', () => {
    window.location.href = 'letter.html';
  });

  // ===================== Background Music =====================
  const music = document.getElementById("birthdayMusic");
  const tryPlayMusic = () => {
    const playPromise = music.play();
    if(playPromise !== undefined) {
      playPromise.then(() => console.log("Music is playing ✅"))
        .catch(() => {
          console.log("Autoplay blocked 🚫 — waiting for user click.");
          document.addEventListener("click", () => {
            music.play();
            console.log("Music started after user click ✅");
          }, { once: true });
        });
    }
  };
  tryPlayMusic();
});
