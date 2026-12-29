// Keeps the address /blog/ (and /blog/index.html) working on GitHub Pages.
import { copyFileSync } from 'node:fs';
copyFileSync('out/blog.html', 'out/blog/index.html');
