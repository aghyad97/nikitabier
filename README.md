# Nikita Bier's X Success Guide

A comprehensive website showcasing the best tips and strategies from Nikita Bier (@nikitabier) for growing on X and appearing more in feeds.

## Adding New Tips

To add new tips, simply edit the `lib/tips-data.ts` file:

```typescript
{
  id: 'unique-tip-id',
  title: 'Your Tip Title',
  content: 'The detailed content of your tip...',
  category: 'Content Creation', // Choose from existing categories
  type: 'tip', // 'tip' or 'avoid'
  tags: ['tag1', 'tag2', 'tag3'] // Optional tags for filtering
}
```

### Adding New Categories

To add a new category:

1. Add the category name to the `categories` array in `lib/tips-data.ts`
2. The filtering system will automatically pick it up

### Tip Types

- **tip**: Positive advice and strategies (green checkmark)
- **avoid**: Things to avoid or common mistakes (red X)

## Getting Started

1. Install dependencies:

   ```bash
   bun install
   ```

2. Run the development server:

   ```bash
   bun run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
nikitabier/
├── app/
│   ├── page.tsx          # Main page component
│   ├── layout.tsx        # Root layout with metadata
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── tip-card.tsx      # Individual tip card component
│   └── tip-filters.tsx   # Filter sidebar component
├── lib/
│   ├── utils.ts          # Utility functions
│   └── tips-data.ts      # All tips data
└── public/               # Static assets
```

## Contributing

Feel free to add more tips by following the data structure in `lib/tips-data.ts`. The system is designed to be easily extensible.

## Credits

All tips and insights are curated from [@nikitabier](https://x.com/nikitabier) on X.
