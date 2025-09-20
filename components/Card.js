//clase Card
export default class Card {
  constructor(data, handleCardClick, templatePicturesCard) {
    this._title = data.title;
    this._link = data.link;
    this._handleCardClick = handleCardClick;
    this._templatePicturesCard = templatePicturesCard;
  }
  generateElement() {
    this.htmlCard = this._templatePicturesCard.content
      .querySelector(".pictures__card")
      .cloneNode(true);

    this._elementImage = this.htmlCard.querySelector(".pictures__card-item");
    this._elementImage.src = this._link;

    this._elementTitle = this.htmlCard.querySelector(".pictures__card-name");
    this._elementTitle.textContent = this._title;

    this._elementLikeButton = this.htmlCard.querySelector(
      ".pictures__card-like"
    );
    this._elementDeleteButton = this.htmlCard.querySelector(
      ".pictures__card-delete_image"
    );
    this._setEventListeners();

    return this.htmlCard;
  }

  //boton like
  _handleLikeClick() {
    if (this._elementLikeButton.src.endsWith("me_gusta.svg")) {
      this._elementLikeButton.src = "images/like__black.svg";
    } else {
      this._elementLikeButton.src = "images/me_gusta.svg";
    }
  }

  //boton eliminar tarjetas
  _handleDeleteClick() {
    this.htmlCard.remove();
  }

  _setEventListeners() {
    //dar like
    this._elementLikeButton.addEventListener("click", () =>
      this._handleLikeClick()
    );
    //eliminar tarjeta
    this._elementDeleteButton.addEventListener("click", () =>
      this._handleDeleteClick()
    );
    //abrir modal de imagen
    this._elementImage.addEventListener("click", () => {
      this._handleCardClick({ title: this._title, link: this._link });
    });
  }
}
