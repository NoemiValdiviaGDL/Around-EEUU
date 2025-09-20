//importaciones
import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithImage from "../components/PopupWithImage.js";
import UserInfo from "../components/UserInfo.js";
import Section from "../components/Section.js";
import { initialPictures, validationConfig } from "../utils/constants.js";
// Instancias de clases
const userInfo = new UserInfo({
  nameSelector: ".profile__name",
  aboutSelector: ".profile__about",
});
//popup imagen completa
const popupImage = new PopupWithImage(".popup--image");
popupImage.setEventListeners();

//popup editar perfil
const editProfilePopup = new PopupWithForm(".popup--edit-profile", (data) => {
  userInfo.setUserInfo(data);
});
editProfilePopup.setEventListeners();

document
  .querySelector(".profile__button-edit")
  .addEventListener("click", () => {
    const data = userInfo.getUserInfo();
    editProfilePopup.setInputValues(data);
    editProfilePopup.open();
  });
// Renderizado inicial de tarjetas
const template = document.querySelector("#pictures__template");
const section = new Section(
  {
    data: initialPictures,
    rendered: (item) => {
      const card = new Card(
        item,
        (cardData) => popupImage.open(cardData),
        template
      );
      section.addItem(card.generateElement());
    },
  },
  ".pictures"
);

section.renderItems();
//popup agregar imagenes
const addCardPopup = new PopupWithForm(".popup--add-pictures", (data) => {
  console.log(data);
  const card = new Card(
    data,
    (cardData) => popupImage.open(cardData),
    template
  );
  section.addItem(card.generateElement());
});
addCardPopup.setEventListeners();

document
  .querySelector(".profile__button-add")
  .addEventListener("click", () => addCardPopup.open());
// Validación de formularios
function enableValidation(config) {
  const forms = document.querySelectorAll(".popup__form");
  forms.forEach((form) => new FormValidator(config, form).enableValidation());
}

enableValidation(validationConfig);
