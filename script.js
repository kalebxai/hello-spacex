function welcomeToTheFuture() {
  const title = document.getElementById("title");
  title.textContent = "Welcome to the future!";
}

const title = document.getElementById("title");
title.tabIndex = 0;
title.setAttribute("role", "button");
title.addEventListener("click", welcomeToTheFuture);
title.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    welcomeToTheFuture();
  }
});
