# Publicação e deploy

## Frontend na Vercel

O frontend do MenuTech está publicado na Vercel e conectado ao repositório GitHub.

Fluxo geral de atualização:

1. Faça as alterações no ambiente local.
2. Teste a aplicação.
3. Crie um commit.
4. Envie o commit para a branch conectada à produção.
5. Acompanhe o deploy no painel da Vercel.
6. Após a conclusão, abra o site e valide as mudanças.

Em uma configuração com deploy automático, não é necessário iniciar manualmente um novo deploy a cada `push`. O comportamento depende das configurações do projeto na Vercel.

## Backend

O backend utiliza Node.js e Express e precisa estar publicado em um serviço que execute a API. Confirme no painel do provedor qual serviço, branch e comando de inicialização estão configurados.

Após publicar mudanças no backend:
- confira os logs de build e execução;
- verifique as variáveis de ambiente;
- teste a rota raiz e os principais endpoints;
- valide login, produtos, categorias e upload de imagens.

## Banco de dados

O banco está hospedado no TiDB Cloud. A publicação do frontend não atualiza automaticamente a estrutura ou os dados do banco.

Alterações de schema devem ser planejadas e executadas separadamente, com backup e validação.

## Checklist pós-deploy

- [ ] A página pública abre.
- [ ] Os produtos e categorias carregam.
- [ ] As imagens aparecem.
- [ ] O login administrativo funciona.
- [ ] O painel permite editar os dados.
- [ ] A disponibilidade dos produtos é atualizada.
- [ ] As informações do restaurante aparecem corretamente.
