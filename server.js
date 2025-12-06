const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Conexão com o banco de dados
const db = mysql.createConnection({
  host: '160.20.22.99',
  port: 3360,
  user: 'aluno13',
  password: '4c8IAj9bOJQ=',
  database: 'fasiclin'
});

db.connect(err => {
  if (err) {
    console.error('Erro ao conectar no banco:', err.message);
  } else {
    console.log('Conectado ao banco de dados fasiclin com sucesso!');
  }
});

// Buscar pessoa por ID_DOCUMENTO
app.get('/pessoa/documento/:id_documento', (req, res) => {
  const id = req.params.id_documento.trim();
  db.query(
    'SELECT NOMEPESSOA, TELEFONE, TIPOPESSOA, EMAIL FROM PESSOA WHERE ID_DOCUMENTO = ?',
    [id],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Erro ao buscar pessoa');
      }
      if (results.length === 0) return res.status(404).send('Pessoa não encontrada');
      res.json(results[0]);
    }
  );
});

// Atualizar pessoa por ID_DOCUMENTO
app.put('/pessoa/documento/:id_documento', (req, res) => {
  const id = req.params.id_documento.trim();
  const { NOMEPESSOA, TELEFONE, TIPOPESSOA, EMAIL } = req.body;

  db.query(
    'UPDATE PESSOA SET NOMEPESSOA = ?, TELEFONE = ?, TIPOPESSOA = ?, EMAIL = ? WHERE ID_DOCUMENTO = ?',
    [NOMEPESSOA, TELEFONE, TIPOPESSOA, EMAIL, id],
    err => {
      if (err) {
        console.error(err);
        return res.status(500).send('Erro ao atualizar pessoa');
      }
      res.send('Pessoa atualizada com sucesso!');
    }
  );
});

// Excluir pessoa por ID_DOCUMENTO
app.delete('/pessoa/documento/:id_documento', (req, res) => {
  const id = req.params.id_documento.trim();
  db.query(
    'DELETE FROM PESSOA WHERE ID_DOCUMENTO = ?',
    [id],
    err => {
      if (err) {
        console.error(err);
        return res.status(500).send('Erro ao excluir pessoa');
      }
      res.send('Pessoa excluída com sucesso!');
    }
  );
});

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
