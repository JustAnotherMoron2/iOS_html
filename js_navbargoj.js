// navbar.js

function createNavbar() {
  const navbarHTML = `
      <nav class="navbar">
        <div class="navbar-container">
          <button class="navbar-toggler" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>

          <a href="" class="navbar-brand"><h6><img src="images_Halo.png" alt="Angel Emoji" style="width:56px; height:56px;"> #EmojiBibleProject</h6></a>

          <div class="navbarin-menu">
            <ul class="navbar-nav">
            <li class="nav-item"><a href="goj000.html" class="nav-link"><img src="images_goj_02.jpg" alt="EMOJIs & the Gospel of John" style="height:48px;" /> Gospel of John</a></li>
            <li class="nav-item"></li>
            <li style="font-size:0.5em">&nbsp;</li>
            <li class="nav-item"></li>
            <li style="font-size:0.5em">&nbsp;</li>
            <li class="nav-item"><a href="sg_goj000.html" class="nav-link">&starf; Study Guide</a></li>
            <li style="font-size:0.5em">&nbsp;</li>
            <li class="nav-item"><a href="index.html" class="nav-link">Start Over</a></li>
            <li class="nav-item"><a href="contact.html" class="nav-link">Contact</a></li>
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
  `;

  return navbarHTML;
}

function initializeNavbar() {
    const navbarContainer = document.createElement('div');
    navbarContainer.id = 'global-navbar-container';
    navbarContainer.innerHTML = createNavbar();

    // Insert the navbar at the beginning of the body
    document.body.insertBefore(navbarContainer, document.body.firstChild);

    // Get the key elements
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarMenu = document.querySelector('.navbarin-menu');

    // Get the whole <nav> element, which wraps the toggler and menu
    const navElement = document.querySelector('.navbar');

    if (navbarToggler) {
        // 1. Toggler Click Handler: Opens/Closes the menu
        navbarToggler.addEventListener('click', function(event) {
            // STOP PROPAGATION: Crucial to prevent the click from immediately
            // reaching the document listener and closing the menu right after opening.
            event.stopPropagation();
            navbarMenu.classList.toggle('active');
            navbarToggler.classList.toggle('active');
        });
    }

    // 2. Click-Anywhere-to-Close Handler
    // Attach listener to the document to catch all clicks
    document.addEventListener('click', function(event) {
        // Check if the menu is currently open
        if (navbarMenu.classList.contains('active')) {

            // Check if the click happened OUTSIDE the entire <nav> element.
            // Using 'navElement' is better than 'navbarContainer' because
            // all interactive parts (toggler, menu, links) are within the <nav>.
            if (navElement && !navElement.contains(event.target)) {
                navbarMenu.classList.remove('active');

                if (navbarToggler) {
                    navbarToggler.classList.remove('active');
                }
            }
        }
    });
    // --- End of New Functionality ---

    // 3. Nav Link Click Handler: Closes the menu after clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarMenu.classList.contains('active')) {
                navbarMenu.classList.remove('active');
                navbarToggler.classList.remove('active');
            }
        });
    });
}

// Call the initialization function when the script loads
initializeNavbar();
