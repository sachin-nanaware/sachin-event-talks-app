const fs = require('fs');
const path = require('path');

const talksData = [
  {
    id: 'talk-1',
    time: '10:00 AM - 11:00 AM',
    title: 'The Future of AI in Software Development',
    speakers: ['Dr. Alan Turing'],
    category: ['AI', 'Software Engineering', 'Future Trends'],
    description: 'Explore how artificial intelligence is reshaping the landscape of software development, from automated code generation to intelligent debugging.'
  },
  {
    id: 'talk-2',
    time: '11:10 AM - 12:10 AM',
    title: 'Demystifying Quantum Computing for Developers',
    speakers: ['Dr. Marie Curie'],
    category: ['Quantum Computing', 'Physics', 'Emerging Tech'],
    description: 'An approachable introduction to the principles of quantum computing and its potential impact on complex problem-solving for everyday developers.'
  },
  {
    id: 'talk-3',
    time: '12:20 PM - 01:20 PM',
    title: 'Securing Your Cloud Native Applications',
    speakers: ['Mr. Linus Torvalds', 'Ms. Grace Hopper'],
    category: ['Security', 'Cloud', 'DevOps'],
    description: 'Best practices and essential strategies for safeguarding your applications deployed in cloud-native environments.'
  },
  {
    id: 'lunch',
    time: '01:20 PM - 02:20 PM',
    title: 'Lunch Break',
    description: 'Enjoy a delicious lunch and network with fellow attendees!',
    isBreak: true
  },
  {
    id: 'talk-4',
    time: '02:20 PM - 03:20 PM',
    title: 'Advanced JavaScript Patterns and Performance',
    speakers: ['Ms. Brenda Eich'],
    category: ['JavaScript', 'Web Development', 'Performance'],
    description: 'Dive deep into advanced JavaScript patterns and techniques to write more efficient and maintainable code for high-performance web applications.'
  },
  {
    id: 'talk-5',
    time: '03:30 PM - 04:30 PM',
    title: 'Building Scalable Microservices with Node.js',
    speakers: ['Mr. James Gosling'],
    category: ['Node.js', 'Microservices', 'Backend'],
    description: 'Learn how to design, develop, and deploy scalable microservices using Node.js, covering API design, data consistency, and deployment strategies.'
  },
  {
    id: 'talk-6',
    time: '04:40 PM - 05:40 PM',
    title: 'The Road to Web3: Blockchain and Decentralized Apps',
    speakers: ['Dr. Gavin Wood'],
    category: ['Blockchain', 'Web3', 'Decentralized Applications'],
    description: 'Understand the fundamentals of blockchain technology and how to start building decentralized applications (dApps) for the next generation of the internet.'
  }
];

const generateHtml = (data) => {
  const talkCards = data.map(talk => {
    if (talk.isBreak) {
      return `
        <div class="talk-card break-card" id="${talk.id}">
          <div class="talk-time">${talk.time}</div>
          <h3 class="talk-title">${talk.title}</h3>
          <p class="talk-description">${talk.description}</p>
        </div>
      `;
    } else {
      const categories = talk.category.map(cat => `<span class="category-tag">${cat}</span>`).join('');
      const speakers = talk.speakers.join(' & ');
      return `
        <div class="talk-card" id="${talk.id}" data-categories="${talk.category.map(c => c.toLowerCase()).join(' ')}">
          <div class="talk-time">${talk.time}</div>
          <h3 class="talk-title">${talk.title}</h3>
          <p class="talk-speakers">Speakers: ${speakers}</p>
          <div class="talk-categories">Categories: ${categories}</div>
          <p class="talk-description">${talk.description}</p>
        </div>
      `;
    }
  }).join('');

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Technical Talks Event Schedule</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 0;
                background-color: #f4f4f4;
                color: #333;
            }
            .container {
                max-width: 900px;
                margin: 20px auto;
                background-color: #fff;
                padding: 20px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                border-radius: 8px;
            }
            h1 {
                text-align: center;
                color: #0056b3;
                margin-bottom: 30px;
            }
            .search-bar {
                margin-bottom: 20px;
                text-align: center;
            }
            .search-bar label {
                font-weight: bold;
                margin-right: 10px;
            }
            .search-bar input[type="text"] {
                padding: 10px;
                width: 70%;
                max-width: 400px;
                border: 1px solid #ddd;
                border-radius: 4px;
                font-size: 16px;
            }
            .talk-card {
                background-color: #e9f5ff;
                border: 1px solid #cce5ff;
                border-left: 5px solid #007bff;
                margin-bottom: 15px;
                padding: 15px;
                border-radius: 5px;
                transition: transform 0.2s ease, opacity 0.2s ease;
            }
            .talk-card.hidden {
                display: none;
            }
            .talk-card:hover {
                transform: translateY(-3px);
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
            .break-card {
                background-color: #fff3cd;
                border: 1px solid #ffeeba;
                border-left: 5px solid #ffc107;
                text-align: center;
                font-style: italic;
                color: #664d03;
            }
            .talk-time {
                font-weight: bold;
                color: #0056b3;
                margin-bottom: 5px;
            }
            .talk-title {
                margin-top: 0;
                color: #007bff;
            }
            .talk-speakers {
                font-size: 0.9em;
                color: #666;
                margin-bottom: 10px;
            }
            .talk-categories {
                margin-bottom: 10px;
            }
            .category-tag {
                display: inline-block;
                background-color: #007bff;
                color: white;
                padding: 4px 8px;
                border-radius: 3px;
                font-size: 0.8em;
                margin-right: 5px;
                margin-bottom: 5px;
            }
            .talk-description {
                font-size: 0.95em;
                line-height: 1.5;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Technical Talks Event Schedule</h1>
            <div class="search-bar">
                <label for="categorySearch">Filter by Category:</label>
                <input type="text" id="categorySearch" placeholder="e.g., AI, Security, Node.js">
            </div>
            <div id="schedule">
                ${talkCards}
            </div>
        </div>

        <script>
            document.addEventListener('DOMContentLoaded', () => {
                const searchInput = document.getElementById('categorySearch');
                const talkCards = document.querySelectorAll('.talk-card');

                searchInput.addEventListener('input', (event) => {
                    const searchTerm = event.target.value.toLowerCase().trim();

                    talkCards.forEach(card => {
                        // Skip break cards from category search
                        if (card.classList.contains('break-card')) {
                            card.classList.remove('hidden'); // Always show break cards
                            return;
                        }

                        const categories = card.dataset.categories; // Get space-separated categories
                        
                        if (searchTerm === '' || categories.includes(searchTerm)) {
                            card.classList.remove('hidden');
                        } else {
                            card.classList.add('hidden');
                        }
                    });
                });
            });
        </script>
    </body>
    </html>
  `;
};

const htmlOutput = generateHtml(talksData);
const outputPath = path.join(__dirname, 'index.html');

fs.writeFileSync(outputPath, htmlOutput, 'utf8');
console.log(`Generated ${outputPath}`);
