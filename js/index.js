let imageInput = document.getElementById("img");
let fullNameInput = document.getElementById("name");
let phoneNumberInput = document.getElementById("number");
let emailAddressInput = document.getElementById("email");
let addressInput = document.getElementById("address");
let groupInput = document.getElementById("group");
let notesInput = document.getElementById("notes");
let favoriteInput = document.getElementById("isFavorite");
let emergencyInput = document.getElementById("isEmergency");
let modal = document.getElementById("model");
let modalTitle = document.getElementById("model-title");
let avatarPreview = document.querySelector(".avatarPreview");
let btnSave = document.getElementById("addContactBtn");
let btnUpdate = document.getElementById("updateContactBtn");
let contactContainer = document.getElementById("contactContainer");
let emptyContact = document.getElementById("emptyContact");
let favoritesContact = document.getElementById("favoritesContact");
let emergencyContact = document.getElementById("emergencyContact");
let emptyFavorites = document.getElementById("empty-favorites");
let emptyEmergency = document.getElementById("empty-emergency");
let totalNum = document.getElementById("totalNum");
let favoritesNum = document.getElementById("favoritesNum");
let emergencyNum = document.getElementById("emergencyNum");
let totalContactsNum = document.getElementById("totalContactsNum");

let currentIndex = 0;
let searchText = "";
let userList = [];
const DEFAULT_IMG = "./image/avatar-1.jpg";

if (localStorage.getItem("userContainer")) {
  userList = JSON.parse(localStorage.getItem("userContainer"));
}
displayUser();


function toggleModel(state) {
  if (state === "open") {
    resetForm();
    modalTitle.innerHTML = "Add New Contact";
    modal.classList.remove("d-none");
  } else {
    modal.classList.add("d-none");
    resetForm();
  }
}

function addContact() {
  if (
    validator("name", fullNameInput.value) &
    validator("number", phoneNumberInput.value) &
    validator("email", emailAddressInput.value)
  ) {
    if (isPhoneExist(phoneNumberInput.value)) {
      Swal.fire({
        title: "Duplicate Phone Number",
        text: "A contact with this phone number already exists",
        icon: "error",
      });
      return;
    }

    let user = {
      img: imageInput.files[0] ? `images/${imageInput.files[0].name}` : DEFAULT_IMG,
      name: fullNameInput.value.trim(),
      phone: phoneNumberInput.value.trim(),
      email: emailAddressInput.value.trim(),
      address: addressInput.value.trim(),
      group: groupInput.value,
      notes: notesInput.value.trim(),
      fav: favoriteInput.checked,
      emergency: emergencyInput.checked,
    };

    userList.push(user);
    localStorage.setItem("userContainer", JSON.stringify(userList));
    displayUser();
    toggleModel("close");

    Swal.fire({
      title: "Added!",
      text: "Contact has been added successfully",
      icon: "success",
      showConfirmButton: false,
      timer: 1500,
    });
  }
}

function favAndEmrHtml(i) {
  return `
  <div class="w-100 d-flex align-items-center justify-content-between p-2 border rounded-3">
    <div class="d-flex align-items-center gap-2">
      <img src="${userList[i].img}" alt="${userList[i].name}" class="rounded-3" style="width:36px;height:36px;object-fit:cover">
      <div>
        <h5 class="m-0 fs-7 fw-bold">${userList[i].name}</h5>
        <span class="fs-8 text-secondary">${userList[i].phone}</span>
      </div>
    </div>
    <a href="tel:${userList[i].phone}" class="text-success"><i class="fa-solid fa-phone"></i></a>
  </div>`;
}

