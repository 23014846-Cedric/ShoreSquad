/**
 * ShoreSquad JavaScript Application
 * Interactive features for beach cleanup coordination
 */

// Application State
const ShoreSquad = {
    crew: {
        count: 0,
        events: 0,
        trashCollected: 0
    },
    weather: null,
    map: null,
    isInitialized: false
};

// Utility Functions
const Utils = {
    /**
     * Debounce function to limit API calls
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Format number with commas
     */
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    /**
     * Animate number counter
     */
    animateCounter(element, start, end, duration = 2000) {
        const range = end - start;
        const minTimer = 50;
        const stepTime = Math.abs(Math.floor(duration / range));
        const timer = Math.max(stepTime, minTimer);
        
        const startTime = new Date().getTime();
        const endTime = startTime + duration;
        
        function run() {
            const now = new Date().getTime();
            const remaining = Math.max((endTime - now) / duration, 0);
            const value = Math.round(end - (remaining * range));
            
            element.textContent = Utils.formatNumber(value);
            
            if (value === end) {
                return;
            }
            
            setTimeout(run, timer);
        }
        
        run();
    }
};

// Navigation Functionality
const Navigation = {
    init() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                const isExpanded = navMenu.classList.contains('active');
                navToggle.setAttribute('aria-expanded', isExpanded);
            });
            
            // Close menu when clicking on links
            navMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                });
            });
        }
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

