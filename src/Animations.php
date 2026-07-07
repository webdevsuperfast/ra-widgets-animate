<?php
/**
 * Animation data provider for RA Widgets Animate.
 *
 * @package ra-widgets-animate
 */

namespace Webdevsuperfast\RaWidgetsAnimate;

/**
 * Provides animation lists, USAL mapping, and easing functions.
 */
class Animations {

	/**
	 * Get user-facing animation list.
	 *
	 * @return array
	 */
	public static function get_list(): array {
		return array(
			''                => __( 'No Animation', 'ra-widgets-animate' ),
			'fade'            => __( 'Fade', 'ra-widgets-animate' ),
			'fade-up'         => __( 'Fade Up', 'ra-widgets-animate' ),
			'fade-down'       => __( 'Fade Down', 'ra-widgets-animate' ),
			'fade-left'       => __( 'Fade Left', 'ra-widgets-animate' ),
			'fade-right'      => __( 'Fade Right', 'ra-widgets-animate' ),
			'fade-up-right'   => __( 'Fade Up Right', 'ra-widgets-animate' ),
			'fade-up-left'    => __( 'Fade Up Left', 'ra-widgets-animate' ),
			'fade-down-right' => __( 'Fade Down Right', 'ra-widgets-animate' ),
			'fade-down-left'  => __( 'Fade Down Left', 'ra-widgets-animate' ),
			'flip-up'         => __( 'Flip Up', 'ra-widgets-animate' ),
			'flip-down'       => __( 'Flip Down', 'ra-widgets-animate' ),
			'flip-left'       => __( 'Flip Left', 'ra-widgets-animate' ),
			'slide-up'        => __( 'Slide Up', 'ra-widgets-animate' ),
			'slide-down'      => __( 'Slide Down', 'ra-widgets-animate' ),
			'slide-left'      => __( 'Slide Left', 'ra-widgets-animate' ),
			'slide-right'     => __( 'Slide Right', 'ra-widgets-animate' ),
			'zoom-in'         => __( 'Zoom In', 'ra-widgets-animate' ),
			'zoom-in-up'      => __( 'Zoom In Up', 'ra-widgets-animate' ),
			'zoom-in-down'    => __( 'Zoom In Down', 'ra-widgets-animate' ),
			'zoom-in-left'    => __( 'Zoom In Left', 'ra-widgets-animate' ),
			'zoom-in-right'   => __( 'Zoom In Right', 'ra-widgets-animate' ),
			'zoom-out'        => __( 'Zoom Out', 'ra-widgets-animate' ),
			'zoom-out-up'     => __( 'Zoom Out Up', 'ra-widgets-animate' ),
			'zoom-out-down'   => __( 'Zoom Out Down', 'ra-widgets-animate' ),
			'zoom-out-left'   => __( 'Zoom Out Left', 'ra-widgets-animate' ),
			'zoom-out-right'  => __( 'Zoom Out Right', 'ra-widgets-animate' ),
		);
	}

	/**
	 * Get animation-to-USAL short code map.
	 *
	 * @return array
	 */
	public static function get_map(): array {
		return array(
			'fade'            => 'fade',
			'fade-up'         => 'fade-u',
			'fade-down'       => 'fade-d',
			'fade-left'       => 'fade-l',
			'fade-right'      => 'fade-r',
			'fade-up-right'   => 'fade-ur',
			'fade-up-left'    => 'fade-ul',
			'fade-down-right' => 'fade-dr',
			'fade-down-left'  => 'fade-dl',
			'flip-up'         => 'flip-u',
			'flip-down'       => 'flip-d',
			'flip-left'       => 'flip-l',
			'flip-right'      => 'flip-r',
			'slide-up'        => 'slide-u',
			'slide-down'      => 'slide-d',
			'slide-left'      => 'slide-l',
			'slide-right'     => 'slide-r',
			'zoom-in'         => 'zoomin',
			'zoom-in-up'      => 'zoomin-u',
			'zoom-in-down'    => 'zoomin-d',
			'zoom-in-left'    => 'zoomin-l',
			'zoom-in-right'   => 'zoomin-r',
			'zoom-out'        => 'zoomout',
			'zoom-out-up'     => 'zoomout-u',
			'zoom-out-down'   => 'zoomout-d',
			'zoom-out-left'   => 'zoomout-l',
			'zoom-out-right'  => 'zoomout-r',
		);
	}

	/**
	 * Get easing function options.
	 *
	 * @return array
	 */
	public static function get_easing(): array {
		return array(
			''                  => __( 'Default', 'ra-widgets-animate' ),
			'linear'            => __( 'Linear', 'ra-widgets-animate' ),
			'ease'              => __( 'Ease', 'ra-widgets-animate' ),
			'ease-in'           => __( 'Ease In', 'ra-widgets-animate' ),
			'ease-out'          => __( 'Ease Out', 'ra-widgets-animate' ),
			'ease-in-out'       => __( 'Ease In Out', 'ra-widgets-animate' ),
			'ease-in-back'      => __( 'Ease In Back', 'ra-widgets-animate' ),
			'ease-out-back'     => __( 'Ease Out Back', 'ra-widgets-animate' ),
			'ease-in-out-back'  => __( 'Ease In Out Back', 'ra-widgets-animate' ),
			'ease-in-sine'      => __( 'Ease In Sine', 'ra-widgets-animate' ),
			'ease-out-sine'     => __( 'Ease Out Sine', 'ra-widgets-animate' ),
			'ease-in-out-sine'  => __( 'Ease In Out Sine', 'ra-widgets-animate' ),
			'ease-in-quad'      => __( 'Ease In Quad', 'ra-widgets-animate' ),
			'ease-out-quad'     => __( 'Ease Out Quad', 'ra-widgets-animate' ),
			'ease-in-out-quad'  => __( 'Ease In Out Quad', 'ra-widgets-animate' ),
			'ease-in-cubic'     => __( 'Ease In Cubic', 'ra-widgets-animate' ),
			'ease-out-cubic'    => __( 'Ease Out Cubic', 'ra-widgets-animate' ),
			'ease-in-out-cubic' => __( 'Ease In Out Cubic', 'ra-widgets-animate' ),
			'ease-in-quart'     => __( 'Ease In Quart', 'ra-widgets-animate' ),
			'ease-out-quart'    => __( 'Ease Out Quart', 'ra-widgets-animate' ),
			'ease-in-out-quart' => __( 'Ease In Out Quart', 'ra-widgets-animate' ),
		);
	}
}
