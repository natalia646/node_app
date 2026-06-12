import "dotenv/config";
import http from "http";
const PORT = process.env.PORT || 3005;

const server = http.createServer((req, res) => {
  res.end("Hello World");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
