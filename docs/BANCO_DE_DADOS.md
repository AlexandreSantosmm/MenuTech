# Banco de dados

O MenuTech utiliza um banco compatível com MySQL hospedado no TiDB Cloud. O banco pode ser acessado pelo MySQL Workbench usando os dados de conexão fornecidos pelo provedor.

## Acessar pelo MySQL Workbench

1. Abra o MySQL Workbench.
2. Selecione a conexão configurada para o TiDB Cloud (no ambiente de desenvolvimento, ela foi identificada como `MenuTech - TiDB Cloud`).
3. Informe a senha quando solicitado.
4. No painel **SCHEMAS**, localize o schema utilizado pela aplicação.
5. Expanda o schema para consultar as tabelas.

O nome do schema e os nomes/colunas das tabelas devem ser confirmados na instância atual. Não presuma que um banco local e o banco de produção possuem os mesmos dados.

## Administradores

A tabela de administradores foi identificada no projeto como `admin_users`.

Para conferir sua estrutura, execute no Workbench:

```sql
DESCRIBE admin_users;
```

Para consultar os registros sem expor dados sensíveis:

```sql
SELECT id FROM admin_users;
```

Evite exibir ou copiar hashes de senha em documentação, mensagens ou capturas de tela.

## Alteração de e-mail ou senha

A alteração deve respeitar a lógica de autenticação do backend.

- E-mail: confirme a coluna usada pelo login e atualize o registro correto.
- Senha: gere o hash com o mesmo algoritmo e parâmetros usados pela aplicação (o projeto utiliza autenticação com senha protegida por hash, conforme a implementação do backend).
- Nunca grave uma senha em texto puro.
- Faça backup antes de qualquer alteração manual.

A forma preferencial de administrar credenciais é por uma funcionalidade segura no próprio painel, quando implementada. Até lá, alterações diretas devem ser feitas somente por alguém responsável pela manutenção e que conheça a implementação do backend.

## Backup

Antes de alterações estruturais ou exclusões:
1. Faça um backup pelo procedimento recomendado pelo TiDB Cloud ou por uma ferramenta compatível.
2. Confirme que o arquivo de backup foi criado.
3. Guarde-o em local seguro, separado do repositório.
4. Nunca publique o backup no GitHub se ele contiver dados reais.

## Atenção

Este documento não substitui o esquema SQL real. Atualize-o quando houver mudanças nas tabelas, colunas, relacionamentos ou índices.
