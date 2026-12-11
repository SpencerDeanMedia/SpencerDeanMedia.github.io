let menuIcon = document.querySelector ('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x')
    navbar.classList.toggle('active');
}

const projectCards = document.querySelectorAll('.project-card');

if (projectCards.length > 0) {
    const youtubeApiScript = document.createElement('script');
    youtubeApiScript.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(youtubeApiScript);

    window.onYouTubeIframeAPIReady = () => {
        projectCards.forEach((card) => {
            const iframe = card.querySelector('iframe');
            if (!iframe) return;

            const embedUrl = new URL(iframe.src);
            embedUrl.searchParams.set('enablejsapi', '1');
            if (window.location.origin !== 'null') {
                embedUrl.searchParams.set('origin', window.location.origin);
            }
            iframe.src = embedUrl.toString();

            const player = new YT.Player(iframe, {
                events: {
                    onReady: () => {
                        card.addEventListener('click', (event) => {
                            if (event.target.closest('iframe')) return;
                            player.playVideo();
                        });
                    }
                }
            });
        });
    };
}