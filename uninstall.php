<?php
/**
 * Uninstall handler for RA Widgets Animate.
 *
 * @package ra-widgets-animate
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

$rawa_options = array(
	'rawa_usal_threshold',
	'rawa_usal_duration',
	'rawa_usal_easing',
	'rawa_usal_delay',
	'rawa_usal_once',
	'rawa_usal_js',
	'rawa_v3_cleanup_done',
);

foreach ( $rawa_options as $rawa_option ) {
	delete_option( $rawa_option );
}
