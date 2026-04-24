let sana = document.querySelector(".sana");
let vaqt = document.querySelector(".vaqt");

setInterval(() => {
  let date = new Date();

  let day = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();

  let month =
    date.getMonth() + 1 < 10
      ? "0" + (date.getMonth() + 1)
      : date.getMonth() + 1;

  let year = date.getFullYear();

  let hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();

  let minutes =
    date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();

  let seconds =
    date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();

  sana.textContent = `${day}.${month}.${year}`;
  vaqt.textContent = `${hours}:${minutes}:${seconds}`;
}, 1000);
