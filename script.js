/**
 * Meme Generator Logic
 * Handles the button click event, fetches a random meme URL,
 * and updates the DOM to display the image.
 */

// DOM Elements
const memeBtn = document.getElementById('generate-btn');
const memeImage = document.getElementById('meme-image');
const memeDisplay = document.getElementById('meme-display');
const placeholderText = document.querySelector('.placeholder-text');

// A surprise mix of popular and funny memes for variety
// Using api.memegen.link for reliable, captioned memes
const memeUrls = [
    'https://api.memegen.link/images/fine/This_is_fine/I_am_okay_with_the_events_that_are_unfolding_currently.png',
    'https://api.memegen.link/images/woman-cat/Me_explaining_code/My_coworker.png',
    'https://api.memegen.link/images/exit/Work/Procrastination.png',
    'https://api.memegen.link/images/brain/Writing_code/Deleting_code/Writing_bugs.png',
    'https://api.memegen.link/images/cmm/Tabs_are_better_than_spaces/Change_my_mind.png',
    'https://api.memegen.link/images/leo/Cheers_to_that.png',
    'https://api.memegen.link/images/pablo/Waiting_for_compilation.png',
    'https://api.memegen.link/images/disastergirl/Unit_tests_passing/Production_database.png',
    'https://api.memegen.link/images/spongebob/I_tested_it_locally/i_TeStEd_It_LoCaLlY.png',
    'https://api.memegen.link/images/harold/When_the_demo_works/But_you_dont_know_why.png'
];

/**
 * Selects a random meme from the list and updates the page.
 * Includes a loading state and image preloading for better UX.
 */
function getRandomMeme() {
    // 1. Set loading state
    memeBtn.textContent = 'Loading...';
    memeBtn.disabled = true;

    // 2. Simulate a small processing delay (optional, for effect)
    setTimeout(() => {
        // 3. Pick a random URL
        const randomIndex = Math.floor(Math.random() * memeUrls.length);
        const newMemeUrl = memeUrls[randomIndex];

        // 4. Preload the image to prevent layout shifts/flickering
        const img = new Image();
        img.onload = () => {
            // 5. Update DOM once image is ready
            memeImage.src = newMemeUrl;
            memeImage.style.display = 'block';
            placeholderText.style.display = 'none';

            // Remove the dashed border styling
            memeDisplay.style.border = 'none';
            memeDisplay.style.background = 'transparent';

            // 6. Reset button state
            memeBtn.textContent = 'Another one!';
            memeBtn.disabled = false;
        };
        img.src = newMemeUrl;

    }, 400);
}

// Event Listener
memeBtn.addEventListener('click', getRandomMeme);

// Initialization log
console.log('Meme Generator initialized!');
