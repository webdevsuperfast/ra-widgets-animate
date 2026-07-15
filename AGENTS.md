# RA Widgets Animate — Agent Guide

## Quick start

```sh
npm install
composer install
npm run build            # develop/ → admin/ + public/
npm run watch            # build.js --watch
```

## Build

- **esbuild** via `build.js`. Produces minified + unminified pairs per entry.
- Copies `node_modules/usal/usal.min.js` → `public/js/usal.js` / `usal.min.js`.
- Only `gutenberg-admin.js` uses JSX loader in esbuild config.

## PHP structure

| Path | Role |
|------|------|
| `ra-widgets-animate.php` | **Plugin entrypoint** — constants, fallback autoloader, class alias, instantiation |
| `src/Plugin.php` | Main plugin class (`Webdevsuperfast\RaWidgetsAnimate\Plugin`) — hooks, settings, enqueueing |
| `src/Animations.php` | Animation list, USAL short code map, easing options |
| `uninstall.php` | Deletes all `rawa_usal_*` and legacy `rawa_aos_*` options |

Main file creates `class_alias` for old `RA_Widgets_Animate` name → `Plugin`. Composer PSR-4 autoload declared (`src/`) but fallback autoloader in plugin file handles missing vendor dir.

AOS→USAL settings migration runs in `Plugin` constructor on every admin page load.

## JS source files (`develop/`)

| File | Output | Role |
|------|--------|------|
| `develop/public/js/rawa.js` | `public/js/rawa.js` | Frontend — reads `rawa_usal` localized data, calls `USAL.config()` |
| `develop/admin/js/rawa-admin.js` | `admin/js/rawa-admin.js` | Classic widgets form toggle |
| `develop/admin/js/rawa-settings.js` | `admin/js/rawa-settings.js` | Settings page behavior |
| `develop/admin/js/siteorigin-admin.js` | `admin/js/siteorigin-admin.js` | SiteOrigin Panels animation tab |
| `develop/admin/js/gutenberg-admin.js` | `admin/js/gutenberg-admin.js` | Block editor — adds animation InspectorControls and `data-usal` attribute via `wp.hooks` filters |

Gutenberg JS uses JSX and loads via `wp.hooks`, `wp.compose`, `wp.blockEditor`, `wp.components`, `wp.i18n`. Inline script data from `wp_add_inline_script`.

## Version sync

Three places must match:
- Plugin header (`Version:` in `ra-widgets-animate.php`)
- `readme.txt` `Stable tag:`
- Git tag (for deploy, prefix `v` optional)

CI enforces header ↔ readme sync on master pushes. Deploy action also validates tag matches both.

## CI / deploy

`.github/workflows/`:
- **`ci.yml`** — runs on non-master pushes and PRs to master. Three jobs:
  1. `php-lint`: PHP 8.0 + `composer install` + `vendor/bin/phpcs`
  2. `build-verify`: Node 20 + `npm ci` + `npm run build` + `git diff --exit-code` (built assets must be committed)
  3. `version-check`: validates plugin header matches readme.txt stable tag (master only)
- **`deploy.yml`** — on tag push, builds, validates version, deploys to WordPress.org SVN via `10up/action-wordpress-plugin-deploy`.

`phpcs.xml` excludes `admin/`, `public/`, `develop/`, `languages/`, `build.js`, `vendor/`, `node_modules/`. Disables `WordPress.Files.FileName` for plugin file, uninstall.php, and `src/`.

`npm test` is a placeholder (exits 1). No test suite.

## Conventions

- **Always commit built assets.** CI fails if `git diff --exit-code` after `npm run build` shows changes.
- **Animation names** mapped in `Animations::get_map()` (user-facing → USAL short code, e.g. `fade-up` → `fade-u`).
- **Plugin options** use `rawa_usal_*` prefix. Legacy `rawa_aos_*` options cleaned on uninstall.
- **Settings page** at Settings → RA Widgets Animate (page slug: `rawa_settings`).
- **Filter hook** `rawa_animations` allows adding custom animation types.

## Skills in `.agents/skills/`

11 skills available for WordPress and workflow tasks (see `skills-lock.json`):
`caveman`, `fuck-slop`, `git-workflow`, `interface-kit`, `junior-to-senior`, `wp-block-development`, `wp-performance`, `wp-phpstan`, `wp-plugin-development`, `wp-plugin-directory-guidelines`, `wpds`.
