import http from "http";
import axios from "axios";

axios.get("http://localhost:3002/").then((response) => {
    console.log(`Status Code: ${response.status}`);
    console.log(response.data);
}).catch((error) => {
    console.error(`Error: ${error.message}`);
});

// const request = http.request("http://localhost:3006/", (res) => {
//   console.log(`Status Code: ${res.statusCode}`);

//   res.on("data", (data) => {
//     console.log(data.toString());
//   });
// });

// request.on('error', (e) => {
//   console.error(`problem with request: ${e.message}`);
// });

// request.end();
