//importaciones
import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithImage from "../components/PopupWithImage.js";
import UserInfo from "../components/UserInfo.js";
import Section from "../components/Section.js";
import { validationConfig } from "../utils/constants.js";
import { api } from "../components/Api.js";
import PopupWithAlert from "../components/popupWithAlert.js";
import PopupWithAvatar from "../components/popupWithAvatar.js";
import { isLoading } from "../utils/constants.js";

// Instancia de UserInfo
const userInfo = new UserInfo({
  nameSelector: ".profile__name",
  aboutSelector: ".profile__about",
  avatarSelector: ".profile__avatar",
});

api.getUser().then(
  (userData) => {
    userInfo.setUserInfo({
      name: userData.name,
      about: userData.about,
      avatar: userData.avatar,
    });
  },
  (err) => {
    console.log(err);
  }
);

//popup editar perfil
const editProfilePopup = new PopupWithForm(".popup--edit-profile", (data) => {
  const button = document.querySelector(".popup--edit-profile .popup__button");
  isLoading(true, button);
  api
    .editProfile(data)
    .then((updatedUser) => {
      userInfo.setUserInfo(updatedUser);
      editProfilePopup.close();
    })
    .catch((err) => console.log(err))
    .finally(() => isLoading(false, button));
});

editProfilePopup.setEventListeners();

document
  .querySelector(".profile__button-edit")
  .addEventListener("click", () => {
    const data = userInfo.getUserInfo();
    editProfilePopup.setInputValues(data);
    editProfilePopup.open();
  });
//popup editar avatar
const editAvatarPopup = new PopupWithAvatar(".popup--edit-avatar", (data) => {
  const button = document.querySelector(".popup--edit-avatar .popup__button");
  isLoading(true, button);
  api
    .editAvatar(data)
    .then((updateUser) => {
      userInfo.setUserInfo(updateUser);
      editAvatarPopup.close();
    })
    .catch((err) => console.log(err))
    .finally(() => isLoading(false, button));
});
editAvatarPopup.setEventListeners();
document
  .querySelector(".profile__button-edit-avatar")
  .addEventListener("click", () => editAvatarPopup.open());

// Renderizado inicial de tarjetas
const template = document.querySelector("#pictures__template");
const popupWithAlert = new PopupWithAlert(".popup--alert");
popupWithAlert.setEventListeners();

const section = new Section(
  {
    data: [],
    renderer: (item) => {
      const card = new Card(
        item,
        (cardData) => popupImage.open(cardData),
        template,
        popupWithAlert
      );
      return card.generateElement();
    },
  },
  ".pictures"
);

// Obtener los cards desde la API
api
  .getInitialCards()
  .then((cards) => {
    section.setItems(cards);
    section.renderItems();
  })
  .catch((error) => {
    console.log(error);
  });
//popup imagen completa
const popupImage = new PopupWithImage(".popup--image");
popupImage.setEventListeners();

//popup agregar imagenes
const addCardPopup = new PopupWithForm(".popup--add-pictures", (data) => {
  const button = document.querySelector(".popup--add-pictures .popup__button");
  isLoading(true, button);
  api
    .addCard({
      title: data.title,
      link: data.link,
    })
    .then((newCardData) => {
      const card = new Card(
        newCardData,
        (cardData) => popupImage.open(cardData),
        template,
        popupWithAlert
      );
      section.addItem(card.generateElement());
      addCardPopup.close();
    })
    .catch((err) => console.error(err))
    .finally(() => isLoading(false, button));
});

addCardPopup.setEventListeners();

document
  .querySelector(".profile__button-add")
  .addEventListener("click", () => addCardPopup.open());

// Validación de formularios
function Validation(config) {
  const forms = document.querySelectorAll(".popup__form");
  forms.forEach((form) => new FormValidator(config, form).enableValidation());
}

Validation(validationConfig);
