  const titleInput = document.getElementById("idTitle");
  const textInput = document.getElementById("idText");
  const categoryInput = document.getElementById("idCategory");
  const app = document.getElementById("app");
  const addBtn = document.getElementById("addBtn");

  const editModal = document.getElementById("editModal");
  const editIndex = document.getElementById("editIndex");
  const editTitle = document.getElementById("editTitle");
  const editText = document.getElementById("editText");
  const editCategory = document.getElementById("editCategory");
  const saveEditBtn = document.getElementById("saveEditBtn");

  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  function saveToLocalStorage() {
    localStorage.setItem("posts", JSON.stringify(posts));
  }

  function renderPosts() {
    app.innerHTML = "";
    posts.forEach((post, i) => {
      const card = document.createElement("div");
      const color =
        post.category === "pending"
          ? "bg-white border-yellow-200"
          : post.category === "failed"
          ? "bg-white border-red-200"
          : "bg-white border-green-200";

      card.className = `border ${color} rounded-xl shadow p-4 flex flex-col hover:shadow-lg transition`;
      card.innerHTML = `
        <h3 class="text-lg font-semibold mb-2">${post.title}</h3>
        <p class="text-gray-700 flex-1">${post.text}</p>
        <div class="mt-4 flex space-x-2">
          <button onclick="editPost(${i})" class="px-2 py-1 text-sm rounded-lg bg-blue-500 text-white hover:bg-blue-600">Edit</button>
          <button onclick="deletePost(${i})" class="px-2 py-1 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
        </div>
      `;
      app.appendChild(card);
    });
  }

  addBtn.addEventListener("click", () => {
    if (!titleInput.value || !textInput.value || !categoryInput.value) {
      alert("Isi semua field!");
      return;
    }
    posts.push({
      title: titleInput.value,
      text: textInput.value,
      category: categoryInput.value,
    });
    saveToLocalStorage();
    titleInput.value = "";
    textInput.value = "";
    categoryInput.value = "";
    renderPosts();
  });

  window.editPost = (i) => {
    editIndex.value = i;
    editTitle.value = posts[i].title;
    editText.value = posts[i].text;
    editCategory.value = posts[i].category;
    editModal.classList.remove("hidden");
    editModal.classList.add("flex");
  };

  window.deletePost = (i) => {
    posts.splice(i, 1);
    saveToLocalStorage();
    renderPosts();
  };

  saveEditBtn.addEventListener("click", () => {
    const i = editIndex.value;
    posts[i] = {
      title: editTitle.value,
      text: editText.value,
      category: editCategory.value,
    };
    saveToLocalStorage();
    renderPosts();
    closeModal();
  });

  function closeModal() {
    editModal.classList.add("hidden");
    editModal.classList.remove("flex");
  }

  // render awal dari localStorage
  renderPosts();