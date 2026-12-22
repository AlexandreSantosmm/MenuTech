# Configuração do ambiente

O MenuTech depende de configurações para conectar a API ao banco de dados, autenticar administradores e enviar imagens ao Cloudinary.

## Arquivos `.env`

As variáveis devem ficar em arquivos `.env` locais ou nas configurações de ambiente do provedor de hospedagem. Não coloque valores secretos no GitHub.

Consulte o código do backend para confirmar os nomes exatos das variáveis utilizadas. Os nomes abaixo são referências comuns, não uma declaração dos nomes definitivos do projeto:

```env
# Exemplo ilustrativo — confirme os nomes no código
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=

JWT_SECRET=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

O frontend também pode precisar de uma variável com a URL pública da API. Em projetos Vite, variáveis expostas ao navegador normalmente utilizam o prefixo `VITE_`. Confirme o nome esperado no arquivo de serviços da API.

## Cuidados importantes

- Não envie arquivos `.env` para o GitHub.
- Não compartilhe senhas, tokens ou chaves em capturas de tela.
- Não coloque `JWT_SECRET` no frontend.
- Não use credenciais de produção em exemplos ou tutoriais públicos.
- Se uma credencial for exposta, substitua-a no serviço correspondente.

## Onde configurar em produção

- Backend: painel de variáveis de ambiente do serviço que hospeda a API.
- Frontend: configurações de Environment Variables do projeto na Vercel.
- Banco: credenciais fornecidas pelo TiDB Cloud.
- Imagens: credenciais da conta Cloudinary.

Depois de alterar variáveis de ambiente, pode ser necessário reiniciar ou realizar um novo deploy do serviço correspondente.
