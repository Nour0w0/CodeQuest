export const PLAYGROUND_TEMPLATES = [
    {
        id: 'magic-box',
        name: 'Magic Box',
        icon: '✨',
        description: 'A square that changes color and size on hover.',
        html: `<div class="container">
  <div class="magic-box">
    Hover Me!
  </div>
</div>`,
        css: `/* Center the box */
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f0f4f8;
}

/* The Magic Box */
.magic-box {
  width: 150px;
  height: 150px;
  background-color: #6366f1; /* Indigo */
  color: white;
  
  /* Text styling */
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: sans-serif;
  font-weight: bold;
  font-size: 1.2rem;
  border-radius: 20px;
  cursor: pointer;
  
  /* The Magic Transition */
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

/* Hover Effect */
.magic-box:hover {
  background-color: #ec4899; /* Pink */
  transform: rotate(15deg) scale(1.2);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border-radius: 50%; /* Becomes a circle! */
}`
    },
    {
        id: 'traffic-light',
        name: 'Traffic Light Simulator',
        icon: '🚦',
        description: 'Animated traffic lights using CSS keyframes.',
        html: `<div class="container">
  <div class="traffic-light">
    <div class="light red"></div>
    <div class="light yellow"></div>
    <div class="light green"></div>
  </div>
</div>`,
        css: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #2d3748;
}

.traffic-light {
  background: #1a202c;
  padding: 20px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
}

.light {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #4a5568; /* Off state */
  opacity: 0.3;
}

/* Animations */
.red {
  animation: glowRed 4s infinite;
  background-color: #ef4444;
}

.yellow {
  animation: glowYellow 4s infinite;
  background-color: #fbbf24;
  animation-delay: 1.5s;
}

.green {
  animation: glowGreen 4s infinite;
  background-color: #22c55e;
  animation-delay: 3s;
}

@keyframes glowRed {
  0%, 20% { opacity: 1; box-shadow: 0 0 20px #ef4444; }
  25%, 100% { opacity: 0.3; box-shadow: none; }
}

@keyframes glowYellow {
  0%, 20% { opacity: 0.3; box-shadow: none; }
  25%, 45% { opacity: 1; box-shadow: 0 0 20px #fbbf24; }
  50%, 100% { opacity: 0.3; box-shadow: none; }
}

@keyframes glowGreen {
  0%, 45% { opacity: 0.3; box-shadow: none; }
  50%, 70% { opacity: 1; box-shadow: 0 0 20px #22c55e; }
  75%, 100% { opacity: 0.3; box-shadow: none; }
}`
    },
    {
        id: 'neon-text',
        name: 'Neon Text Animation',
        icon: '🌈',
        description: 'Glowing animated text using text-shadow.',
        html: `<div class="container">
  <h1 class="neon-text">CODE<br>QUEST</h1>
</div>`,
        css: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #000;
  font-family: 'Arial', sans-serif;
}

.neon-text {
  color: #fff;
  font-size: 5rem;
  line-height: 1;
  text-align: center;
  animation: flicker 2.5s infinite alternate;
}

@keyframes flicker {
  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
    text-shadow:
      0 0 4px #fff,
      0 0 11px #fff,
      0 0 19px #fff,
      0 0 40px #0fa,
      0 0 80px #0fa,
      0 0 90px #0fa,
      0 0 100px #0fa,
      0 0 150px #0fa;
  }
  20%, 24%, 55% {
    text-shadow: none;
    opacity: 0.4;
  }
}`
    },
    {
        id: 'card-flip',
        name: 'Card Flip',
        icon: '🃏',
        description: 'A 3D card flip animation on hover.',
        html: `<div class="container">
  <div class="card">
    <div class="card-inner">
      <div class="card-front">
        <h2>Hover Me</h2>
        <p>👋</p>
      </div>
      <div class="card-back">
        <h2>Secret!</h2>
        <p>You found me! 🎉</p>
      </div>
    </div>
  </div>
</div>`,
        css: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f1f5f9;
  perspective: 1000px; /* Essential for 3D */
}

.card {
  background-color: transparent;
  width: 200px;
  height: 300px;
  cursor: pointer;
}

/* Container for the flip animation */
.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.8s;
  transform-style: preserve-3d;
}

/* Do the flip */
.card:hover .card-inner {
  transform: rotateY(180deg);
}

/* Front and Back common styles */
.card-front, .card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  font-family: sans-serif;
}

.card-front {
  background-color: white;
  color: #333;
}

.card-back {
  background-color: #6366f1;
  color: white;
  transform: rotateY(180deg);
}

h2 { margin-bottom: 0; }
p { font-size: 2rem; margin: 10px 0; }`
    },
    {
        id: 'cute-buttons',
        name: 'Cute Hover Effects',
        icon: '🖱️',
        description: 'Different button animations (Grow, Shake, Slide).',
        html: `<div class="container">
  <button class="btn grow">Grow</button>
  <button class="btn slide">Slide</button>
  <button class="btn shake">Shake</button>
</div>`,
        css: `.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  gap: 20px;
  background: #fdf2f8;
}

