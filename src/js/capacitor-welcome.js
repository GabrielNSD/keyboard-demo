import { SplashScreen } from "@capacitor/splash-screen";
import { Keyboard } from "@capacitor/keyboard";

window.customElements.define(
  "capacitor-welcome",
  class extends HTMLElement {
    constructor() {
      super();

      SplashScreen.hide();

      const root = this.attachShadow({ mode: "open", delegatesFocus: true });

      root.innerHTML = `
    <style>
      :host {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
        display: block;
        width: 100%;
        height: 100%;
      }
      main {
        padding: 15px;
        margin-top: 50px;
      }
      input {
        font-size: 16px;
        padding: 10px;
        width: 100%;
        box-sizing: border-box;
      }
      .bottom-text {
        position: fixed;
        bottom: 15px;
        left: 0;
        width: 100%;
        text-align: center;
      }
    </style>
    <div>
      <main>
        <input type="text" placeholder="Enter your name" />
        <button type="button">Hide Keyboard</button>
      </main>
      <p class="bottom-text">Bottom text</p>
    </div>
    `;
    }

    connectedCallback() {
      const self = this;

      const input = self.shadowRoot.querySelector("input");
      input.addEventListener("touchend", function (e) {
        // e.preventDefault();
        this.focus();
      });

      const button = self.shadowRoot.querySelector("button");
      button.addEventListener("click", function () {
        Keyboard.hide();
      });
    }
  },
);
