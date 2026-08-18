export const mockSubreddits = {
  reactjs: [
    { id: 'r1', title: 'React 19 is officially here! Loving the new Action hooks and Server Actions! 🚀', score: 950, ups: 950, num_comments: 142 },
    { id: 'r2', title: 'Vite + React is such a breath of fresh air compared to old Webpack setups. Highly recommend.', score: 820, ups: 820, num_comments: 89 },
    { id: 'r3', title: 'How do you handle global state in 2026? Context, Zustand, or Redux ToolKit?', score: 450, ups: 450, num_comments: 204 },
    { id: 'r4', title: 'Is it worth learning class components today? The documentation is a bit confusing.', score: 120, ups: 120, num_comments: 65 },
    { id: 'r5', title: 'Server components are incredibly frustrating. I keep getting "use client" errors and importing client components in server files.', score: -45, ups: 15, num_comments: 112 },
    { id: 'r6', title: 'Built a lightweight custom hook for managing intersection observers. Check it out!', score: 320, ups: 320, num_comments: 24 },
    { id: 'r7', title: 'React-router documentation is a complete disaster. Trying to configure nested routes took me 3 hours of debugging.', score: -120, ups: 40, num_comments: 87 },
    { id: 'r8', title: 'Showoff Saturday: I built a collaborative retro whiteboard in React and WebSockets!', score: 710, ups: 710, num_comments: 48 },
    { id: 'r9', title: 'Is anyone else experiencing weird re-renders with the new useTransition hook? Need advice.', score: -10, ups: 22, num_comments: 31 },
    { id: 'r10', title: 'React Compiler is going to change everything. No more manual useMemo or useCallback!', score: 880, ups: 880, num_comments: 92 }
  ],
  gaming: [
    { id: 'g1', title: 'This indie game looks absolutely stunning. The graphics and atmosphere are next level. 🎮', score: 1420, ups: 1420, num_comments: 310 },
    { id: 'g2', title: 'The new DLC update is a total rip-off. They are charging $40 for three mediocre skins and a 1-hour quest line.', score: -280, ups: 80, num_comments: 490 },
    { id: 'g3', title: 'I just completed my first ever no-hit run of Elden Ring! My hands are still shaking!', score: 3500, ups: 3500, num_comments: 620 },
    { id: 'g4', title: 'What is the best story-driven campaign game you have played in the last 5 years?', score: 890, ups: 890, num_comments: 1200 },
    { id: 'g5', title: 'The server lag in the tournament matches makes the game completely unplayable. Fix your servers!', score: -350, ups: 120, num_comments: 412 },
    { id: 'g6', title: 'A compilation of absolute cinema screenshots from Red Dead Redemption 2.', score: 2100, ups: 2100, num_comments: 180 },
    { id: 'g7', title: 'Which console are you planning to buy next? Or are you switching to PC gaming?', score: 150, ups: 150, num_comments: 540 },
    { id: 'g8', title: 'After 15 years, I finally got my dad to play Portal. He finished it in one sitting and loved every second!', score: 4800, ups: 4800, num_comments: 390 },
    { id: 'g9', title: 'The gaming industry is in a terrible state. Constant layoffs, unfinished releases, and endless microtransactions.', score: -820, ups: 320, num_comments: 870 },
    { id: 'g10', title: 'Check out this awesome custom retro game boy shell I painted for my sister\'s birthday!', score: 1750, ups: 1750, num_comments: 95 }
  ],
  programming: [
    { id: 'p1', title: 'Rust is making programming fun again. The compiler is like a strict but helpful tutor.', score: 1100, ups: 1100, num_comments: 340 },
    { id: 'p2', title: 'I have been maintaining a legacy COBOL database for 10 years, and it is a soul-crushing nightmare.', score: -450, ups: 180, num_comments: 520 },
    { id: 'p3', title: 'What is your favorite font and color theme for coding? Let\'s settle this.', score: 230, ups: 230, num_comments: 890 },
    { id: 'p4', title: 'Why is setting up Docker on Windows still so annoying and buggy? Absolute waste of time.', score: -180, ups: 75, num_comments: 234 },
    { id: 'p5', title: 'I wrote a CLI tool that automatically translates your legacy JS files to clean TypeScript!', score: 850, ups: 850, num_comments: 73 },
    { id: 'p6', title: 'Understanding the difference between synchronous and asynchronous code. A visual guide.', score: 560, ups: 560, num_comments: 44 },
    { id: 'p7', title: 'My company decided to rewrite our working Go backend in a trendy new framework and it\'s failing miserably.', score: -620, ups: 210, num_comments: 310 },
    { id: 'p8', title: 'Show HN: An open-source database engine built entirely in bash. (Mostly for fun)', score: 1400, ups: 1400, num_comments: 198 },
    { id: 'p9', title: 'Standardizing API error response formats across all microservices has saved our team hundreds of hours.', score: 920, ups: 920, num_comments: 82 },
    { id: 'p10', title: 'Is it normal to feel like you know absolutely nothing even after 8 years of professional software engineering?', score: 1800, ups: 1800, num_comments: 1100 }
  ],
  funny: [
    { id: 'f1', title: 'Me trying to write CSS rules on a Friday afternoon without destroying the header layout.', score: 4200, ups: 4200, num_comments: 180 },
    { id: 'f2', title: 'When the junior developer pushes straight to production and the site goes down, but it actually fixes a legacy bug.', score: 6800, ups: 6800, num_comments: 290 },
    { id: 'f3', title: 'My dog when he sees the mailman vs when he sees the roomba vacuum cleaning the kitchen.', score: 8200, ups: 8200, num_comments: 410 },
    { id: 'f4', title: 'A compilation of hilarious software bug reports that are actually features.', score: 3100, ups: 3100, num_comments: 140 },
    { id: 'f5', title: 'Me: "I will go to sleep early tonight." Also me at 3 AM: reading the Wikipedia page on the history of the synthetic cork.', score: 5400, ups: 5400, num_comments: 230 }
  ]
};

