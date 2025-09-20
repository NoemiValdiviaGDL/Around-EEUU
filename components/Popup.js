export default class Popup {
  constructor(popupSelector) {
    this.popupElement = document.querySelector(popupSelector);
    this._handleEscClose = (evt) => {
      if (evt.key === "Escape") {
        this.close();
      }
    };
  }

  open() {
    this.popupElement.classList.add("popup_opened");
    document.addEventListener("keydown", this._handleEscClose);
  }

  close() {
    this.popupElement.classList.remove("popup_opened");
    document.removeEventListener("keydown", this._handleEscClose);
  }

  setEventListeners() {
    const closeButton = this.popupElement.querySelector(".popup__button-close");
    if (closeButton) {
      closeButton.addEventListener("click", () => this.close());
    }

    this.popupElement.addEventListener("click", (evt) => {
      if (evt.target === this.popupElement) {
        this.close();
      }
    });
  }
}
