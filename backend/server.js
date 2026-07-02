const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
let messages = [];
app.get('/',(req,res)=>{
    res.send('Chat server is Running...');
});
app.post('/messages', (req, res) => {

    console.log("POST route called");
    console.log(req.body);

    const newMessage = req.body;

    messages.push(newMessage);

    console.log(messages);

    res.json({
        success: true,
        message: "Message sent successfully"
    });
});
app.get('/messages',(req,res)=>{
    res.json(messages);
})
app.listen(5000,()=>{
    console.log("Server Running on Port 5000")
})