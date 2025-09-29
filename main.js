    const titleInput = document.getElementById("idTitle");
    const textInput = document.getElementById("idText");
    const categorySelect = document.getElementById("idCategory");
    const app = document.getElementById("app");
    const addBtn = document.getElementById("addBtn");

    // Modal elements
    const editTitle = document.getElementById("editTitle");
    const editText = document.getElementById("editText");
    const editCategory = document.getElementById("editCategory");
    const editIndex = document.getElementById("editIndex");
    const saveEditBtn = document.getElementById("saveEditBtn");
    const editModal = new bootstrap.Modal(document.getElementById("editModal"));

    // Data storage
    let posts = [];

    function renderPosts() {
      app.innerHTML = "";
      posts.forEach((post, index) => {
        const col = document.createElement("div");
        col.className = "col-md-4 mb-4";
        col.innerHTML = `
          <div class="card shadow-sm h-100">
            <div class="card-body">
              <h5 class="card-title">${post.title}</h5>
              <p class="card-text">${post.text}</p>
              <span class="badge bg-${
                post.category === "info"
                  ? "info"
                  : post.category === "warning"
                  ? "warning text-dark"
                  : "success"
              }">${post.category}</span>
            </div>
            <div class="card-footer d-flex justify-content-between">
              <button class="btn btn-sm btn-outline-success" onclick="editPost(${index})">Edit</button>
              <button class="btn btn-sm btn-outline-danger" onclick="deletePost(${index})">Delete</button>
            </div>
          </div>
        `;
        app.appendChild(col);
      });
    }

    function addPost() {
      if (!titleInput.value || !textInput.value || !categorySelect.value) {
        return alert("Isi semua field dulu!");
      }
      posts.push({
        title: titleInput.value,
        text: textInput.value,
        category: categorySelect.value,
      });
      renderPosts();

      // reset input
      titleInput.value = "";
      textInput.value = "";
      categorySelect.value = "";
    }

    function deletePost(index) {
      if (confirm("Yakin mau hapus post ini?")) {
        posts.splice(index, 1);
        renderPosts();
      }
    }

    function editPost(index) {
      editIndex.value = index;
      editTitle.value = posts[index].title;
      editText.value = posts[index].text;
      editCategory.value = posts[index].category;
      editModal.show();
    }

    saveEditBtn.addEventListener("click", () => {
      const index = editIndex.value;
      posts[index] = {
        title: editTitle.value,
        text: editText.value,
        category: editCategory.value,
      };
      renderPosts();
      editModal.hide();
    });

    addBtn.addEventListener("click", addPost);

    // initial render
    renderPosts();