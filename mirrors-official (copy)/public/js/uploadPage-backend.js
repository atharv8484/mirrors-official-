const addFolderButton = document.getElementById("add-folder-button");
const showNewFolderBtn = document.getElementById("show-new-folder-btn");
const newFolderInputContainer = document.getElementById("new-folder-input");
const newFolderNameInput = document.getElementById("new-folder-name");
const destinationFolderSelect = document.getElementById("destination-folder");


// let interval1 = setInterval(()=>{
//   document.getElementById('Banner').innerHTML += '.'
// },500)
// let interval2 = setInterval(()=>{
//   document.getElementById('Banner').innerHTML = 'Image is uploading.'
// },1500)

const addFolder = (folderName) => {
  if (folderName) {
    const option = document.createElement("option");
    option.value = folderName.toLowerCase().replace(/\s+/g, "-");
    option.textContent = folderName.toLowerCase();
    destinationFolderSelect.appendChild(option);
    newFolderNameInput.value = "";
    newFolderInputContainer.classList.add("hidden");
    destinationFolderSelect.value = option.value;
  }
};

addFolderButton.addEventListener("click", async (e) => {
  alert("clicked");
  const folderName = newFolderNameInput.value.trim();
  console.log(folderName);
  if (folderName) {
    const res = await fetch("/upload/updateFolder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ folderName }),
    });
    let data = await res.json();
    if (data.success) {
      alert(data.message);
      addFolder(folderName);
    } else {
      alert(data.message);
    }
  }
});

document.querySelector("#file-input").addEventListener("change", (e) => {
  let fileInput = document.getElementById("file-input");
  let file = fileInput.files[0];
  if (file) {
    let url = URL.createObjectURL(file);
    document.querySelector(".drop-zone").style.backgroundImage = `url(${url})`;
    document.querySelector(".drop-zone").style.backgroundSize = "cover";
    document.querySelector(".drop-zone").style.backgroundPosition = "center";
  }
});

const uploadBtn = document.querySelector(".upload-button");
uploadBtn.addEventListener("click", async (e) => {
  // alert("clicked upload");
  let fileInput = document.getElementById("file-input");
  let file = fileInput.files[0];
  if (!file) {
    alert("Please select a file to upload");
    return;
  }
  let destinationFolder = destinationFolderSelect.value;
  let description = document.getElementById("description").value;

  let formData = new FormData();
  formData.append("file", file);
  formData.append("destinationFolder", destinationFolder);
  formData.append("description", description);
  for (let [key, value] of formData.entries()) {
    console.log(key, value);
  }

  try {
    document.getElementById("Banner").innerHTML = 'Image is uploading.'
    document.getElementById("Banner").scrollIntoView({
      behavior:'smooth',
      block:"center",
      // inline:"nearest"
    })
    let interval1 = setInterval(()=>{
      document.getElementById('Banner').innerHTML += '.'
    },500)
    let interval2 = setInterval(()=>{
      document.getElementById('Banner').innerHTML = 'Image is uploading.'
    },1500)
    const res = await fetch("/upload/uploadImage" ,  {
      method:"POST",
      body:formData
    })
    let data = await res.json()
    clearInterval(interval1)
    clearInterval(interval2)
    document.getElementById('Banner').innerHTML = 'Upload your image'
    alert(data.message)
  } catch (error) {
    alert("Error uploading file" + error.message)
  }
});


async function listFolders(params) {
  const response = await fetch("/upload/getAllFolders" ,  {
    method:"POST"
  })
  let data = await response.json()
  if(data.success){
    let folders = data.folders  
    let destination_folder  =  document.getElementById("destination-folder")
    destinationFolderSelect.innerHTML = ""
    folders.forEach(folder=>{
      let option = document.createElement("option")
      option.value = folder.toLowerCase().replace(/\s+/g, '-')
      option.textContent = folder.toLowerCase()
      destination_folder.appendChild(option)
    })
  }  
}

listFolders()