const http = require('http')
const fs = require('fs')

function processRequest(req, res) {
    console.log(`Request: ${req.url}`)
    
    let fileName = req.url.substring(1) // Remove leading slash
    
    // Handle root path - redirect to page1.html
    if (req.url === '/') {
        fileName = 'page1.html'
    }
    
    // Use if/else statements to determine which file is being requested
    if (fileName === 'page1.html') {
        try {
            const data = fs.readFileSync(__dirname + '/document_root/page1.html', 'utf8')
            res.writeHead(200, {'Content-Type': 'text/html'})
            res.end(data)
        } catch (err) {
            res.writeHead(404, {'Content-Type': 'text/plain'})
            res.end('404 - File not found')
        }
    } else if (fileName === 'page2.html') {
        try {
            const data = fs.readFileSync(__dirname + '/document_root/page2.html', 'utf8')
            res.writeHead(200, {'Content-Type': 'text/html'})
            res.end(data)
        } catch (err) {
            res.writeHead(404, {'Content-Type': 'text/plain'})
            res.end('404 - File not found')
        }
    } else if (fileName === 'style.css') {
        try {
            const data = fs.readFileSync(__dirname + '/document_root/style.css', 'utf8')
            res.writeHead(200, {'Content-Type': 'text/css'})
            res.end(data)
        } catch (err) {
            res.writeHead(404, {'Content-Type': 'text/plain'})
            res.end('404 - File not found')
        }
    } else if (fileName === 'Supermanflying.png') {
        try {
            const data = fs.readFileSync(__dirname + '/document_root/Supermanflying.png')
            res.writeHead(200, {'Content-Type': 'image/png'})
            res.end(data)
        } catch (err) {
            res.writeHead(404, {'Content-Type': 'text/plain'})
            res.end('404 - File not found')
        }
    } else {
        // If the request is for something other than the 4 files, send back a 404
        res.writeHead(404, {'Content-Type': 'text/plain'})
        res.end('404 - File not found')
    }
}

let server = http.createServer(processRequest)
server.listen(8000, ()=>{
    console.log("Server started on http://localhost:8000")
})