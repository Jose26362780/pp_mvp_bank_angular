# 🚀 Mini Sistema Bancário - Angular 20 (Standalone)

Documentação técnica do MVP de sistema bancário focado em performance com **Signals** e **Standalone Components**.

## 🧩 1. Arquitetura de Pastas (Implementada)

```text
src/
└── app/
    │
    ├── core/                                      # Infraestrutura compartilhada da aplicação.
    │                                               # Contém modelos, serviços e a simulação da API.
    │
    │   ├── mock/                                  # Simula um backend durante o desenvolvimento.
    │   │                                           # Permite desenvolver sem depender de uma API real.
    │   │
    │   │   ├── account.mock.ts                    # Dados simulados da conta bancária.
    │   │   ├── statement.mock.ts                  # Dados simulados do extrato bancário.
    │   │   ├── transaction.mock.ts                # Dados simulados das movimentações.
    │   │   └── user.mock.ts                       # Dados simulados do usuário.
    │   │
    │   ├── models/                                # Modelos compartilhados entre toda a aplicação.
    │   │
    │   │   ├── account.model.ts                  # Estrutura dos dados da conta.
    │   │   ├── statement.model.ts                # Estrutura dos dados do extrato.
    │   │   ├── transaction.model.ts              # Estrutura das transações.
    │   │   └── user.model.ts                     # Estrutura dos dados do usuário.
    │   │
    │   └── services/                              # Serviços responsáveis pela infraestrutura
    │                                               # e regras de negócio da aplicação.
    │
    │       ├── api.service.ts                     # Responsável por acessar os dados da aplicação.
    │       │                                       # Atualmente consome os arquivos Mock.
    │       │                                       # Futuramente poderá consumir uma API REST.
    │       │
    │       ├── banking.service.ts                 # Centraliza todas as regras de negócio.
    │       │                                       # Realiza depósitos, saques,
    │       │                                       # transferências e consulta saldo/extrato.
    │       │
    │       └── storage.service.ts                 # Abstrai o LocalStorage e SessionStorage
    │                                               # para persistência local da aplicação.
    │
    │
    ├── features/                                  # Funcionalidades organizadas por domínio.
    │   |
    │   └── system-bank/                               # Feature responsável pelo sistema bancário.
    │
    │       ├── pages/                             # Páginas da aplicação.
    │       │                                       # Representam as rotas acessadas pelo usuário
    │       │                                       # e organizam os Containers da interface.
    │       │
    │       │   ├── dashboard/
    │       │   │   ├── dashboard.page.ts          # Lógica da página Dashboard.
    │       │   │   ├── dashboard.page.html        # Template da Dashboard.
    │       │   │   ├── dashboard.page.scss        # Estilos da Dashboard.
    │       │   │   └── dashboard.page.spec.ts     # Testes unitários.
    │       │   │
    │       │   ├── deposit/
    │       │   │   ├── deposit.page.ts            # Página de depósito.
    │       │   │   ├── deposit.page.html
    │       │   │   ├── deposit.page.scss
    │       │   │   └── deposit.page.spec.ts
    │       │   │
    │       │   ├── withdraw/
    │       │   │   ├── withdraw.page.ts           # Página de saque.
    │       │   │   ├── withdraw.page.html
    │       │   │   ├── withdraw.page.scss
    │       │   │   └── withdraw.page.spec.ts
    │       │   │
    │       │   ├── transfer/
    │       │   │   ├── transfer.page.ts           # Página de transferência.
    │       │   │   ├── transfer.page.html
    │       │   │   ├── transfer.page.scss
    │       │   │   └── transfer.page.spec.ts
    │       │   │
    │       │   └── statement/
    │       │       ├── statement.page.ts          # Página do extrato.
    │       │       ├── statement.page.html
    │       │       ├── statement.page.scss
    │       │       └── statement.page.spec.ts
    │       │
    │       ├── containers/                        # Componentes inteligentes (Smart Components).
    │       │                                       # Fazem a comunicação entre a interface
    │       │                                       # e os Services.
    │       │
    │       │   ├── dashboard-container/
    │       │   │   ├── dashboard-container.component.ts
    │       │   │   ├── dashboard-container.component.html
    │       │   │   ├── dashboard-container.component.scss
    │       │   │   └── dashboard-container.component.spec.ts
    │       │   │
    │       │   ├── operation-container/
    │       │   │   ├── operation-container.component.ts
    │       │   │   ├── operation-container.component.html
    │       │   │   ├── operation-container.component.scss
    │       │   │   └── operation-container.component.spec.ts
    │       │   │
    │       │   └── statement-container/
    │       │       ├── statement-container.component.ts
    │       │       ├── statement-container.component.html
    │       │       ├── statement-container.component.scss
    │       │       └── statement-container.component.spec.ts
    │       │
    │       └── components/                        # Componentes de apresentação.
    │                                               # Apenas exibem dados e emitem eventos.
    │
    │           ├── account-card/
    │           │   ├── account-card.component.ts
    │           │   ├── account-card.component.html
    │           │   ├── account-card.component.scss
    │           │   └── account-card.component.spec.ts
    │           │
    │           ├── balance-card/
    │           │   ├── balance-card.component.ts
    │           │   ├── balance-card.component.html
    │           │   ├── balance-card.component.scss
    │           │   └── balance-card.component.spec.ts
    │           │
    │           ├── operation-form/
    │           │   ├── operation-form.component.ts
    │           │   ├── operation-form.component.html
    │           │   ├── operation-form.component.scss
    │           │   └── operation-form.component.spec.ts
    │           │
    │           ├── quick-actions/
    │           │   ├── quick-actions.component.ts
    │           │   ├── quick-actions.component.html
    │           │   ├── quick-actions.component.scss
    │           │   └── quick-actions.component.spec.ts
    │           │
    │           ├── statement-table/
    │           │   ├── statement-table.component.ts
    │           │   ├── statement-table.component.html
    │           │   ├── statement-table.component.scss
    │           │   └── statement-table.component.spec.ts
    │           │
    │           └── transaction-item/
    │               ├── transaction-item.component.ts
    │               ├── transaction-item.component.html
    │               ├── transaction-item.component.scss
    │               └── transaction-item.component.spec.ts
    │
    │
    ├── shared/                                    # Recursos reutilizáveis em toda a aplicação.
    │
    │   ├── components/
    │   │
    │   │   ├── button/
    │   │   │   ├── button.component.ts
    │   │   │   ├── button.component.html
    │   │   │   ├── button.component.scss
    │   │   │   └── button.component.spec.ts
    │   │   │
    │   │   ├── input/
    │   │   │   ├── input.component.ts
    │   │   │   ├── input.component.html
    │   │   │   ├── input.component.scss
    │   │   │   └── input.component.spec.ts
    │   │   │
    │   │   ├── modal/
    │   │   │   ├── modal.component.ts
    │   │   │   ├── modal.component.html
    │   │   │   ├── modal.component.scss
    │   │   │   └── modal.component.spec.ts
    │   │   │
    │   │   ├── loading/
    │   │   │   ├── loading.component.ts
    │   │   │   ├── loading.component.html
    │   │   │   ├── loading.component.scss
    │   │   │   └── loading.component.spec.ts
    │   │   │
    │   │   └── navbar/
    │   │       ├── navbar.component.ts
    │   │       ├── navbar.component.html
    │   │       ├── navbar.component.scss
    │   │       └── navbar.component.spec.ts
    │   │
    │   └── pipes/
    │       └── currency-br.pipe.ts                # Pipe responsável pela formatação
    │                                               # de valores monetários.
    │
    ├── app.component.ts                           # Componente raiz da aplicação.
    ├── app.component.html                         # Template principal.
    ├── app.component.scss                         # Estilos globais do componente raiz.
    ├── app.component.spec.ts                      # Testes do componente raiz.
    │
    ├── app.config.ts                              # Configuração global da aplicação.
    │                                               # Registro de Providers e serviços.
    │
    ├── app.routes.ts                              # Configuração das rotas da aplicação.
    │
    └── main.ts                                    # Ponto de inicialização da aplicação Angular.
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
