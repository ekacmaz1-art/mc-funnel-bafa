// ==========================================================================
// VIDEO SALES LETTER (VSL) REAL PLAY LOGIC
// ==========================================================================
const videoPlaceholder = document.getElementById('videoPlaceholder');
const videoWrapper = document.querySelector('.video-wrapper');
const mainVideo = document.getElementById('mainVideo');

if (videoPlaceholder && mainVideo) {
    videoPlaceholder.addEventListener('click', function() {
        videoWrapper.classList.add('playing');
        
        // Autoplay the video once placeholder is clicked
        mainVideo.play().then(() => {
            // Enable browser default controls (scrubbing, volume, fullscreen)
            mainVideo.setAttribute('controls', 'true');
        }).catch(err => {
            console.warn("Real video play failed or file missing. Enabling controls for manual play.", err);
            mainVideo.setAttribute('controls', 'true');
        });
    });
    
    // Auto-open booking modal after 12 seconds of real video watching
    let triggeredModal = false;
    mainVideo.addEventListener('timeupdate', () => {
        if (mainVideo.currentTime >= 12 && !triggeredModal) {
            triggeredModal = true;
            openBookingModal();
        }
    });
}

// ==========================================================================
// BAFA CALCULATOR INTERACTIVE LOGIC
// ==========================================================================
let currentBafaRate = 50; // default 50%

function setBafaRate(rate) {
    currentBafaRate = rate;
    const btnWest = document.getElementById('btnWest');
    const btnEast = document.getElementById('btnEast');
    const effectiveVal = document.getElementById('bafaEffectiveVal');
    
    if (rate === 50) {
        btnWest.classList.add('active');
        btnEast.classList.remove('active');
    } else {
        btnWest.classList.remove('active');
        btnEast.classList.add('active');
    }
    
    updateBafaCalculator();
    
    // Add neon highlight flash effect on change
    if (effectiveVal) {
        effectiveVal.style.transition = 'all 0.15s ease-out';
        effectiveVal.style.textShadow = '0 0 15px rgba(34, 231, 131, 0.6)';
        setTimeout(() => {
            effectiveVal.style.textShadow = 'none';
        }, 600);
    }
}

function updateBafaCalculator() {
    const slider = document.getElementById('bafaSlider');
    const sliderValDisplay = document.getElementById('sliderValDisplay');
    const calcBeratungVal = document.getElementById('calcBeratungVal');
    const refundVal = document.getElementById('bafaRefundVal');
    const effectiveVal = document.getElementById('bafaEffectiveVal');
    
    if (!slider) return;
    
    const value = parseInt(slider.value);
    
    // Format slider display
    if (sliderValDisplay) {
        sliderValDisplay.textContent = formatCurrency(value);
    }
    
    // Calculate refund and effective cost
    const refund = value * (currentBafaRate / 100);
    const effective = value - refund;
    
    // Update values in table
    if (calcBeratungVal) calcBeratungVal.textContent = formatCurrencyFull(value);
    if (refundVal) refundVal.textContent = `-\u00A0${formatCurrencyFull(refund)}`;
    if (effectiveVal) effectiveVal.textContent = formatCurrencyFull(effective);
}

function formatCurrency(val) {
    return val.toLocaleString('de-DE') + '\u00A0€';
}

function formatCurrencyFull(val) {
    return val.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00A0€';
}

document.addEventListener('DOMContentLoaded', () => {
    updateBafaCalculator();
});

// ==========================================================================
// SIMULATED BOOKING CALENDLY POPUP LOGIC
// ==========================================================================
const bookingModal = document.getElementById('bookingModal');

function openBookingModal() {
    bookingModal.classList.add('show');
    // Ensure body doesn't scroll when modal is open
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
}

function closeBookingModal() {
    bookingModal.classList.remove('show');
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
}

// Close modal when clicking outside content
bookingModal.addEventListener('click', function(e) {
    if (e.target === bookingModal) {
        closeBookingModal();
    }
});

// Free Calendly Redirect Workaround
window.addEventListener('message', function(e) {
    if (e.data && typeof e.data === 'object' && e.data.event === 'calendly.event_scheduled') {
        closeBookingModal();
        // Redirect to thank you page
        window.location.href = 'danke.html';
    }
});

