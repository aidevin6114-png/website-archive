// Cosmic Archive - Main JavaScript

// Quotes Database
const quotes = [
    { text: "The universe is under no obligation to make sense to you.", author: "Neil deGrasse Tyson" },
    { text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan" },
    { text: "We are made of starstuff.", author: "Carl Sagan" },
    { text: "The good thing about science is that it's true whether or not you believe in it.", author: "Neil deGrasse Tyson" },
    { text: "Look up at the stars and not down at your feet.", author: "Stephen Hawking" },
    { text: "The universe is not only stranger than we imagine, it is stranger than we can imagine.", author: "Arthur C. Clarke" },
    { text: "Two things are infinite: the universe and human stupidity.", author: "Albert Einstein" },
    { text: "I have never let my schooling interfere with my education.", author: "Mark Twain" },
    { text: "The most beautiful experience we can have is the mysterious.", author: "Albert Einstein" },
    { text: "Imagination is more important than knowledge.", author: "Albert Einstein" },
    { text: "Space is for everybody. It's not just for a few people in science or math, or for a select group of astronauts.", author: "Christa McAuliffe" },
    { text: "The Earth is the cradle of humanity, but mankind cannot stay in the cradle forever.", author: "Konstantin Tsiolkovsky" },
    { text: "That's one small step for man, one giant leap for mankind.", author: "Neil Armstrong" },
    { text: "Science is a way of thinking much more than it is a body of knowledge.", author: "Carl Sagan" },
    { text: "The important thing is not to stop questioning.", author: "Albert Einstein" },
    { text: "Curiosity is the essence of human existence.", author: "Wernher von Braun" },
    { text: "The universe seems neither benign nor hostile, merely indifferent.", author: "Carl Sagan" },
    { text: "We choose to go to the moon in this decade and do the other things, not because they are easy, but because they are hard.", author: "John F. Kennedy" },
    { text: "The dreams of yesterday are the hopes of today and the reality of tomorrow.", author: "Wernher von Braun" },
    { text: "To confine our attention to terrestrial matters would be to limit the human spirit.", author: "Stephen Hawking" },
    { text: "The mind is not a vessel to be filled, but a fire to be kindled.", author: "Plutarch" },
    { text: "Astronomy compels the soul to look upwards and leads us from this world to another.", author: "Plato" },
    { text: "The nitrogen in our DNA, the calcium in our teeth, the iron in our blood, the carbon in our apple pies were made in the interiors of collapsing stars.", author: "Carl Sagan" },
    { text: "If you want to make an apple pie from scratch, you must first create the universe.", author: "Carl Sagan" },
    { text: "The universe is a pretty big place. If it's just us, seems like an awful waste of space.", author: "Carl Sagan" },
    { text: "Science flies you to the moon. Religion flies you into buildings.", author: "Victor Stenger" },
    { text: "The only way of discovering the limits of the possible is to venture a little way past them into the impossible.", author: "Arthur C. Clarke" },
    { text: "Any sufficiently advanced technology is indistinguishable from magic.", author: "Arthur C. Clarke" },
    { text: "When you are courting a nice girl an hour seems like a second. When you sit on a red-hot cinder a second seems like an hour. That's relativity.", author: "Albert Einstein" },
    { text: "Do not worry about your difficulties in mathematics. I can assure you mine are still greater.", author: "Albert Einstein" },
    { text: "The measure of intelligence is the ability to change.", author: "Albert Einstein" },
    { text: "Life is like riding a bicycle. To keep your balance you must keep moving.", author: "Albert Einstein" },
    { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Peace cannot be kept by force; it can only be achieved by understanding.", author: "Albert Einstein" },
    { text: "The only source of knowledge is experience.", author: "Albert Einstein" },
    { text: "Learn from yesterday, live for today, hope for tomorrow.", author: "Albert Einstein" },
    { text: "Logic will get you from A to B. Imagination will take you everywhere.", author: "Albert Einstein" },
    { text: "We cannot solve our problems with the same thinking we used when we created them.", author: "Albert Einstein" },
    { text: "The important thing is not to stop questioning. Curiosity has its own reason for existing.", author: "Albert Einstein" },
    { text: "The more I learn, the more I realize how much I don't know.", author: "Albert Einstein" },
    { text: "Education is what remains after one has forgotten what one has learned in school.", author: "Albert Einstein" },
    { text: "Try not to become a man of success, but rather try to become a man of value.", author: "Albert Einstein" },
    { text: "The world as we have created it is a process of our thinking. It cannot be changed without changing our thinking.", author: "Albert Einstein" },
    { text: "I speak to everyone in the same way, whether he is the garbage man or the president of the university.", author: "Albert Einstein" },
    { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
    { text: "The only thing that interferes with my learning is my education.", author: "Albert Einstein" },
    { text: "It is the supreme art of the teacher to awaken joy in creative expression and knowledge.", author: "Albert Einstein" },
    { text: "Anyone who has never made a mistake has never tried anything new.", author: "Albert Einstein" },
    { text: "The secret to creativity is knowing how to hide your sources.", author: "Albert Einstein" },
    { text: "The only reason for time is so that everything doesn't happen at once.", author: "Albert Einstein" },
    { text: "Reality is merely an illusion, albeit a very persistent one.", author: "Albert Einstein" }
];

// State management
let currentGalleryIndex = 0;
let currentQuoteIndex = 0;
let quoteHistory = [];
const galleryItems = document.querySelectorAll('.gallery-item');
const thumbnails = document.querySelectorAll('.thumbnail');
const totalGalleryItems = galleryItems.length;

// Gallery information (matches HTML order)
const galleryInfo = [
    { name: "Whirlpool Galaxy (M51)", index: 0 },
    { name: "Andromeda Galaxy (M31)", index: 1 },
    { name: "Pinwheel Galaxy (M101)", index: 2 },
    { name: "Black Eye Galaxy (M64)", index: 3 }
];

// Navigation functionality
function navigateTo(sectionId) {
    console.log('Navigating to:', sectionId);
    
    // Update navigation buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === sectionId) {
            btn.classList.add('active');
        }
    });
    
    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        console.log('Section activated:', sectionId);
    } else {
        console.error('Section not found:', sectionId);
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event listeners for navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const sectionId = btn.dataset.section;
        navigateTo(sectionId);
    });
});

