const searchBtn = document.getElementById("search-btn");
const loadingSkeleton = document.getElementById("loading-skeleton");
const searchInput = document.querySelector(".search-input");
const imageGrid = document.getElementById("image-grid");
const selectedFolderSpan = document.getElementById("selected-folder");
const modalOverlay = document.getElementById("modal-overlay");


async function deletImg(e){
  // let id = e
  let id = e.currentTarget.id
  let src =  document.getElementById(`${id}-src`).getAttribute('src')
  const response = await fetch("/deleteImage" ,  {
    method:"PUT",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      id:id,
      src:src
    })
  })
  let data = await response.json()
  if(data.success){
    alert(data.message)
    document.getElementById(`${id}-id`).remove()
  }else{
    alert(data.message)
  }

}

function appendImages(list) {
  imageGrid.innerHTML = ""

  list.forEach((Obj) => {
    let template = `
      <div class="grid-item" id="${Obj.id}-id">
      <img
        id="${Obj.id}-src"
        alt="Beach sunset"
        src="${Obj.imageUrl}"
      />
      <div class="image-actions">
        <button class="action-btn download-btn"  data-id="${Obj.id}"  title="Download">
          <svg fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path clip-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" fill-rule="evenodd"></path>
          </svg>
        </button>
        <button class="action-btn delete-btn" id="${Obj.id}" title="Delete">
          <svg  fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path clip-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 极速赛车开奖直播 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1极速赛车开奖直播v6a1 1 0 102 0V8a1 1 0 00-1-1z" fill-rule="evenodd"></path>
          </svg>
        </button>
      </div>
      <div class="image-info">
        <p>Image</p>
        <span class="folder-tag">${Obj.folder}</span>
      </div>
    </div>
  `;
  imageGrid.innerHTML += template
  });
  document.querySelectorAll(".grid-item img").forEach((img) => {
    img.addEventListener("click", () => {
      window.open(img.src, "_blank");
    });
  });
  
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', deletImg)
  });

  document.querySelectorAll(".download-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.id;
      const img = document.getElementById(`${id}-src`);
      const link = document.createElement("a");
      link.href = img.src;
      link.download = `${id}.jpg`; // filename
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  });
}

function performSearch() {
  const searchTerm = searchInput.value.trim();
  const folder = selectedFolderSpan.textContent;

  if (searchTerm || folder !== "All Folders") {
    // Show loading state
    imageGrid.style.display = "none";
    loadingSkeleton.style.display = "grid";
    modalOverlay.classList.add("show");

    // Simulate search delay
    setTimeout(() => {
      loadingSkeleton.style.display = "none";
      imageGrid.style.display = "grid";
    }, 1000);
  } else {
    modalOverlay.classList.add("show");
  }
}

searchBtn.addEventListener("click", async () => {
  let search = searchInput.value.trim();
  let destination = selectedFolderSpan.textContent.toLowerCase();
  if (search.length === 0) {
    // destination = "all folders"
    return;
  }
  document.getElementById("Banner").innerHTML = 'Searching.'
  let interval1 = setInterval(()=>{
    document.getElementById('Banner').innerHTML += '.'
  },500)
  let interval2 = setInterval(()=>{
    document.getElementById('Banner').innerHTML = 'Searching.'
  },1500)
  const response = await fetch("/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      search: search,
      destination: destination,
    }),
  });
  const data = await response.json();
  clearInterval(interval1)
  clearInterval(interval2)
  document.getElementById('Banner').innerHTML = 'Find Your Images'
  console.log("data");
  console.log(data.data);
  console.log(data.message);
  appendImages(data.data)
  // modalOverlay.classList.add("show");
  performSearch();
});


async function listFolders() {
  const response = await fetch("/upload/getAllFolders" ,  {
    method:"POST"
  })
  let data = await response.json()
  if(data.success){
    let folders = data.folders  
    let destination_folder  =  document.getElementById("dropdown-menu")
    destination_folder.innerHTML = ""

    let allOption = document.createElement("li")
    let link = document.createElement("a")
    link.href = "#"
    link.dataset.folder = "All Folders"
    link.textContent = "All Folders"
    allOption.appendChild(link)
    destination_folder.appendChild(allOption)


    destination_folder.appendChild(allOption)
    folders.forEach(folder=>{
      let allOption = document.createElement("li")
      let link = document.createElement("a")
      link.href = "#"
      link.dataset.folder = folder
      link.textContent = folder
      allOption.appendChild(link)
      destination_folder.appendChild(allOption)
    })
  }  
}

listFolders()