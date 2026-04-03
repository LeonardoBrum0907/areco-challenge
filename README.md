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
