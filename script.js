// script.js - sửa hiển thị kỷ niệm 67 (không đếm ngược)
document.addEventListener('DOMContentLoaded', ()=> {
  const daysEl = document.getElementById('days-count');
  const progressRing = document.querySelector('.progress-ring');
  const cta = document.getElementById('cta-67');
  const viewLanding = document.getElementById('view-landing');
  const viewCelebrate = document.getElementById('view-celebrate');
  const backBtn = document.getElementById('back');
  const playBtn = document.getElementById('play-music');
  const disc = document.getElementById('disc');
  const song = document.getElementById('song');
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter');
  const three = document.getElementById('three-photos');

  // ring parameters
  const R = 50;
  const CIRC = 2 * Math.PI * R;
  progressRing.style.strokeDasharray = CIRC;
  progressRing.style.strokeDashoffset = 0; // full ring visible for celebration

  // show 67 with pop-in (no counting)
  function showAnniversary(){
    // set number explicitly (in case user changed html)
    daysEl.textContent = '67';
    // pop-in animation
    setTimeout(()=> {
      daysEl.style.transform = 'scale(1)';
      daysEl.style.opacity = '1';
      document.querySelector('.loader-text .label').style.opacity = 1;
      document.querySelector('.loader-text .label').style.transform = 'translateY(0)';
      // confetti + hearts burst
      burstConfetti();
      // reveal CTA after short delay
      setTimeout(()=>{
        cta.classList.remove('hidden');
        cta.classList.add('show');
        cta.animate([{transform:'translateY(8px) scale(.95)', opacity:0},{transform:'translateY(0) scale(1)', opacity:1}],{duration:480, easing:'cubic-bezier(.2,.9,.2,1)'})
      }, 700);
    }, 180);
  }

  // quick confetti implementation (canvas)
  function burstConfetti(){
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const pieces = [];
    const colors = ['#ff9bb3','#ff6fa3','#ffd3df','#ffc9d6'];
    for(let i=0;i<80;i++){
      pieces.push({
        x: window.innerWidth/2 + (Math.random()*300-150),
        y: window.innerHeight/2 + (Math.random()*40-50),
        vx: (Math.random()-0.5)*6,
        vy: Math.random()*-8 - 2,
        r: Math.random()*6+4,
        color: colors[Math.floor(Math.random()*colors.length)],
        rot: Math.random()*360,
        vr: (Math.random()-0.5)*10
      });
    }
    let t0 = performance.now();
    function render(now){
      const dt = now - t0;
      t0 = now;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pieces.forEach(p=>{
        p.vy += 0.28; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x,p.y);
        ctx.rotate(p.rot * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*1.6);
        ctx.restore();
      });
      // keep animating until pieces fall below screen
      if (pieces.some(p=>p.y < window.innerHeight + 50)) {
        requestAnimationFrame(render);
      } else {
        ctx.clearRect(0,0,canvas.width,canvas.height);
      }
    }
    requestAnimationFrame(render);
  }

  // initial call to show anniversary
  showAnniversary();

  // show celebrate view
  cta.addEventListener('click', ()=>{
    viewLanding.classList.remove('active');
    viewCelebrate.classList.add('active');
    // animate side images in
    setTimeout(()=> {
      document.querySelector('.side.left').style.opacity = 1;
      document.querySelector('.side.left').style.transform = 'translateY(0)';
      document.querySelector('.side.right').style.opacity = 1;
      document.querySelector('.side.right').style.transform = 'translateY(0)';
    }, 300);
    // show envelope and letter typed intro
    setTimeout(()=> openEnvelope(), 900);
  });

  backBtn?.addEventListener('click', ()=> {
    song.pause(); song.currentTime = 0;
    disc.classList.remove('rotating');
    viewCelebrate.classList.remove('active');
    viewLanding.classList.add('active');
  });

  // play music and spin
  playBtn.addEventListener('click', ()=>{
    if (song.paused){
      song.play();
      disc.classList.add('rotating');
      playBtn.textContent = 'Tắt nhạc';
    } else {
      song.pause();
      disc.classList.remove('rotating');
      playBtn.textContent = 'Bật nhạc';
    }
  });

  // animate envelope/letter sequence
  function openEnvelope(){
    const paragraphs = makeLetterParagraphs();
    letter.innerHTML = '';
    paragraphs.forEach((p, i) => {
      const el = document.createElement('p');
      el.innerText = p;
      el.style.animationDelay = `${0.18 * i}s`;
      letter.appendChild(el);
    });
    // show three photos after a delay
    setTimeout(()=>{
      three.style.opacity = 1;
      three.style.transform = 'scale(1)';
      three.animate([{transform:'translateY(20px) scale(.95)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1}],{duration:700,easing:'cubic-bezier(.2,.9,.2,1)'});
    }, 180 * paragraphs.length + 600);
    // fan-out small animation
    setTimeout(()=>{
      const imgs = three.querySelectorAll('img');
      imgs.forEach((img, idx)=>{
        const ang = (idx-1) * 12;
        img.style.transform = `translateY(-10px) rotate(${ang}deg)`;
        img.style.transition = 'transform .8s cubic-bezier(.2,.9,.2,1), box-shadow .6s';
        img.style.boxShadow = '0 18px 40px rgba(255,111,163,0.2)';
      });
    }, 180 * paragraphs.length + 1400);
  }

  // heartfelt letter paragraphs
  function makeLetterParagraphs(){
    return [
`Gửi em yêu thương nhất của anh —`,
`Hôm nay là 67 ngày mình yêu nhau — một mốc nhỏ nhưng đầy ắp những cảm xúc. Anh vẫn nhớ từng chi tiết nhỏ của chúng ta: nụ cười, ánh mắt, câu chuyện lúc nửa đêm và cả những lần im lặng mà vẫn thấy ấm áp.`,
`67 ngày làm anh nhận ra rằng em là người khiến anh muốn nỗ lực, muốn chăm sóc và muốn ở cạnh mãi mãi. Mỗi ngày bên em là một bài học nhẹ nhàng về cách yêu thương: tôn trọng, lắng nghe và kiên nhẫn.`,
`Anh biết mình chưa hoàn hảo. Có lúc vô tâm, có lúc làm em buồn — xin em tha thứ cho những lần đó. Anh hứa sẽ cố gắng hơn, học cách sẻ chia nhiều hơn và làm cho em cảm nhận được sự an toàn mỗi khi ở bên anh.`,
`Cảm ơn em đã cho anh những ngày ngọt ngào, những tiếng cười và cả những khoảnh khắc tưởng chừng rất đời thường nhưng với anh lại vô giá. Anh sẽ trân trọng từng kỷ niệm, kể cả những điều vụn vặt nhất.`,
`Mong rằng sau 67 này sẽ còn rất nhiều con số khác mà ta cùng đi qua. Anh mong mình luôn là người khiến em mỉm cười mỗi sáng, là bờ vai khi em mệt, là người cùng em xây những điều nhỏ bé nhưng ấm áp.`,
`Yêu em — hôm nay, mai sau và rất nhiều ngày tiếp theo. Cảm ơn em vì đã cùng anh bước qua 67 ngày tuyệt vời này.`,

`Yêu em nhiều,`,
`— [PHẠM THỊ ANH THƯƠNG👑]`
    ];
  }

  // Random floating hearts
  const heartsContainer = document.getElementById('hearts');
  function spawnHeart(){
    const h = document.createElement('div');
    h.className = 'heart';
    const size = Math.random() * 18 + 12;
    h.style.width = `${size}px`;
    h.style.height = `${size}px`;
    h.style.position = 'absolute';
    h.style.left = `${Math.random() * 100}%`;
    h.style.bottom = '-30px';
    h.style.opacity = (Math.random() * .6) + .4;
    h.style.background = `radial-gradient(circle at 40% 35%, #fff 0%, #ffc9d6 5%, ${getRandColor()} 60%)`;
    h.style.transform = 'rotate(45deg)';
    h.style.borderRadius = '8px 8px 0 0';
    h.style.boxShadow = '0 6px 18px rgba(199,58,107,0.12)';
    h.style.pointerEvents = 'none';
    heartsContainer.appendChild(h);
    const duration = Math.random() * 4500 + 4000;
    h.animate([
      {transform: `translateY(0) rotate(${Math.random()*40-20}deg)`, opacity: h.style.opacity},
      {transform: `translateY(-${window.innerHeight + 200}px) rotate(${Math.random()*360-180}deg)`, opacity: 0}
    ], {duration: duration, easing: 'linear'});
    setTimeout(()=> h.remove(), duration + 100);
  }
  function getRandColor(){
    const c = [['#ffd3df','#ff9bb3'],['#ffdfe8','#ffb6d1'],['#ffeef5','#ff8fb8']];
    return c[Math.floor(Math.random()*c.length)][1];
  }
  setInterval(()=> {
    const n = Math.random() < 0.6 ? 1 : 2;
    for(let i=0;i<n;i++) setTimeout(spawnHeart, i*120);
  }, 700);

  // keyboard: space toggles music
  window.addEventListener('keydown', (e)=>{
    if (e.code === 'Space'){
      e.preventDefault();
      playBtn.click();
    }
  });

});