Node.js is not a programming language or a library/framework. It's a runtime environment that allows you to run JavaScript outside of the web browser. It was created by taking the Chrome's V8 engine.

A module is a pice of code that executes tasks.

Modules are exportable i.e they can be created in a file and used in another file.

There are three types of module: 
    1. Local Module i.e the module you created by yourself in your project. 
    2. Core Module i.e predefined module that comes with node.js (e.g http (for creating servers and making http requests), fs (file system), os (operating system)) 
    3. Third party Module i.e modules created by other developers (e.g express (for quickly building servers) mongoose (for using MongoDB))

You need to export a particular code(functions, variables etc) before you can use it as a module elsewhere. You can use the syntax **module.exports.exportname = identifier** or when you need to export multiple code from a file you can use it as an object. Use this syntax to do that: 
    **
        module.exports = {
            exportname1: identifier1,
            exportname2: identifier2,
            exportname3: identifier3,
            exportname4: identifier4,
        }
    ** or if the exportname and identifier are the same, just use this:
    **
        module.exports = {
            identifier1,
            identifier2,
            identifier3,
            identifier4,
        }
    **
To use the code in another file, use the keyword require(a core module), and use this syntax: **require("dir/filename")**. You can store this in a variable in your import file.

Anytime you need to use any of those properties you must call your variable and use the object method to get it. Syntax: e.g **variableName.identifier1**.

You can also easily use the object destructuring method. Syntax: **const { identifier1, identifier2, identifier3, identifier4 } = variableName;**.

You can destructure directly from the line where you use your require() object. Syntax: **const { identifier1, identifier2, identifier3, identifier4 } = require("dir/filename");**.

Important core modules: 
    1. Path =  When we want to store or upload an image on our server, by using the path module, we can give the image the proper path for saving them in specific folder. We use it by using this syntax: **const path = require("node:path")**. Useful path methods include:
        a. parse(): it allows to see specific info about a file. Syntax: e.g "path.parse(__filename);"
        b. join(): it allows you to add a particular file to a directory. E.g you want to add a directory called uploads(for storing uploaded pictures) to your folder, Syntax: **path.join(__dirname, "uploads");**.
    2. OS (Operating System) = It can provide details and information about our server's operating system. We use it by using this syntax: **const os = require("node:os");**.
        a. platform(): it allows you to check the type of os your server is using. Returns "win32" for Windows and "darwin" for macOS.
        b. totalmem(): it allows you to check the total memory capacity for your server's operating system in byte.
        c. freemem(): it allows you to check the free memory for your server's operating system in byte.
    3. FS (File System) = It is a core module that allows you to interact with files, you can write files, read files, update files, and delete files. Basically CRUD operations. We use it by using this syntax: **const fs = require("node:fs");**.
        a. readdirSync(): it allows you to read the files and folders in a directory.
        b. readdir(): it allows you to asynchronously read the files in a directory. The syntax is to pass two params, the first is a path and the second is a callback function with two params passed in for error and data.
    4. HTTP (HyperText Transfer Protocol) = It allows us to create a http server and also for handling http requests. It allows our frontend to interact with our backend.
        a. createServer(): it allows you to create a server for your backend. Syntax: 
     ** http.createServer((request, response) => {
            response.write("Hello World!");
            response.end();
        }) **. If the user needs to send a request to a particular route, we can use the conditional statement. Syntax: 
     ** http.createServer((request, response) => {
            if(request.url === "/") {
                response.write("Hello World!");
            } else if(request.url === "/about"){
                response.write("This is the about route");
            } else {
                response.write("Route not found");
            }

            response.end();
        })**. Writing multiple routes in your code can make it very messy, that's why we use a third party module called express that allows us to have multiple routes in a cleaner way, and have these routes in different files. 
        
In node, we can use **__filename** and **__dirname** to check out a file's name and its directory respectively.

REST API = REpressentational State Transfer API. It is a specific way of building our APIs. The REST API is like your simple API, but you have to follow some rules to build this api. So, it is basically API + Some Rules = REST API. Some of these rules are:
    a. We have to define a seperate URL for each piece of data. For example if we want user-related operations, like register a user, we can have "https://example.com/user", get all users, we can have "https://example.com/users", and like get a particular user, we can have "https://example.com/users/123".
    b. Different types of actions like creating, reading, updating or deleting data (CRUD) should have a specific HTTP method.

HTTP stands for Hyper Text Transfer Protocol, it allows us to request and receive web pages and/or other resources from the server using API. We are able to send or receive data from backend using API only because of HTTP.

We have five types of HTTP methods:
    1. GET: We use the GET method only when we want to retrieve data from the server. E.g. when we want to get users details, products details e.t.c.
    2. POST: We use this method when we want to send data from our frontend to create a new data in our server. E.g. when we want to register and create a new user in our backend.
    3. PUT: When we want to update an already existing data with new data, we use this method. E.g. Updating profile data with new data.
    4. PATCH: When we want to update a piece of small data in our server and not the entire data. E.g. Updating just email id in profile data. 
    
    *** Therefore, PUT method is used for whole data update and PATCH method is used for little update in an existing data.

    5. DELETE: We use this method to delete data from the server. E.g. Delete a post, delete a comment.

To start a new node applicatication, you are going to initialise node using the command: "npm init -y" which installs packages that node needs.

Express.js is minimal and flexible for creating better node application. By using Express.js package, we can:
    a. Simplify routes logic.
    b. Easily handle HTTP request and response.
    c. Create middleware.
    d. And so much more.

To install Express in your project, run the command "npm i express", then we need to import the express module in our project using this Syntax: **const express = require("express");**. Then store the function we are getting back in a variable like this: **const api = express()**. 





* I stopped at 01 : 20 : 15 *