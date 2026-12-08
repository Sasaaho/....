const surpriseButton = document.getElementById("surpriseButton");
const surprise = document.getElementById("surprise");

surpriseButton.addEventListener("click", () => {

    surprise.classList.toggle("hidden");

    if (surprise.classList.contains("hidden")) {

        surpriseButton.textContent = "Uma última coisinha...";

    } else {

        surpriseButton.textContent = "Guardar essa mensagem ♡";

        surprise.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

});