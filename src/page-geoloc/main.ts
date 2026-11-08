import 'bootstrap'
import '../scss/index.css'
import './page.css'
import litComponentStyles from '../scss/litComponentStyles'

interface City {
    id: number,
    city: string,
    municipality: string,
    region: string,
    zipcode: number,
    lat: number,
    lon: number,
    population: number,
    zone: number | null,
    easting: number | null,
    northing: number | null
}

import {LitElement, html, css} from 'lit'
import cities from '../assets/data/cities.json'

import { Converter } from 'usng.js'


const converter = new Converter()

class GeolocCities extends LitElement {

    protected declare cities: Array<City>
    protected declare selection: Array<City>
    protected declare showTable: boolean

    static get properties() {
        return {
            cities: {type: Array},
            selection: {type: Array},
            showTable: {type: Boolean}
        }
    }

    constructor() {
        super();
        this.cities = cities as Array<City>
        this.selection = []
        this.showTable = false
    }

    static styles = litComponentStyles

    render() {
        return html`
          <h2>Danske Regioner</h2>
          <!--suppress HtmlUnknownTag -->
          <slot name="regions" @click="${this.selectRegion}"></slot>
          <!--suppress HtmlUnknownAttribute -->
          <input type="button" id="readCities" @click="${this.resetCities}" value="Show all cities">
          <p>&nbsp;</p>
          <table class="${this.showTable ? 'show' : 'hide'}">
            <thead>
            <tr class="thead-row">
              <th>id</th>
              <th>city</th>
              <th>zip</th>
              <th>latitude</th>
              <th>longitude</th>
              <th>Zone</th>
              <th>Easting</th>
              <th>Northing</th>
            </tr>
            </thead>
            <tbody>
            ${this.selection.map(city => html`
              <tr class="row">
                <td>${city.id}</td>
                <td>${city.city}</td>
                <td>${city.zipcode}</td>
                <td>${city.lat}</td>
                <td>${city.lon}</td>
                <td>${city.zone}</td>
                <td>${city.easting}</td>
                <td>${city.northing}</td>
              </tr>`)}
            </tbody>
          </table>
        `
    }

    resetCities() {
        this.selection = this.cities.map(city => {
            let utmCoord = converter.LLtoUTM(city.lat, city.lon, [])
            console.log(utmCoord)
            city.zone = utmCoord.zoneNumber
            city.easting = Math.round(utmCoord.easting)
            city.northing = Math.round(utmCoord.northing)
            return city
        })
        this.showTable = true
    }

    selectRegion(event: Event) {
        console.log(event.target)
        this.selection = this.cities
            //@ts-ignore
            .filter(city => city.region === event.target.textContent)
            .map(city => {
                let utmCoord = converter.LLtoUTM(city.lat, city.lon, [])
                console.log(converter.LLtoUSNG(city.lat, city.lon, 5))
                //console.log(utmCoord)
                city.zone = utmCoord.zoneNumber
                city.easting = Math.round(utmCoord.easting)
                city.northing = Math.round(utmCoord.northing)
                return city
            })
        this.showTable = true
    }
}

//registrer elementet
window.customElements.define('geoloc-cities', GeolocCities)
