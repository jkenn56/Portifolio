document.addEventListener('DOMContentLoaded', function() {
    loadBlogPosts();
});

function loadBlogPosts() {
    const blogPostsContainer = document.getElementById('blog-posts-container'); // updated ID
    const noPostsMessage = document.querySelector('.blog-empty-message'); // updated selector

    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];

    if (posts.length === 0) {
        noPostsMessage.classList.remove('hidden');
        return;
    }

    noPostsMessage.classList.add('hidden');

    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    let html = '';
    posts.forEach(post => {
        const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        html += `
            <div class="blog-card">
                <div class="blog-header">
                    <h3 class="blog-title">${post.title}</h3>
                    <div class="blog-meta">
                        <span>${formattedDate}</span>
                        <span>${post.category || 'General'}</span>
                    </div>
                </div>
                <div class="blog-preview">
                    <p>${post.excerpt || post.content.substring(0, 150) + '...'}</p>
                </div>
                <div class="blog-footer">
                    <button class="read-more-btn">Read More</button>
                </div>
            </div>
        `;
    });

    blogPostsContainer.innerHTML = html;
}
let posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
posts.push({
    title: blogTitle,
    content: blogContent,
    date: new Date().toISOString(),
    category: blogCategory,
    excerpt: blogExcerpt,
    image: blogImageUrl
});
localStorage.setItem('blogPosts', JSON.stringify(posts));
