// Part 1: Adds click event listener to all the images.
// & also stores the class of the clicked image in the variable className.
// When an image is pressed, the corresponding audio file plays.

var numberOfButtons = document.querySelectorAll("img").length;

for (i = 0; i < numberOfButtons; i++) {

  document.querySelectorAll("img")[i].addEventListener("click", function () {
    var className = this.className;
    playAudio(className);
  });

}

// Part 2: Adds a keypress event listener to the whole document.
// The audio plays when the initial letter of the first names of a character
// is pressed. Otherwise, it console logs the pressed key.

document.addEventListener("keypress", function (event) {
  var pressedKey = event.key;
  playAudio(pressedKey);
});

// Part 3: is connected to both parts 1 & 2, and switches the audio that is to
// be played according to the pressed key or the class name.

function playAudio (className) {
  switch (className) {
    case "j":
    var johnMarston = new Audio ("./john-marston.mp3");
    johnMarston.play();
    break;
    case "l":
    var leonKennedy = new Audio ("./leon-kennedy.mp3");
    leonKennedy.play();
    break;
    case "n":
    var nathanDrake = new Audio ("./nathan-drake.mp3");
    nathanDrake.play();
    nathanDrake.volume = 0.25;
    break;
    default: console.log(className);
  }
}
