let ml;
let postureValue = 0;

function setup() {
  createCanvas(400, 400);
  
  ml = new MLBridge();
  
  ml.onPrediction((data) => {
    if (data.regression) {
      let key = Object.keys(data.regression)[0];
      postureValue = data.regression[key];
      console.log("Posture value:", postureValue);
    }
  });
}

function draw() {
  background(220);
  fill(0);
  textSize(32);
  text(postureValue.toFixed(2), 50, 50);

  if (postureValue <= 0.49) {
    background(0, 255, 0); // Green for good posture
  }
  else {
    (postureValue >= 0.49)
    background(255, 0, 0); // Red for poor posture

    }
}
