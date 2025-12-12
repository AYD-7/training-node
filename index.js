// const { add, subtract, name, luckyNumber, username, } = require("./mathOperatiions");

// console.log(add(20, 30));

// console.log(username);

// console.log(add);

// const { currentDate, currentYear, } = require("./logger");
// console.log( currentDate(), currentYear());

// Path core module
const path = require("node:path");

// parse()
console.log(path.parse(__filename));

// join()
const profilePath = path.join(__dirname, "uploads");

console.log(profilePath);

// OS core module
const os = require("node:os");

// platform()
console.log("Operating System:", os.platform());

if (os.platform() === "win32"){
    console.log("Hello, Windows user!");
} else if (os.platform() === "darwin"){
    console.log("Hello, Mac user!");    
} else {
    console.log("Hello, user!");
}

// totalmem()
console.log("Total Memory capacity:", os.totalmem());

// freemem()
console.log("Free Memory:", os.freemem());

// FS core module
const fs = require("node:fs");

// readdirSync()
const data = fs.readdirSync("./");
console.log(data);

// readdir()
const fileData = fs.readdir("./", (err, data) => {
    if (err){
        console.log("Error:",err);
    } else {
        console.log("Data:",data);      
    }
})

// HTTP core module
const http = require("node:http");


const server = http.createServer((req, res) => {
    // Conditional statement to check for route
    if (req.url === "/"){       
        res.write("Hello World!"); // Response sent to the front end
    } else if (req.url === "/about"){
        res.write("This is the about route!")
        
        
    } else {
        res.write("Route not found!");
    }
    res.end(); // Ending response here
})

server.listen(5000, () => {
    console.log("Server running at port 5000");
})

const newHttp = require("node:http");

const newServer = newHttp.createServer((req, res) => {
    if (req.url === "/services" || req.url === "/service"){
        res.write("Welcome to services page");
    }

    res.end();
});




