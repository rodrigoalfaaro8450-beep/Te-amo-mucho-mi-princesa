const btn = document.getElementById('giftBtn');
let raining = false;

btn.addEventListener('click', () => {
  if (!raining) {
    raining = true;
    setInterval(createFlower, 250);
  }
});

function createFlower() {
  const flower = document.createElement('div');
  flower.classList.add('flower');

  const colors = ["#FFD700","#FFEA00","#FFF176","#FBC02D","#FDD835","#FFB74D","#FF8A65","#FF5252"];
  const petalColor = colors[Math.floor(Math.random() * colors.length)];

  const size = Math.random() * 40 + 30;
  flower.style.width = size + "px";
  flower.style.height = size + "px";
  flower.style.left = Math.random() * 100 + "vw";

  flower.innerHTML = `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="6" fill="#9b5e00"/>
      <g fill="${petalColor}">
        <ellipse cx="32" cy="10" rx="6" ry="12"/>
        <ellipse cx="32" cy="54" rx="6" ry="12"/>
        <ellipse cx="10" cy="32" rx="12" ry="6"/>
        <ellipse cx="54" cy="32" rx="12" ry="6"/>
        <ellipse cx="16" cy="16" rx="6" ry="12" transform="rotate(-45 16 16)"/>
        <ellipse cx="48" cy="16" rx="6" ry="12" transform="rotate(45 48 16)"/>
        <ellipse cx="16" cy="48" rx="6" ry="12" transform="rotate(45 16 48)"/>
        <ellipse cx="48" cy="48" rx="6" ry="12" transform="rotate(-45 48 48)"/>
      </g>
    </svg>
  `;

  document.body.appendChild(flower);

  const amplitudeX = Math.random() * 60; 
  const frequencyX = Math.random() * 2 + 1;
  const rotationSpeed = Math.random() * 200 + 100;
  const spiral = Math.random() * 2 + 1;
  const tilt = Math.random() * 30 - 15;

  const start = Date.now();

  const anim = setInterval(() => {
    const t = (Date.now() - start) / 1000;
    const x = amplitudeX * Math.sin(frequencyX * t + t*spiral);
    const y = t * 80 + 20 * Math.sin(t*3);
    const rotateY = t * rotationSpeed;
    const rotateX = tilt;
    const scale = 0.8 + 0.4 * Math.sin(t*3);
    flower.style.transform = `
      translate(${x}px, ${y}px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(${scale})
    `;
    flower.style.opacity = 1 - t/8;
  }, 20);

  setTimeout(() => {
    clearInterval(anim);
    flower.remove();
  }, 9000 + Math.random()*2000);
}
