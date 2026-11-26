# Repository Guidelines

## Project Overview

RA Widgets Animate adds USAL scroll animations to classic WordPress widgets, SiteOrigin Panels widget styles, and Gutenberg blocks.

PHP owns global settings and server-side integrations. JavaScript and CSS sources live in `develop/`; committed files under `admin/` and `public/` are generated runtime assets.

Declared support: WordPress 6.5+, PHP 7.2+. CI uses PHP 8.0 and Node 20.

## Architecture & Data Flow

- `ra-widgets-animate.php` loads Composer or a fallback PSR-4 autoloader, creates the legacy `RA_Widgets_Animate` alias, registers activation cleanup, and instantiates `Webdevsuperfast\RaWidgetsAnimate\Plugin`.
- `src/Plugin.php` registers all WordPress hooks. It owns settings, widget/SiteOrigin adapters, block-editor asset data, and frontend module loading.
- `src/Animations.php` provides localized animation choices, easing choices, and user-name-to-USAL mappings such as `fade-up` to `fade-u`.
- Global options use the `rawa_usal_*` prefix. PHP injects them as `window.rawa_usal`; `develop/public/js/rawa.js` applies them with `window.USAL.config()` before USAL auto-initializes.
- Classic widgets and SiteOrigin emit `data-usal` from PHP. Gutenberg stores `rawaAnimation*` block attributes and emits `data-usal` through save/editor filters.
- All integrations converge on the same token grammar: `fade-u duration-500 delay-200 threshold-35 easing-[linear] once`.
- The frontend removes `data-usal` when `prefers-reduced-motion: reduce` matches. USAL then performs intersection observation and animation.
- The classic/SiteOrigin field named `offset` stores a threshold percentage. Clamp threshold to `0..100`; duration and delay must be nonnegative.
- `apply_filters( 'rawa_animations', Animations::get_list() )` extends classic/SiteOrigin choices and validation. Gutenberg currently receives unfiltered provider data. Unmapped custom names pass through unchanged.
- Disabling bundled USAL removes its module dependency. An external USAL copy must expose `window.USAL` before the frontend configures it.

## Key Directories

| Path | Purpose |
|---|---|
| `src/` | Namespaced PHP plugin classes; edit here for server-side behavior. |
| `develop/` | Authoritative frontend/admin JavaScript and CSS sources. |
| `admin/` | Generated admin JS/CSS pairs. Runtime loads `.min.*`; commit both forms. |
| `public/` | Generated frontend app and bundled USAL files. Never hand-edit. |
| `languages/` | Translation template and future translation files. |
| `.github/workflows/` | PHPCS/build CI and WordPress.org tag deployment. |
| `.agents/skills/` | Local WordPress and engineering workflow skills. |
| `vendor/`, `node_modules/` | Ignored dependencies; never commit or patch. |

## Development Commands

```sh
npm ci
composer install --no-interaction
npm run build
npm run watch
```

- Use Node 20 and npm. `npm ci` is the reproducible CI install.
- `npm run build` runs every esbuild entry; no per-entry command exists.
- `npm run watch` is long-running development tooling, not a validation command.
- Rebuild after every `develop/` change and commit all generated `admin/` and `public/` outputs.
- Composer has no scripts. Its dependencies are development-only PHPCS/WPCS tooling.
- `npm test` is an intentional placeholder that exits 1. Do not use it as a gate.

## Code Conventions & Common Patterns

### PHP

- Follow WordPress Coding Standards enforced by `phpcs.xml`: tabs, WordPress array syntax, Yoda comparisons, and docblocks on public APIs.
- Use the `Webdevsuperfast\RaWidgetsAnimate` namespace and PSR-4 class-to-file mapping.
- Prefix plugin methods, handles, and options with `rawa`; global options use `rawa_usal_*`.
- Use the WordPress Settings API and `manage_options`; do not handle settings POST data directly.
- Unslash submitted values, allowlist choices with strict comparisons, coerce/clamp numbers, and default missing keys safely.
- Escape output by context with `esc_attr`, `esc_html`, `esc_textarea`, and `esc_url`. Serialize inline data with `wp_json_encode` and `wp_add_inline_script`.
- Activation performs one-time legacy-option cleanup, not value migration. Uninstall deletes current options only.
- Preserve the `RA_Widgets_Animate` class alias for backward compatibility.

### JavaScript and CSS

