import React, { useState } from 'react';
import './App.css';

function App() {
  // STATE VARIABLES - These remember information for our webpage!
  // Think of these like boxes that hold values we can change
  
  const [magicText, setMagicText] = useState("Click a button to see magic happen!"); // What text shows up
  const [backgroundColor, setBackgroundColor] = useState("#667eea"); // The background color (using hex codes)
  const [isTextVisible, setIsTextVisible] = useState(true); // true = show text, false = hide text
  const [clickCount, setClickCount] = useState(0); // Counts how many times buttons are clicked

  // FUNCTIONS - These are like recipes that tell the computer what to do!
  
  // This function changes the background color of our page
  const changeBackgroundColor = (newColor) => {
    setBackgroundColor(newColor); // Update the backgroundColor variable
    setMagicText(`Background changed to ${newColor}!`); // Update the text too
  };

  // FIX ME #1: This function should make text appear or disappear, but it's broken!
  // HINT: Look at the bio page - what did we change to make buttons work?
  const toggleTextVisibility = () => {
    if (isTextVisible) {
      setIsTextVisible(false); // Hide the text
      setMagicText("Text is now hidden!");
    } else {
      setIsTextVisible(false); // BUG: This should be true! Fix this line
      setMagicText("Text is now visible!");
    }
  };

  // This function generates a random number between 1 and 100
  const generateRandomNumber = () => {
    const randomNum = Math.floor(Math.random() * 100) + 1; // Math.random() gives us a decimal, we make it a whole number
    setMagicText(`Your magic number is: ${randomNum}`);
  };

  // This function counts how many times ANY button is clicked
  const countClick = () => {
    const newCount = clickCount + 1; // Add 1 to the current count
    setClickCount(newCount); // Update the count
  };

  // FIX ME #2: This function creates a random compliment, but some parts are missing!
  const giveCompliment = () => {
    // ARRAYS - Lists of items we can choose from randomly
    // TODO: Add 3 more compliments to this list!
    const compliments = [
      "awesome",
      "amazing",
      "brilliant"
    ];
    
    // Pick a random compliment from the array
    const randomIndex = Math.floor(Math.random() * compliments.length);
    const randomCompliment = compliments[randomIndex];
    
    setMagicText(`You are ${randomCompliment}! ✨`);
  };

  // TODO #3: Create a new function called "sayHello"
  // It should change magicText to say "Hello [your name]!"
  // HINT: Copy the pattern from generateRandomNumber function above
  // const sayHello = () => {
  //   setMagicText("[Your Text Here]");
  // };

  // TODO #5: Create another function called "countToTen"
  // It should change magicText to show "1, 2, 3, 4, 5, 6, 7, 8, 9, 10!"
  // HINT: You can just type the numbers in quotes like other text
  // const countToTen = () => {
  //   setMagicText("1, 2, 3, 4, 5, 6, 7, 8, 9, 10!");
  // };

  // TODO #6: Create one more function called "showFavoriteColor"
  // It should change magicText to say "My favorite color is [your color]!"
  // const showFavoriteColor = () => {
  //   setMagicText("My favorite color is [PUT YOUR FAVORITE COLOR HERE]!");
  // };
  const resetEverything = () => {
    setMagicText("Everything is reset! Ready for more magic?");
    setBackgroundColor("#667eea");
    setIsTextVisible(true);
    setClickCount(0);
  };

  // RETURN STATEMENT - This is what actually shows up on the webpage!
  return (
    <div className="container" style={{backgroundColor: backgroundColor}}>
      
      <h1>🎩 JavaScript Magic Tricks! ✨</h1>
      
      {/* This shows our magic text, but only if isTextVisible is true */}
      {isTextVisible && (
        <div className="magic-display">
          <h2>{magicText}</h2>
        </div>
      )}

      <div className="click-counter">
        <p>Total button clicks: {clickCount}</p>
      </div>

      <div className="buttons-container">
        
        {/* Color changing buttons - These work perfectly! */}
        <h3>🎨 Color Magic (WORKING EXAMPLES)</h3>
        <button 
          className="magic-button red"
          onClick={() => {
            changeBackgroundColor("#ff6b6b"); 
            countClick(); 
          }}
        >
          Make it Red! 🔴
        </button>

        <button 
          className="magic-button blue"
          onClick={() => {
            changeBackgroundColor("#4ecdc4");
            countClick();
          }}
        >
          Make it Blue! 🔵
        </button>

        {/* BROKEN BUTTONS - These need your help! */}
        <h3>📝 Text Magic (NEEDS FIXING!)</h3>
        <button 
          className="magic-button purple"
          onClick={() => {
            toggleTextVisibility(); // FIX ME #1: This function is broken!
            countClick();
          }}
        >
          Hide/Show Text! 👻 (BROKEN)
        </button>

        <button 
          className="magic-button orange"
          onClick={() => {
            generateRandomNumber();
            countClick();
          }}
        >
          Magic Number! 🔮
        </button>

        <button 
          className="magic-button pink"
          onClick={() => {
            giveCompliment(); // FIX ME #2: Add more compliments!
            countClick();
          }}
        >
          Get Compliment! 💖 (NEEDS MORE WORDS)
        </button>

        {/* TODO #4: Add a new button here that calls your sayHello function */}
        {/* Copy this button format and change the parts in ALL CAPS: */}
        {/* 
        <button 
          className="magic-button green"
          onClick={() => {
            FUNCTION_NAME_HERE();
            countClick();
          }}
        >
          BUTTON_TEXT_HERE! 👋 
        </button>
        */}

        {/* TODO #7: Add a button for your countToTen function */}
        {/* TODO #8: Add a button for your showFavoriteColor function */}

        <h3>🔄 Reset Magic</h3>
        <button 
          className="magic-button reset"
          onClick={() => {
            resetEverything();
            countClick();
          }}
        >
          Reset Everything! ⭐
        </button>
      </div>

      {/* CHALLENGES - Complete these tasks! */}
      <div className="challenges">
        <h3>🎯 Your Coding Challenges:</h3>
        <div className="challenge-list">
          <div className="challenge">
            <h4>Challenge #1: Fix the Hide/Show Button</h4>
            <p>The purple button doesn't work! Find "FIX ME #1" in the code and fix it.</p>
            <p>Status: <span className="status-broken">BROKEN</span></p>
          </div>
          
          <div className="challenge">
            <h4>Challenge #2: Add More Compliments</h4>
            <p>Find "FIX ME #2" and add at least 3 more compliments to the array.</p>
            <p>Status: <span className="status-incomplete">NEEDS MORE</span></p>
          </div>
          
          <div className="challenge">
            <h4>Challenge #3: Create Your First Function</h4>
            <p>Find "TODO #3" and create a sayHello function. Just copy the pattern!</p>
            <p>Status: <span className="status-missing">NOT STARTED</span></p>
          </div>
          
          <div className="challenge">
            <h4>Challenge #4: Add Your First Button</h4>
            <p>Find "TODO #4" and add a button for your sayHello function.</p>
            <p>Status: <span className="status-missing">NOT STARTED</span></p>
          </div>

          <div className="challenge">
            <h4>Challenge #5: Make More Functions!</h4>
            <p>Find "TODO #5" and "TODO #6" to create countToTen and showFavoriteColor functions.</p>
            <p>Status: <span className="status-missing">NOT STARTED</span></p>
          </div>

          <div className="challenge">
            <h4>Challenge #6: Add More Buttons!</h4>
            <p>Find "TODO #7" and "TODO #8" to add buttons for your new functions.</p>
            <p>Status: <span className="status-missing">NOT STARTED</span></p>
          </div>

          <div className="challenge">
            <h4>Challenge #7: Add Emoji Compliment</h4>
            <p>Find "CHALLENGE #9" and add a compliment with an emoji.</p>
            <p>Status: <span className="status-bonus">FUN BONUS</span></p>
          </div>

          <div className="challenge">
            <h4>Bonus Challenge: Customize Colors</h4>
            <p>Go to the CSS file and change button colors to your favorites!</p>
            <p>Status: <span className="status-bonus">BONUS</span></p>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default App;