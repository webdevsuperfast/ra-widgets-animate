<?php
/**
 * Plugin Name: RA Widgets Animate
 * Plugin URI:  https://github.com/webdevsuperfast/ra-widgets-animate
 * Description: Animate widgets and Gutenberg blocks using USAL.js library.
 * Version:     2.1.1
 * Author:      Rotsen Mark Acob
 * Author URI:  https://www.rotsenacob.com
 * License:     GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: ra-widgets-animate
 * Domain Path: /languages
 * Requires at least: 6.5
 * Requires PHP:      7.2
 *
 * @package ra-widgets-animate
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'RA_WIDGETS_ANIMATE_VERSION', '2.1.1' );
define( 'RA_WIDGETS_ANIMATE_FILE', __FILE__ );

$rawa_autoload = __DIR__ . '/vendor/autoload.php';

if ( file_exists( $rawa_autoload ) ) {
	require_once $rawa_autoload;
} else {
	spl_autoload_register(
		function ( $class_name ) {
			$prefix   = 'Webdevsuperfast\\RaWidgetsAnimate\\';
			$base_dir = __DIR__ . '/src/';

			$len = strlen( $prefix );
			if ( strncmp( $prefix, $class_name, $len ) !== 0 ) {
				return;
			}

			$relative_class = substr( $class_name, $len );
			$file           = $base_dir . str_replace( '\\', '/', $relative_class ) . '.php';

			if ( file_exists( $file ) ) {
				require_once $file;
			}
		}
	);
}

/**
 * Backward compat class alias for old un-namespaced class name.
 */
class_alias( Webdevsuperfast\RaWidgetsAnimate\Plugin::class, 'RA_Widgets_Animate' );

register_activation_hook( __FILE__, array( 'Webdevsuperfast\RaWidgetsAnimate\Plugin', 'rawa_cleanup_legacy' ) );

new Webdevsuperfast\RaWidgetsAnimate\Plugin();
