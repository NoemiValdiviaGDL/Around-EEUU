import { api } from "../components/Api.js";

//clase Card
export default class Card {
  constructor(data, handleCardClick, templatePicturesCard, popupWithAlert) {
    this._title = data.name;
    this._link = data.link;
    this._isLiked = data.isLiked;
    this._id = data._id;
    this._handleCardClick = handleCardClick;
    this._templatePicturesCard = templatePicturesCard;
    this._popupWithAlert = popupWithAlert;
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
    this._updateLikeState();

    this._setEventListeners();

    return this.htmlCard;
  }

  //boton like

  _updateLikeState() {
    if (this._isLiked) {
      this._elementLikeButton.classList.add("liked");
    } else {
      this._elementLikeButton.classList.remove("liked");
    }
  }

  _handleLikeClick() {
    if (this._isLiked) {
      api
        .unlikeCard(this._id)
        .then((updatedCard) => {
          this._isLiked = false;
          this._updateLikeState();
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      api
        .likeCard(this._id)
        .then((updatedCard) => {
          this._isLiked = true;
          this._updateLikeState();
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }

  //boton eliminar tarjetas
  _handleDeleteClick() {
    this._popupWithAlert.setSubmitHandler(() => {
      api
        .deleteCard(this._id)
        .then(() => {
          this.htmlCard.remove();
          this._popupWithAlert.close();
        })
        .catch(console.log);
    });

    this._popupWithAlert.open();
  }
  _setEventListeners() {
    this._elementLikeButton.addEventListener("click", () =>
      this._handleLikeClick()
    );
    this._elementDeleteButton.addEventListener("click", () =>
      this._handleDeleteClick()
    );
    this._elementImage.addEventListener("click", () => {
      this._handleCardClick({ title: this._title, link: this._link });
    });
  }
}
