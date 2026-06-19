import projectMS from '@/images/projects/projectMS.png'
import projectTM from '@/images/projects/projectTM.jpg'
import projectMR from '@/images/projects/projectMR.png'

export default [
    {
        id: 1,
        img: {
            src: projectMR,
            alt: "Screenshot of the Music Recommender song search and recommendation interface"
        },
        title: "Music Recommender",
        link: null,
        ghLink: "https://github.com/willwheatcroft/music-recommender",
        tech: [12, 6, 19, 23, 3, 14, 22, 26],
        desc: "Recommendation algorithm with custom scoring",
        fullDesc: "This is an web app allowing users to search for and seed up to four songs to find similar sounding tracks, with similarity scored out of 30. This uses the Last.FM API to get the song data and the iTunes API for searching tracks and cover art. Redis is used to cache the search results and cover art URL's and similar tracks."
    },
    {
        id: 2,
        img: {
            src: projectTM,
            alt: "Screenshot of the TrustMap mobile app showing an incident heatmap"
        },
        title: "TrustMap",
        link: null,
        ghLink: null,
        tech: [13, 2, 20, 23, 3, 18, 11, 21, 25],
        desc: 'A project for "Lets Hack For Good 2026"',
        fullDesc: `This project was created by a team of 4 including myself. The theme of this hackathon was to build technology to improve the lives of women. Our solution was TrustMap, a mobile app to make women's lives safer by visually highlighting recently reported incidents on an interactive heatmap. Users can anonymously report incidents and upvote existing reports. The app also features an AI chatbot using the Gemini API (Gemini 2.5 Flash).`
    },
    {
        id: 3,
        img: {
            src: projectMS,
            alt: "Screenshot of the Minesweeper Solver web app with a custom game board"
        },
        title: "Minesweeper Solver",
        link: "https://willwheatcroft.github.io/minesweeper-agent/",
        ghLink: "https://github.com/willwheatcroft/minesweeper-agent",
        tech: [1, 6],
        desc: "Agentic AI Solver for MineSweeper",
        fullDesc: `You can customise the minesweeper board and use several algorithms to see how each one solves the puzzle by stepping through turn-by-turn. Here are the following agents you can use:
        • CSP (Constraint satisfaction problem) Basic - Single-cell deduction only.
        • CSP + Subset - Same as CSP Basic but adds pairwise subset deduction. It catches patterns like 1-2-1 that single-cell CSP cannot resolve.
        • Backtracking - Same as CSP + Subset. If stuck, it performs a systematic search over all frontier cells (cells in at least one constraint).
        • Probabilistic - Same as CSP+Subset, but calculates mine probability for each unrevealed cell and picks the least likely to be a mine when stuck.
        
        You can also play it yourself and switch between different algorithms during a game.
        `
    }
]