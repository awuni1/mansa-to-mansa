# Claude General Rules

7 essential rules for working with this monorepo codebase.

## Rule 1: Monorepo Navigation
Always specify which application you're working on:
- Main website: `cd mansa-to-mansa`
- Dashboard: `cd dashboard/dashboard`
- Run commands in the correct directory context
- Never assume commands work from the root directory

## Rule 2: Component Development
Follow existing patterns when creating/modifying components:
- Main app: Use custom components in `/src/components/`
- Dashboard: Use shadcn/ui components from `/src/components/ui/`
- Check existing similar components before creating new ones
- Maintain consistent naming conventions

## Rule 3: Styling Consistency
Respect the different Tailwind versions:
- Main app: Tailwind CSS v4 with CSS-in-JS support
- Dashboard: Tailwind CSS v3 with shadcn/ui
- Don't mix styling approaches between applications
- Use existing utility classes before adding new ones

## Rule 4: Database Integration
Handle Supabase connections appropriately:
- Dashboard: Uses hardcoded connection (client.ts)
- Main app: Uses environment variables
- Check existing database types before creating new ones
- Follow the established auth patterns

## Rule 5: Testing Changes
Always test in both applications when making shared changes:
- Run `npm run dev` in both apps to verify changes
- Check that builds succeed with `npm run build`
- Test theme switching if UI changes are made
- Verify responsive design on multiple screen sizes

## Rule 6: Build Requirements
Before committing any changes:
- Run `npm run lint` in the affected application(s)
- Ensure `npm run build` succeeds without errors
- Fix any TypeScript errors or warnings
- Test the production build locally

## Rule 7: Keep It Simple
Every change should minimize impact:
- Edit existing files instead of creating new ones when possible
- Make small, focused changes rather than large refactors
- Follow the principle: "Do what has been asked; nothing more, nothing less"
- Avoid unnecessary complexity or over-engineering