# Changelog

## 8. december 2026

- Refaktorering kald af window fetch erstattet med GetXmlFile
- Claude genererede docker-compose-dev.yml med nginx template, som kører, med webpack dev server
- Omdøbt Class Pattern til XmlTransformer

## 7. december 2026

- Npm Update og ændring af webpack dev server til at kører på port 3000, som forberedelse til docker container med 
  BaseX
- Omfattendede refaktorering i forbindelse med omlægning til anvendelse af BaseX
- XSLTProcessor udfaset som følge af fjernelsen fra Chrome og Firefox. 

## 8. november 2026

Npm Update affødte omfattende ændringer af Components der extender LitElement
- static class field ændredes, idet de gamle definitoner ikke var reactive
- ændringen forårsaget af opdateringen af TypeScript fra 5.9 til 6.0
- Ændringen var ikke forårsaget af LitElement som var fastholdt på version 3.3
- Opdateringen af TypeScript krævede også en typescript fil for Cypress.

## 6. oktober 2026

Fjernet overflødige anvendelse af DOMContentLoad i script tags type="module"

## 22. marts 2026

Ændringer
- Cypress opdateret til 15.12.0 og scripts renamed fra cy.mjs til spec.mjs

## 8. marts 2026

Ændringer
- bookstore json data ændret pris for book 21 til 35.95

## 10. januar 2026

Cypress opdateret til 15.8.2 og testes ok

## 9. januar 2026

npm update og test med cypress running victoria devserver

## 22. december 2025

Ændringer
- cities.json opdatering hvor feltet long er omdøbt til lon

## 14. december 2025
Ændringer
- Filen geoloc.cities.json renamed til cities.json

## 6. juli 2025

Opgraderet Cypress fra 14.3.3 til 14.5.1

## 24. februar 2025

Da det kun var src/scss/custom.scss, der anvendte sass variable blev disse ændret til standard css variable og alle stylesheets omdøbt fra ``*.scss`` til ``*.css``

I ``webpack.config.js`` blev sass-loader fjernet
```javascript
//fra
use: ['style-loader', 'css-loader','sass-loader']
// til
use: ['style-loader', 'css-loader']
```
Pakkerne sass og sass-loader blev afinstalleret.

Applikationen testet med Cypress

## December 2024

Branch master fungerer med
sass låst til 1.64.2 og sass-loader til 14.2.1

Branch develop-sass anvendes til eksperimenter med opgradering til seneste udgaver af sass og sass-loader

Udfordringene er bootstrap inkompabilitet med den igangværende omlægninger af Sass API

> https://github.com/twbs/bootstrap/issues/40849
> https://github.com/twbs/bootstrap/issues/40962

I de to issues beskrives workarpund i webpack.config.js.

Har fastholdt løsning med låste versioner af sass og sass-loader.

## August 2024

Udfordringer med css-loader, sass og sassl-loader løst

Variable skal i css filer anvendes med

     background-color: #{$jb-light};

Det var denne der var årsagen

> https://sass-lang.com/documentation/breaking-changes/css-vars/

Det var ikke som første antaget denne
> https://sass-lang.com/documentation/breaking-changes/mixed-decls/

## Opdatering november 2023

- Opgraderet til typescript 5.3.2 og cypress 13.6.0
- i tsconfig.json sat  "sourceMap": false,

Med denne anbefalede omgåelse fungerer det med typscript 5.x

Det Kendte issue eksisterer fortsat
> https://github.com/cypress-io/cypress/issues/26203

Cypress kan nu rapportere forkert linje for fejl

Hvis debug giver bøvl uden sourcemap så reaktiver sourcemap midlertidigt

## Opdatering juni 2023

Npm update udført bortset fra typescript til 5.1.3

Appen kan kompilere og kører med typescript 4.9.5

**Important**
Cypress 12.9.0 kan ikke compilere med typescript 5.0.4

Kendt issue
> https://github.com/cypress-io/cypress/issues/26203


## Opdatering december 2022

- webstorm inspections udført, resterende kan ikke fjernes
- node packages opdateret
- cypress test udført med docker run, http server run og webpack-dev-server

##  Opdatering 15. marts 2021

Webpack 5 opgradering udført
