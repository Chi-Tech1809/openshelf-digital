/* OpenShelf demo catalogue. Add or edit books in this one file. */
window.LIBRARY_BOOKS = [
  {
    id: "quiet-morning",
    title: "The Quiet Morning",
    author: "Amara Nwosu",
    category: "Fiction",
    year: 2024,
    pages: 214,
    level: "Everyone",
    color: "sage",
    description: "A thoughtful story about family, fresh beginnings and the small decisions that shape a life. Follow a young woman as she returns home and discovers that familiar places can hold unexpected possibilities.",
    excerpt: "The town was still waking when Ada opened the old wooden windows. A cool breeze moved through the room, carrying the familiar smell of rain and bread from the market street. For the first time in years, she did not feel in a hurry. There was time to listen, to remember, and perhaps to begin again."
  },
  {
    id: "curious-minds",
    title: "Curious Minds",
    author: "Daniel Okafor",
    category: "Science",
    year: 2023,
    pages: 186,
    level: "Beginner friendly",
    color: "blue",
    description: "An accessible introduction to asking scientific questions, observing the world and testing ideas. Short chapters connect everyday experiences with the discoveries that help explain them.",
    excerpt: "Science begins with a question. Why does a shadow change shape? What makes the sky appear blue? A curious mind does not need to know every answer. It needs the patience to observe carefully, the courage to test an idea, and the willingness to learn from surprising results."
  },
  {
    id: "digital-skills",
    title: "Digital Skills for Everyone",
    author: "Chika Eze",
    category: "Technology",
    year: 2025,
    pages: 248,
    level: "Beginner",
    color: "indigo",
    description: "A practical guide to digital confidence, from understanding devices and online research to creating simple websites and protecting personal information.",
    excerpt: "Digital confidence is built one useful skill at a time. Start by understanding the tools you already use, then practise searching for reliable information, organising your files and communicating clearly. The goal is not to know every tool. It is to know how to keep learning."
  },
  {
    id: "money-map",
    title: "Your First Money Map",
    author: "Ifeanyi Bello",
    category: "Business",
    year: 2022,
    pages: 172,
    level: "Beginner",
    color: "gold",
    description: "A student-friendly introduction to budgeting, saving, setting goals and making thoughtful everyday money decisions.",
    excerpt: "A money plan does not have to be complicated. Begin by noticing where your money comes from and where it goes. When you understand the pattern, you can choose one small change that supports a goal that matters to you."
  },
  {
    id: "footprints-history",
    title: "Footprints in History",
    author: "Nneka Maduka",
    category: "History",
    year: 2021,
    pages: 302,
    level: "Everyone",
    color: "terracotta",
    description: "A lively journey through people, ideas and turning points that have shaped communities across generations.",
    excerpt: "History is more than a list of dates. It is the record of people making choices in the world they inherited. When we study their stories, we learn how communities changed, what they valued and how yesterday continues to influence today."
  },
  {
    id: "words-that-grow",
    title: "Words That Grow",
    author: "Miriam James",
    category: "Poetry",
    year: 2024,
    pages: 96,
    level: "Everyone",
    color: "rose",
    description: "A gentle collection of original poems about nature, courage, friendship and the beauty of ordinary moments.",
    excerpt: "A seed keeps its quiet promise\nunder the patient earth.\nNo applause, no bright announcement—\njust the steady work of becoming."
  },
  {
    id: "learning-how-to-learn",
    title: "Learning How to Learn",
    author: "Samuel Akin",
    category: "Education",
    year: 2025,
    pages: 160,
    level: "Student guide",
    color: "mint",
    description: "Study strategies for planning your time, taking useful notes, remembering ideas and approaching difficult topics with confidence.",
    excerpt: "Learning improves when you take an active role. Instead of reading a page again and again, pause and explain the main idea in your own words. Check what you remember, notice what is unclear, and return to those parts with a specific question."
  },
  {
    id: "people-who-build",
    title: "People Who Build",
    author: "Kelechi Obi",
    category: "Biography",
    year: 2020,
    pages: 228,
    level: "Everyone",
    color: "plum",
    description: "Profiles of imaginative people whose persistence, teamwork and ideas helped them make a positive difference.",
    excerpt: "Every meaningful achievement has a story behind it. Often the story includes false starts, helpful teachers, patient practice and a team willing to keep going. Looking closely at these journeys reminds us that progress is usually made in steps."
  },
  {
    id: "green-neighbourhood",
    title: "The Green Neighbourhood",
    author: "Tomi Adeyemi",
    category: "Environment",
    year: 2023,
    pages: 144,
    level: "Everyone",
    color: "forest",
    description: "Simple explanations of ecosystems, conservation and practical ways communities can care for their surroundings.",
    excerpt: "A healthy neighbourhood is connected to the life around it. Trees offer shade, insects help plants grow, and clean waterways support many forms of life. Small community projects can protect these connections and make shared spaces more welcoming."
  },
  {
    id: "beyond-the-stars",
    title: "Beyond the Stars",
    author: "David Mensah",
    category: "Science",
    year: 2024,
    pages: 205,
    level: "Intermediate",
    color: "night",
    description: "A friendly tour of planets, stars and the questions astronomers explore when studying the universe.",
    excerpt: "On a clear night, the sky can feel like an invitation. Each point of light is part of a much larger story, and some of the light began its journey long before people looked up to see it. Astronomy turns that wonder into careful investigation."
  },
  {
    id: "everyday-design",
    title: "Everyday Design Thinking",
    author: "Adaeze Clark",
    category: "Technology",
    year: 2026,
    pages: 192,
    level: "Beginner friendly",
    color: "coral",
    description: "Learn to understand a problem, explore ideas, build a simple version and improve it through feedback.",
    excerpt: "Good design starts with listening. Before choosing a solution, learn what people are trying to do and what makes the task difficult. A small test can reveal more than a long guess, especially when you are ready to improve your first idea."
  },
  {
    id: "garden-table",
    title: "Stories from the Garden Table",
    author: "Lola Peters",
    category: "Fiction",
    year: 2022,
    pages: 238,
    level: "Everyone",
    color: "orange",
    description: "An uplifting collection of connected stories about neighbours, shared meals and the friendships that grow over time.",
    excerpt: "On Saturdays, the garden table belonged to everyone. Someone brought fruit, another person brought a story, and the children always arrived with more questions than the adults could answer. Somehow, there was always room for one more chair."
  }
];

window.LIBRARY_CATEGORIES = [
  { name: "Fiction", icon: "✦", description: "Stories, novels and imaginative worlds." },
  { name: "Science", icon: "⚗", description: "Discoveries, nature and the world around us." },
  { name: "Technology", icon: "⌘", description: "Digital skills, computing and innovation." },
  { name: "Business", icon: "↗", description: "Ideas, money skills and entrepreneurship." },
  { name: "History", icon: "◷", description: "People, places and events from the past." },
  { name: "Poetry", icon: "❞", description: "Poems, language and creative expression." },
  { name: "Education", icon: "✎", description: "Study skills and lifelong learning." },
  { name: "Biography", icon: "◎", description: "Real-life journeys and inspiring profiles." },
  { name: "Environment", icon: "❧", description: "Nature, sustainability and conservation." }
];
