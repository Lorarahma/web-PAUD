// Function to play click sound
function playClickSound() {
  const sound = document.getElementById("klikSound");
  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }
}

const warnaBtn = document.getElementById("warnaBtn");
const bentukBtn = document.getElementById("bentukBtn");
const tebakWarnaBtn = document.getElementById("tebakWarnaBtn");
const tebakBentukBtn = document.getElementById("tebakBentukBtn");
const content = document.getElementById("content");

// ----------------- LEARN COLORS -----------------
warnaBtn.addEventListener("click", () => {
  playClickSound();
  content.innerHTML = `
    <h2>🎨 Learn Colors</h2>
    <p>Click a color to hear its name!</p>

    <div class="colors">
      <div class="color" style="background-color: red;" onclick="showColorName('Red')"></div>
      <div class="color" style="background-color: blue;" onclick="showColorName('Blue')"></div>
      <div class="color" style="background-color: yellow;" onclick="showColorName('Yellow')"></div>
      <div class="color" style="background-color: green;" onclick="showColorName('Green')"></div>
    </div>

    <p id="colorName" class="color-name"></p>
  `;
});

// ----------------- LEARN SHAPES -----------------
bentukBtn.addEventListener("click", () => {
  playClickSound();
  content.innerHTML = `
    <h2>🔺 Learn Shapes</h2>
    <p>Click a shape to hear its name!</p>

    <div class="shapes">
      <div class="shape circle" onclick="showShapeName('a Circle')"></div>
      <div class="shape square" onclick="showShapeName('a Square')"></div>
      <div class="shape triangle" onclick="showShapeName('a Triangle')"></div>
    </div>

    <p id="shapeName" class="shape-name"></p>
  `;
});

// ----------------- GUESS THE COLOR -----------------
tebakWarnaBtn.addEventListener("click", () => {
  playClickSound();
  const colors = ["Red", "Blue", "Yellow", "Green"];
  const correctColor = colors[Math.floor(Math.random() * colors.length)];

  content.innerHTML = `
    <h2>🧠 Guess the Color</h2>
    <p>Listen and click the correct color!</p>

    <div class="colors">
      <div class="color" style="background-color: red;" onclick="checkColor('Red', '${correctColor}')"></div>
      <div class="color" style="background-color: blue;" onclick="checkColor('Blue', '${correctColor}')"></div>
      <div class="color" style="background-color: yellow;" onclick="checkColor('Yellow', '${correctColor}')"></div>
      <div class="color" style="background-color: green;" onclick="checkColor('Green', '${correctColor}')"></div>
    </div>

    <p id="feedback" class="feedback"></p>
  `;

  speak(`Click the ${correctColor} color`);
});

// ----------------- GUESS THE SHAPE -----------------
tebakBentukBtn.addEventListener("click", () => {
  playClickSound();
  const shapes = ["Circle", "Square", "Triangle"];
  const correctShape = shapes[Math.floor(Math.random() * shapes.length)];

  content.innerHTML = `
    <h2>🧩 Guess the Shape</h2>
    <p>Listen and click the correct shape!</p>

    <div class="shapes">
      <div class="shape circle" onclick="checkShape('Circle', '${correctShape}')"></div>
      <div class="shape square" onclick="checkShape('Square', '${correctShape}')"></div>
      <div class="shape triangle" onclick="checkShape('Triangle', '${correctShape}')"></div>
    </div>

    <p id="feedback" class="feedback"></p>
  `;

  speak(`Click the ${correctShape}`);
});

// ----------------- FUNCTIONS -----------------
function showColorName(name) {
  const colorName = document.getElementById("colorName");
  colorName.textContent = `This is ${name}! 🌟`;
  playClickSound();
  speak(`This is ${name}`);
}

function showShapeName(name) {
  const shapeName = document.getElementById("shapeName");
  shapeName.textContent = `This is ${name}! 🌟`;
  playClickSound();
  speak(`This is ${name}`);
}

function checkColor(clickedColor, correctColor) {
  const feedback = document.getElementById("feedback");
  playClickSound();
  if (clickedColor === correctColor) {
    feedback.textContent = "🎉 Good job!";
    speak("Good job!");
  } else {
    feedback.textContent = "❌ Try again!";
    speak("Try again!");
  }
}

function checkShape(clickedShape, correctShape) {
  const feedback = document.getElementById("feedback");
  playClickSound();
  if (clickedShape === correctShape) {
    feedback.textContent = "🎉 Excellent!";
    speak("Excellent!");
  } else {
    feedback.textContent = "❌ Try again!";
    speak("Try again!");
  }
}

// Speech helper
function speak(text) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.pitch = 1.1;
  utter.rate = 0.9;
  utter.volume = 1;

  const voices = speechSynthesis.getVoices();
  const englishVoice = voices.find((v) => v.lang.startsWith("en"));
  if (englishVoice) utter.voice = englishVoice;

  speechSynthesis.speak(utter);
}
