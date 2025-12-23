let x = 0;
let y = 0;
let balon;
let video;
let poseNet;

function preload() {
  balon = loadImage("emi.png"); // tu imagen
}

function setup() {
  let canvas = createCanvas(300, 300);
  canvas.center();

  video = createCapture(VIDEO);
  video.size(300, 300);
  video.hide();

  poseNet = ml5.poseNet(video, listo);
  poseNet.on("pose", actualizarPose);
}

function listo() {
  console.log("PoseNet listo");
}

function actualizarPose(poses) {
  if (poses.length > 0) {
    let nose = poses[0].pose.nose;

    // Centramos la imagen en la nariz
    x = nose.x - 20;
    y = nose.y - 20;
  }
}

function draw() {
  image(video, 0, 0, 300, 300);

  // Imagen pequeña en la nariz
  image(balon, x, y, 40, 40);
}

function foto() {
  save("fotofiltro.png");
}
































