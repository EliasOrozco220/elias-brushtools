//note: use ctrl/Cmd + t to auto format your code (indentations)

var img;
//var img2;drhouse.jpg
//var img3;
var initials ='ar'; // your initials
var choice = '1'; // starting choice, so it is not empty
var screenbg = 250; // off white background
var lastscreenshot=61; // last screenshot never taken

let button; //https://p5js.org/reference/p5/createButton/

function preload() {
  // preload() runs once, it may make you wait
  //  img = loadImage('cat.png');  // cat.jpg needs to be next to this .js file
  // you can link to an image on your github account
  img1 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/5c0a97fac54e6aa78d6a515a76615420f2ec46e2/house.png');
  img2 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/5100c9c6b9f524293ac5016c368d176764e5f1b2/house2-removebg-preview.png');
  img3 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/5100c9c6b9f524293ac5016c368d176764e5f1b2/house3-removebg-preview.png');
  img4 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/5100c9c6b9f524293ac5016c368d176764e5f1b2/house4-removebg-preview.png');
  img5 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/5100c9c6b9f524293ac5016c368d176764e5f1b2/house5-removebg-preview.png');
  img6 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/6d8d4d20435d61ae1f2de630934aa8210d0e4ea6/open%20season.jpeg');
  img7 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/6d8d4d20435d61ae1f2de630934aa8210d0e4ea6/orange.jpeg');
  img8 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/6d8d4d20435d61ae1f2de630934aa8210d0e4ea6/red-removebg-preview.png');
  img9 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/6d8d4d20435d61ae1f2de630934aa8210d0e4ea6/sonic-removebg-preview.png');
  img0 = loadImage('https://raw.githubusercontent.com/EliasOrozco220/roach-steppers/6d8d4d20435d61ae1f2de630934aa8210d0e4ea6/sponge.jpeg');
}

function setup() {
  createCanvas(600, 600);  // canvas size
  background(screenbg);   // use our background screen color

  button = createButton('jarvis, clear the canvas');
  button.position(500, 645);
  //call clear_print() when the button is pressed
  button.mousePressed(clear_print);

  button = createButton('jarvis, save my image');
  button.position(500, 620);
  //call clear_print() when the button is pressed
  button.mousePressed(saveme);
  
  button = createButton('jarvis, help me');
  button.position(500, 670);
  //call clear_print() when the button is pressed
  button.mousePressed(helpText);
  
  //want to style your buttons?? https://editor.p5js.org/msboyles/sketches/Vdfl8pLCB_
  //use css - https://editor.p5js.org/kjhollen/sketches/58WL8zYu1
  
  helpText();
  
  
}

function draw() {

  if (keyIsPressed) {
    choice = key; // set choice to the key that was pressed
  }
  if (mouseIsPressed) {
    newkeyChoice(choice);  // if the mouse is pressed call newkeyChoice
  }
}

function newkeyChoice(toolChoice) { //toolchoice is the key that was pressed
  // the key mapping if statements that you can change to do anything you want.
  // just make sure each key option has the a stroke or fill and then what type of
  // graphic functionx

  if (toolChoice == '1' ) {  // first tool
    image(img1, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } else if (toolChoice == '2') { // second tool

   image(img2, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
    line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '3') { // third tool
   image(img3, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } else if (toolChoice == '4') {

   image(img4, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);

    // make testbox do something!
    //   line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '5') {

    image(img5, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } else if (toolChoice == '6') {

    image(img6, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } else if (toolChoice == '7') {

    image(img7, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } else if (toolChoice == '8') {
    
    image(img8, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
      } else if (toolChoice == '9') {
        
    image(img9, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
          } else if (toolChoice == '0') {

    image(img0, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } else if (toolChoice == '1' || toolChoice == '1') { // g places the image we pre-loaded

    image(img1, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } else if (toolChoice == 'g' || toolChoice == 'G') { // g places the image we pre-loaded

    image(img1, mouseX, mouseY, mouseX/10, mouseX/16); //what does this do?
    //  } else if (toolChoice == 'h' || toolChoice == 'H') { // g places the image we pre-loaded
    //    image(img2, mouseX-25, mouseY-25, 50, 50,20);
    //  } else if (toolChoice == 'i' || toolChoice == 'I') { // g places the image we pre-loaded
    //    image(img3, mouseX-25, mouseY-25, 50, 50,20);
  } //else if (toolChoice == 'x' || key == 'X') {

  //clearflag = 1;

  //} 
  else if (key == 'p' || key == 'P') {

    saveme();  // call saveme which saves an image of the screen
  }

  function testbox(r, g, b) {
    // this is a test function that will show you how you can put your own functions into the sketch
    x = mouseX;
    y = mouseY;
    fill(r, g, b);
    rect(x-50, y-50, 100, 100);
  }
}

function clear_print() {
  // clears the screen by resetting the background
  background(screenbg); // set the screen back to the background color
}

function saveme() {
  //this will save the name as the intials, date, time and a millis counting number.
  // it will always be larger in value then the last one.
  filename=initials+day() + hour() + minute() +second();
  if (second()!=lastscreenshot) { // don't take a screenshot if you just took one
    saveCanvas(filename, 'jpg');
    key="";
  }
  lastscreenshot=second(); // set this to the current second so no more than one per second
}

function keyPressed() { //https://p5js.org/reference/p5/keyPressed/
  if (key === 'x' || key === 'X') {
    clear_print();
  } else if (key === 'p' || key === 'P') {
    saveme();
  }
}

function helpText(){
  fill("black");
  strokeWeight(0.2);
  textSize(15);
  text('press numerical keys from 1 - 0 for different strokes', 60, 30);
  text('use buttons to save or clear canvas, or press x or p', 60, 45);
  text('try g for secret bonus', 60, 60);
  
}
