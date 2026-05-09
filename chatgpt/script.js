const API_KEY = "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";

async function sendMessage(){

  let input = document.getElementById("input");
  let chatBox = document.getElementById("chatBox");

  let text = input.value;

  if(text === "") return;

  // User Message
  chatBox.innerHTML += `
    <div class="message user">
      ${text}
    </div>
  `;

  input.value = "";

  // Typing
  chatBox.innerHTML += `
    <div class="message ai" id="typing">
      Thinking...
    </div>
  `;

  chatBox.scrollTop = chatBox.scrollHeight;

  try{

    let response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method:"POST",

        headers:{
  "Authorization": `Bearer ${API_KEY}`,
  "Content-Type":"application/json",
  "HTTP-Referer":"http://localhost:5500",
  "X-Title":"AI Chat App"
},

        body:JSON.stringify({

       model:"openrouter/auto",

          messages:[
            {
              role:"user",
              content:text
            }
          ],
            max_tokens:100

        })
      }
    );

    let data = await response.json();

    console.log(data);

    document.getElementById("typing").remove();

    let reply = "No response";

    if(data.choices){
      reply = data.choices[0].message.content;
    }

    else if(data.error){
      reply = data.error.message;
    }

    chatBox.innerHTML += `
      <div class="message ai">
        ${reply}
      </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

  }

  catch(error){

    document.getElementById("typing").remove();

    chatBox.innerHTML += `
      <div class="message ai">
        Error loading AI response
      </div>
    `;

    console.log(error);
  }
}