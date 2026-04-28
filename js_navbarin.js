// navbar.js

function createNavbar() {
  const navbarHTML = `
    <nav class="navbarin">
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
    document.body.insertBefore(navbarContainer, document.body.firstChild);

    // --- Content Wrapping Logic ---
    const contentWrapper = document.createElement('div');
    contentWrapper.id = 'content-wrapper';
    const nodesToMove = Array.from(document.body.children).filter(child =>
        child !== navbarContainer && child.tagName.toLowerCase() !== 'script'
    );
    nodesToMove.forEach(node => {
        contentWrapper.appendChild(node);
    });
    document.body.appendChild(contentWrapper);

    // --- Fade-Out on Link Click Logic ---
    const allLinks = document.querySelectorAll('a');
    allLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Make sure it's an internal link we want to animate
        if (href && href.endsWith('.html') && !href.startsWith('http')) {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                contentWrapper.classList.add('fade-out-start');
                // Wait for the animation to finish, then navigate
                setTimeout(() => {
                    window.location.href = href;
                }, 400); // This duration MUST match the CSS animation time
            });
        }
    });

    // --- Navbar Interactivity Logic ---
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarMenu = document.querySelector('.navbarin-menu');
    const navElement = document.querySelector('.navbarin');
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function(event) {
            event.stopPropagation();
            navbarMenu.classList.toggle('active');
            navbarToggler.classList.toggle('active');
        });
    }
    document.addEventListener('click', function(event) {
        if (navbarMenu.classList.contains('active')) {
            if (navElement && !navElement.contains(event.target)) {
                navbarMenu.classList.remove('active');
                if (navbarToggler) navbarToggler.classList.remove('active');
            }
        }
    });
    // The link handling for closing the menu is now part of the main link loop.

    // --- FINAL STEP: Reveal the page ---
    // Use requestAnimationFrame to apply the fade-in and make the body visible.
    // This ensures all DOM manipulation is done before the first paint.
    requestAnimationFrame(() => {
        contentWrapper.classList.add('fade-in-start');
        document.body.classList.add('js-ready'); // Reveal the body
    });
}

// Ensure the DOM is fully loaded before running the script
document.addEventListener('DOMContentLoaded', initializeNavbar);
