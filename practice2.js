const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    return res.end("welcome to my homepage");
  }
  if (req.url === "/about") {
    return res.end("this is my about page");
  }
  res.end(`
    
    <h1>Ooops</h1>
    <p>we cannot find the page you are looking for!</p>
    <a href = "/"> 
    
   `);
});

server.listen(5000);
