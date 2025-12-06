function buscarPessoa() {
  const idDocumento = document.getElementById('idDocumento').value.trim();
  if (!idDocumento) return alert('Digite o ID do Documento');

  fetch(`http://localhost:3000/pessoa/documento/${idDocumento}`)
    .then(res => {
      if (!res.ok) throw new Error('Pessoa não encontrada');
      return res.json();
    })
    .then(data => {
      document.getElementById('nome').value = data.NOMEPESSOA || '';
      document.getElementById('telefone').value = data.TELEFONE || '';
      document.getElementById('tipoPessoa').value = data.TIPOPESSOA || '';
      document.getElementById('email').value = data.EMAIL || '';
    })
    .catch(err => alert(err.message));
}

function salvarPessoa() {
  const idDocumento = document.getElementById('idDocumento').value.trim();
  if (!idDocumento) return alert('Digite o ID do Documento');

  const body = {
    NOMEPESSOA: document.getElementById('nome').value,
    TELEFONE: document.getElementById('telefone').value,
    TIPOPESSOA: document.getElementById('tipoPessoa').value,
    EMAIL: document.getElementById('email').value
  };

  fetch(`http://localhost:3000/pessoa/documento/${idDocumento}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
    .then(res => {
      if (!res.ok) throw new Error('Erro ao salvar');
      return res.text();
    })
    .then(msg => alert(msg))
    .catch(err => alert(err.message));
}

function excluirPessoa() {
  const idDocumento = document.getElementById('idDocumento').value.trim();
  if (!idDocumento) return alert('Digite o ID do Documento');

  if (!confirm('Tem certeza que deseja excluir esta pessoa?')) return;

  fetch(`http://localhost:3000/pessoa/documento/${idDocumento}`, {
    method: 'DELETE'
  })
    .then(res => {
      if (!res.ok) throw new Error('Erro ao excluir');
      return res.text();
    })
    .then(msg => alert(msg))
    .catch(err => alert(err.message));
}
