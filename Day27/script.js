const imageContainer = document.getElementById('image-container');
const loader = document.getElementById('loader');

// 1. API Config (Public Access Key)
const count = 10;
const apiKey = 'fepgOenP0C0Qch4EikkLtq5RPulNNAuzzEcrg54HSWM'; // You can get one at unsplash.com/developers
// For testing without a key, we can use a placeholder service:
const apiUrl = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&count=${count}`;

// 2. Fetch Images
async function getPhotos() {
    try {
        const response = await fetch(apiUrl);
        const photosArray = await response.json();
        displayPhotos(photosArray);
    } catch (error) {
        console.log("If you don't have an API key, check the console for instructions!");
    }
}

// 3. Display Images
function displayPhotos(photos) {
    photos.forEach((photo) => {
        const item = document.createElement('div');
        item.className = 'img-card mb-4 overflow-hidden rounded-xl bg-zinc-200';
        
        const img = document.createElement('img');
        img.src = photo.urls.regular;
        img.alt = photo.alt_description;
        img.className = 'w-full h-auto';
        
        // Only show the card after the image has actually loaded
        img.onload = () => item.classList.add('loaded');

        item.appendChild(img);
        imageContainer.appendChild(item);
    });
}

// 4. THE MAGIC: Intersection Observer
const observer = new IntersectionObserver((entries) => {
    // If the loader is visible (isIntersecting)
    if (entries[0].isIntersecting) {
        getPhotos(); // Fetch more!
    }
}, {
    rootMargin: '200px', // Trigger the fetch 200px before the user even hits the bottom
    threshold: 0.1
});

// Start watching the loader
observer.observe(loader);