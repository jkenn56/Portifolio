document.addEventListener('DOMContentLoaded', function() {
    loadAllPosts();
    setupPostForm();
});

function loadAllPosts() {
    const postsContainer = document.getElementById('postsContainer');
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    
    if (posts.length === 0) {
        postsContainer.innerHTML = '<p>No posts yet.</p>';
        return;
    }
    
    let html = '';
    posts.forEach((post, index) => {
        html += `
        <div class="post-card" data-index="${index}">
            <h3>${post.title}</h3>
            <p>${post.date}</p>
            <p>${post.content.substring(0, 50)}...</p>
            <button class="edit-btn" data-index="${index}">Edit</button>
            <button class="delete-btn" data-index="${index}">Delete</button>
        </div>
        `;
    });
    
    postsContainer.innerHTML = html;
    
    // Add event listeners to buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            editPost(parseInt(this.dataset.index));
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            deletePost(parseInt(this.dataset.index));
        });
    });
}

function setupPostForm() {
    const form = document.getElementById('postForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('postTitle').value.trim();
        const date = document.getElementById('postDate').value;
        const content = document.getElementById('postContent').value.trim();
        
        if (!title || !date || !content) {
            alert('Please fill in all fields');
            return;
        }
        
        savePost({ title, date, content });
        form.reset();
        loadAllPosts();
    });
}

function savePost(post) {
    let posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    posts.push(post);
    localStorage.setItem('blogPosts', JSON.stringify(posts));
}

function editPost(index) {
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    const post = posts[index];
    
    if (!post) return;
    
    document.getElementById('postTitle').value = post.title;
    document.getElementById('postDate').value = post.date;
    document.getElementById('postContent').value = post.content;
    
    // Remove the old post
    posts.splice(index, 1);
    localStorage.setItem('blogPosts', JSON.stringify(posts));
    loadAllPosts();
}

function deletePost(index) {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    let posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    posts.splice(index, 1);
    localStorage.setItem('blogPosts', JSON.stringify(posts));
    loadAllPosts();
}