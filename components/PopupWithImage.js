import Popup from "../components/Popup.js";

export default class PopupWithImage extends Popup {
  constructor(popupSelector) {
    super(popupSelector);
    this._imageElement = this._popupElement.querySelector(
      ".popup-picture__image"
    );
    this._captionElement = this._popupElement.querySelector(
      ".popup-picture__caption"
    );
  }

  open({ link, title }) {
    this._imageElement.src = link;
    this._captionElement.textContent = title;
    super.open();
  }
}
