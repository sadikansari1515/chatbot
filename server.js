require("dotenv").config();
const { disconnect } = require("cluster");
const generateResponse = require("./src/services/ai.service");
const app = require("./src/app");
const {createServer} = require("http");
const {Server} = require("socket.io");

const httpServer = createServer(app);
const io = new Server(httpServer, {});


// in-built event - two - connection , disconnect
// on - event listen krna
// emit - event fire krna
io.on("connection", (socket => {
  console.log("a user connected");

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  })
  socket.on("ai-message",async (data) => {
    console.log("Received AI message", data.prompt);
    const response = await generateResponse(data.prompt);
    console.log("AI response : ",response);
    socket.emit("ai-message-response", {response})
    
  })
}))

httpServer.listen(3000,() => {
  console.log("server is running on port 3000");
  
})