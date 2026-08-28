// Cosmic Archive - Clean Modern JavaScript

// Quotes Database
const quotes = [
    { text: "The universe is under no obligation to make sense to you.", author: "Neil deGrasse Tyson" },
    { text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan" },
    { text: "We are made of starstuff.", author: "Carl Sagan" },
    { text: "The good thing about science is that it's true whether or not you believe in it.", author: "Neil deGrasse Tyson" },
    { text: "Look up at the stars and not down at your feet.", author: "Stephen Hawking" },
    { text: "The universe is not only stranger than we imagine, it is stranger than we can imagine.", author: "Arthur C. Clarke" },
    { text: "Two things are infinite: the universe and human stupidity.", author: "Albert Einstein" },
    { text: "Imagination is more important than knowledge.", author: "Albert Einstein" },
    { text: "The most beautiful experience we can have is the mysterious.", author: "Albert Einstein" },
    { text: "Space is for everybody. It's not just for a few people in science or math.", author: "Christa McAuliffe" },
    { text: "The Earth is the cradle of humanity, but mankind cannot stay in the cradle forever.", author: "Konstantin Tsiolkovsky" },
    { text: "That's one small step for man, one giant leap for mankind.", author: "Neil Armstrong" },
    { text: "Science is a way of thinking much more than it is a body of knowledge.", author: "Carl Sagan" },
    { text: "The important thing is not to stop questioning.", author: "Albert Einstein" },
    { text: "Curiosity is the essence of human existence.", author: "Wernher von Braun" },
    { text: "The universe seems neither benign nor hostile, merely indifferent.", author: "Carl Sagan" },
    { text: "We choose to go to the moon in this decade and do the other things, not because they are easy, but because they are hard.", author: "John F. Kennedy" },
    { text: "The dreams of yesterday are the hopes of today and the reality of tomorrow.", author: "Wernher von Braun" },
    { text: "To confine our attention to terrestrial matters would be to limit the human spirit.", author: "Stephen Hawking" },
    { text: "The mind is not a vessel to be filled, but a fire to be kindled.", author: "Plutarch" }
];

// State Management
let currentSlide = 0;
let currentQuoteIndex = 0;
let slides = document.querySelectorAll('.gallery-slide');
let dots = document.querySelectorAll('.dot');
let totalSlides = slides.length;

// Navigation
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu
                navMenu.classList.remove('active');
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Smooth scroll
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Gallery Functionality
function initGallery() {
    console.log('Initializing gallery...');
    
    // Re-select elements
    slides = document.querySelectorAll('.gallery-slide');
    dots = document.querySelectorAll('.dot');
    totalSlides = slides.length;
    
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('galaxySearch');

    console.log('Gallery elements:', { slides: totalSlides, dots: dots.length, prevBtn, nextBtn });

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => changeSlide(-1));
        nextBtn.addEventListener('click', () => changeSlide(1));
    } else {
        console.error('Gallery buttons not found');
    }

    // Search functionality
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => performSearch(searchInput.value));
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    } else {
        console.error('Search elements not found');
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            changeSlide(-1);
        } else if (e.key === 'ArrowRight') {
            changeSlide(1);
        }
    });

    // Ensure first slide is active
    if (slides.length > 0) {
        slides[0].classList.add('active');
        if (dots.length > 0) {
            dots[0].classList.add('active');
        }
    }
    
    console.log('Gallery initialized successfully');
}

function changeSlide(direction) {
    // Update total slides in case new ones were added
    totalSlides = document.querySelectorAll('.gallery-slide').length;
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    updateGallery();
}

function goToSlide(index) {
    // Update total slides in case new ones were added
    totalSlides = document.querySelectorAll('.gallery-slide').length;
    currentSlide = index;
    updateGallery();
}

function updateGallery() {
    // Re-select elements to handle dynamic additions
    slides = document.querySelectorAll('.gallery-slide');
    dots = document.querySelectorAll('.dot');
    totalSlides = slides.length;
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });

    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });
}