// Generates dummy posts for any user-inputted subreddits not in our predefined list
export const generateMockSubreddit = (name) => {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return [
    { id: 'm1', title: `Welcome to the active community of r/${cleanName}! We have a lot of great discussions here.`, score: 120, ups: 120, num_comments: 18 },
    { id: 'm2', title: `What are your absolute favorite resources for learning more about ${cleanName}? Let's compile a wiki list.`, score: 85, ups: 85, num_comments: 42 },
    { id: 'm3', title: `This new update for ${cleanName} is absolutely fantastic. They fixed all major bugs and improved load times!`, score: 210, ups: 210, num_comments: 31 },
    { id: 'm4', title: `Can we talk about how awful the moderation has been lately? Threads are being locked for no reason.`, score: -85, ups: 30, num_comments: 94 },
    { id: 'm5', title: `Check out this gorgeous conceptual design interface I crafted for our ${cleanName} project dashboard!`, score: 320, ups: 320, num_comments: 15 },
    { id: 'm6', title: `I am having a lot of trouble configuring my environment for ${cleanName}. Any guides out there?`, score: 15, ups: 15, num_comments: 23 },
    { id: 'm7', title: `This is a completely neutral discussion post regarding the current industry standards of ${cleanName}.`, score: 40, ups: 40, num_comments: 12 },
    { id: 'm8', title: `Why does everyone hate the new system? Honestly, it\'s not that bad if you give it a chance.`, score: -20, ups: 45, num_comments: 67 },
    { id: 'm9', title: `A quick reminder to keep all discussions in this subreddit respectful and aligned with community guidelines.`, score: 55, ups: 55, num_comments: 8 },
    { id: 'm10', title: `Amazing milestone! We just crossed 100k subscribers on r/${cleanName}! Thanks everyone! 🎂🎉`, score: 980, ups: 980, num_comments: 104 }
  ];
};
