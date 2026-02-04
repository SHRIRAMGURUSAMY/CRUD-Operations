const mySQL = require("mysql2")
const pool = mySQL.createConnection({
    host:'localhost',
    user:'root',
    password:'Password@123',
    database:'sample',
    waitForConnections: true,

})

module.exports = pool.promise();