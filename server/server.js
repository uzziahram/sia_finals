import express from 'express'
import cors from 'cors'

import db from './db/db.js'

const server = express();
server.use(cors())
server.use(express.json())


const port = 3000

server.listen(port, '0.0.0.0' , () => {
    console.log("Server is running on Port: ", port)
})


// server.get('/api/test', (req, res) => {
//     res.json("Uzziah Ram M. Genella")
// })


// server.get('/ping', (req, res) => {
//     res.send("Pong")
// })


//for creating employees
server.get('/api/departments', (req, res) => {
    db.query('select dep.id, dep.name from Departments dep;', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    })
})


// update employee
server.put('/api/employees/:id/update', (req, res) => {
    const { id } = req.params
    const { name, email, department_id } = req.body
    const query = 'Update Employees set name = ?, email = ?, department_id = ? where id = ?;'

    db.query(query, [name, email, department_id , id], (err, results) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Employee with this email already exists.' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    } )
})  

server.delete('/api/employees/:id/delete', (req, res) => {
    const { id } = req.params
    db.query('Delete from Employees where id = ?',[id], (err,result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    } )
})


// create an employee
server.post('/api/employees/create', (req, res) => {
    const { name, email, department_id } = req.body;

    db.query('insert into Employees(name, email, department_id) values (?, ?, ?)', [name, email, department_id], (err, results) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Employee with this email already exists.' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    })
})


//list of employees
server.get('/api/employees' , async (req, res) => {
    const query = 'select emp.id, emp.name, emp.email, emp.department_id, dep.name as department_name From Employees emp join Departments dep on emp.department_id = dep.id ORDER BY emp.created_at DESC;'
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    })
})


//filter by departments
server.get('/api/departments/:id/employees', (req, res) => {
    const { id } = req.params

    const query ='select emp.id, emp.name, emp.email, emp.department_id, dep.name as department_name from Employees emp join Departments dep on emp.department_id = dep.id where dep.id = ? order by emp.created_at desc';  
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length === 0) {
            return res.status(404).json('No employees found for this department');
        }
        res.json(results);
    })
})






