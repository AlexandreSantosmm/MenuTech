# Instalação e execução local

Este guia descreve o fluxo geral para executar o MenuTech em um ambiente de desenvolvimento.

## Pré-requisitos

- Node.js e npm instalados.
- Git instalado.
- Acesso ao banco MySQL/TiDB utilizado pelo projeto.
- Acesso às credenciais do Cloudinary.
- MySQL Workbench (opcional, para consultar o banco).

## 1. Obter o código

Clone o repositório e entre na pasta do projeto:

```bash
git clone URL_DO_REPOSITORIO
cd MenuTech
```

Substitua `URL_DO_REPOSITORIO` pelo endereço real do repositório.

## 2. Instalar as dependências

O projeto possui frontend e backend separados. Entre em cada pasta e instale as dependências:

```bash
cd backend
npm install
```

Em outro terminal:

```bash
cd frontend
npm install
```

Se os diretórios ou nomes dos arquivos de configuração forem diferentes no repositório, siga a estrutura existente.

## 3. Configurar o ambiente

Configure as variáveis de ambiente do backend e do frontend conforme o arquivo [CONFIGURACAO.md](CONFIGURACAO.md).

Não copie credenciais de produção para arquivos versionados.

## 4. Executar o backend

Na pasta do backend, utilize o script definido em `package.json`. Em muitos projetos Express, o comando é:

```bash
npm run dev
```

ou:

```bash
npm start
```

Use o comando que realmente estiver definido no `package.json` do backend.

A API do MenuTech foi desenvolvida para utilizar a porta 3000 no ambiente local. A rota raiz (`/`) foi utilizada para verificar se a API está funcionando.

## 5. Executar o frontend

Na pasta do frontend:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir no navegador.

## 6. Verificar a aplicação

- Abra o endereço local informado pelo Vite.
- Confira se o cardápio carrega os produtos e as categorias.
- Teste o login administrativo.
- No painel, teste as operações de cadastro, edição e exclusão.
- Confira o envio de imagem e a atualização de disponibilidade.

## Observação

Os comandos acima são um roteiro. Confirme os scripts disponíveis nos arquivos `package.json` antes de executar, pois eles podem mudar entre versões.