// ==========================================================================
// PORTFOLIO VIDEO MODAL SLIDER LOGIC
// ==========================================================================
const portfolioModal = document.getElementById('portfolioVideoModal');
const portfolioVideoPlayer = document.getElementById('portfolioVideoPlayer');
const portfolioVideoTitle = document.getElementById('portfolioVideoTitle');

// Map of clients to their list of videos (Testimonial vs Finished Ad Creative)
const clientVideos = {
    'Daniel Schön': [
        { title: '1. Kundenstimme (Testimonial)', src: 'https://pub-dab54fe78f7846789b4c8002320f591b.r2.dev/testimonials/danieltestimonials2.MP4' },
        { title: '2. Fertiges Ad Creative', src: 'videos/daniel-creative.mp4' }
    ],
    'Kader Ekici': [
        { title: '1. Kundenstimme (Testimonial)', src: 'https://pub-dab54fe78f7846789b4c8002320f591b.r2.dev/testimonials/mckadertestimonials.MP4' },
        { title: '2. Fertiges Ad Creative', src: 'videos/kader-creative.mp4' }
    ],
    'Parknotruf': [
        { title: 'App & Performance Ads Case Study', src: 'videos/parknotruf.mp4' }
    ],
    'MSC': [
        { title: 'UGC & Performance Ads Case Study', src: 'videos/msc.mp4' }
    ],
    'Etmanus': [
        { title: 'Brand Strategy & Social Ads Case Study', src: 'videos/etmanus.mp4' }
    ]
};

// Map of clients to their case study results (max 2 sentences)
const clientDescriptions = {
    'Parknotruf': 'Konzeption von UGC-Videos zur Generierung neuer App-Downloads für Parknotruf (mit mittlerweile über 50.000 Downloads).',
    'Daniel Schön': 'Leadkosten für einen Trading-Coach von 12,00\u00A0€ auf 3,80\u00A0€ gesenkt (eine Reduzierung um 68%).',
    'Kader Ekici': 'Ganzheitliche Begleitung von A bis Z: Wir haben den gesamten Creative-Prozess Hand in Hand gestaltet und den Aufbau der erfolgreichen Werbekampagnen aktiv mitbegleitet.',
    'MSC': 'Konzeption und exklusive Videoproduktion in Kooperation mit dem Kölner Zoo zum „Tag der Meere“ zur emotionalen Inszenierung des Nachhaltigkeits-Engagements von MSC.',
    'Etmanus': 'Erfolgreiche Vermarktung eines hochpreisigen Franchise-Modells: Durch strategische Social Ads und Brand-Storytelling neue Partner für komplette Store-Standorte gewonnen.'
};

let currentClientVideos = [];
let currentVideoIndex = 0;
let currentClientName = '';

function openPortfolioVideo(clientName) {
    if (!portfolioModal || !portfolioVideoPlayer || !portfolioVideoTitle) return;
    
    currentClientName = clientName;
    currentClientVideos = clientVideos[clientName] || [];
    currentVideoIndex = 0;
    
    updateModalVideo();
    
    portfolioModal.classList.add('show');
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
}

function updateModalVideo() {
    if (!currentClientVideos || currentClientVideos.length === 0) return;
    
    const currentVideo = currentClientVideos[currentVideoIndex];
    portfolioVideoTitle.textContent = `Ad Creative für ${currentClientName}`;
    
    // Update Subtitle/Category label to case study description
    const subtitleEl = document.getElementById('portfolioVideoSubtitle');
    if (subtitleEl) {
        subtitleEl.textContent = clientDescriptions[currentClientName] || '';
    }
    
    // Set video source
    portfolioVideoPlayer.src = currentVideo.src;
    
    // Navigation items DOM references
    const prevBtn = document.getElementById('modalPrevBtn');
    const nextBtn = document.getElementById('modalNextBtn');
    const indicatorContainer = document.getElementById('videoIndicatorContainer');
    
    // If client has more than 1 video, show navigation controls
    if (currentClientVideos.length > 1) {
        if (prevBtn) prevBtn.style.display = 'flex';
        if (nextBtn) nextBtn.style.display = 'flex';
        if (indicatorContainer) indicatorContainer.style.display = 'flex';
        
        // Enable/Disable buttons based on index
        if (prevBtn) prevBtn.disabled = (currentVideoIndex === 0);
        if (nextBtn) nextBtn.disabled = (currentVideoIndex === currentClientVideos.length - 1);
        
        // Render indicator pills
        updateIndicatorPills();
    } else {
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        if (indicatorContainer) indicatorContainer.style.display = 'none';
    }
    
    // Play automatically
    portfolioVideoPlayer.play().catch(err => {
        console.warn("Portfolio video autoplay blocked or source missing:", err);
    });
}

