document.addEventListener("DOMContentLoaded", () => {
  // Project Modal Logic
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  // Important: closeBtn must be inside modal-content for the refined structure
  const closeBtn = document.querySelector(".close-btn");
  const detailButtons = document.querySelectorAll(".view-details-btn");

  // Open modal and inject data
  detailButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");

      // Extract advanced data from the card attributes
      const title = card.getAttribute("data-title");
      const subtitle = card.getAttribute("data-subtitle");
      const techString = card.getAttribute("data-tech"); // e.g. "LangChain, Pinecone, Docker"
      const link = card.getAttribute("data-link");
      const videoUrl = card.getAttribute("data-video");

      const richDescHTML = card.querySelector(".project-rich-desc").innerHTML;

      // Convert technology string into HTML tags
      const techStackHTML = techString
        .split(",")
        .map((tech) => `<li>${tech.trim()}</li>`)
        .join("");

      // Build the HTML inside the refined modal inner container
      modalBody.innerHTML = `
                <div class="modal-video-wrapper">
                    <video controls autoplay muted>
                        <source src="${videoUrl}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>
                <div class="modal-meta">
                    <h3 class="modal-meta-title">${title}</h3>
                    <p class="modal-meta-subtitle">${subtitle}</p>
                    <ul class="modal-tech-list">
                        ${techStackHTML}
                    </ul>
                </div>
                <div class="modal-details">
                    <h4>Overview</h4>
                    ${richDescHTML}
                </div>
                <a href="${link}" class="btn" target="_blank">View GitHub Repo</a>
            `;

      // Show modal and lock background scrolling
      modal.style.display = "block";
      document.body.classList.add("modal-open");
    });
  });

  // Close modal function
  const closeModal = () => {
    modal.style.display = "none";
    document.body.classList.remove("modal-open");
    // Clear innerHTML to stop the video from playing in the background
    modalBody.innerHTML = "";
  };

  // Close via "X" button
  closeBtn.addEventListener("click", closeModal);

  // Close by pressing the Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "block") {
      closeModal();
    }
  });
});
