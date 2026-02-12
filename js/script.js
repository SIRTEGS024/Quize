$("#game-over").hide();
let randomArray = [];
let userSelectionArray = [];

function name(className, removeClass) {
  setTimeout(function () {
    $(className).removeClass(removeClass);
  }, 500);
}

function beep(random) {
    if (random === '1') {
    $(".red").addClass("red-shadow");
    name(".red", "red-shadow");
  } else if (random === '2') {
    $(".blue-box").addClass("blue-shadow");
    name(".blue-box", "blue-shadow");
  } else if (random === '3') {
    $(".green-box").addClass("green-shadow");
    name(".green-box", "green-shadow");
  } else if (random === '4') {
    $(".black-box").addClass("black-shadow");
    name(".black-box", "black-shadow");
  }
}

function boxBlink() {
    let randomSelect = Math.floor(Math.random() * 4) + 1;

  randomArray.push(randomSelect);
  $(".red-box").addClass("pointer-disabled");

  if (randomSelect === 1) {
    $(".red").addClass("red-shadow");
    name(".red", "red-shadow");
  } else if (randomSelect === 2) {
    $(".blue-box").addClass("blue-shadow");
    name(".blue-box", "blue-shadow");
  } else if (randomSelect === 3) {
    $(".green-box").addClass("green-shadow");
    name(".green-box", "green-shadow");
  } else if (randomSelect === 4) {
    $(".black-box").addClass("black-shadow");
    name(".black-box", "black-shadow");
  }
  $(".red-box").removeClass("pointer-disabled");
}

$(".button").click(function () {
  userSelectionArray = [];
  randomArray = [];
  $(".button").addClass("pointer-disabled");
  boxBlink();
});
$(".red-box").click(function () {
    beep(this.id);
  userSelectionArray.push(this.id);
  console.log(userSelectionArray, randomArray);
  console.log(
    userSelectionArray.length === randomArray.length &&
      userSelectionArray.toString() === randomArray.toString(),
  );

  if (userSelectionArray.length === randomArray.length) {
    if (userSelectionArray.toString() === randomArray.toString()) {
        setTimeout(() =>{
            boxBlink();
        },3000)
      
      userSelectionArray = [];
    } else {
      $("#game-over").show();
    }
  }
});

$(".button2").click(function () {
  $(".button").removeClass("pointer-disabled");
  $("#game-over").hide();
});
