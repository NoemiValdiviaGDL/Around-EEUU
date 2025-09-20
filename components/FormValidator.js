//clase FormValidator

export default class FormValidator {
  constructor(config, formElement) {
    this._config = config;
    this._formElement = formElement;
    this._inputList = Array.from(
      this._formElement.querySelectorAll(this._config.inputSelector)
    );
    this._buttonElement = this._formElement.querySelector(
      this._config.submitButtonSelector
    );
  }

  _checkInputValidity(input) {
    const inputName = input.name;
    const errorId = inputName + "-error";
    const errorElement = this._formElement.querySelector(`#${errorId}`);
    errorElement.classList.add(this._config.errorClass);

    if (input.validity.valid) {
      input.classList.remove(this._config.inputErrorClass);
      errorElement.classList.remove(this._config.errorClass);
      errorElement.textContent = "";
    } else {
      input.classList.add(this._config.inputErrorClass);
      errorElement.classList.add(this._config.errorClass);
      errorElement.textContent = input.validationMessage;
    }
  }
  _toggleButtonState() {
    const hasInvalidInput = this._inputList.some((input) => {
      return !input.validity.valid;
    });

    if (hasInvalidInput) {
      this._buttonElement.classList.add(this._config.inactiveButtonClass);
      this._buttonElement.disabled = true;
    } else {
      this._buttonElement.classList.remove(this._config.inactiveButtonClass);
      this._buttonElement.disabled = false;
    }
  }
  _setEventListeners() {
    this._inputList.forEach((input) => {
      input.addEventListener("input", () => {
        this._checkInputValidity(input);
        this._toggleButtonState();
      });
    });
  }

  enableValidation() {
    this._setEventListeners();
    this._toggleButtonState();
  }
}
