// DZ 1

const emailElem = document.getElementById("form-email");
const phoneNumberElem = document.getElementById("form-phone-number");
const buttonElem = document.getElementById("form-submit");

const onSubmit = () => {
  const phoneNumberValue = phoneNumberElem.value;
  const phoneRegExp = /^\+996\s\d{3}\s\d{2}\s\d{2}\s\d{2}$/;

  const emailValue = emailElem.value
  const emailRegExp = /^[a-z0-9-_.]+@gmail.com$/i

  if (!emailValue.match(emailRegExp)) {
    return alert("Некорректный email");
  }

  if (!phoneNumberValue.match(phoneRegExp)) {
    return alert("Некорректный номер телефона");
  }

  alert("Данные успешно отправлены!");
};


buttonElem.addEventListener("click", onSubmit);



// DZ 2

const blockElem = document.getElementById("block");

const moveBlockToEnd = (px) => {
  if (px < 400) {
    blockElem.style.left = px + 'px'
    requestAnimationFrame(() => moveBlockToEnd(px+1))
  }
}

moveBlockToEnd(0);
