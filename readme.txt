=== RA Widgets Animate ===
Contributors: FrodoBean
Donate link: https://paypal.me/webdevsuperfast
Tags: gutenberg-blocks, siteorigin-page-builder, animation, animate-on-scroll, gutenberg
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 2.1.1
Requires PHP: 7.2
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Animate almost all of your widgets and blocks

== Description ==

RA Widgets Animate adds animation controls to existing WordPress widgets and SiteOrigin Panels Widget Styles using [Ultimate Scroll Animation Library](https://usal.dev). It also adds animation controls to Gutenberg blocks.

### Features

* Animate almost all of your widgets and blocks
* Choose an animation type and configure easing, threshold, duration, delay, and one-time playback
* Set global animation settings from the plugin settings page
* Disable the bundled USAL script when another plugin or theme provides it
* Respect visitors' reduced-motion preferences

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/ra-widgets-animate` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through 'Plugins' screen in WordPress.
3. Configure global defaults under `Settings > RA Widgets Animate`, then add animations to individual widgets or blocks.

== Frequently Asked Questions ==

= Do I need to install SiteOrigin Panels to be able to use the animation? =

No. The fields attach themselves to existing widgets on the classic Widgets screen. If you have SiteOrigin Panels installed, an Animation tab is added to SiteOrigin Panels Widget Styles. An Animation panel is also available within the WordPress block editor.

= How can I set Ultimate Scroll Animation Library settings globally without having to edit every widget? =

You can set the global settings through `Settings > RA Widgets Animate > Global Settings`.

= Can I disable the bundled Ultimate Scroll Animation Library script? =

You can disable the bundled Ultimate Scroll Animation Library script through `Settings > RA Widgets Animate > Script Settings`. The existing USAL copy must expose `window.USAL` before this plugin configures it.

= Does the plugin respect reduced-motion preferences? =

Yes. When a visitor's device requests reduced motion, the plugin does not apply scroll animations.

== Development ==

The JavaScript and CSS sources for this plugin are maintained in the `develop/` directory of the [source repository on GitHub](https://github.com/webdevsuperfast/ra-widgets-animate). The files under `admin/` and `public/` are generated from those sources with `npm run build` (esbuild); both minified and unminified output is included in this package for review.

== Screenshots ==

1. Animation options within the classic Widgets screen.
2. Animation settings tab in SiteOrigin Panels.
3. Animation settings tab when opened in the Customizer.
4. RA Widgets Animate settings page.
5. Animation tab inside the block editor.

== Changelog ==

= 2.1.1 =
* Added the missing `Requires PHP` plugin header.
* Added the plugin GPL license text and the MIT license notice for the bundled Ultimate Scroll Animation Library.
* Documented the source repository in the readme.
* Associated settings field labels with their inputs.
* Excluded local development configuration files from the distributed package.

= 2.1 =
* Fixed frontend module loading when the bundled USAL script is disabled.
* Fixed animation output for the first widget in each sidebar.
* Fixed threshold output for widgets and SiteOrigin Panels.
* Validated numeric settings and preserved custom animation types.
* Added keyboard-accessible widget controls and reduced-motion support.

= 2.0 =
* Migrated from Animate On Scroll to Ultimate Scroll Animation Library.
* Added Gutenberg block editor support.
* Applied WordPress coding standards.

= 1.1.9.1 =
* Fixed undefined constant
* Added missing js, css files

= 1.1.9 =
* Updated Animate on Scroll to version 2.3.4.
* Fixed Animate on Scroll disable on devices implementation.
* Updated translation.

= 1.1.8 =
* Updated Animate on Scroll to version 2.3.0.
* Updated translation.
* Updated author URI.

= 1.1.7 =
* Added custom animation filter to allow additional animation values.

= 1.1.6 =
* Added custom viewport selection in plugin settings.
* Modified plugin tags.

= 1.1.5 =
* Changed style and script filenames and paths.
* Fixed `.rawa-fields` from closing on `widgets update`.
* Added admin script and style to `Customizer` screen.
* Fixed `disable` object name returning array instead of string.
* Admin style changes.

= 1.1.4 =
* Changed donate link, added settings page screenshot.

= 1.1.3 =
* Added missing js files, removed unneeded files.

= 1.1.2 =
* Renamed app.js to rawa.js, trying to fixed missing js files on SVN commit

= 1.1.1 =
* Fixing missing js files

= 1.1 =
* Added settings page, added app.js script, modify css build path, grammar fixes, code cleanup, updated translation.

= 1.0.7 =
* Prevent `.rawa-fields` from closing on widgets save, added back deleted files, migrate to Yarn from Bower.

= 1.0.6 =
* Regex fix, removed unneeded files.

= 1.0.5 =
* Added additional fields, fixed bug with widgets with no css selectors, updated npm packages

= 1.0.4 =
* Code cleanup, moved siteorigin related js, css/markup changes, translation related changes

= 1.0.3 =
* Code cleanup, moved animation, placement, easing into their own function

= 1.0.2 =
* Removed unneeded line of codes

= 1.0.1 =
* Fixed float issue with two-column widgets

= 1.0 =
* First release

== Upgrade Notice ==

= 2.1.1 =
Metadata, licensing, packaging, and accessibility fixes. No functional changes.

= 2.1 =
Fixed frontend module loading, animation and threshold output, numeric setting validation, keyboard-accessible controls, and reduced-motion support.

= 2.0 =
Added Gutenberg block editor support, migrated from Animate On Scroll to Ultimate Scroll Animation Library, and applied WordPress coding standards.

= 1.1.9.1 =
Fixed undefined constant, added missing js and css files.

= 1.1.9 =
Updated Animate on Scroll, fixed Disable on Devices and updated translation.

= 1.1.8 =
Updated Animate on Scroll to version 2.3.0, author URI and updated translation file.

= 1.1.7 =
Added custom animation filter to allow additional animation values.

= 1.1.6 =
Added custom viewport selection in plugin settings, modified plugin tags.

= 1.1.5 =
Filepath, filename changes, bug fixes, customizer implementation.

= 1.1.4 =
Changed donate link, added settings page screenshot.

= 1.1.3 =
Added missing js files, removed unneeded files.

= 1.1.2 =
Renamed app.js to rawa.js, trying to fixed missing js files on SVN commit

= 1.1.1 =
Fixing missing js files

= 1.1 =
Added settings page, added app.js script, modify css build path, grammar fixes, code cleanup, updated translation.

= 1.0.7 =
Prevent `.rawa-fields` from closing on widgets save, added back deleted files, migrate to Yarn from Bower.

= 1.0.6 =
Regex fix, removed unneeded files.

= 1.0.5 =
Added additional fields, fixed bug with widgets with no css selectors, updated npm packages

= 1.0.4 =
Code cleanup, moved siteorigin related js, css/markup changes, translation related changes

= 1.0.3 =
Code cleanup, moved animation, placement, easing into their own function

= 1.0.2 =
Removed unneeded line of codes

= 1.0.1 =
Fixes an issue with two-column widgets not clearing floats

= 1.0 =
First release