// Weather Integration
const Weather = {
    apiKey: 'demo-key', // Replace with actual API key
    
    async getCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported'));
                return;
            }
            
            navigator.geolocation.getCurrentPosition(
                position => {
                    resolve({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    });
                },
                error => reject(error),
                {
                    enableHighAccuracy: true,
                    timeout: 5000,
                    maximumAge: 300000 // 5 minutes
                }
            );
        });
    },
    
    async fetchWeatherData(lat, lon) {
        try {
            // Demo data - replace with actual API call
            // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`);
            // const data = await response.json();
            
            // Demo weather data
            const demoData = {
                main: {
                    temp: 24,
                    feels_like: 26,
                    humidity: 65
                },
                weather: [{
                    main: 'Clear',
                    description: 'clear sky',
                    icon: '01d'
                }],
                wind: {
                    speed: 3.5,
                    deg: 180
                },
                name: 'Coastal Area'
            };
            
            return demoData;
        } catch (error) {
            console.error('Weather API error:', error);
            throw error;
        }
    },
    
    async init() {
        const weatherContainer = document.getElementById('weather-data');
        
        try {
            weatherContainer.innerHTML = '🌤️ Getting your location...';
            
            const location = await this.getCurrentLocation();
            weatherContainer.innerHTML = '🌤️ Fetching weather data...';
            
            const weatherData = await this.fetchWeatherData(location.lat, location.lon);
            this.displayWeather(weatherData);
            
        } catch (error) {
            console.error('Weather initialization error:', error);
            weatherContainer.innerHTML = `
                <div class="weather-error">
                    <p>🌊 Unable to get current weather</p>
                    <p class="weather-fallback">Perfect beach cleanup weather today!</p>
                    <button class="btn btn-outline" onclick="Weather.init()">Try Again</button>
                </div>
            `;
        }
    },
    
    displayWeather(data) {
        const weatherContainer = document.getElementById('weather-data');
        const temp = Math.round(data.main.temp);
        const condition = data.weather[0].main;
        const description = data.weather[0].description;
        const windSpeed = Math.round(data.wind.speed * 3.6); // Convert m/s to km/h
        const humidity = data.main.humidity;
        
        // Determine weather emoji
        const weatherEmoji = this.getWeatherEmoji(condition, data.weather[0].icon);
        
        // Determine cleanup suitability
        const suitability = this.getCleanupSuitability(temp, windSpeed, condition);
        
        weatherContainer.innerHTML = `
            <div class="weather-current">
                <div class="weather-main">
                    <span class="weather-emoji">${weatherEmoji}</span>
                    <div class="weather-temp">
                        <span class="temp-value">${temp}°C</span>
                        <span class="temp-desc">${description}</span>
                    </div>
                </div>
                
                <div class="weather-details">
                    <div class="weather-detail">
                        <span class="detail-label">💨 Wind:</span>
                        <span class="detail-value">${windSpeed} km/h</span>
                    </div>
                    <div class="weather-detail">
                        <span class="detail-label">💧 Humidity:</span>
                        <span class="detail-value">${humidity}%</span>
                    </div>
                </div>
                
                <div class="cleanup-suitability ${suitability.class}">
                    <p class="suitability-text">
                        <span class="suitability-icon">${suitability.icon}</span>
                        ${suitability.message}
                    </p>
                </div>
            </div>
        `;
        
        // Add CSS for weather display if not already added
        if (!document.querySelector('#weather-styles')) {
            const style = document.createElement('style');
            style.id = 'weather-styles';
            style.textContent = `
                .weather-current { text-align: left; }
                .weather-main { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
                .weather-emoji { font-size: 3rem; }
                .temp-value { font-size: 2rem; font-weight: bold; color: var(--ocean-blue); }
                .temp-desc { display: block; font-size: 0.9rem; color: var(--medium-gray); text-transform: capitalize; }
                .weather-details { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem; }
                .weather-detail { display: flex; justify-content: space-between; padding: 0.5rem; background-color: var(--light-gray); border-radius: var(--border-radius); }
                .detail-label { font-size: 0.9rem; }
                .detail-value { font-weight: 500; }
                .cleanup-suitability { padding: 1rem; border-radius: var(--border-radius); text-align: center; }
                .suitability-excellent { background-color: var(--eco-green); color: white; }
                .suitability-good { background-color: #FFC107; color: black; }
                .suitability-poor { background-color: var(--coral-orange); color: white; }
                .suitability-icon { font-size: 1.2rem; margin-right: 0.5rem; }
                .weather-error { text-align: center; }
                .weather-fallback { font-size: 0.9rem; color: var(--medium-gray); margin-bottom: 1rem; }
            `;
            document.head.appendChild(style);
        }
    },
    
    getWeatherEmoji(condition, icon) {
        const iconMap = {
            'Clear': '☀️',
            'Clouds': '☁️',
            'Rain': '🌧️',
            'Drizzle': '🌦️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Mist': '🌫️',
            'Fog': '🌫️'
        };
        return iconMap[condition] || '🌤️';
    },
    
    getCleanupSuitability(temp, windSpeed, condition) {
        let score = 0;
        
        // Temperature scoring (ideal range: 15-25°C)
        if (temp >= 15 && temp <= 25) score += 3;
        else if (temp >= 10 && temp <= 30) score += 2;
        else score += 1;
        
        // Wind scoring (ideal: < 15 km/h)
        if (windSpeed < 10) score += 3;
        else if (windSpeed < 20) score += 2;
        else score += 1;
        
        // Weather condition scoring
        if (condition === 'Clear') score += 3;
        else if (['Clouds', 'Mist'].includes(condition)) score += 2;
        else score += 1;
        
        if (score >= 8) {
            return {
                class: 'suitability-excellent',
                icon: '🌟',
                message: 'Excellent conditions for beach cleanup!'
            };
        } else if (score >= 6) {
            return {
                class: 'suitability-good',
                icon: '👍',
                message: 'Good conditions for cleanup with proper gear'
            };
        } else {
            return {
                class: 'suitability-poor',
                icon: '⚠️',
                message: 'Consider rescheduling for better conditions'
            };
        }
    }
};