// NASA API Search Functionality
async function performSearch(query) {
    const searchResults = document.getElementById('searchResults');
    const resultsGrid = document.getElementById('resultsGrid');
    
    if (!query.trim()) {
        alert('Please enter a search term');
        return;
    }
    
    // Show loading state
    searchResults.style.display = 'block';
    resultsGrid.innerHTML = '<div class="loading">Searching NASA database...</div>';
    
    try {
        // Search NASA Image and Video Library API
        const response = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`);
        
        if (!response.ok) {
            throw new Error(`NASA API returned ${response.status}`);
        }
        
        const data = await response.json();
        
        console.log('NASA API response:', data);
        
        if (!data.collection || !data.collection.items || data.collection.items.length === 0) {
            resultsGrid.innerHTML = '<div class="no-results">No results found. Try searching for "galaxy", "nebula", "star", or specific galaxy names like "Andromeda".</div>';
            return;
        }
        
        // Display results
        resultsGrid.innerHTML = '';
        
        data.collection.items.slice(0, 8).forEach((item, index) => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            
            // Get the best image URL
            let imageUrl = '';
            if (item.links && item.links.length > 0) {
                // Try to get a medium-sized image
                const mediumLink = item.links.find(link => link.rel === 'preview');
                imageUrl = mediumLink ? mediumLink.href : item.links[0].href;
            }
            
            const title = item.data[0].title;
            const description = item.data[0].description || 'No description available.';
            
            if (imageUrl) {
                resultItem.innerHTML = `
                    <img src="${imageUrl}" alt="${title}" loading="lazy">
                    <div class="result-item-info">
                        <h4>${title}</h4>
                        <p>${description.substring(0, 100)}...</p>
                    </div>
                `;
                
                // Click to view in main gallery
                resultItem.addEventListener('click', () => {
                    addToGallery(imageUrl, title, description);
                });
                
                resultsGrid.appendChild(resultItem);
            }
        });
        
        if (resultsGrid.children.length === 0) {
            resultsGrid.innerHTML = '<div class="no-results">No image results found. Try a different search term.</div>';
        }
        
        console.log(`Found ${data.collection.items.length} results for "${query}"`);
        
    } catch (error) {
        console.error('Search error:', error);
        resultsGrid.innerHTML = '<div class="no-results">Error searching NASA database. This might be due to CORS restrictions or API limitations. Try searching for terms like "galaxy", "nebula", or "andromeda".</div>';
    }
}

function addToGallery(imageUrl, title, description) {
    // Add search result to main gallery
    const galleryMain = document.querySelector('.gallery-main');
    const newSlide = document.createElement('div');
    newSlide.className = 'gallery-slide';
    newSlide.innerHTML = `
        <img src="${imageUrl}" alt="${title}" class="gallery-image">
        <div class="gallery-info">
            <h3>${title}</h3>
            <p>${description}</p>
        </div>
    `;
    
    galleryMain.appendChild(newSlide);
    
    // Update slide count and dots
    const newTotalSlides = document.querySelectorAll('.gallery-slide').length;
    const dotsContainer = document.querySelector('.gallery-dots');
    
    // Add new dot
    const newDot = document.createElement('span');
    newDot.className = 'dot';
    newDot.dataset.slide = newTotalSlides - 1;
    newDot.addEventListener('click', () => goToSlide(newTotalSlides - 1));
    dotsContainer.appendChild(newDot);
    
    // Go to new slide
    goToSlide(newTotalSlides - 1);
    
    // Hide search results
    document.getElementById('searchResults').style.display = 'none';
    
    console.log('Added to gallery:', title);
}

// Quotes Functionality
function initQuotes() {
    const newQuoteBtn = document.getElementById('newQuoteBtn');
    const shareQuoteBtn = document.getElementById('shareQuoteBtn');

    if (newQuoteBtn) {
        newQuoteBtn.addEventListener('click', displayNewQuote);
    }

    if (shareQuoteBtn) {
        shareQuoteBtn.addEventListener('click', shareQuote);
    }

    // Load initial quote
    displayNewQuote();
}

function displayNewQuote() {
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    // Get random quote
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    
    // Animate transition
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = `— ${quote.author}`;
        
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 300);
    
    currentQuoteIndex = randomIndex;
}

function shareQuote() {
    const quoteText = document.getElementById('quoteText').textContent;
    const quoteAuthor = document.getElementById('quoteAuthor').textContent;
    const shareText = `"${quoteText}" ${quoteAuthor} - Cosmic Archive`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Cosmic Quote',
            text: shareText
        }).catch(err => {
            console.log('Share failed:', err);
            copyToClipboard(shareText);
        });
    } else {
        copyToClipboard(shareText);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Quote copied to clipboard!');
    }).catch(err => {
        console.log('Failed to copy:', err);
        alert('Failed to copy quote. Please try again.');
    });
}

// Image Loading
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
            console.log('Image loaded successfully:', img.src);
        });
        
        img.addEventListener('error', () => {
            console.log('Image failed to load:', img.src);
            // Try to reload with a fallback
            img.style.opacity = '0.3';
            img.alt = 'Image loading failed - check internet connection';
            
            // Add a visual indicator
            img.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            img.style.minHeight = '200px';
        });
        
        // Initial state
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease-in-out';
    });
    
    console.log('Images initialized:', images.length);
}

// Smooth Scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Re-select elements after DOM is fully loaded
    slides = document.querySelectorAll('.gallery-slide');
    dots = document.querySelectorAll('.dot');
    totalSlides = slides.length;
    
    initNavigation();
    initGallery();
    initQuotes();
    initImageLoading();
    initSmoothScroll();
    
    console.log('🚀 Cosmic Archive initialized successfully!');
    console.log('Gallery slides:', totalSlides);
});

// Add transition styles for quote animation
const quoteTextElement = document.getElementById('quoteText');
const quoteAuthorElement = document.getElementById('quoteAuthor');

if (quoteTextElement && quoteAuthorElement) {
    quoteTextElement.style.transition = 'opacity 0.3s ease-in-out';
    quoteAuthorElement.style.transition = 'opacity 0.3s ease-in-out';
}