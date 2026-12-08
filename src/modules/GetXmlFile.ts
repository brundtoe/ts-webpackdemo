/**
 * Indlæsning af en xml fil og parse den til et xml objekt
 */

function GetXmlFile (url:string, options: unknown): Promise<string> {

  return new Promise(function (resolve, reject) {
    // @ts-ignore
    fetch(url, options)
      .then((res) => {
        if (res.ok) {
          return res.text()
        } else {
          throw new Error(res.status + res.statusText)
        }
      })
      .then((xml_text :string) => {
        // @ts-ignore
        if (options.method === 'GET') {
          if (is_valid(xml_text)) {
            resolve(xml_text)
          } else {
            throw new Error('GetXmlFle indeholder invalid xml')
          }
        }
        resolve(xml_text)

      })
      .catch((err) => {
        reject(err)
      })
  })

  function is_valid (xml_text: string) {
    const parser = new DOMParser()
    const doc = parser.parseFromString(xml_text, 'text/xml')
    return doc.getElementsByTagName('parsererror').length === 0
  }

}

export { GetXmlFile }

