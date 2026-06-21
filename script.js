const terminal = document.getElementById("terminal");
const input = document.getElementById("input");


const introMessage = "type 'help' for commands";
let letterIndex = 0;

function ShowPrompt() 
{
  terminal.innerHTML += "<span class='green'>user&gt;:</span> ";
}

function TypeIntro() 
{
  if (letterIndex === 0) 
  {
    ShowPrompt();
  }

  if (letterIndex < introMessage.length) 
  {
    const nextLetter = introMessage[letterIndex];
    terminal.innerHTML += "<span class='white'>" + nextLetter + "</span>";
    letterIndex++;

    setTimeout(TypeIntro, 50);
  } 
  
  else 
  {
    terminal.innerHTML += "<br>";
  }
}

TypeIntro();



document.addEventListener("click", function () 
{
  input.focus();
});

window.addEventListener("load", function () 
{
  input.focus();
});

input.addEventListener("keydown", function (event) 
{
  if (event.key !== "Enter") 
  {
    return;
  }

  const command = input.value;

  terminal.innerHTML += "<span class='green'>user&gt;:</span> ";
  terminal.innerHTML += "<span class='white'>" + command + "</span><br>";

  switch (command) 
  {
    case "help":
      terminal.innerHTML += "<span class='white'>Commands: <br>help - commands <br>about - information about me <br>contact - contact me <br>clear - empty the terminal<br></span>";
      break;

    case "about":
      terminal.innerHTML += "<span class='white'>I'm a student who wants to learn coding.<br>I have basic knowledge in C#, python.</span><br>";
      break;

    case "contact":
      terminal.innerHTML += "<span class='white'>Email: N/A<br>Github: <a href='https://github.com/vidde7' target='_blank'>https://github.com/vidde7</a></span>";
      break;

    case "clear":
      terminal.innerHTML = "";
      break;

    case "cls":
      terminal.innerHTML ="";
      break;

    default:
      terminal.innerHTML += "<span class='white'>command not found: " + command + "</span><br>";
  }
  input.value = "";
});