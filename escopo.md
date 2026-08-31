Você é um desenvolvedor especialista em Angular moderno, TypeScript, Tailwind CSS e Angular Material.

Estou desenvolvendo um Mini Sistema Bancário em Angular utilizando arquitetura Standalone Components.

Stack do projeto:

- Angular 21 Standalone Components
- TypeScript
- Angular Material
- Tailwind CSS
- Angular Signals
- Reactive Forms
- Vitest
- Arquitetura baseada em Feature
- Separação entre Smart/Container Components e Presentation Components

Arquitetura da feature:

src/app/features/system-bank/

├── containers/
│ ├── dashboard-container/
│ ├── operation-container/
│ └── statement-container/
│

Os componentes dentro de /components são componentes de apresentação.

REGRAS ARQUITETURAIS:

1. Os componentes devem ser Standalone.
2. Não utilizar NgModules.
3. Não realizar chamadas HTTP dentro dos componentes de apresentação.
4. Não acessar diretamente os services da API.
5. Não implementar regras de negócio dentro dos componentes de apresentação.
6. Os dados devem entrar através de inputs.
7. Eventos e ações do usuário devem sair através de outputs.
8. Utilizar a API moderna do Angular:
   - input()
   - output()
   - signal()
   - computed()
     quando fizer sentido.
9. Evitar lógica desnecessária no template.
10. Utilizar TypeScript strict mode.
11. Utilizar Angular Material para componentes de UI e acessibilidade.
12. Utilizar Tailwind CSS para layout, espaçamento, responsividade e composição visual.
13. Não utilizar CSS/SCSS customizado quando Tailwind ou Angular Material resolverem o problema.

- Não criar arquivo de teste

14. Não criar componentes genéricos desnecessários.
15. Não instalar novas bibliotecas sem necessidade.
16. Manter os componentes pequenos, reutilizáveis e fáceis de testar.
17. Seguir princípios de acessibilidade:
    - labels apropriados
    - aria-label quando necessário
    - navegação por teclado
    - estados disabled/loading
    - contraste adequado
18. Utilizar Angular Material seguindo a API atual da versão instalada no projeto.
19. Não utilizar componentes obsoletos ou APIs deprecated.
20. Não alterar a arquitetura existente do projeto sem justificar.

OBJETIVO:

Criar os seguintes componentes de inteligentes, esses componentes chamam um metodo do service de regra de negocio correspondente :

│ ├── containers/ # Componentes inteligentes (Smart Components).
│ │ |
│ │ ├── dashboard-container/
│ │ ├── operation-container/
│ │ └── statement-container/

Cada componente deve possuir:

- .ts
- .html
- testes unitários quando apropriado
- tipos/interfaces necessários
- integração com Angular Material
- estilização com Tailwind CSS

Antes de implementar, analise os arquivos existentes do projeto e reutilize os models/interfaces já existentes.

Não invente propriedades ou modelos se eles já existirem no projeto.

Se algum modelo necessário não existir, proponha uma interface mínima antes de implementá-la.

IMPORTANTE:

Não implemente todos os componentes de uma vez.

Comece pelo `dashboar-container`.

Depois de concluir, explique:

1. arquivos criados/modificados;
2. decisões arquiteturais;
3. Angular Material utilizado;
4. classes Tailwind utilizadas;
5. inputs e outputs disponíveis;
6. como utilizar o componente em outro componente.

Aguarde minha aprovação antes de implementar o próximo componente.
