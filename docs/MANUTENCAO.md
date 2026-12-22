# Manutenção e solução de problemas

Este documento reúne verificações comuns para quem mantém o MenuTech.

## Antes de alterar o projeto

1. Atualize o repositório local.
2. Confira se está na branch correta.
3. Faça as alterações localmente.
4. Teste frontend, backend e operações principais.
5. Registre as mudanças em um commit.

É recomendável criar um commit de referência antes de uma reformulação maior.

## Publicar alterações

O repositório está conectado à Vercel. Quando uma alteração é enviada para a branch configurada como produção, a Vercel pode iniciar automaticamente um novo deploy.

Confira no painel da Vercel se o deploy terminou com sucesso. Se o backend estiver hospedado em outro serviço, verifique também o processo de publicação desse serviço.

## Problemas comuns

### O cardápio não carrega produtos

- Confira se a API está online.
- Verifique a URL da API configurada no frontend.
- Confira os logs do backend.
- Verifique a conexão com o banco.

### O login administrativo não funciona

- Confirme se o e-mail está cadastrado.
- Verifique se a API está respondendo.
- Confira os logs do backend.
- Confirme se o frontend está apontando para a API correta.
- Não tente corrigir o problema gravando uma senha em texto puro no banco.

### O envio de imagem falha

- Confira as variáveis de ambiente do Cloudinary.
- Verifique os logs do backend.
- Confirme se o arquivo atende às limitações configuradas na aplicação.
- Verifique se o serviço Cloudinary está disponível.

### A alteração não aparece no site

- Confira se o deploy terminou.
- Atualize a página e teste em uma janela privada.
- Verifique se o navegador está exibindo conteúdo em cache.
- Confirme se a alteração foi enviada para a branch correta.

## Segurança

Nunca envie para o GitHub:
- Arquivos `.env` com credenciais reais.
- Senhas ou tokens.
- Dumps do banco com dados reais.
- Chaves privadas ou credenciais do Cloudinary.

Se um segredo for publicado acidentalmente, revogue ou troque a credencial no serviço de origem.
