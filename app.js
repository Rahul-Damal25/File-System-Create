const fs = require('fs')
const path = require('path')

// Directory path

console.log(path.dirname(__dirname,'hi.txt'))
console.log(path.dirname(__dirname,'demo.txt'))


// Create File

fs.writeFileSync('./hi.txt',"This is my second sight yar..")

// Read file

const data = fs.readFileSync('./hi.txt','utf-8')

// Append file

fs.appendFile('./hi.txt','\nAre you ready...',(err)=>{
     if(err) throw err

     console.log("data append sucessfully")
})

// Rename file

fs.renameSync('./first.txt','./firstt.txt')

    console.log("rename successfully")



// Delete file

fs.unlinkSync('./firstt.txt')

console.log("deleted successfully")

//  Delete directory

fs.rmdirSync('./file_system')

console.log("deleted directory successfully")








