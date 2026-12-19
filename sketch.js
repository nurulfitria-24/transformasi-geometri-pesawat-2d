let posisiX = 400;
let posisiY = 300;

let sudut = 0;
let ukuran = 1;
let refleksi = false;
let shearing = false;

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(230, 240, 250);

  // Menggambar pesawat
  push();

  translate(posisiX, posisiY);
  rotate(sudut);

  if (refleksi) {
    scale(-ukuran, ukuran);
  } else {
    scale(ukuran);
  }

  if (shearing) {
    shearX(radians(20));
  }

  gambarPesawat();

  pop();

  tampilkanKontrol();
}

// =================================
// OBJEK PESAWAT 2D
// =================================

function gambarPesawat() {
  stroke(20, 40, 80);
  strokeWeight(2);

  // Badan pesawat
  fill(40, 100, 180);
  rect(-12, -70, 24, 140);

  // Hidung pesawat
  fill(220, 60, 60);
  triangle(-12, -70, 0, -110, 12, -70);

  // Sayap kiri
  fill(50, 150, 200);
  triangle(-12, -20, -100, 20, -12, 25);

  // Sayap kanan
  triangle(12, -20, 100, 20, 12, 25);

  // Ekor kiri
  fill(40, 100, 180);
  triangle(-12, 45, -45, 70, -12, 65);

  // Ekor kanan
  triangle(12, 45, 45, 70, 12, 65);
}

// =================================
// KONTROL KEYBOARD
// =================================

function keyPressed() {

  // 1. TRANSLASI
  if (key === 'w' || key === 'W') {
    posisiY -= 20;
  }

  if (key === 's' || key === 'S') {
    posisiY += 20;
  }

  if (key === 'a' || key === 'A') {
    posisiX -= 20;
  }

  if (key === 'd' || key === 'D') {
    posisiX += 20;
  }

  // 2. ROTASI
  if (key === 'r' || key === 'R') {
    sudut += radians(15);
  }

  // 3. SCALING
  if (key === '+' || key === '=') {
    ukuran = min(ukuran + 0.1, 3);
  }

  if (key === '-') {
    ukuran = max(ukuran - 0.1, 0.3);
  }

  // 4. REFLEKSI
  if (key === 'x' || key === 'X') {
    refleksi = !refleksi;
  }

  // 5. SHEARING
  if (key === 'h' || key === 'H') {
    shearing = !shearing;
  }

}

// =================================
// INFORMASI KONTROL
// =================================

function tampilkanKontrol() {
  fill(20);
  noStroke();
  textSize(15);

  text("TRANSFORMASI GEOMETRI PESAWAT 2D", 20, 30);

  text("W = Atas", 20, 60);
  text("A = Kiri", 20, 85);
  text("S = Bawah", 20, 110);
  text("D = Kanan", 20, 135);

  text("R = Rotasi", 20, 170);
  text("+ = Memperbesar", 20, 195);
  text("- = Memperkecil", 20, 220);
  text("X = Refleksi", 20, 245);
  text("H = Shearing", 20, 270);

  text("Sudut: " + round(degrees(sudut)) + "°", 20, 310);
  text("Ukuran: " + ukuran.toFixed(1), 20, 335);

  text("Refleksi: " + (refleksi ? "Aktif" : "Tidak aktif"), 20, 360);
  text("Shearing: " + (shearing ? "Aktif" : "Tidak aktif"), 20, 385);
}