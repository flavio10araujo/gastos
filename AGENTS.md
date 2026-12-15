# Orientações para agentes

- Leia o README.md para iniciar o ambiente. Execute os comandos abaixo na raiz.
- Mantenha a interface em português e o TypeScript em modo estrito em `frontend/src/`.
- Use caminhos relativos `/api/` no React. O proxy local fica em `frontend/vite.config.ts`.
- Mantenha a lógica do servidor em `backend/`. Exponha apenas valores públicos e explícitos. Nunca retorne variáveis de ambiente arbitrárias.
- Ao mudar o contrato HTTP, atualize o consumidor React, os testes Python e o exemplo no README.
- Execute `python -m unittest discover -s backend` e `npm --prefix frontend run build`. Após mudanças na integração, verifique o botão com a API disponível e indisponível.
- Versione o package-lock.json junto com alterações de dependências. Deixe artefatos gerados fora do Git.