.btn {
  padding: 15px 40px;
  font-size: 18px;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  background: white;
  color: #333;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  font-family: sans-serif;
  font-weight: bold;
}

/* 1. Grow Effect */
.grow:hover {
  transform: scale(1.1);
  background: #fbbf24;
  color: white;
}

/* 2. Slide Effect */
.slide {
  background: linear-gradient(to right, #6366f1 50%, white 50%);
  background-size: 200% 100%;
  background-position: right bottom;
}
.slide:hover {
  background-position: left bottom;
  color: white;
}

/* 3. Shake Effect */
.shake:hover {
  background: #ef4444;
  color: white;
  animation: shake 0.5s;
}

@keyframes shake {
  0% { transform: translate(1px, 1px) rotate(0deg); }
  10% { transform: translate(-1px, -2px) rotate(-1deg); }
  20% { transform: translate(-3px, 0px) rotate(1deg); }
  30% { transform: translate(3px, 2px) rotate(0deg); }
  40% { transform: translate(1px, -1px) rotate(1deg); }
  50% { transform: translate(-1px, 2px) rotate(-1deg); }
  60% { transform: translate(-3px, 1px) rotate(0deg); }
  70% { transform: translate(3px, 1px) rotate(-1deg); }
  80% { transform: translate(-1px, -1px) rotate(1deg); }
  90% { transform: translate(1px, 2px) rotate(0deg); }
  100% { transform: translate(1px, -2px) rotate(-1deg); }
}`
    },
    {
        id: 'emoji-face',
        name: 'Emoji Face Expression',
        icon: '🤪',
        description: 'A CSS-drawn face that reacts to hover.',
        html: `<div class="container">
  <div class="face">
    <div class="eyes">
      <div class="eye left"></div>
      <div class="eye right"></div>
    </div>
    <div class="mouth"></div>
  </div>
</div>`,
        css: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #e2e8f0;
}

.face {
  width: 150px;
  height: 150px;
  background: #fbbf24;
  border-radius: 50%;
  position: relative;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  cursor: pointer;
  transition: transform 0.2s;
}

.eyes {
  position: absolute;
  top: 50px;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 30px;
}

.eye {
  width: 20px;
  height: 20px;
  background: #333;
  border-radius: 50%;
  transition: all 0.3s;
}

.mouth {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  height: 20px;
  border-bottom: 5px solid #333;
  border-radius: 0 0 25px 25px;
  transition: all 0.3s;
}

/* Hover Effects */
.face:hover {
  transform: scale(1.1);
}

.face:hover .eye {
  height: 5px; /* Squint/Close eyes */
  margin-top: 10px;
}

.face:hover .mouth {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 5px solid #333;
  background: #333; /* Open mouth surprise */
  bottom: 30px;
}`
    }
];
