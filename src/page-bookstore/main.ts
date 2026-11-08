import 'bootstrap'
import '../scss/index.css'
import './page.css'

import {bookstore} from '../assets/data/bookstore'
import {LitElement, html, css} from 'lit'
import {customElement} from 'lit/decorators.js'
import litComponentStyles from '../scss/litComponentStyles'

interface Customer {
  name: string,
  city: string,
  state: string,
  mail: string
}

@customElement('bookstore-customers')
export class BookstoreCustomers extends LitElement {

  // Reactive properties declared statically, and fields marked with `declare`,
  // so no class fields are emitted that would shadow Lit's accessors
  // (required when useDefineForClassFields is true / target >= ES2022).
  static properties = {
    customers: {type: Array},
    selection: {type: Array},
    showTable: {type: Boolean}
  }

  declare customers: Array<Customer>
  declare selection: Array<Customer>
  declare showTable: boolean

  constructor() {
    super();
    this.customers = bookstore.customers as Array<Customer>
    this.selection = []
    this.showTable = false
  }

  static styles = litComponentStyles


  render() {
    return html`
  <h2>Bookstore Customers</h2>
  <!--suppress HtmlUnknownTag -->
  <slot name="states" @click="${this.selectState}"></slot>
  <!--suppress HtmlUnknownAttribute -->
  <input type="button" data-test="readCustomers" @click="${this.resetCustomers}" value="Show all customers">
  <p>&nbsp;</p>
  <table class="${this.showTable?'show':'hide'}">
    <thead>
    <tr class="thead-row">
      <th>Name</th>
      <th>City</th>
      <th>State</th>
      <th>Email</th>
      </tr>
    </thead>
    <tbody>
        ${this.selection.map(customer => html`<tr class="row">
        <td>${customer.name}</td>
        <td>${customer.city}</td>
        <td>${customer.state}</td>
        <td>${customer.mail}</td>
        </tr>`)}
    </tbody>
  </table>
    `
  }


  resetCustomers() {
    this.selection = this.customers
    this.showTable = true
  }

  selectState(event: Event) {
    console.log(event.target)
    // @ts-ignore
    this.selection = this.customers.filter(customer => customer.state === event.target.textContent)
    this.showTable = true
  }
}