- Development scripts use WordPress/browser globals, not npm imports. Gutenberg uses `wp.hooks`, `wp.compose`, `wp.blockEditor`, `wp.components`, and `wp.i18n`.
- Only `develop/admin/js/gutenberg-admin.js` uses JSX. It compiles to WordPress-provided `React.createElement`.
- Classic Widgets/Customizer and SiteOrigin scripts use jQuery IIFEs and delegated events.
- State lives in WordPress options, block attributes, or `localStorage["rawaDisplay"]`. There is no application framework, dependency-injection container, or global store.
- Frontend timing depends on capture-phase `DOMContentLoaded` ordering with USAL auto-init. Preserve the config guard and module dependency behavior.
- Preserve keyboard operation, `aria-expanded`, guarded storage access, visible focus, and reduced-motion handling.
- Match nearby formatting. No ESLint, Prettier, or automatic JS formatter is configured; do not reformat unrelated code.
- Edit CSS only under `develop/admin/css/`. USAL supplies frontend animation styles.

## Important Files

| Path | Role |
|---|---|
| `ra-widgets-animate.php` | Plugin header, constants, autoloading, compatibility alias, activation hook, bootstrap. |
| `src/Plugin.php` | Hook registration, settings, integrations, validation, escaping, enqueueing. |
| `src/Animations.php` | Animation/easing providers and USAL short-code map. |
| `uninstall.php` | Guarded option removal. |
| `develop/public/js/rawa.js` | Frontend global config and reduced-motion behavior. |
| `develop/admin/js/gutenberg-admin.js` | Block attributes, Inspector controls, save/editor filters. |
| `develop/admin/js/rawa-admin.js` | Classic widget/Customizer disclosure state. |
| `develop/admin/js/siteorigin-admin.js` | SiteOrigin dialog field visibility. |
| `build.js` | Seven esbuild entries producing 14 generated files. |
| `package.json`, `package-lock.json` | npm scripts, dependencies, Node build toolchain. |
| `composer.json`, `composer.lock` | PHPCS/WPCS and PSR-4 configuration. |
| `phpcs.xml` | WordPress ruleset and scan exclusions. |
| `.github/workflows/ci.yml` | PHPCS, reproducible build, and version checks. |
| `.github/workflows/deploy.yml` | Tag validation and WordPress.org SVN deployment. |
| `README.md`, `readme.txt` | Repository and WordPress.org documentation/changelogs. |

## Runtime/Tooling Preferences

- Use Node 20 with npm and lockfile version 3. No alternate package manager or Node version file is configured.
- Use PHP 8.0 for tooling parity with CI while retaining PHP 7.2-compatible plugin code.
- WordPress 6.5 script-module APIs are mandatory. Runtime always loads `.min.*`; there is no `SCRIPT_DEBUG` switch.
- esbuild has no explicit bundle mode, browser target, sourcemaps, or output format. The unminified USAL output starts from an already-minified package file.
- Runtime does not require Composer packages. The fallback autoloader supports WordPress.org distributions that exclude `vendor/`.
- `esbuild-plugin-copy` is installed but unused; `build.js` imports only esbuild.
- Regenerate `languages/ra-widgets-animate.pot` with WP-CLI for string changes; no repository script defines this command.
- Read `.agents/skills/wp-plugin-development/SKILL.md` for plugin work, `.agents/skills/wp-block-development/SKILL.md` for Gutenberg, and `.agents/skills/wp-performance/SKILL.md` for frontend performance.

## Testing & QA

- No PHPUnit, JavaScript test runner, browser/E2E suite, or coverage configuration exists. No coverage threshold is defined.
- PHPCS is the configured PHP check. It scans non-excluded PHP files, not generated assets or `develop/`.

```sh
vendor/bin/phpcs
vendor/bin/phpcs --standard=phpcs.xml src/Plugin.php
php -l src/Plugin.php
```

`php -l` is an optional syntax check; CI does not run it separately.

- For JS/CSS changes, run `npm run build`, inspect its output, then check generated diffs. `build.js` logs rejected builds without explicitly setting a failing exit code.
- CI runs `npm ci`, `npm run build`, and `git diff --exit-code`. The diff check covers tracked files only and assumes a clean checkout.
- Exercise changed browser surfaces when a WordPress runtime is available: Widgets/Customizer, SiteOrigin, block editor, and frontend. Verify `data-usal`, global config, disabled-USAL mode, reduced motion, and keyboard controls.
- Keep all version locations synchronized: plugin header, `RA_WIDGETS_ANIMATE_VERSION`, `readme.txt` stable tag, `package.json`, and both root versions in `package-lock.json`.
- Deployment accepts an optional `v` tag prefix. Workflow version checks are partial; manually verify every location before tagging.
- Keep `README.md` and `readme.txt` feature claims/changelogs aligned. Distribution excludes development sources and tooling through `.distignore` and `.gitattributes`; generated runtime assets must ship.
