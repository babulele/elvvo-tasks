const posts = [
  {
    title: "JavaScript Tips for Cleaner Code",
    image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=900&q=80",
    description: "Simple patterns to make your JavaScript easier to read and maintain over time.",
    date: "2026-01-14",
    category: "Tech"
  },
  {
    title: "A Weekend in Kyoto",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80",
    description: "A practical guide to temples, local food, and moving around the city in two days.",
    date: "2026-02-02",
    category: "Travel"
  },
  {
    title: "5 Comfort Meals for Rainy Days",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80",
    description: "Quick recipes that are cozy, affordable, and easy to cook at home.",
    date: "2025-12-19",
    category: "Food"
  },
  {
    title: "Understanding CSS Grid in 10 Minutes",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
    description: "A short introduction to building responsive layouts with CSS Grid.",
    date: "2026-03-01",
    category: "Tech"
  },
  {
    title: "Street Markets You Should Visit in Bangkok",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c8dd0d5?auto=format&fit=crop&w=900&q=80",
    description: "Where to find great snacks, gifts, and lively evening spots in Bangkok.",
    date: "2025-11-03",
    category: "Travel"
  },
  {
    title: "How to Bake Soft Homemade Bread",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    description: "A beginner-friendly bread method with minimal tools and clear timing.",
    date: "2026-01-28",
    category: "Food"
  },
  {
    title: "Version Control Habits Every Developer Needs",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    description: "Commit message structure, branch strategy, and review routines that scale.",
    date: "2025-10-22",
    category: "Tech"
  },
  {
    title: "Packing Light for a 7-Day Trip",
    image: "https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&w=900&q=80",
    description: "What to carry, what to skip, and how to keep your bag organized.",
    date: "2025-09-11",
    category: "Travel"
  },
  {
    title: "Easy Salads That Are Actually Filling",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    description: "Protein-rich salad ideas with simple dressings and affordable ingredients.",
    date: "2026-02-18",
    category: "Food"
  }
];

const postsGrid = document.getElementById("postsGrid");
const categoryButtons = document.getElementById("categoryButtons");
const searchInput = document.getElementById("searchInput");
const postsPerPageSelect = document.getElementById("postsPerPage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageIndicator = document.getElementById("pageIndicator");

let currentCategory = "All";
let currentSearch = "";
let currentPage = 1;

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function getFilteredPosts() {
  return posts.filter((post) => {
    const categoryMatch = currentCategory === "All" || post.category === currentCategory;
    const titleMatch = post.title.toLowerCase().includes(currentSearch.toLowerCase());
    return categoryMatch && titleMatch;
  });
}

function renderPosts() {
  const filteredPosts = getFilteredPosts();
  const postsPerPage = Number(postsPerPageSelect.value);
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));

  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const start = (currentPage - 1) * postsPerPage;
  const visiblePosts = filteredPosts.slice(start, start + postsPerPage);

  if (visiblePosts.length === 0) {
    postsGrid.innerHTML = '<p class="empty-state">No posts found for this filter.</p>';
  } else {
    postsGrid.innerHTML = visiblePosts
      .map(
        (post) => `
          <article class="post-card">
            <img src="${post.image}" alt="${post.title}">
            <div class="post-content">
              <h3>${post.title}</h3>
              <p>${post.description}</p>
              <div class="post-meta">${post.category} | ${formatDate(post.date)}</div>
            </div>
          </article>
        `
      )
      .join("");
  }

  pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

categoryButtons.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  currentCategory = button.dataset.category;
  currentPage = 1;

  categoryButtons.querySelectorAll("button").forEach((btn) => btn.classList.remove("active"));
  button.classList.add("active");
  renderPosts();
});

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value.trim();
  currentPage = 1;
  renderPosts();
});

postsPerPageSelect.addEventListener("change", () => {
  currentPage = 1;
  renderPosts();
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage -= 1;
    renderPosts();
  }
});

nextBtn.addEventListener("click", () => {
  const filteredPosts = getFilteredPosts();
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / Number(postsPerPageSelect.value)));
  if (currentPage < totalPages) {
    currentPage += 1;
    renderPosts();
  }
});

renderPosts();
