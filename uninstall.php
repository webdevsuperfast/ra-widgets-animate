<?php
/**
 * Uninstall handler for RA Widgets Animate.
 *
 * @package ra-widgets-animate
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

$options = array(
	'rawa_usal_threshold',
	'rawa_usal_duration',
	'rawa_usal_easing',
	'rawa_usal_delay',
	'rawa_usal_disable',
	'rawa_usal_custom',
	'rawa_usal_once',
	'rawa_usal_js',
	'rawa_aos_offset',
	'rawa_aos_duration',
	'rawa_aos_easing',
	'rawa_aos_delay',
	'rawa_aos_disable',
	'rawa_aos_custom',
	'rawa_aos_once',
	'rawa_aos_js',
);

foreach ( $options as $option ) {
	delete_option( $option );
}
