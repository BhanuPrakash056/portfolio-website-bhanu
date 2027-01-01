# Portfolio Website - Bhanu Prakash R

The portfolio and blog of Bhanu Prakash R, a static Next.js site.

Live at [bhanuprakash.co.in](https://bhanuprakash.co.in).

## Design

The home page tells a career as a scrolling story. Each chapter fills the screen with one colour and has one picture. The red block in every picture is one piece of work: it starts stuck and ends done.

- **Words:** edit `lib/resume.ts` to change chapters, projects, roles, skills, certifications and links.
- **Pictures:** `components/story-scenes.tsx`. A new chapter needs a picture with the same id as its `scene`.
- **Motion:** `app/story.css`. It is plain CSS that follows the scroll. Visitors who ask for reduced motion see the finished pictures. Browsers without scroll-driven animation play each picture once, when it comes into view.
- **Colours:** the palette and the shadcn theme are at the top of `app/globals.css`. Give a section a colour with `data-tone`.
- **Home page layout:** `app/home.css`.
- **Font:** Anek Latin, loaded in `app/layout.tsx`.

The buttons, badges, cards and phone menu are [shadcn/ui](https://ui.shadcn.com/) components in `components/ui`, restyled to match. Running `shadcn add` again on `button` or `badge` overwrites that styling.

## Tech stack

- [Next.js 16](https://nextjs.org/) with the App Router and static export
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Fumadocs](https://fumadocs.dev/) for the blog content
- [pnpm](https://pnpm.io/)

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/BhanuPrakash056/portfolio-website-bhanu.git
   cd portfolio-website-bhanu
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔨 Build & Deployment

### Build for Production

```bash
pnpm run build
```

### Preview Production Build

```bash
pnpm run preview
```

### Deploy to GitHub Pages

The project is configured for automatic deployment to GitHub Pages via GitHub Actions. Every push to the `main` branch triggers a deployment.

**Manual Deployment:**

1. Ensure GitHub Pages is enabled in repository settings
2. Set **Source** to "GitHub Actions"
3. Push to `main` branch or trigger workflow manually

## 📁 Project Structure

```
portfolio-website-bhanu/
├── app/
│   ├── blog/                 # Blog list, post page, styles and RSS feed
│   ├── globals.css           # Colours and shared styles
│   ├── home.css              # Home page styles
│   ├── story.css             # Chapter layout and motion
│   ├── layout.tsx            # Root layout with metadata
│   ├── page.tsx              # Main page component
│   └── sitemap.ts            # SEO sitemap
├── components/
│   ├── contact.tsx           # Contact section
│   ├── error-boundary.tsx    # Error boundary wrapper
│   ├── experience.tsx        # Roles and education
│   ├── footer.tsx            # Footer
│   ├── hackathon.tsx         # The hackathon project
│   ├── hero.tsx              # Opening
│   ├── navigation.tsx        # Header and phone menu
│   ├── projects.tsx          # Project cards
│   ├── skills.tsx            # Skills and certifications
│   ├── story.tsx             # The chapters
│   ├── story-scenes.tsx      # One picture per chapter
│   └── ui/                   # shadcn/ui components
├── content/
│   └── blog/                 # Blog posts (.mdx)
├── lib/
│   ├── blog.ts               # Loads posts and filters drafts
│   ├── resume.ts             # Story, projects, roles, skills and links
│   ├── performance.ts        # Performance utilities
│   └── utils.ts              # Helper functions
├── public/
│   └── robots.txt            # SEO robots file
├── .github/
│   └── workflows/
│       └── nextjs.yml        # GitHub Pages deployment workflow
├── next.config.mjs           # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
└── tsconfig.json             # TypeScript configuration
```

## ✍️ Writing a Blog Post

1. Add a file directly in `content/blog/`. The file name becomes the URL, so `content/blog/my-first-post.mdx` is published at `/blog/my-first-post/`.
2. Start the file with this frontmatter:

   ```yaml
   ---
   title: My first post
   description: One sentence for the blog list, search results and RSS feed.
   date: 2027-01-15
   draft: true
   ---
   ```

   | Field | Required | Notes |
   | --- | --- | --- |
   | `title` | Yes | Put quotes around it if it contains a colon |
   | `description` | Yes | Plain text |
   | `date` | Yes | `YYYY-MM-DD`. Posts are sorted by it. A future date does not delay publishing |
   | `draft` | No | `true` keeps the post off the live site. Defaults to `false` |

3. Run `pnpm dev` and open [http://localhost:3000/blog](http://localhost:3000/blog). Drafts are marked "Draft" and only show up here.
4. To publish, remove `draft: true` and push to `main`.

`content/blog/example.mdx` is a draft that shows how each element looks. This repository is public, so anyone can read a draft here once it is pushed. For images, put the file in `public/` and use `![Alt text](/my-image.png)`.

## 🎨 Customization

The chapters, projects, roles, skills, certifications and links are all in `lib/resume.ts`. The opening line is in `components/hero.tsx`.

### Metadata & SEO

Update `app/layout.tsx` for SEO optimization:

```typescript
export const metadata: Metadata = {
  title: "Your Name | Your Title",
  description: "Your description",
  // ...
};
```

## 📄 Scripts

- `pnpm run dev` - Start development server with Turbopack
- `pnpm run build` - Build for production
- `pnpm run start` - Start production server
- `pnpm run lint` - Run ESLint
- `pnpm run preview` - Build and preview locally

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/BhanuPrakash056/portfolio-website-bhanu/issues).

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Bhanu Prakash R**

- GitHub: [@BhanuPrakash056](https://github.com/BhanuPrakash056)
- LinkedIn: [bhanuprakash-r](https://linkedin.com/in/bhanuprakash-r)
- Email: bhanuprakashr129@gmail.com

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Icons from [Lucide](https://lucide.dev/)

---

⭐ Star this repo if you found it helpful!
