import mysql from 'mysql2'

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password: 'ugenella2006',
    database: 'sia_finals'
})

db.connect(() => {
    console.log("Connected to database")
})

export default db