// Map Functionality
const MapManager = {
    map: null,
    markers: [],
    
    init() {
        const mapContainer = document.getElementById('cleanup-map');
        
        // Check if Leaflet is available (would be loaded from CDN)
        if (typeof L === 'undefined') {
            this.displayFallback();
            return;
        }
        
        try {
            this.map = L.map('cleanup-map').setView([37.7749, -122.4194], 10);
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(this.map);
            
            this.addCleanupEvents();
            
        } catch (error) {
            console.error('Map initialization error:', error);
            this.displayFallback();
        }
    },
    
    displayFallback() {
        const mapContainer = document.getElementById('cleanup-map');
        mapContainer.innerHTML = `
            <div class="map-fallback-content">
                <h3>🗺️ Beach Cleanup Locations</h3>
                <div class="location-list">
                    <div class="location-item">
                        <h4>🏖️ Ocean Beach Cleanup</h4>
                        <p>📅 Saturday, Dec 7, 2025 - 9:00 AM</p>
                        <p>📍 Ocean Beach, San Francisco</p>
                        <p>👥 23 volunteers signed up</p>
                    </div>
                    <div class="location-item">
                        <h4>🌊 Baker Beach Community Clean</h4>
                        <p>📅 Sunday, Dec 8, 2025 - 10:00 AM</p>
                        <p>📍 Baker Beach, San Francisco</p>
                        <p>👥 15 volunteers signed up</p>
                    </div>
                    <div class="location-item">
                        <h4>🐚 Half Moon Bay Cleanup</h4>
                        <p>📅 Saturday, Dec 14, 2025 - 8:30 AM</p>
                        <p>📍 Half Moon Bay State Beach</p>
                        <p>👥 31 volunteers signed up</p>
                    </div>
                </div>
                <button class="btn btn-primary" onclick="MapManager.getUserLocation()">
                    📍 Find Events Near Me
                </button>
            </div>
        `;
        
        // Add styles for fallback
        if (!document.querySelector('#map-fallback-styles')) {
            const style = document.createElement('style');
            style.id = 'map-fallback-styles';
            style.textContent = `
                .map-fallback-content { padding: 2rem; text-align: center; }
                .location-list { display: grid; gap: 1rem; margin: 2rem 0; }
                .location-item { 
                    background: white; 
                    padding: 1.5rem; 
                    border-radius: var(--border-radius); 
                    box-shadow: var(--box-shadow); 
                    text-align: left;
                }
                .location-item h4 { margin-bottom: 0.5rem; color: var(--ocean-blue); }
                .location-item p { margin-bottom: 0.25rem; font-size: 0.9rem; }
            `;
            document.head.appendChild(style);
        }
    },
    
    addCleanupEvents() {
        const events = [
            { lat: 37.7594, lng: -122.5107, title: 'Ocean Beach Cleanup', date: 'Dec 7, 2025' },
            { lat: 37.7937, lng: -122.4804, title: 'Baker Beach Community Clean', date: 'Dec 8, 2025' },
            { lat: 37.4636, lng: -122.4286, title: 'Half Moon Bay Cleanup', date: 'Dec 14, 2025' }
        ];
        
        events.forEach(event => {
            const marker = L.marker([event.lat, event.lng])
                .addTo(this.map)
                .bindPopup(`<b>${event.title}</b><br>${event.date}`);
            
            this.markers.push(marker);
        });
    },
    
    getUserLocation() {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by this browser.');
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                alert(`Your location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}\n\nIn a real app, we'd show cleanup events near you!`);
            },
            (error) => {
                alert('Unable to get your location. Please enable location services.');
            }
        );
    }
};

// Crew Management
const CrewManager = {
    init() {
        this.loadCrewData();
        this.updateStats();
    },
    
    loadCrewData() {
        // Load from localStorage or use defaults
        const savedData = localStorage.getItem('shoresquad-crew');
        if (savedData) {
            try {
                Object.assign(ShoreSquad.crew, JSON.parse(savedData));
            } catch (error) {
                console.error('Error loading crew data:', error);
            }
        } else {
            // Demo data
            ShoreSquad.crew = {
                count: 12,
                events: 5,
                trashCollected: 87
            };
            this.saveCrewData();
        }
    },
    
    saveCrewData() {
        try {
            localStorage.setItem('shoresquad-crew', JSON.stringify(ShoreSquad.crew));
        } catch (error) {
            console.error('Error saving crew data:', error);
        }
    },
    
    updateStats() {
        const crewCountEl = document.getElementById('crew-count');
        const cleanupCountEl = document.getElementById('cleanup-count');
        const trashCollectedEl = document.getElementById('trash-collected');
        
        if (crewCountEl) {
            Utils.animateCounter(crewCountEl, 0, ShoreSquad.crew.count, 1500);
        }
        if (cleanupCountEl) {
            Utils.animateCounter(cleanupCountEl, 0, ShoreSquad.crew.events, 1800);
        }
        if (trashCollectedEl) {
            Utils.animateCounter(trashCollectedEl, 0, ShoreSquad.crew.trashCollected, 2100);
        }
    },
    
    addMember() {
        ShoreSquad.crew.count++;
        this.saveCrewData();
        this.updateStats();
    },
    
    addEvent() {
        ShoreSquad.crew.events++;
        this.saveCrewData();
        this.updateStats();
    },
    
    addTrash(amount) {
        ShoreSquad.crew.trashCollected += amount;
        this.saveCrewData();
        this.updateStats();
    }
};

