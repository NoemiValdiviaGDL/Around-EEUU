export const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};
export function isLoading(isSaving, button) {
  if (!button.dataset.defaultText) {
    button.dataset.defaultText = button.textContent;
  }

  if (isSaving) {
    button.textContent = "Guardando...";
    button.disabled = true;
  } else {
    button.textContent = button.dataset.defaultText;
    button.disabled = false;
  }
}
