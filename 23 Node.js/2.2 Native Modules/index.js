const fs = require('fs'); //Gets file system module


//The data going into the file
const data = new Uint8Array(Buffer.from('Line one text\n Line two text'));

//We want to write to a file - lets say a user input that can be saved onto the computer or server :)
 fs.writeFile('jsFirstFileWriting.txt', data, (err) => {
 if (err) throw err;
  console.log('The file has been saved!'); 
 });  

fs.readFile('c:\\Users\\pepso\\projects\\webdevbootcamp\\23 Node.js\\2.2 Native Modules\\jsFirstFileWriting.txt', 'utf8', (err, data) => {
 if (err) throw err;
    // Break text file into an array
    const lines = data.split("\n")
    console.log(lines[1]);
});

