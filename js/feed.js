// Sample Data and Feed Rendering
const storiesContainer = document.getElementById('stories');
const feedContainer = document.getElementById('feed');
const suggestionsContainer = document.getElementById('suggestions');

const SAMPLE_DATA = {
    stories: [
        { username: 'traveler_sam', img: 'https://i.pravatar.cc/150?u=1' },
        { username: 'chef_mario', img: 'https://i.pravatar.cc/150?u=2' },
        { username: 'tech_guru', img: 'https://i.pravatar.cc/150?u=3' },
        { username: 'nature_vibe', img: 'https://i.pravatar.cc/150?u=4' },
        { username: 'fit_emma', img: 'https://i.pravatar.cc/150?u=5' }
    ],
    posts: [
        {
            user: 'traveler_sam',
            avatar: 'https://i.pravatar.cc/150?u=1',
            location: 'Bali, Indonesia',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800',
            likes: '1,240',
            caption: 'Lost in paradise... 🌴 #travel #bali #vibes'
        },
        {
            user: 'tech_guru',
            avatar: 'https://i.pravatar.cc/150?u=3',
            location: 'San Francisco',
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800',
            likes: '856',
            caption: 'Late night setup looking clean. ✨ #coding #setup #developer'
        }
    ]
};

function renderStories() {
    if (!storiesContainer) return;
    storiesContainer.innerHTML = SAMPLE_DATA.stories.map(s => `
        <div class="flex flex-shrink-0 flex-col items-center gap-1 cursor-pointer">
            <div class="rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px]">
                <div class="rounded-full bg-white p-[2px]">
                    <img src="${s.img}" class="h-14 w-14 rounded-full border">
                </div>
            </div>
            <span class="text-[11px] text-gray-500 max-w-[64px] truncate">${s.username}</span>
        </div>
    `).join('');
}

function renderFeed() {
    if (!feedContainer) return;
    feedContainer.innerHTML = SAMPLE_DATA.posts.map((p, idx) => `
        <div class="mb-4 border-b pb-4">
            <div class="flex items-center justify-between py-2">
                <div class="flex items-center gap-3">
                    <img src="${p.avatar}" class="h-8 w-8 rounded-full border">
                    <div class="flex flex-col">
                        <span class="text-sm font-semibold">${p.user}</span>
                        <span class="text-[11px] text-gray-500">${p.location}</span>
                    </div>
                </div>
                <i data-lucide="more-horizontal" class="h-5 w-5 cursor-pointer"></i>
            </div>
            <img src="${p.image}" class="aspect-square w-full rounded-sm border object-cover cursor-pointer" ondblclick="toggleLike(${idx})">
            <div class="py-3">
                <div class="flex gap-4 mb-2">
                    <i data-lucide="heart" id="like-icon-${idx}" onclick="toggleLike(${idx})" class="h-6 w-6 cursor-pointer hover:text-red-500 transition-colors"></i>
                    <i data-lucide="message-circle" class="h-6 w-6 cursor-pointer"></i>
                    <i data-lucide="send" class="h-6 w-6 cursor-pointer"></i>
                </div>
                <p class="text-sm font-bold mb-1" id="likes-count-${idx}">${p.likes} likes</p>
                <p class="text-sm">
                    <span class="font-bold mr-2">${p.user}</span>
                    ${p.caption}
                </p>
                <p class="text-xs text-gray-400 mt-2 cursor-pointer">View all 12 comments</p>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

window.toggleLike = function(idx) {
    const icon = document.getElementById(`like-icon-${idx}`);
    const countEl = document.getElementById(`likes-count-${idx}`);
    if (!icon || !countEl) return;

    const isLiked = icon.classList.contains('fill-red-500');
    let currentLikes = parseInt(countEl.innerText.replace(/,/g, ''));
    
    if (isLiked) {
        icon.classList.remove('fill-red-500', 'text-red-500');
        icon.classList.add('text-gray-800');
        currentLikes--;
    } else {
        icon.classList.add('fill-red-500', 'text-red-500');
        icon.classList.remove('text-gray-800');
        currentLikes++;
        
        // Add a small scale animation effect
        icon.style.transform = 'scale(1.2)';
        setTimeout(() => icon.style.transform = 'scale(1)', 100);
    }
    countEl.innerText = `${currentLikes.toLocaleString()} likes`;
};

function renderSuggestions() {
    if (!suggestionsContainer) return;
    suggestionsContainer.innerHTML = [1,2,3,4,5].map(i => `
        <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
                <img src="https://i.pravatar.cc/150?u=s${i}" class="h-8 w-8 rounded-full border">
                <div class="flex flex-col">
                    <span class="text-xs font-semibold">suggested_user_${i}</span>
                    <span class="text-[10px] text-gray-400">Followed by a friend</span>
                </div>
            </div>
            <button class="text-xs font-bold text-[#0095f6]">Follow</button>
        </div>
    `).join('');
}

renderStories();
renderFeed();
renderSuggestions();
