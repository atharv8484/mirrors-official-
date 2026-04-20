document.addEventListener("DOMContentLoaded", () => {
  const showNewFolderBtn = document.getElementById("show-new-folder-btn");
  const newFolderInputContainer = document.getElementById("new-folder-input");
  const newFolderNameInput = document.getElementById("new-folder-name");
  const addFolderButton = document.getElementById("add-folder-button");
  const destinationFolderSelect = document.getElementById("destination-folder");

  showNewFolderBtn.addEventListener("click", () => {
    newFolderInputContainer.classList.toggle("hidden");
    if (!newFolderInputContainer.classList.contains("hidden")) {
      newFolderNameInput.focus();
    }
  });



  // addFolderButton.addEventListener("click", addFolder);

  newFolderNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      newFolderInputContainer.classList.add("hidden");
    }
  });
});