// Global Functions (called from HTML)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function createCrew() {
    const crewName = prompt('What would you like to name your crew?');
    if (crewName && crewName.trim()) {
        alert(`🎉 "${crewName.trim()}" crew created! Start inviting friends to join your beach cleanup missions!`);
        CrewManager.addMember();
        
        // In a real app, this would create a crew in the database
        console.log('Creating crew:', crewName.trim());
    }
}

function joinCrew() {
    const availableCrews = [
        'Coastal Crusaders',
        'Wave Warriors',
        'Beach Guardians',
        'Ocean Heroes',
        'Tide Cleaners'
    ];
    
    const crewList = availableCrews.map((crew, index) => `${index + 1}. ${crew}`).join('\n');
    const choice = prompt(`Choose a crew to join:\n\n${crewList}\n\nEnter the number (1-5):`);
    
    if (choice && choice >= 1 && choice <= 5) {
        const selectedCrew = availableCrews[choice - 1];
        alert(`🌊 Welcome to ${selectedCrew}! Check your email for cleanup event notifications.`);
        CrewManager.addMember();
        
        // In a real app, this would join the user to the selected crew
        console.log('Joining crew:', selectedCrew);
    }
}

// Performance and Accessibility
const PerformanceManager = {
    init() {
        // Lazy load images
        this.setupLazyLoading();
        
        // Preload critical resources
        this.preloadCriticalResources();
        
        // Setup intersection observer for animations
        this.setupScrollAnimations();
        
        // Setup service worker for PWA functionality
        this.setupServiceWorker();
    },
    
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for browsers without IntersectionObserver
            images.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            });
        }
    },
    
    preloadCriticalResources() {
        // Preload fonts
        const fontLink = document.createElement('link');
        fontLink.rel = 'preload';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap';
        fontLink.as = 'style';
        document.head.appendChild(fontLink);
    },
    
    setupScrollAnimations() {
        const animatedElements = document.querySelectorAll('.stat-card, .weather-card, .about-content');
        
        if ('IntersectionObserver' in window) {
            const animationObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, { threshold: 0.1 });
            
            animatedElements.forEach(el => {
                el.classList.add('animate-ready');
                animationObserver.observe(el);
            });
        }
    },
    
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered:', registration);
                })
                .catch(error => {
                    console.log('SW registration failed:', error);
                });
        }
    }
};

// Main Application Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    Navigation.init();
    CrewManager.init();
    PerformanceManager.init();
    
    // Initialize weather with a slight delay to improve perceived performance
    setTimeout(() => {
        Weather.init();
    }, 500);
    
    // Initialize map with a delay for better loading experience
    setTimeout(() => {
        MapManager.init();
    }, 1000);
    
    // Set initialization flag
    ShoreSquad.isInitialized = true;
    
    // Add some fun console messages for developers
    console.log('🌊 ShoreSquad app loaded! Ready to clean some beaches! 🏖️');
    console.log('💡 Pro tip: Open the developer tools to see the app in action!');
    
    // Track page load time
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loadTime = Math.round(performance.now());
                console.log(`⚡ Page loaded in ${loadTime}ms`);
            }, 0);
        });
    }
});

// Error Handling
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    
    // In a production app, you would send this to an error tracking service
    // errorTracker.log(event.error);
});

// Keyboard Navigation Support
document.addEventListener('keydown', (event) => {
    // Add keyboard shortcuts for better accessibility
    if (event.altKey) {
        switch (event.key) {
            case '1':
                event.preventDefault();
                scrollToSection('home');
                break;
            case '2':
                event.preventDefault();
                scrollToSection('map');
                break;
            case '3':
                event.preventDefault();
                scrollToSection('weather');
                break;
            case '4':
                event.preventDefault();
                scrollToSection('crew');
                break;
            case '5':
                event.preventDefault();
                scrollToSection('about');
                break;
        }
    }
});

// Export for testing purposes (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ShoreSquad,
        Utils,
        Navigation,
        Weather,
        MapManager,
        CrewManager,
        PerformanceManager
    };
}