function cardHtml(i) {
  let u = userList[i];
  return `
  <div class="col-12 col-md-6">
    <div class="border rounded-4 bg-white p-3 h-100">
      <div class="d-flex align-items-center gap-3 mb-3">
        <div class="position-relative">
          <img src="${u.img}" alt="${u.name}" class="rounded-3" style="width:52px;height:52px;object-fit:cover">
          <span class="${u.fav ? "position-absolute top-0 start-100 translate-middle text-warning fs-8" : "d-none"}"><i class="fa-solid fa-star"></i></span>
        </div>
        <div>
          <h3 class="fs-6 fw-bold m-0">${u.name}</h3>
          <span class="fs-8 text-secondary"><i class="fa-solid fa-phone"></i> ${u.phone}</span>
        </div>
      </div>

      <div class="fs-8 text-secondary">
        <p class="${u.email ? "m-0" : "d-none"}"><i class="fa-solid fa-envelope"></i> ${u.email}</p>
        <p class="${u.address ? "m-0" : "d-none"}"><i class="fa-solid fa-location-dot"></i> ${u.address}</p>
        <p class="${u.notes ? "m-0 fst-italic" : "d-none"}">${u.notes}</p>
      </div>

      <div class="d-flex gap-2 my-3">
        <span class="${u.group ? "badge text-bg-light border text-capitalize" : "d-none"}">${u.group}</span>
        <span class="${u.emergency ? "badge text-bg-danger" : "d-none"}"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>
      </div>

      <div class="d-flex justify-content-between align-items-center">
        <div class="d-flex gap-2">
          <a href="tel:${u.phone}" class="btn btn-sm btn-outline-success"><i class="fa-solid fa-phone"></i></a>
          <a href="mailto:${u.email}" class="btn btn-sm btn-outline-primary ${u.email ? "" : "d-none"}"><i class="fa-solid fa-envelope"></i></a>
        </div>
        <div class="d-flex gap-1">
          <button onclick="toggleFav(${i})" class="btn btn-sm">
            ${u.fav ? `<i class="fa-solid fa-star text-warning"></i>` : `<i class="fa-regular fa-star"></i>`}
          </button>
          <button onclick="toggleEmr(${i})" class="btn btn-sm">
            ${u.emergency ? `<i class="fa-solid fa-heart-pulse text-danger"></i>` : `<i class="fa-regular fa-heart"></i>`}
          </button>
          <button onclick="setUpdateInfo(${i})" class="btn btn-sm"><i class="fa-solid fa-pen"></i></button>
          <button onclick="deleteUser(${i})" class="btn btn-sm"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    </div>
  </div>`;
}

function displayUser() {
  let collect = "";
  let collectedFav = "";
  let collectedEmr = "";
  let totalOfFav = 0;
  let totalOfEmr = 0;
  let shown = 0;

  for (let i = 0; i < userList.length; i++) {
    if (userList[i].fav) {
      totalOfFav++;
      collectedFav += favAndEmrHtml(i);
    }
    if (userList[i].emergency) {
      totalOfEmr++;
      collectedEmr += favAndEmrHtml(i);
    }

    // search filter
    let t = searchText.toLowerCase();
    if (
      userList[i].name.toLowerCase().includes(t) ||
      userList[i].email.toLowerCase().includes(t) ||
      userList[i].phone.includes(searchText)
    ) {
      shown++;
      collect += cardHtml(i);
    }
  }

  contactContainer.innerHTML = collect;
  favoritesContact.innerHTML = collectedFav;
  emergencyContact.innerHTML = collectedEmr;

  // empty states
  if (shown === 0) {
    emptyContact.classList.remove("d-none");
  } else {
    emptyContact.classList.add("d-none");
  }
  if (totalOfFav === 0) {
    emptyFavorites.classList.remove("d-none");
  } else {
    emptyFavorites.classList.add("d-none");
  }
  if (totalOfEmr === 0) {
    emptyEmergency.classList.remove("d-none");
  } else {
    emptyEmergency.classList.add("d-none");
  }

  // counters
  totalNum.innerHTML = userList.length;
  totalContactsNum.innerHTML = userList.length;
  favoritesNum.innerHTML = totalOfFav;
  emergencyNum.innerHTML = totalOfEmr;
}

// ================= Delete =================
function deleteUser(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#C62222",
    cancelButtonColor: "#606773",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      userList.splice(index, 1);
      localStorage.setItem("userContainer", JSON.stringify(userList));
      displayUser();
      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  });
}

// ================= Update =================
function setUpdateInfo(index) {
  currentIndex = index;
  resetForm();

  fullNameInput.value = userList[index].name;
  phoneNumberInput.value = userList[index].phone;
  emailAddressInput.value = userList[index].email;
  addressInput.value = userList[index].address;
  groupInput.value = userList[index].group;
  notesInput.value = userList[index].notes;
  favoriteInput.checked = userList[index].fav;
  emergencyInput.checked = userList[index].emergency;
  imageInput.dataset.oldImage = userList[index].img;
  avatarPreview.innerHTML = `<img src="${userList[index].img}" class="w-100 h-100 rounded-circle" style="object-fit:cover">`;

  modalTitle.innerHTML = "Edit Contact";
  btnSave.classList.add("d-none");
  btnUpdate.classList.remove("d-none");
  modal.classList.remove("d-none");
}

