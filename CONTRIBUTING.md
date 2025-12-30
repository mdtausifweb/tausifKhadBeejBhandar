# Contributing to KHAD Frontend

Thank you for your interest in contributing to the KHAD Frontend project! 

## Getting Started

1. **Fork** the repository
2. **Clone** your fork locally
3. **Create** a new branch for your feature/fix
4. **Make** your changes
5. **Push** to your fork
6. **Submit** a pull request

## Branch Naming Convention

- Feature: `feature/feature-name`
- Bug fix: `bugfix/bug-name`
- Hotfix: `hotfix/critical-issue`

Example: `feature/add-product-search`, `bugfix/header-layout-issue`

## Commit Messages

Use clear, descriptive commit messages:

```
feat: add product search functionality
fix: correct header alignment on mobile
docs: update installation instructions
style: reformat footer CSS
refactor: simplify product component
```

## Code Style

- Use TypeScript for type safety
- Follow Next.js best practices
- Use CSS Modules for component styling
- Keep components small and focused
- Add JSDoc comments for complex functions

Example:
```typescript
/**
 * Fetches products from the API
 * @param category - Product category filter
 * @param limit - Maximum number of products
 * @returns Array of products
 */
export async function fetchProducts(category?: string, limit: number = 10) {
  // Implementation
}
```

## Testing

Before submitting a PR:

```bash
npm test
npm run build
```

## Pull Request Guidelines

- Keep PRs focused on a single feature/fix
- Write a clear description of changes
- Link related issues
- Include screenshots for UI changes
- Ensure all tests pass

## Questions?

Open an issue or contact the maintainers.

Happy coding! 🚀
