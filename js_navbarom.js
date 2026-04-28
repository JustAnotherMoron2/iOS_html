// navbar.js

function createNavbar() {
  const navbarHTML = `
    <header>
      <nav class="navbar">
        <div class="navbar-container">
          <button class="navbar-toggler" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>

          <a href="" class="navbar-brand"><h6><img src="images_Halo.png" alt="Angel Emoji" style="width:56px; height:56px;"> #EmojiBibleProject</h6></a>

          <div class="navbarom-menu">
            <ul class="navbar-nav">
              <li class="nav-item"><a href="goj000.html" class="nav-link"><img src="images_goj_02.jpg" alt="EMOJIs & the Gospel of John" style="height:48px;" /> Gospel of John</a></li>
              <li class="nav-item"><a href="rr000.html" class="nav-link"><img src="images_rr_02.jpg" alt="Emojis & The Roman Road" style="height:48px;" /> The Roman Road</a></li>
              <li style="font-size:0.5em">&nbsp;</li>
              <li class="nav-item"><a href="bbl.html" class="nav-link">Bible Book List</a></li>
              <li style="font-size:0.5em">&nbsp;</li>
              <li class="nav-item"><a href="study.html" class="nav-link">&starf; Study Guides</a></li>
              <li style="font-size:0.5em">&nbsp;</li>
              <li class="nav-item"><a href="index.html" class="nav-link">Start Over</a></li>
              <li class="nav-item"><a href="credits.html" class="nav-link">&#10023; credits &#10023;</a></li>
              <dark-mode-toggle
        id="dark-mode-toggle-5"
        class="slider"
        permanent
        appearance="toggle"
      ></dark-mode-toggle>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  `;

  return navbarHTML;
}

function initializeNavbar() {
  const navbarContainer = document.createElement('div');
  navbarContainer.id = 'global-navbar-container'; // Important:  Use an ID
  navbarContainer.innerHTML = createNavbar();

  // Insert the navbar at the beginning of the body
  document.body.insertBefore(navbarContainer, document.body.firstChild);

  // Add event listener for the toggler
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbaromMenu = document.querySelector('.navbarom-menu');

  if (navbarToggler) {
    navbarToggler.addEventListener('click', function() {
      navbaromMenu.classList.toggle('active');
      navbarToggler.classList.toggle('active');
    });
  }

  // Optional: Close the menu when a link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (navbaromMenu.classList.contains('active')) {
        navbaromMenu.classList.remove('active');
        navbarToggler.classList.remove('active');
      }
    });
  });
}

// Call the initialization function when the script loads
initializeNavbar();