function updateContact() {
  if (
    validator("name", fullNameInput.value) &
    validator("number", phoneNumberInput.value) &
    validator("email", emailAddressInput.value)
  ) {
    if (isPhoneExist(phoneNumberInput.value, currentIndex)) {
      Swal.fire({
        title: "Duplicate Phone Number",
        text: "A contact with this phone number already exists",
        icon: "error",
      });
      return;
    }

    let user = {
      img: imageInput.files[0]
        ? `images/${imageInput.files[0].name}`
        : imageInput.dataset.oldImage,
      name: fullNameInput.value.trim(),
      phone: phoneNumberInput.value.trim(),
      email: emailAddressInput.value.trim(),
      address: addressInput.value.trim(),
      group: groupInput.value,
      notes: notesInput.value.trim(),
      fav: favoriteInput.checked,
      emergency: emergencyInput.checked,
    };

    userList.splice(currentIndex, 1, user);
    localStorage.setItem("userContainer", JSON.stringify(userList));
    displayUser();
    toggleModel("close");

    Swal.fire({
      title: "Updated!",
      text: "Contact has been updated successfully",
      icon: "success",
      showConfirmButton: false,
      timer: 1500,
    });
  }
}

// ================= Favorite / Emergency =================
function toggleFav(index) {
  userList[index].fav = !userList[index].fav;
  localStorage.setItem("userContainer", JSON.stringify(userList));
  displayUser();
}

function toggleEmr(index) {
  userList[index].emergency = !userList[index].emergency;
  localStorage.setItem("userContainer", JSON.stringify(userList));
  displayUser();
}

// ================= Search =================
function search(value) {
  searchText = value.trim();
  displayUser();
}

// ================= Form helpers =================
function clearForm() {
  imageInput.value = null;
  fullNameInput.value = null;
  phoneNumberInput.value = null;
  emailAddressInput.value = null;
  addressInput.value = null;
  groupInput.value = "";
  notesInput.value = null;
  favoriteInput.checked = false;
  emergencyInput.checked = false;
  imageInput.dataset.oldImage = "";
  avatarPreview.innerHTML = `<i class="fa-solid fa-user"></i>`;
}

function resetForm() {
  clearForm();
  btnSave.classList.remove("d-none");
  btnUpdate.classList.add("d-none");

  // hide error messages and remove red/green borders
  let ids = [
    ["name", "emsgName"],
    ["number", "emsgNumber"],
    ["email", "emsgEmail"],
  ];
  for (let i = 0; i < ids.length; i++) {
    document.getElementById(ids[i][0]).classList.remove("is-valid", "is-invalid");
    document.getElementById(ids[i][1]).classList.add("d-none");
  }
}

// preview chosen image
imageInput.addEventListener("change", function () {
  if (imageInput.files[0]) {
    avatarPreview.innerHTML = `<img src="${URL.createObjectURL(imageInput.files[0])}" class="w-100 h-100 rounded-circle" style="object-fit:cover">`;
  }
});

// ================= Validation =================
function validator(field, value) {
  let text = value.trim();
  let regex = {
    name: /^[A-Z][a-z]+ [A-Z][a-z]+$/,
    number: /^(?:(?:010|011|012|015)[0-9]{8}|(?:\+20|0020)(?:10|11|12|15)[0-9]{8})$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  };
  let msgIds = { name: "emsgName", number: "emsgNumber", email: "emsgEmail" };
  let element = document.getElementById(field);
  let msg = document.getElementById(msgIds[field]);

  // email is optional
  if (field === "email" && text === "") {
    element.classList.remove("is-valid", "is-invalid");
    msg.classList.add("d-none");
    return true;
  }

  if (regex[field].test(text)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    msg.classList.add("d-none");
    return true;
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    msg.classList.remove("d-none");
    return false;
  }
}

function isPhoneExist(phoneNum, ignoreIndex = -1) {
  for (let i = 0; i < userList.length; i++) {
    if (userList[i].phone === phoneNum.trim() && i !== ignoreIndex) {
      return true;
    }
  }
  return false;
}
function deleteUser(index) {
  userList.splice(index, 1);
  localStorage.setItem("userContainer", JSON.stringify(userList));
  displayUser();
}