function updateIndicatorPills() {
    const indicatorContainer = document.getElementById('videoIndicatorContainer');
    if (!indicatorContainer) return;
    
    let html = '';
    currentClientVideos.forEach((video, idx) => {
        const isActive = (idx === currentVideoIndex) ? 'active' : '';
        const label = (idx === 0) ? 'Kundenstimme' : 'Fertiges Video';
        html += `<span class="video-indicator-pill ${isActive}" onclick="switchModalVideo(${idx})">${label}</span>`;
    });
    indicatorContainer.innerHTML = html;
}

function prevModalVideo() {
    if (currentVideoIndex > 0) {
        currentVideoIndex--;
        updateModalVideo();
    }
}

function nextModalVideo() {
    if (currentVideoIndex < currentClientVideos.length - 1) {
        currentVideoIndex++;
        updateModalVideo();
    }
}

function switchModalVideo(index) {
    if (index >= 0 && index < currentClientVideos.length) {
        currentVideoIndex = index;
        updateModalVideo();
    }
}

function closePortfolioVideo() {
    if (!portfolioModal || !portfolioVideoPlayer) return;
    
    portfolioModal.classList.remove('show');
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
    
    // Pause playback and clear source
    portfolioVideoPlayer.pause();
    portfolioVideoPlayer.src = "";
}

// Close portfolio modal on backdrop click
if (portfolioModal) {
    portfolioModal.addEventListener('click', function(e) {
        if (e.target === portfolioModal) {
            closePortfolioVideo();
        }
    });
}

// ==========================================================================
// EXIT INTENT POPUP LOGIC
// ==========================================================================
const exitIntentModal = document.getElementById('exitIntentModal');
let hasShownExitIntent = false;

// Check if exit intent was already shown in this session
if (sessionStorage.getItem('exitIntentShown')) {
    hasShownExitIntent = true;
}

function openExitIntentModal() {
    if (hasShownExitIntent) return;
    
    // Check if other modals are open, don't overlap
    const bookingModalOpen = document.getElementById('bookingModal').classList.contains('show');
    const portfolioModalOpen = document.getElementById('portfolioVideoModal').classList.contains('show');
    if (bookingModalOpen || portfolioModalOpen) return;

    exitIntentModal.classList.add('show');
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    hasShownExitIntent = true;
    sessionStorage.setItem('exitIntentShown', 'true');
}

function closeExitIntentModal() {
    exitIntentModal.classList.remove('show');
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
}

function triggerExitCta() {
    closeExitIntentModal();
    // Delay slightly to open the booking modal smoothly
    setTimeout(() => {
        openBookingModal();
    }, 300);
}

// Desktop mouseleave trigger
document.addEventListener('mouseleave', function(e) {
    // Check if mouse left from the top of the viewport
    if (e.clientY < 50) {
        openExitIntentModal();
    }
});

// Mobile scroll trigger (75% scroll depth)
let scrollTriggered = false;
window.addEventListener('scroll', function() {
    if (hasShownExitIntent || scrollTriggered) return;
    
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (scrollHeight > 0) {
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        if (scrollPercentage > 75) {
            scrollTriggered = true;
            openExitIntentModal();
        }
    }
});

// Mobile timer fallback (45 seconds)
setTimeout(() => {
    if (!hasShownExitIntent) {
        openExitIntentModal();
    }
}, 45000);

// Close exit intent modal on backdrop click
if (exitIntentModal) {
    exitIntentModal.addEventListener('click', function(e) {
        if (e.target === exitIntentModal) {
            closeExitIntentModal();
        }
    });
}