// Gallery functionality
function updateGallery(index) {
    // Update main gallery items
    galleryItems.forEach((item, i) => {
        item.classList.remove('active');
        if (i === index) {
            item.classList.add('active');
        }
    });
    
    // Update thumbnails
    thumbnails.forEach((thumb, i) => {
        thumb.classList.remove('active');
        if (i === index) {
            thumb.classList.add('active');
        }
    });
    
    // Update counter
    const counter = document.querySelector('.gallery-counter');
    if (counter) {
        counter.textContent = `${index + 1} / ${totalGalleryItems}`;
    }
    
    currentGalleryIndex = index;
    
    // Log for debugging
    console.log(`Gallery updated to index ${index}: ${galleryInfo[index]?.name || 'Unknown'}`);
}

function nextGalleryItem() {
    const nextIndex = (currentGalleryIndex + 1) % totalGalleryItems;
    updateGallery(nextIndex);
}

function prevGalleryItem() {
    const prevIndex = (currentGalleryIndex - 1 + totalGalleryItems) % totalGalleryItems;
    updateGallery(prevIndex);
}

// Gallery event listeners
document.getElementById('nextBtn').addEventListener('click', nextGalleryItem);
document.getElementById('prevBtn').addEventListener('click', prevGalleryItem);

// Thumbnail click handlers
thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
        const index = parseInt(thumb.dataset.index);
        updateGallery(index);
    });
});

// Keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
    if (document.getElementById('gallery').classList.contains('active')) {
        if (e.key === 'ArrowRight') {
            nextGalleryItem();
        } else if (e.key === 'ArrowLeft') {
            prevGalleryItem();
        }
    }
});

// Quote functionality
function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

function displayQuote(quote) {
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    
    // Add fade-out effect
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = `— ${quote.author}`;
        
        // Add fade-in effect
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 300);
}

function addToQuoteHistory(quote) {
    // Add to beginning of history
    quoteHistory.unshift(quote);
    
    // Keep only last 5 quotes
    if (quoteHistory.length > 5) {
        quoteHistory.pop();
    }
    
    updateQuoteHistoryDisplay();
}

function updateQuoteHistoryDisplay() {
    const historyContainer = document.getElementById('quoteHistory');
    historyContainer.innerHTML = '';
    
    quoteHistory.forEach(quote => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <p>"${quote.text}"</p>
            <p class="author">— ${quote.author}</p>
        `;
        historyContainer.appendChild(historyItem);
    });
}

function newQuote() {
    const quote = getRandomQuote();
    displayQuote(quote);
    addToQuoteHistory(quote);
    currentQuoteIndex = quotes.indexOf(quote);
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
            // Fallback to clipboard
            copyToClipboard(shareText);
        });
    } else {
        // Fallback to clipboard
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

// Quote event listeners
document.getElementById('newQuoteBtn').addEventListener('click', newQuote);
document.getElementById('shareQuoteBtn').addEventListener('click', shareQuote);

// Initialize quote on page load
function initializeQuote() {
    const quote = getRandomQuote();
    displayQuote(quote);
    addToQuoteHistory(quote);
    currentQuoteIndex = quotes.indexOf(quote);
}

// Auto-rotate quote daily
function checkDailyQuote() {
    const lastQuoteDate = localStorage.getItem('lastQuoteDate');
    const today = new Date().toDateString();
    
    if (lastQuoteDate !== today) {
        const quote = getRandomQuote();
        displayQuote(quote);
        addToQuoteHistory(quote);
        localStorage.setItem('lastQuoteDate', today);
    }
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add transition styles for quote fade effect
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');

quoteText.style.transition = 'opacity 0.3s ease-in-out';
quoteAuthor.style.transition = 'opacity 0.3s ease-in-out';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeQuote();
    checkDailyQuote();
    
    // Add loading animation and error handling for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        
        img.addEventListener('error', () => {
            console.log('Image failed to load:', img.src);
            img.style.opacity = '0.5';
            img.alt = 'Image loading failed - please check your internet connection';
        });
        
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease-in-out';
    });
    
    // Debug: Log gallery setup
    console.log('Gallery items:', galleryItems.length);
    console.log('Thumbnails:', thumbnails.length);
    console.log('Gallery initialized successfully');
});

// Add touch swipe support for mobile gallery
let touchStartX = 0;
let touchEndX = 0;

const galleryContainer = document.querySelector('.gallery-container');

galleryContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

galleryContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextGalleryItem(); // Swipe left
        } else {
            prevGalleryItem(); // Swipe right
        }
    }
}

// Console easter egg
console.log('%c🚀 Welcome to Cosmic Archive!', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
console.log('%cExplore the universe through real NASA images and inspirational quotes.', 'color: #9b59b6; font-size: 14px;');