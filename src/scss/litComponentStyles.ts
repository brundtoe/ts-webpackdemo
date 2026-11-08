import {css} from "lit";

export default css`
  :host {
    display: block;
    width: max-content;
    border: 1px solid #d5d5d5;
    align-items: center;
    box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.1);
    border-radius: 3px;
    overflow: hidden;
    padding: 10px;
    box-sizing: border-box;
  }

  table {
    margin: auto;
  }

  table, th, td {
    border: 1px solid black;
    border-collapse: collapse;
  }

  th, td {
    padding: 5px;
  }

  .thead-row {
    background: #FF0;
  }

  .row:first-child {
    background: #FFF
  }

  .row:nth-child(2n) {
    background-color: #d5d5d5
  }

  .row:nth-child(2n+3) {
    background: #FFF
  }

  .hide {
    visibility: hidden;
  }

  .show {
    visibility: visible;
  }
`
