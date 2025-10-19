import Popup from "../components/Popup.js";

export default class PopupWithAlert extends Popup {
  constructor(popupSelector) {
    super(popupSelector);

    this._submitButton = this._popupElement.querySelector(".popup__button");
    this._closeButton = this._popupElement.querySelector(
      ".popup__button-close"
    );
  }

  setSubmitHandler(handler) {
    this._handleSubmit = handler;
  }

  open() {
    super.open();
    this._submitButton.disabled = false;
    this._submitButton.addEventListener("click", this._handleSubmit);
  }

  close() {
    super.close();
    this._submitButton.removeEventListener("click", this._handleSubmit);
  }
  setEventListeners() {
    super.setEventListeners();
  }
}
