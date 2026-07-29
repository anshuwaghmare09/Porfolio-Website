const form = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields.");
  } else {
    alert("Form submitted  successfully");
    form.reset();
  }
  if (!email.includes("@") || !email.includes(".")) {
    alert("Invalid email addres");
  } else {
    alert("Email submitted successfully");
  }
  email.reset();
});

const themeBtn = document.querySelector("#themebtn");

themeBtn.addEventListener("click", function () {
  if (document.body.style.background === "white") {
    document.body.style.background = "rgb(2,2,45)";
    document.body.style.color = "white";
  } else {
    document.body.style.background = "white";
    document.body.style.color = "black";
  }
});

const topBtn = document.querySelector("#topBtn");
topBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
