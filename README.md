# 🚀 Mini Sistema Bancário - Angular 21 (Standalone)

Documentação técnica do MVP de sistema bancário focado em performance com **Signals** e **Standalone Components**.

## 🧩 1. Arquitetura de Pastas (Implementada)

```text
src/
└── app/
    |
    ├── core/                                      # Infraestrutura compartilhada da aplicação.
    |   |
    │   ├── mock/                                  # Dados simulados para desenvolvimento.
    │   │   |
    │   │   ├── account.json                         # Dados simulados da conta bancária.
    │   │   ├── statement.json                       # Dados simulados do extrato bancário.
    │   │   ├── transaction.json                     # Dados simulados das movimentações.
    │   │   └── user.json                            # Dados simulados do usuário.
    │   |
    │   └── api/                              # Simula as requisições para a API.
    │       |
    │       ├── account.service.ts                 # Requisição HTTP da conta bancária.
    │       ├── statement.service.ts               # Requisição HTTP do extrato bancário.
    │       ├── transaction.service.ts             # Requisição HTTP das movimentações.
    │       └── user.service.ts                   # Requisição HTTP do usuário.
    |
    ├── features/                                  # Funcionalidades organizadas por domínio.
    |   |
    │   └── system-bank/                           # Feature responsável pelo sistema bancário.
    │       │
    │       ├── pages/                             # Páginas da aplicação.
    │       │   |
    │       │   ├── dashboard/                     # Lógica da página Dashboard.
    │       │   ├── deposit/                       # Página de depósito.
    │       │   ├── withdraw/                      # Página de saque.
    │       │   ├── transfer/                      # Página de transferência.
    │       │   └── statement/                     # Página do extrato.
    │       │
    │       ├── containers/                        # Componentes inteligentes (Smart Components).
    │       │   |
    │       │   ├── dashboard-container/
    │       │   ├── operation-container/
    │       │   └── statement-container/
    │       │
    │       ├── components/                        # Componentes de apresentação.
    │       |    │
    │       |    ├── account-card/
    │       |    ├── balance-card/
    │       |    ├── operation-form/
    │       |    ├── quick-actions/
    │       |    ├── statement-table/
    │       |    └── transaction-item/
    |       |
    |       └── system-bank.routes.ts             # Rotas da feature
    |
    ├── shared/                                    # Recursos reutilizáveis em toda a aplicação.
    |   |
    │   ├── components/
    │   │   |
    │   │   ├── button/
    │   │   ├── input/
    │   │   ├── modal/
    │   │   ├── loading/
    |   |   ├── footer
    │   │   └── navbar/
    │   │
    │   └── pipes/
    │       │
    │       └── currency-br.pipe.ts                # Pipe responsável pela formatação de valores monetários.
    |
    ├── app.component.ts
    ├── app.component.html
    ├── app.component.scss
    ├── app.config.ts
    ├── app.routes.ts                               # Carrega as rotas da aplicação referenciando as rotas Feature
    └── main.ts
```

# PpMvpBankAngular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
