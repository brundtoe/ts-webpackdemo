import 'bootstrap'
import '../scss/index.css'
import './page.css'

import {LitElement, html, css, TemplateResult} from 'lit'
import Pattern from './moduler/pattern'
import {customElement} from "lit/decorators.js";

@customElement('authors-xmldemo')
export class AuthorsXmldemo extends LitElement {

    static properties = {
        pattern: {attribute: false},
        result: {attribute: false}
    }

    declare pattern: Pattern
    //@ts-ignore
    declare result: DocumentFragment | TemplateResult | undefined

    static get styles() {
        return css`
            :host {
                display: block;
                margin: auto;
                background-color: #d4d4d4;
                border: 1px solid #d5d5d5;
                align-items: center;
                box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.1);
                border-radius: 3px;
                overflow: hidden;
                padding: 10px;
                box-sizing: border-box;
                font-family: sans-serif;
            }

            em {
                color: red;
            }
        `
    }

    constructor() {
        super()
        const basexUrl = `/rest/xmldata`
        const xmlFile = `${basexUrl}?query=${encodeURIComponent('/authors')}`
        const transformUrl = `${basexUrl}?run=xmldemoTransform`
        const saveUrl = `${basexUrl}/temp.xml`

        this.pattern = new Pattern(xmlFile, basexUrl, saveUrl, transformUrl)

    }

    render() {
        return html`
          <p>Queries foretages med XPATH</p>
          <!--suppress HtmlUnknownTag -->
          <slot name="queries" @click="${this.performAction}"></slot>
          <div>${this.result}</div>
        `
    }

    async performAction(event: { target: HTMLElement } ) {

        try {
            // @ts-ignore
            if (this.pattern.xmlDom.childElementCount === 0) {
                const xmlText  = await this.pattern.fetchFiles()
                const {error, success} = this.pattern.convertXml(xmlText)
                if (!success) {
                    this.result = html`<em>${error}</em>`
                    return
                }
            }
            let theQuery: string | null = event.target.textContent
            if (!theQuery) {
                return
            }
            const something: string | undefined = await this.pattern.execQuery(theQuery)
            if (something === undefined) {
                // execQuery har allerede vist fejlen - behold det tidligere resultat
                return
            }
            // Browser: <template> parser html-strengen uden at køre scripts; content er et DocumentFragment
            const template: HTMLTemplateElement = document.createElement('template')
            template.innerHTML = something
            this.result = template.content

        } catch (error: unknown) {
            // @ts-ignore
            this.result = html`<em>${error.message}</em>`
        }
    }

}
