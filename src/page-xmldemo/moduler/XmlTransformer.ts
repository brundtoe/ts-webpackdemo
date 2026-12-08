import {performQuery} from './performQuery'
import {GetXmlFile} from "../../modules/GetXmlFile";
import docElement from "../../modules/renderElement";
export default class XmlTransformer {

    protected xmlFile: string
    protected xmlDom: Document
    protected basexUrl: string
    protected saveUrl: string
    protected transformUrl: string

    constructor( xmlFile: string, basexUrl: string,  saveUrl: string, transformUrl: string) {
        this.xmlFile = xmlFile
        this.xmlDom = new Document()
        this.basexUrl = basexUrl
        this.saveUrl = saveUrl
        this.transformUrl = transformUrl
    }

    // Credentials tilføjes af proxyen (nginx i Docker, webpack dev-server lokalt) - ikke af browseren
    getOptions: RequestInit = {
        method: 'GET'
    }

    async fetchValidXmlDoc() {
        //todo der mangler en catch hvis en fil ikke findes try catch fanger det ikke.

        try {
            // xmlText er valid elles thrower GetXmlFile en error
            const xmlText = await GetXmlFile(this.xmlFile, this.getOptions)
            const parser = new DOMParser()
            this.xmlDom = parser.parseFromString(xmlText, 'text/xml')
            return {error: '', success: true}
        } catch (error: unknown) {
            // @ts-ignore
            docElement.renderHtml('error', error.message)
            // @ts-ignore
            return {error: error.message, success: false}
        }
    }

    async transformXml() {
        const urlTransform = this.transformUrl
        const transformedResult = await GetXmlFile(urlTransform,this.getOptions)
        return transformedResult
    }

    async execQuery( query: string ) {
        try {
            const queryResult: Document | DocumentFragment = performQuery(query, this.xmlDom)
            if(!queryResult) {
                docElement.renderHtml('error', `Der er intet resultat fra din query: ${query}`)
                return
            }
            //save result to BaseX
            await this.saveDocument(queryResult, this.saveUrl)
            //transform to Html fragment as a string
            return await this.transformXml()

        } catch (error) {
            console.log(error)
            console.log('denne fejl er fra performQuery')
            // @ts-ignore
            docElement.renderHtml('error', error.message)
            throw error
        }
    }

    async saveDocument(queryResult: Document | DocumentFragment, url: string) {
        const serial = new XMLSerializer().serializeToString(queryResult)
        return GetXmlFile(url, {
            method: 'PUT',
            body: serial,
            headers: {
                'Content-Type': 'text/xml'
            }
        }).then(response => console.log('De selekterede data er sendt til basex', response))
            .catch(error => console.error('Fejl ved put af data til basex', error))
    }

}
