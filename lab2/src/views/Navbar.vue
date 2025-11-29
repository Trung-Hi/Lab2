<template>
  <nav class="navbar navbar-expand-sm" style="padding-top: 0">
    <div class="container">
      <div id="collapsibleNavbar" class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto">
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
            >
              <i class="fa-solid fa-circle-info" /> Lab 2
            </a>
            <ul class="dropdown-menu">
              <li>
                <a class="dropdown-item" href="/bai1">Bài 1</a>
              </li>
              <li>
                <a class="dropdown-item" href="/bai2">Bài 2</a>
              </li>
              <li>
                <a class="dropdown-item" href="/bai3">Bài 3</a>
              </li>
              <li>
                <a class="dropdown-item" href="/bai4">Bài 4</a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBar",
};
</script>
