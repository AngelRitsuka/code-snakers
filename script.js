
(function () {
  const config = window.CODE_SNAKERS_CONFIG || {};

  // WhatsApp
  const whatsapp = document.getElementById("whatsappLink");
  const phone = (config.whatsappNumber || "").replace(/\D/g, "");

  if (whatsapp && phone) {
    whatsapp.href =
      "https://wa.me/" + phone +
      "?text=" + encodeURIComponent(
        config.whatsappMessage || "Olá! Gostaria de conhecer a Code Snakers."
      );
    whatsapp.target = "_blank";
  }

  // Google Calendar
  const calendarLink = document.getElementById("calendarLink");

  if (calendarLink && config.calendarBookingUrl) {
    calendarLink.href = config.calendarBookingUrl;
    calendarLink.target = "_blank";
    calendarLink.rel = "noopener";
    calendarLink.textContent = "Escolher dia e horário ↗";

    const description = document.querySelector("#calendar .placeholder p");

    if (description) {
      description.textContent =
        "Consulte os horários disponíveis e reserve sua aula diretamente pela agenda da Code Snakers.";
    }
  }

  // YouTube
  const youtubeLink = document.getElementById("youtubeLink");

  if (youtubeLink && config.youtubeUrl) {
    youtubeLink.href = config.youtubeUrl;
    youtubeLink.target = "_blank";
    youtubeLink.rel = "noopener";
  }

  // Ano do rodapé
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Menu mobile
  const menuButton = document.getElementById("menuBtn");
  const navigation = document.getElementById("nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      navigation.classList.toggle("open");
      menuButton.textContent =
        navigation.classList.contains("open") ? "×" : "☰";
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuButton.textContent = "☰";
      });
    });
  }
})();
