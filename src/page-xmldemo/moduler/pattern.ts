import {performQuery} from './performQuery'
import {GetXmlFile} from "../../modules/GetXmlFile";
import docElement from "../../modules/renderElement";
export default class Pattern {

    protected xmlFile: string
    protected xslFile: string
    protected xmlDom: Document
    protected xslStyle: Document

    //todo fjern xslFile når BaseX fungerer

    constructor(xslFile: string, xmlFile: string) {
        this.xmlFile = xmlFile
        this.xslFile = xslFile
        this.xmlDom = new Document()
        this.xslStyle = new Document()
    }

    // Credentials tilføjes af proxyen (nginx i Docker, webpack dev-server lokalt) - ikke af browseren
    getOptions: RequestInit = {
        method: 'GET'
    }

    async fetchFiles(this: Pattern) {
        //todo der mangler en catch hvis en fil ikke findes try catch fanger det ikke.

        try {
            const xmlText = await window.fetch(this.xmlFile, this.getOptions).then((data: Response) => {return data.text()})
            const xslText = await window.fetch(this.xslFile).then((data) => {
                return data.text()
            })
            return {xmlText, xslText}
        } catch (error: unknown) {
            // @ts-ignore
            docElement.renderHtml('error', error.message)
            // @ts-ignore
            throw new Error(error.message)
        }
    }

    validateXml(xmlText: string) {
        const domparser = new DOMParser()
        const mimetype = 'text/xml'
        const result = domparser.parseFromString(xmlText, mimetype)
        if (result.getElementsByTagName('parsererror').length > 0) {
            return false
        }
        return true
    }

    convertXml(this: Pattern, xmlText: string, xslText: string) {
        const domparser = new DOMParser()
        const mimetype = 'text/xml'
        this.xmlDom = domparser.parseFromString(xmlText, mimetype)
        if (!this.validateXml(xmlText)) {
            const errorText = `convertXml: ${this.xmlFile} indeholder ikke valid xml`
            return {error: errorText, success: false}
        }
        this.xslStyle = domparser.parseFromString(xslText, mimetype)
        return {error: '', success: true}
    }

    async transformXml(xslstyle: Node, xmldom: Node) {
        //let processor = new XSLTProcessor()
        //processor.importStylesheet(xslstyle)
        //return processor.transformToFragment(xmldom, window.document)
        const urlTransform = `/rest/xmldata/?run=xmldemoTransform`
        const transformedResult = await fetch(urlTransform,this.getOptions).then((result) => {return result.text()})
        return transformedResult
    }

    async execQuery(this: Pattern, query: string ) {
        try {
            const queryResult: Document | DocumentFragment = performQuery(query, this.xmlDom)
            if(!queryResult) {
                docElement.renderHtml('error', `Der er intet resultat fra din query: ${query}`)
                return
            }
            //save result to BaseX
            const url = `/rest/xmldata/temp.xml`
            await this.saveDocument(queryResult, url)

            const transformedResult = await this.transformXml(this.xslStyle, queryResult)
            return transformedResult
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
