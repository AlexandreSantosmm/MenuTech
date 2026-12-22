# MenuTech
https://sistema-card-pio.vercel.app/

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

## Prints das telas 
Tela do menu

<img width="1418" height="1080" alt="{CCB3A743-9E84-454E-9BDB-D7DBC3DF75CA}" src="https://github.com/user-attachments/assets/46558241-f28d-48ff-b656-ead36335b978" />

Tela de login

<img width="1341" height="1011" alt="{A1408EC1-89D0-4248-81EC-9F374D886EC9}" src="https://github.com/user-attachments/assets/d57bfeb6-127e-4a5e-80d1-a9623a6a89ee" />

Tela de Admin (cadastro de novo produto)

<img width="1041" height="886" alt="{4141319B-ED27-463B-B9A2-7EA60B158A1F}" src="https://github.com/user-attachments/assets/0ac7a03c-e9df-4b61-a4f5-9196e7753225" />

Tela de produtos

<img width="902" height="1043" alt="{1C816D09-A1A5-4C91-9AAF-0757CA49F2EF}" src="https://github.com/user-attachments/assets/3c7f2119-ba36-4e72-ab4a-a76b22c0a970" />

Tela de Admin (Formulário de edição dados do restaurante)

<img width="902" height="805" alt="{22C7C9FF-E38B-483B-B37B-242774444B82}" src="https://github.com/user-attachments/assets/6404fc7f-ec04-4a44-a89b-1d5576ee8a0c" />

Tela de Admin (Formulário de edição de categorias)

<img width="979" height="698" alt="{44B89295-AB6E-4D5E-AAA4-9F04DC27EC75}" src="https://github.com/user-attachments/assets/cf1f9a7d-d62e-4b56-9c61-ff81e114a01d" />

