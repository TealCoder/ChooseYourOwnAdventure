const game_data =
 {
  "adventures": [
    {
      "title": "The Locked Cottage",
      "states": {
        "start": {
          "id": "start",
          "text": "You come across an abandoned cottage in the woods. The door is locked, but a faint light flickers inside.",
          "choices": {
            "Knock politely": "knock",
            "Force the door": "force",
            "Peek through the window": "peek"
          }
        },
        "knock": {
          "id": "knock",
          "text": "You knock. An old woman answers and asks why you’re here.",
          "choices": {
            "Explain yourself": "ending_safe"
          }
        },
        "force": {
          "id": "force",
          "text": "You force the door open and step inside a dusty kitchen. You hear footsteps behind you.",
          "choices": {
            "Turn around": "ending_failure"
          }
        },
        "peek": {
          "id": "peek",
          "text": "You peek through the window. A strange chest glows in the corner.",
          "choices": {
            "Enter to investigate": "ending_mystical"
          }
        },
        "ending_safe": {
          "id": "ending_safe",
          "text": "The old woman offers you soup. You survive the night safely.",
          "ending": true
        },
        "ending_failure": {
          "id": "ending_failure",
          "text": "A guard storms in and throws you out. You fail your quest.",
          "ending": true
        },
        "ending_mystical": {
          "id": "ending_mystical",
          "text": "You open the chest. A shining key appears in your hand before vanishing. A mystical ending.",
          "ending": true
        }
      }
    },
    {
      "title": "The Market Thief",
      "states": {
        "start": {
          "id": "start",
          "text": "In a crowded bazaar, someone bumps into you. A moment later, your coin purse is gone.",
          "choices": {
            "Chase": "chase",
            "Shout for help": "shout",
            "Let it go": "let_it_go"
          }
        },
        "chase": {
          "id": "chase",
          "text": "You chase after the thief and see them dart into an alley.",
          "choices": {
            "Follow": "ending_lucky"
          }
        },
        "shout": {
          "id": "shout",
          "text": "You shout for help. A guard approaches and asks what happened.",
          "choices": {
            "Explain": "ending_corrupt"
          }
        },
        "let_it_go": {
          "id": "let_it_go",
          "text": "You let it go. A vendor offers you free fruit, pitying you.",
          "choices": {
            "Accept": "ending_twist"
          }
        },
        "ending_lucky": {
          "id": "ending_lucky",
          "text": "You catch the thief. They apologize and give you back double. A lucky ending.",
          "ending": true
        },
        "ending_corrupt": {
          "id": "ending_corrupt",
          "text": "The guard shrugs and demands a 'fee' to investigate. A corrupt ending.",
          "ending": true
        },
        "ending_twist": {
          "id": "ending_twist",
          "text": "The fruit is delicious, but laced with a mild sleeping potion. A twist ending.",
          "ending": true
        }
      }
    },
    {
      "title": "The Broken Bridge",
      "states": {
        "start": {
          "id": "start",
          "text": "You reach a rushing river. The bridge is broken in the middle.",
          "choices": {
            "Jump": "jump",
            "Try to repair it": "repair",
            "Look for another way": "look_around"
          }
        },
        "jump": {
          "id": "jump",
          "text": "You jump and land on a broken plank. It creaks dangerously.",
          "choices": {
            "Push forward": "ending_tense"
          }
        },
        "repair": {
          "id": "repair",
          "text": "You find rope and wood. Repairing will take time.",
          "choices": {
            "Work patiently": "ending_satisfying"
          }
        },
        "look_around": {
          "id": "look_around",
          "text": "You explore and find a shallow ford downstream.",
          "choices": {
            "Cross the ford": "ending_pleasant"
          }
        },
        "ending_tense": {
          "id": "ending_tense",
          "text": "The plank snaps, but you barely scramble across, soaked. A tense ending.",
          "ending": true
        },
        "ending_satisfying": {
          "id": "ending_satisfying",
          "text": "Your repair holds, and you cross safely but exhausted. A satisfying ending.",
          "ending": true
        },
        "ending_pleasant": {
          "id": "ending_pleasant",
          "text": "You cross the ford easily and find shiny stones in the water. A pleasant ending.",
          "ending": true
        }
      }
    }
  ]
}







// System Functions ---------------------------------------------
function display(text)
{
  var main = document.getElementById("main");
  main.innerHTML += text;
}

function sleep(seconds) {
  //console.log("Tryna sleep, but its not implemented.");
  return new Promise(resolve => setTimeout(resolve, seconds*1000));
}



function startGame()
{
	display( "<br>Choose an adventure.<br>");	
	input_texts = [game_data.adventures[0].title,
	               game_data.adventures[1].title,
				   game_data.adventures[2].title];
	getInput(input_texts, startScene);
}


function startScene()
{
    	story = game_data.adventures[last_input];
		renderScene(story.states["start"]);
}

function otherScene()
{
	renderScene(story.states[next_states[last_input]]);
	
}

function renderScene(state)
{
	display("<p>"+state.text+"</p>");
	
	if (state.ending) {
		display("<p><center>The End</center></p>");
		return;
	}
	
	display("What do you do? ");
	input_texts = [];
	next_states = [];
	for (const [label, nextState] of Object.entries(state.choices)) {
		console.log(`${label} → ${nextState}`);
		input_texts.push(label);
		next_states.push(nextState);
	}
	getInput(input_texts, otherScene);
}

function gotInput(id)
{
  	last_input = id;
  	document.getElementById("buttons").style.display='none';
	display("<p style='text-align: right;'><i>"+input_texts[last_input]+"</i></p>");
  	inputResolverFunction();
}


// Input ------------------------------------------------------
const num_buttons = 3;
var inputResolverFunction;
var story = -1;
var last_input = -1;
var input_texts = []; // Unique to this JSON arangement
var next_states = []; // Unique to this JSON arangement

function getInput(choices, resolver)
{
  var b = 0;
  for (b = 0 ; b < num_buttons; b++)
  {
    button = document.getElementById("button"+b);
    if (b < choices.length)
    {
      // Set up the choice buttons
      button.textContent = choices[b];
      button.style.display='block';
    }
    else
    {
      // hide the rest
      button.style.display='none';
    }
  }
  
  // Show the input panel
  document.getElementById("buttons").style.display='block';
  
  inputResolverFunction = resolver;
  
}
