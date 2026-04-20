document.addEventListener("DOMContentLoaded", () => {
  const dropdownBtn = document.getElementById("dropdown-btn");
  const dropdownMenu = document.getElementById("dropdown-menu");
  const selectedFolderSpan = document.getElementById("selected-folder");
  const modalOverlay = document.getElementById("modal-overlay");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const searchInput = document.querySelector(".search-input");
  const imageGrid = document.getElementById("image-grid");
  const loadingSkeleton = document.getElementById("loading-skeleton");

  // Dropdown functionality
  dropdownBtn.addEventListener("click", () => {
    dropdownMenu.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove("show");
    }
  });

  dropdownMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      selectedFolderSpan.textContent = e.target.dataset.folder;
      dropdownMenu.classList.remove("show");
    }
  });

  // Search functionality
  // searchBtn.addEventListener("click", () => {
  //   performSearch();
  // });

  // searchInput.addEventListener("keypress", (e) => {
  //   if (e.key === "Enter") {
  //     performSearch();
  //   }
  // });

  // function performSearch() {
  //   const searchTerm = searchInput.value.trim();
  //   const folder = selectedFolderSpan.textContent;

  //   if (searchTerm || folder !== "All Folders") {
  //     // Show loading state
  //     imageGrid.style.display = "none";
  //     loadingSkeleton.style.display = "grid";
  //     modalOverlay.classList.add("show");

  //     // Simulate search delay
  //     setTimeout(() => {
  //       loadingSkeleton.style.display = "none";
  //       imageGrid.style.display = "grid";
  //     }, 1000);
  //   } else {
  //     modalOverlay.classList.add("show");
  //   }
  // }

  // Modal functionality
  modalCloseBtn.addEventListener("click", () => {
    modalOverlay.classList.remove("show");
  });

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove("show");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("show")) {
      modalOverlay.classList.remove("show");
    }
  });

  // Action buttons functionality
  document.querySelectorAll(".action-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.stopPropagation();
      const gridItem = button.closest(".grid-item");
      const imageAlt = gridItem.querySelector("img").alt;

      if (button.classList.contains("download-btn")) {
        alert(`Downloading: ${imageAlt}`);
        // Actual download implementation would go here
      } else if (button.classList.contains("delete-btn")) {
        if (confirm(`Are you sure you want to delete "${imageAlt}"?`)) {
          gridItem.style.opacity = "0";
          setTimeout(() => {
            gridItem.remove();
            // Check if grid is empty
            if (document.querySelectorAll(".grid-item").length === 0) {
              imageGrid.innerHTML = `
                  <div class="no-results">
                    <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path clip-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 极速赛车开奖直播1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" fill-rule="evenodd"></path>
                    </svg>
                    <p>No images found</p>
                    <p>Try a different search term or folder</p>
                  </div>
                `;
            }
          }, 300);
        }
      }
    });
  });
});
