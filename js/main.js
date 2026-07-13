// main.js — simple interactions: demo chart, mic toggle, swipe demo
(function(){
  // Bankroll demo data
  const data = [1200, 1300, 1400, 1600, 1500, 1700, 1850, 2000, 2100, 2200, 2450];

  function drawChart(){
    const canvas = document.getElementById('bankrollChart');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width; const h = canvas.height;
    ctx.clearRect(0,0,w,h);

    const max = Math.max(...data) * 1.05;
    const min = Math.min(...data) * 0.95;

    const px = (i) => (i/(data.length-1)) * (w-40) + 20;
    const py = (v) => h - 30 - ((v - min)/(max-min)) * (h-60);

    // area
    ctx.beginPath();
    ctx.moveTo(px(0), py(data[0]));
    for(let i=1;i<data.length;i++) ctx.lineTo(px(i), py(data[i]));
    ctx.lineTo(px(data.length-1), h-20);
    ctx.lineTo(px(0), h-20);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0,0,0,h);
    grad.addColorStop(0, 'rgba(14,165,233,0.16)');
    grad.addColorStop(1, 'rgba(52,211,153,0.04)');
    ctx.fillStyle = grad;
    ctx.fill();

    // line
    ctx.beginPath();
    ctx.moveTo(px(0), py(data[0]));
    for(let i=1;i<data.length;i++) ctx.lineTo(px(i), py(data[i]));
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // points
    ctx.fillStyle = '#34d399';
    for(let i=0;i<data.length;i++){
      ctx.beginPath();
      ctx.arc(px(i), py(data[i]), 3.6, 0, Math.PI*2);
      ctx.fill();
    }
  }

  // Mic button demo
  const micBtn = document.getElementById('micBtn');
  if(micBtn){
    let listening = false;
    micBtn.addEventListener('click', ()=>{
      listening = !listening;
      micBtn.classList.toggle('listening', listening);
      micBtn.innerText = listening ? 'Écoute...' : 'Parlez (demo)';
      if(listening){
        // demo: simulate parsed result after 2s
        setTimeout(()=>{
          listening = false;
          micBtn.classList.remove('listening');
          micBtn.innerText = 'Parlez (demo)';
          alert('Demo: reconnu — 50€ sur PSG vs OM cote 2.10 (pré-rempli)');
        },2000);
      }
    })
  }

  // Simple swipe demo (buttons -> emulate)
  const betCard = document.getElementById('betCard');
  if(betCard){
    // click right to simulate win, left to simulate loss
    betCard.addEventListener('click', (e)=>{
      // quick demo: toggle win/lose state
      betCard.animate([{transform:'translateX(0)'},{transform:'translateX(80px)'},{transform:'translateX(0)'}],{duration:420});
      betCard.style.border = '1px solid rgba(52,211,153,0.12)';
      setTimeout(()=>{betCard.style.border='';},800);
    })
  }

  // init
  window.addEventListener('load', ()=>{
    drawChart();
    // resize handling for crisp canvas on high-DPI
    const canvas = document.getElementById('bankrollChart');
    if(canvas){
      const ratio = window.devicePixelRatio || 1;
      const w = canvas.clientWidth * ratio;
      const h = canvas.clientHeight * ratio;
      if(canvas.width !== w || canvas.height !== h){
        canvas.width = w; canvas.height = h;
        drawChart();
      }
    }
  })
})();
