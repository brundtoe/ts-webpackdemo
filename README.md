# Demo webpack, TypeScript og Boostrap

Et eksemple på en frontend der er udviklet med

- webpack
- TypeScript
- Bootstrap
- BaseX har afløst XSLTProcessor

Der blev oprindeligt anvendt Sass styelsheets, men disse er udfacet som følge af inkompabilitet mellem packe sass og bootstrap, som blokerende for opdateringer. *Se [Changelog for detaljer](CHANGELOG.md)


## Se beskrivelsen i PyCharm vejl

- projekter webpack-demo

## Ombygning af applikationen

Introduktionen af BaseX medførte behov for at udbygge nginx konfigurationen til at overføre BASEX password og token fra nginx contianerne til basex containeren uden at eksponere password i browseren.

Det medførte at applikationen kun kan runnes i docker.


## Run appen

Der er to docker konfigurationer:
| mode  | file |
| ------ | ----------------------|
| Build | docker-compose.yml |
| Dev   | docker-compose-dev.yml |


## Test end2end med Cypress

Testen runnes med::

    npm run cypress:docker

Konfiguraitonen i cypress.config.ts angiver

- baseUrl http://localhost
