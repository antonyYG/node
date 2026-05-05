const express = require('express');
const connectDB = require('./config/bd.js');
const message = require('./helper/message.js');

const app = express();
app.use(express.json());

let connection;

(async () => {
  connection = await connectDB();

  app.get('/users', async (req,res)=>{
    const [rows] = await connection.query("SELECT * FROM users");
    message.succes(res,200,rows,'Usuarios obtenidos correctamente');
  });

  app.get('/users/:id', async (req,res)=>{
    const {id} = req.params;
    const [rows] = await connection.query("SELECT * FROM users WHERE id = ?",[id]);
    message.succes(res,200,rows,'Usuario obtenido correctamente');
  });

  app.post('/users', async (req,res)=>{
    const {name,email} = req.body;
    const [result] = await connection.query(
      "INSERT INTO users (name,email) VALUES (?,?)",
      [name,email]
    );
    message.succes(res,201,{id:result.insertId,name,email},'Usuario creado correctamente');
  });

  app.put('/users/:id', async (req,res)=>{
    const {name,email} = req.body;
    const {id} = req.params;

    const fields = [];
    const values = [];

    if (name !== undefined) {
        fields.push("name = ?");
        values.push(name);
    }

    if (email !== undefined) {
        fields.push("email = ?");
        values.push(email);
    }

    if (fields.length === 0) {
        return message.error(res,400,'No hay campos para actualizar');
    }

    values.push(id);

    await connection.query(
        `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
        values
    );

    message.succes(res,200,{id,...req.body},'Usuario actualizado correctamente');
});

  app.delete('/users/:id', async (req,res)=>{
    const {id} = req.params;
    await connection.query("DELETE FROM users WHERE id = ?",[id]);
    message.succes(res,200,{id},'Usuario eliminado correctamente');
  });

  app.listen(3000,()=>{
    console.log('Escuchando en el puerto 3000');
  });

})();