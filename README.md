# Areco Challenge

## Executar com Docker Compose

Pré-requisito: Docker Desktop em execução.

Na raiz do projeto, execute:

```bash
bash ./scripts/setup-evaluator.sh
```

O script:
- cria `.env` automaticamente a partir de `.env.example` (se não existir);
- sobe `frontend`, `dotnet-api` e `postgres`;
- aguarda o healthcheck da API;
- valida a rota `/products` para garantir dados iniciais no frontend.

Para forçar banco limpo com seed inicial novamente:

```bash
bash ./scripts/setup-evaluator.sh --reset-db
```

Serviços e portas:

- Frontend: http://localhost:3000
- API .NET: http://localhost:5000
- Healthcheck API: http://localhost:5000/health
- PostgreSQL: localhost:5432

Para parar os containers:

```bash
docker compose down
```

Para parar e remover o volume do banco (limpeza total de dados):

```bash
docker compose down -v
```

## Considerações

Tenho pouco conhecimento em C#, desenvolvi apenas projetos simples na faculdade, então decidi fazer primeiramente a API com Node/Express para ter mais controle e atender os requisitos do desafio e depois migrar para a API com C# e ASP .NET.

No Frontend, decidi utilizar Vite/React com Typescript e Tailwind. Fiz um design simples para ser mais ágil e não focar muito na UI. Implementei adicionalmente uma página de dashboard com algumas métricas e um histórico de atividades de estoque.

Como tenho mais dificuldade no Backend, me concentrei mais nele para ter um resultado melhor.

Utilizei IA principalmente para me ajudar a recriar a API que foi feita inicialmente com Node/Express, para ASP .NET.

Deixei o código da API com Node/Express com o nome de `node-api` para referência, mas a aplicação final está utilizando a API com ASP .NET com o nome de `dotnet-api`.

## O que foi implementado no desafio técnico

Estruturei a API seguindo uma arquitetura em camadas, organizando de uma forma próxima ao Clean Architecture, para atender os requisitos do desafio focando em organização, separação de responsabilidades e clareza de regras de negócio.

### Arquitetura em camadas

- `ProductsApi.Api`: expõe endpoints HTTP, valida entrada (FluentValidation), aplica middlewares e retorna respostas.
- `ProductsApi.Application`: concentra casos de uso e regras de negócio no `ProductsService`.
- `ProductsApi.Infrastructure`: encapsula acesso a dados (Entity Framework Core + PostgreSQL), repositórios e configuração de banco.
- `ProductsApi.Domain`: define entidades e exceções de domínio (`Product` e `AppException`).

Com isso, o controller permanece fino: recebe parâmetros, chama serviço e devolve o resultado HTTP sem regra de negócio embutida.

### CRUD completo de produtos

Foram implementados os endpoints exigidos:

- `GET /products`: listagem paginada.
- `GET /products/{id}`: busca por ID.
- `POST /products`: criação.
- `PUT /products/{id}` e `PATCH /products/{id}`: atualização total/parcial.
- `DELETE /products/{id}`: remoção.

### Banco PostgreSQL e persistência

- Banco PostgreSQL configurado via `ConnectionStrings:DefaultConnection`.
- `AppDbContext` mapeia a entidade `Product`, com índice único para `Sku` e precisão decimal em `Price`.
- Migrations aplicadas automaticamente na inicialização (`Database.MigrateAsync`).
- Seed inicial automático (`DbInitializer`) com produtos para permitir teste imediato da listagem no frontend.

### Regras de negócio no serviço (não no controller)

No `ProductsService`, foram implementadas regras centrais:

- Normalização de SKU (trim + uppercase) para consistência.
- Garantia de unicidade de SKU com retorno `409` em conflito.
- Validação de preço mínimo por categoria (`electronics`, `clothing`, `books`, `toys`, `other`), retornando `422` quando inválido.
- Atualização de `UpdatedAt` em alterações e tratamento de não encontrado com `404`.

### Paginação e consistência de listagem

- `GET /products` aceita `page` e `limit`.
- A resposta retorna metadados de paginação em `metadata`:
  - `total`
  - `page`
  - `limit`
  - `totalPages`
- A ordenação padrão foi definida por `created_at` descendente, garantindo previsibilidade dos resultados.

### Tratamento padronizado de erros

O middleware global `ExceptionHandlingMiddleware` padroniza payload e status:

- Erros de negócio (`AppException`) retornam `statusCode` apropriado com `message`, `details` e `requestId`.
- Violação de unicidade no PostgreSQL (`23505`) retorna `409`.
- Erros inesperados retornam `500` sem exposição de detalhes sensíveis.

### Logs e observabilidade

- Logging com Serilog configurado no bootstrap da aplicação.
- `UseSerilogRequestLogging` registra início/fim das requisições com método, rota, status e tempo.
- Correlação por `x-request-id`: se vier no header é reaproveitado; se não vier, é gerado e devolvido na resposta.
- Níveis de log aplicados (`Information`, `Warning`, `Error`) e filtro para reduzir ruído do endpoint de healthcheck.

### Boas práticas

- Validação de entrada com FluentValidation para criação e atualização.
- Injeção de dependência por contratos (`IProductsService`, `IProductsRepository`) para desacoplamento e testabilidade.
- Endpoint `/health` para verificação operacional da API.
