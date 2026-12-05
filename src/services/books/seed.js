// Demo catalogue (fictional titles and authors). Replace with the real API when it is ready.
const ago = (days) => new Date(Date.now() - days * 86400000).toISOString();

const book = (id, o) => ({
  subtitle: "", language: "English", status: "published", ownerId: "other", coverUrl: null,
  rating: 4.4, ratingCount: 40, reads: 300, sales: 40, tags: [], excerpt: [],
  fileName: `${id}.pdf`, fileSize: 1843200, createdAt: ago(10), updatedAt: ago(10), ...o, id,
});

export const SEED_BOOKS = [
  book(101, {
    title: "The Lagos Founder", subtitle: "Building a company where nothing is easy", author: "Ada Okonkwo", ownerId: "me",
    category: "Business & Finance", price: 3500, pages: 212, rating: 4.8, ratingCount: 126, reads: 2140, sales: 318, createdAt: ago(3),
    tags: ["startups", "leadership", "nigeria"],
    description: "A practical, story-driven guide to starting and scaling a business in Nigeria: raising money, hiring honestly, surviving unreliable infrastructure and still shipping. Packed with real decisions and what they cost.",
    excerpt: ["The first lesson of building in Lagos is that the plan you wrote in January will not survive March. The founders who last are not the ones with the best plan; they are the ones who adjust fastest.", "Cash is oxygen. Count it weekly, forecast it monthly, and never confuse a big order with money in the bank."],
  }),
  book(102, {
    title: "Whispers of the Harmattan", subtitle: "A novel", author: "Ada Okonkwo", ownerId: "me",
    category: "Fiction", price: 0, pages: 304, rating: 4.6, ratingCount: 88, reads: 1630, sales: 540, createdAt: ago(21),
    tags: ["novel", "family", "northern nigeria"],
    description: "When dust rolls in from the Sahara, a family in Kano must decide what to keep and what to let go. A tender, funny and quietly devastating novel about inheritance, silence and second chances.",
    excerpt: ["The harmattan arrived early that year, painting the morning the colour of weak tea. Maryam stood at the gate counting the hours until her brother's bus.", "Some things are carried in the body: the smell of burnt sugar, a lullaby half remembered, the way a door sounds when someone is about to leave."],
  }),
  book(103, {
    title: "Faith and Finance", subtitle: "Money lessons for believing households", author: "Ada Okonkwo", ownerId: "me", status: "draft",
    category: "Faith & Spirituality", price: 2500, pages: 148, rating: 0, ratingCount: 0, reads: 0, sales: 0, createdAt: ago(1),
    tags: ["budgeting", "giving"],
    description: "A short, honest guide to budgeting, saving, giving and debt, written for families who want their wallet and their values to agree.",
    excerpt: ["A budget is a plan for your money; giving is a plan for your heart. Both need a date and an amount."],
  }),
  book(104, {
    title: "Code Like a Lagosian", subtitle: "Pragmatic software engineering on a budget", author: "Tunde Bakare",
    category: "Technology", price: 4200, pages: 256, rating: 4.7, ratingCount: 210, reads: 3320, sales: 702, createdAt: ago(8),
    tags: ["programming", "career", "react"],
    description: "Offline-first design, flaky networks, power cuts and tiny budgets: the engineering habits that make software resilient anywhere. Includes a full project from idea to launch.",
    excerpt: ["Resilient software starts with a simple admission: the network will fail. Design every screen for the moment it does."],
  }),
  book(105, {
    title: "Little Ngozi and the Talking Drum", author: "Chioma Eze", category: "Children", price: 1500, pages: 36, rating: 4.9, ratingCount: 302, reads: 4100, sales: 880, createdAt: ago(40),
    tags: ["bedtime", "ages 4-8"],
    description: "Ngozi finds a drum that talks, and learns that every voice in the village matters. A rhythmic, richly illustrated picture book for ages 4 to 8.",
    excerpt: ["Gbim, gbim, gbim went the drum. Ngozi tilted her head. The drum was saying her name."],
  }),
  book(106, {
    title: "Seasons of the Soul", subtitle: "Poems", author: "Ifeoma Nwosu", category: "Poetry", price: 0, pages: 92, rating: 4.5, ratingCount: 64, reads: 980, sales: 210, createdAt: ago(15),
    tags: ["poetry", "reflection"],
    description: "Forty-two poems about grief, joy, migration and home, free to read for everyone.",
    excerpt: ["Every season asks something of us: to bloom, to burn, to wait."],
  }),
  book(107, {
    title: "Eat Well, Live Long", subtitle: "Nigerian foods for a healthy heart", author: "Dr. Halima Sule", category: "Health & Wellness", price: 3000, pages: 180, rating: 4.4, ratingCount: 97, reads: 1250, sales: 300, createdAt: ago(27),
    tags: ["nutrition", "recipes"],
    description: "Swap-friendly meal plans and recipes built around ofada, beans, vegetables and fish, with simple guidance on portions.",
    excerpt: ["You do not need to abandon your culture to eat healthier. You need better proportions."],
  }),
  book(108, {
    title: "The Quiet Rebellion", author: "Segun Adeyemi", category: "Biography", price: 3800, pages: 340, rating: 4.3, ratingCount: 51, reads: 760, sales: 175, createdAt: ago(55),
    tags: ["history", "memoir"],
    description: "The life of a village teacher who refused to stop teaching when the school closed, and the generation he quietly raised.",
    excerpt: ["He taught under a mango tree for eleven years. The tree is still there."],
  }),
  book(109, {
    title: "Mastering the WAEC Maths", subtitle: "Past questions, explained", author: "Mrs. Folake Adebayo", category: "Education", price: 0, pages: 264, rating: 4.6, ratingCount: 410, reads: 5800, sales: 2100, createdAt: ago(70),
    tags: ["waec", "exam prep", "mathematics"],
    description: "Ten years of WAEC mathematics questions, worked step by step, with tips for time management on exam day.",
    excerpt: ["Marks are lost to haste far more often than to difficulty. Read the question twice, then solve once."],
  }),
  book(110, {
    title: "Love in the Time of Traffic", author: "Kemi Adetiba-Cole", category: "Romance", price: 2000, pages: 220, rating: 4.2, ratingCount: 73, reads: 1100, sales: 260, createdAt: ago(12),
    tags: ["romance", "comedy"],
    description: "Two strangers share a stalled danfo on the Third Mainland Bridge, and neither is in a hurry for the traffic to clear.",
    excerpt: ["The bus had not moved in forty minutes, which was exactly forty minutes longer than Tola had planned to know him."],
  }),
];
