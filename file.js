/*const fs = require("fs");

fs.writeFile("text.txt", "This is Joe", (err) => {
    if (err)
    console.log(err.message);
    else
    console.log("File created");
});*/


/*const fs = require("fs");

fs.readFile("./text.txt", "utf8", (err, data) => {
    if (err) 
        console.log(err.message);
    else
    console.log("File readed");
})*/

const fs = require('fs');
fs.unlink('./text.txt',(err) =>{
    if(err)
        console.log(err.message);
    else
        console.log("file deleted");
})