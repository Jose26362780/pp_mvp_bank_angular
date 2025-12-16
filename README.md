
# 🚀 Mini Sistema Bancário - Angular 20 (Standalone)

Documentação técnica do MVP de sistema bancário focado em performance com **Signals** e **Standalone Components**.

## 🧩 1. Arquitetura de Pastas (Implementada)

```text
src/
 ├── app/
 │    ├── core/                 # Singleton: Services e Lógica Global
 │    │     ├── guards/         # auth.guard.ts
 │    │     ├── models/         # user.model.ts, transaction.model.ts
 │    │     └── services/       # auth.service.ts, account.service.ts
 │    │
 │    ├── features/             # Módulos de Funcionalidades (Páginas)
 │    │     ├── auth/           # Login
 │    │     ├── dashboard/      # Resumo da conta
 │    │     ├── operations/     # Depósito, Saque e Transferência
 │    │     └── statement/      # Extrato detalhado
 │    │
 │    ├── shared/               # Recursos Compartilhados
 │    │     ├── components/     # UI Kit (Navbar, Alerts)
 │    │     └── pipes/          # currency-br.pipe.ts
 │    │
 │    ├── app.config.ts         # Configurações globais (Providers)
 │    ├── app.routes.ts         # Definição de rotas lazy-loading
 │    └── app.component.ts      # Template base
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
