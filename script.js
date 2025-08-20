// Select DOM elements
const generateBtn = document.getElementById("generateBtn");
const youtubeUrl = document.getElementById("youtubeUrl");
const blogOutput = document.getElementById("blogOutput");
const savedBlogsList = document.getElementById("savedBlogs");

// Load saved blogs from localStorage on page load
let savedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
renderSavedBlogs();

// Function: Generate blog (demo text for now)
function generateBlog(url) {
  if (!url.trim()) {
    alert("Please enter a valid YouTube URL!");
    return;
  }

  // For now we mock it — later connect to backend
  const blogContent = `
    <h3>Generated Blog for: ${url}</h3>
    <p>This is a sample blog generated from the YouTube video link you entered.</p>
    <p>Later you can connect this with your backend to generate real blogs from transcripts.</p>
    <ul>
      <li>✅ Extract transcript</li>
      <li>✅ Summarize video</li>
      <li>✅ Generate SEO friendly blog</li>
    </ul>
  `;

  // Display blog
  blogOutput.innerHTML = blogContent;

  // Save it
  const blogEntry = { url, content: blogContent, date: new Date().toLocaleString() };
  savedBlogs.push(blogEntry);
  localStorage.setItem("blogs", JSON.stringify(savedBlogs));

  // Update list
  renderSavedBlogs();
}

// Function: Render saved blogs in sidebar/list
function renderSavedBlogs() {
  savedBlogsList.innerHTML = "";
  savedBlogs.forEach((blog, index) => {
    const li = document.createElement("li");
    li.textContent = `${blog.url} (${blog.date})`;
    li.addEventListener("click", () => {
      blogOutput.innerHTML = blog.content;
    });
    savedBlogsList.appendChild(li);
  });
}

// Event Listener
generateBtn.addEventListener("click", () => {
  generateBlog(youtubeUrl.value);
});



