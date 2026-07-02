import { useState, useEffect } from "react";
function App() {
  const [username, setUsername] = useState("");
const [joined, setJoined] = useState(false);
const [message,setMessage] = useState("");
const [messages,setMessages] = useState([]);
const sendMessage = async () => {

  if(message === "") return;

  const newMessage = {
    username,
    message,
    time: new Date().toLocaleTimeString(),
  };
 try{
  await fetch("http://localhost:5000/messages",{
    method:"POST",
    headers: {
      "Content-Type":"application/json"
    },
    body:JSON.stringify(newMessage)
  });

  setMessage("");
  await getMessages();
  
} catch(error){
  console.error(error);
}
}

const getMessages = async () => {
  try{
  const response = await fetch("http://localhost:5000/messages");
  console.log("Status:",response.status);
  const data = await response.json();
  console.log(data);
  setMessages(data);
} catch(error){
  console.error("Fetch Error:",error)
}
};
useEffect(() => {
  getMessages();

  const interval = setInterval(() => {
    getMessages();
  }, 2000);

  return () => clearInterval(interval);
}, []);
  return (
    <div>
      {!joined?(
        <div>
           <h1>Chat Application</h1>
       <input
      type="text"
      placeholder="Enter your name"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
    />
    <br/>
    <br/>
    <button onClick={() => setJoined(true)}>
  Join Chat
</button>

    </div> 
  ) : (
   <div>
  <h2>Welcome {username}</h2>

  <input
    type="text"
    placeholder="Type a message"
    value={message}
    onChange={(e) => setMessage(e.target.value)}
  />

<button onClick={sendMessage}>
  Send
</button>
<hr />

{messages.map((msg, index) => (
  <div key={index}>
    <strong>{msg.username}</strong>: {msg.message}
    <br />
    <small>{msg.time}</small>
    <hr />
  </div>
))}
</div>
  )}
  </div>
);
}

export default App