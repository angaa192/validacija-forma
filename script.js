document.getElementById("forma").addEventListener("submit", (e) => {
  e.preventDefault();

  const epasts = document.getElementById("epasts").value.trim();
  const parole = document.getElementById("parole").value;
  const z = document.getElementById("zinojums");

  if (epasts === "" || parole === "") {
    z.textContent = "Kļūda: aizpildi visus laukus";
    z.style.color = "#ff193bff";
    return;
  } else if (!epasts.includes("@") || !epasts.includes(".")) {
    z.textContent = "Kļūda: ievadi korektu e-pastu (jābūt @ un .)";
    z.style.color = "#ff193bff";
    return;
  } else if (parole.length < 6) {
    z.textContent = "Kļūda: parolei jābūt vismaz 6 simboliem";
    z.style.color = "#ff193bff";
    return;
  } else {
    z.textContent = "Veiksmīgi! Forma izgāja validāciju.";
    z.style.color = "#11be7fff";
  }

});
