# RA Widgets Animate — Agent Guide

## Quick start

```sh
npm install
composer install
npm run build            # build assets from develop/ → admin/ + public/
npm run watch            # watch (build.js --watch, but watch() not implemented)
```

## Build system

- Source files in `develop/` (JS, CSS), built outputs in `admin/` and `public/`.
- Uses **esbuild** via `build.js`. Produces minified + unminified pairs for each entry point.
- Copies `node_modules/usal/usal.min.js` → `public/js/usal.js` / `usal.min.js`.
- Gutenberg JS requires JSX loader in esbuild config.

## Code structure

| Path | Role |
|------|------|
| `ra-widgets-animate.php` | **Single-file plugin** — all PHP logic in one class `RA_Widgets_Animate`. No PSR-4 autoload despite `composer.json` declaring `src/` (it doesn't exist). |
| `develop/admin/js/` | Source JS: `rawa-admin.js` (widgets), `siteorigin-admin.js`, `gutenberg-admin.js`, `rawa-settings.js` |
| `develop/public/js/` | Source JS: `rawa.js` (frontend USAL initialization) |
| `develop/admin/css/` | Source CSS: `rawa-admin.css` |

## Testing & linting

- `npm test` is placeholder (exits 1). No test suite.
- PHPCS with WordPress Coding Standards:
  ```sh
  vendor/bin/phpcs
  ```
- `phpcs.xml` disables `WordPress.Files.FileName` sniff (main plugin file needs non-standard naming).
- `.phpactor.json` enables phpcs integration.

## CI / deploy

- GitHub Actions `deploy.yml` pushes tagged `master` commits to WordPress.org SVN via `10up/action-wordpress-plugin-deploy`.
- `.distignore` lists files excluded from SVN deploy (build config, dev deps, `develop/`, etc.).

## Animations

- Three integration points: classic widget form, SiteOrigin Panels widget styles, Gutenberg block editor.
- Animation names mapped from user-facing (e.g. `fade-up`) to USAL short codes (e.g. `fade-u`) in `rawa_map_animation()`.
- Data appended as `data-usal` attribute on widget/block wrappers.
- Frontend JS (`develop/public/js/rawa.js`) reads `rawa_usal` localized script data and calls `USAL.config()`.

## Available agent skills

This repo ships skills in `.agents/skills/` for WordPress plugin workflows:
- `wp-plugin-development` — plugin architecture, hooks, security, settings API
- `wp-plugin-directory-guidelines` — WordPress.org plugin directory compliance
- `wp-phpstan` — PHPStan static analysis for WordPress
- `git-workflow` — branching, commits, PRs, hooks
