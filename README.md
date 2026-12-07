# Nova Core Bot Arena

A browser chess game from Nova Core Studios. Play White against a set of original bot personalities or create a custom opponent.

## Play locally
Open `index.html` in a modern browser with an internet connection. The chess rules library is loaded from esm.sh, so the first load needs network access.

## Features
- Legal chess moves powered by chess.js
- Check, checkmate, stalemate, draws, castling, en passant and promotion
- Beginner and intermediate bot opponents
- Custom bot name, avatar, difficulty and personality (saved in local browser storage)
- Move history, undo and restart
- Responsive layout for desktop and mobile

## Publish with GitHub Pages
The included workflow runs the automated rules tests. To publish, open **Settings → Pages**, choose **GitHub Actions** as the build and deployment source, and push to the `main` branch. The site will be available at the repository's GitHub Pages URL after the deployment workflow completes.

## Current limitations
This is an early playable release, not a grandmaster-strength engine. Beginner bots choose legal moves at random; Professor Check uses a small tactical heuristic. Custom bots change their personality and difficulty, not their underlying chess engine. Promotion currently defaults to a queen.