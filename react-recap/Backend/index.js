const http = require("http");
const sum = require("./apiCall");
const PORT = 4002;
const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173/");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE",
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With,content-type",
  );
  res.setHeader("Access-Control-Allow-Credentials", true);
  // res.setHeader('Content-Type',"text/plain");
  // res.end("<h2 style=color:red>Hii... Welcome to Node server</h2>");
  // res.end(JSON.stringify({msg:"hii....json formate"}));

  if (req.url == "/msg" && req.method == "GET") {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ msg: "Hii... inside /msg endpoint" }));
  } else if (req.url == "/data" && req.method == "GET") {
    res.setHeader("Content-Type", "application/json");
    // const data={
    //     name:"Ansh",
    //     branch:"IT",
    //     college:"ABES"
    // }
    const data = await sum();
    res.end(JSON.stringify({ msg: data }));
  } else {
    res.setHeader("Content-Type", "text/html");
    res.end("<h2 style=color:red>Endpoint not available</h2>");
  }
});

server.listen(PORT, () => {
  console.log("Server is live on" + PORT);
});
