
// Section 2 - Accordions


document.querySelectorAll(".accordion").forEach((accordion) => {
  const toggle = accordion.querySelector(".accordion-toggle");
  const content = accordion.querySelector(".accordion-content");
  const arrow = accordion.querySelector(".arrow");

  toggle.addEventListener("click", () => {

    const isOpen = arrow.classList.contains("rotate");

    // When one accordion is opened, the others are automatically closed :

    document.querySelectorAll(".accordion").forEach((otherAccordion) => {
      const otherContent = otherAccordion.querySelector(".accordion-content");
      const otherArrow = otherAccordion.querySelector(".arrow");

      otherContent.style.maxHeight = null;
      otherArrow.classList.remove("rotate");
    });

    // When clicked, the accordion is opened.
    if (!isOpen) {
      content.style.maxHeight = content.scrollHeight + "px";
      arrow.classList.add("rotate");
    }

  });
});



// Card flipped animation :


document.querySelectorAll(".flip-card").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-flipped");
  });
});
