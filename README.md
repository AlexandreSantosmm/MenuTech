# MenuTech

MenuTech é um sistema de cardápio digital para um restaurante, com uma área pública para consulta dos produtos e um painel administrativo para gerenciar o conteúdo.

## Funcionalidades

### Cardápio público
- Exibição de produtos, descrições, preços e imagens.
- Organização dos produtos por categorias.
- Indicação de disponibilidade dos produtos.
- Exibição das informações do restaurante.

### Painel administrativo
- Login de administrador.
- Cadastro, edição e exclusão de produtos.
- Envio e atualização de imagens dos produtos.
- Gerenciamento de categorias.
- Controle de disponibilidade dos produtos.
- Consulta e atualização das informações do restaurante.

> O projeto não possui fluxo de pedidos, carrinho, checkout ou pagamento.

## Tecnologias

- Frontend: React e Vite (JavaScript e CSS).
- Backend: Node.js e Express, com API REST.
- Banco de dados: MySQL, hospedado no TiDB Cloud.
- Autenticação: JWT.
- Imagens: Cloudinary.
- Hospedagem do frontend: Vercel.

## Estrutura geral

A organização exata das pastas pode variar conforme a versão do repositório. A estrutura lógica é:

```text
MenuTech/
├── backend/
├── frontend/
├── docs/
└── README.md
```

## Documentação

- [Instalação e execução local](docs/INSTALACAO.md)
- [Configuração e variáveis de ambiente](docs/CONFIGURACAO.md)
- [Banco de dados](docs/BANCO_DE_DADOS.md)
- [Manual do painel administrativo](docs/PAINEL_ADMINISTRATIVO.md)
- [Manutenção e solução de problemas](docs/MANUTENCAO.md)
- [Publicação e deploy](docs/DEPLOY.md)

## Segurança

Nunca publique senhas, tokens JWT, credenciais do banco ou chaves do Cloudinary. Mantenha os arquivos `.env` fora do Git e disponibilize apenas arquivos de exemplo sem valores secretos.

## Estado da documentação

Este material foi preparado com base na arquitetura e nas funcionalidades conhecidas do MenuTech. Antes de usar como manual definitivo para outra instalação, confira os nomes reais dos scripts, das variáveis de ambiente, das tabelas e das rotas no código-fonte.
