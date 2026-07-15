<?php
/**
 * Main plugin class for RA Widgets Animate.
 *
 * @package ra-widgets-animate
 */

namespace Webdevsuperfast\RaWidgetsAnimate;

/**
 * Main plugin class handling hooks, settings, and integrations.
 */
class Plugin {

	/**
	 * Constructor. Registers all hooks.
	 */
	public function __construct() {
		add_action( 'admin_menu', array( $this, 'rawa_create_settings_page' ) );
		add_action( 'admin_init', array( $this, 'rawa_setup_sections' ) );
		add_action( 'admin_init', array( $this, 'rawa_setup_fields' ) );
		add_action( 'in_widget_form', array( $this, 'rawa_in_widget_form' ), 5, 3 );
		add_filter( 'widget_update_callback', array( $this, 'rawa_in_widget_form_update' ), 5, 3 );
		add_filter( 'dynamic_sidebar_params', array( $this, 'rawa_dynamic_sidebar_params' ) );
		add_action( 'wp_enqueue_scripts', array( $this, 'rawa_enqueue_scripts' ) );
		add_filter( 'siteorigin_panels_widget_style_groups', array( $this, 'rawa_siteorigin_style_groups' ), 2, 3 );
		add_filter( 'siteorigin_panels_widget_style_fields', array( $this, 'rawa_siteorigin_style_fields' ), 1, 3 );
		add_filter( 'siteorigin_panels_widget_style_attributes', array( $this, 'rawa_siteorigin_style_attributes' ), 1, 2 );
		add_action( 'admin_enqueue_scripts', array( $this, 'rawa_admin_enqueue_scripts' ) );
		add_action( 'siteorigin_panel_enqueue_admin_scripts', array( $this, 'rawa_siteorigin_panels_admin_scripts' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'rawa_gutenberg_enqueue_scripts' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( RA_WIDGETS_ANIMATE_FILE ), array( $this, 'rawa_plugin_action_links' ) );
		$this->rawa_migrate_settings();
	}

	/**
	 * Migrate settings from old AOS-based options to USAL.
	 */
	public function rawa_migrate_settings() {
		$old_options = array(
			'rawa_aos_offset'   => 'rawa_usal_threshold',
			'rawa_aos_duration' => 'rawa_usal_duration',
			'rawa_aos_easing'   => 'rawa_usal_easing',
			'rawa_aos_delay'    => 'rawa_usal_delay',
			'rawa_aos_disable'  => 'rawa_usal_disable',
			'rawa_aos_custom'   => 'rawa_usal_custom',
			'rawa_aos_once'     => 'rawa_usal_once',
			'rawa_aos_js'       => 'rawa_usal_js',
		);

		foreach ( $old_options as $old => $new ) {
			$old_value = get_option( $old );
			if ( false !== $old_value && false === get_option( $new ) ) {
				if ( is_array( $old_value ) ) {
					$old_value = $old_value[0] ?? '';
				}
				if ( 'rawa_aos_offset' === $old ) {
					$threshold = min( 100, max( 0, (int) $old_value / 10 ) );
					update_option( $new, $threshold );
				} elseif ( 'rawa_aos_easing' === $old ) {
					$easing_map = array(
						'linear'            => 'linear',
						'ease'              => 'ease',
						'ease-in'           => 'ease-in',
						'ease-out'          => 'ease-out',
						'ease-in-out'       => 'ease-in-out',
						'ease-in-back'      => 'cubic-bezier(0.6, -0.28, 0.735, 0.045)',
						'ease-out-back'     => 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
						'ease-in-out-back'  => 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
						'ease-in-sine'      => 'cubic-bezier(0.47, 0, 0.745, 0.715)',
						'ease-out-sine'     => 'cubic-bezier(0.39, 0.575, 0.565, 1)',
						'ease-in-out-sine'  => 'cubic-bezier(0.445, 0.05, 0.55, 0.95)',
						'ease-in-quad'      => 'cubic-bezier(0.55, 0.085, 0.68, 0.53)',
						'ease-out-quad'     => 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
						'ease-in-out-quad'  => 'cubic-bezier(0.455, 0.03, 0.515, 0.955)',
						'ease-in-cubic'     => 'cubic-bezier(0.55, 0.055, 0.675, 0.19)',
						'ease-out-cubic'    => 'cubic-bezier(0.215, 0.61, 0.355, 1)',
						'ease-in-out-cubic' => 'cubic-bezier(0.645, 0.045, 0.355, 1)',
						'ease-in-quart'     => 'cubic-bezier(0.895, 0.03, 0.685, 0.22)',
						'ease-out-quart'    => 'cubic-bezier(0.165, 0.84, 0.44, 1)',
						'ease-in-out-quart' => 'cubic-bezier(0.77, 0, 0.175, 1)',
					);
					$new_value  = isset( $easing_map[ $old_value ] ) ? $easing_map[ $old_value ] : 'ease-out';
					update_option( $new, $new_value );
				} else {
					update_option( $new, $old_value );
				}
			}
		}
	}

	/**
	 * Add settings link to plugin action links.
	 *
	 * @param array $links Plugin action links.
	 * @return array
	 */
	public function rawa_plugin_action_links( $links ) {
		$links = array_merge(
			array(
				'<a href="' . esc_url( admin_url( '/options-general.php?page=rawa_settings' ) ) . '">' . __( 'Settings', 'ra-widgets-animate' ) . '</a>',
			),
			$links
		);
		return $links;
	}

	/**
	 * Create settings submenu page.
	 */
	public function rawa_create_settings_page() {
		add_submenu_page(
			'options-general.php',
			__( 'RA Widgets Animate', 'ra-widgets-animate' ),
			__( 'RA Widgets Animate', 'ra-widgets-animate' ),
			'manage_options',
			'rawa_settings',
			array( $this, 'rawa_settings_content' )
		);
	}

	/**
	 * Setup settings sections.
	 */
	public function rawa_setup_sections() {
		add_settings_section(
			'usal_settings',
			__( 'Global Settings', 'ra-widgets-animate' ),
			array( $this, 'rawa_section_callback' ),
			'rawa_settings'
		);
		add_settings_section(
			'usal_scripts',
			__( 'Script Settings', 'ra-widgets-animate' ),
			array( $this, 'rawa_section_callback' ),
			'rawa_settings'
		);
	}

	/**
	 * Settings section callback.
	 *
	 * @param array $arguments Section arguments.
	 */
	public function rawa_section_callback( $arguments ) {
		$descriptions = array(
			'usal_settings' => __( 'Default values for widget and block animation settings. Each setting can be overridden per widget or block.', 'ra-widgets-animate' ),
			'usal_scripts'  => __( 'Control script loading behavior. Disable USAL if your theme or another plugin already includes it.', 'ra-widgets-animate' ),
		);
		$desc         = $descriptions[ $arguments['id'] ] ?? '';
		if ( $desc ) {
			echo '<p class="section-description">' . esc_html( $desc ) . '</p>';
		}
	}

	/**
	 * Setup settings fields.
	 */
	public function rawa_setup_fields() {
		$fields = array(
			array(
				'uid'          => 'rawa_usal_threshold',
				'section'      => 'usal_settings',
				'label'        => __( 'Threshold', 'ra-widgets-animate' ),
				'type'         => 'number',
				'min'          => 0,
				'max'          => 100,
				'step'         => 1,
				'supplimental' => __( 'Percentage of element visible to trigger animation (0-100)', 'ra-widgets-animate' ),
				'default'      => 10,
			),
			array(
				'uid'          => 'rawa_usal_duration',
				'section'      => 'usal_settings',
				'label'        => __( 'Duration', 'ra-widgets-animate' ),
				'type'         => 'number',
				'min'          => 0,
				'step'         => 100,
				'supplimental' => __( 'Duration of animation (ms)', 'ra-widgets-animate' ),
				'default'      => 1000,
			),
			array(
				'uid'          => 'rawa_usal_easing',
				'section'      => 'usal_settings',
				'label'        => __( 'Easing', 'ra-widgets-animate' ),
				'type'         => 'select',
				'supplimental' => __( 'Choose timing function to ease elements in different ways', 'ra-widgets-animate' ),
				'default'      => 'ease-out',
				'options'      => Animations::get_easing(),
			),
			array(
				'uid'          => 'rawa_usal_delay',
				'section'      => 'usal_settings',
				'label'        => __( 'Delay', 'ra-widgets-animate' ),
				'type'         => 'number',
				'min'          => 0,
				'step'         => 100,
				'supplimental' => __( 'Delay animation (ms)', 'ra-widgets-animate' ),
				'default'      => 0,
			),
			array(
				'uid'          => 'rawa_usal_disable',
				'section'      => 'usal_settings',
				'label'        => __( 'Disable', 'ra-widgets-animate' ),
				'type'         => 'select',
				'supplimental' => __( 'Disable USAL on certain devices.', 'ra-widgets-animate' ),
				'options'      => array(
					''       => __( 'None', 'ra-widgets-animate' ),
					'mobile' => __( 'Mobile(Phones/Tablets)', 'ra-widgets-animate' ),
					'phone'  => __( 'Phone', 'ra-widgets-animate' ),
					'tablet' => __( 'Tablet', 'ra-widgets-animate' ),
					'custom' => __( 'Custom', 'ra-widgets-animate' ),
				),
				'default'      => array(),
			),
			array(
				'uid'          => 'rawa_usal_custom',
				'section'      => 'usal_settings',
				'label'        => __( 'Custom Width', 'ra-widgets-animate' ),
				'type'         => 'number',
				'min'          => 0,
				'step'         => 1,
				'supplimental' => __( 'Enter the viewport width to which USAL will be disabled', 'ra-widgets-animate' ),
				'default'      => 768,
			),
			array(
				'uid'          => 'rawa_usal_once',
				'section'      => 'usal_settings',
				'label'        => __( 'Once', 'ra-widgets-animate' ),
				'type'         => 'checkbox',
				'supplimental' => __( 'Choose whether animation should fire once, or every time you scroll up/down to element', 'ra-widgets-animate' ),
				'default'      => array(),
				'options'      => array(
					'enabled' => __( 'Yes', 'ra-widgets-animate' ),
				),
			),
			array(
				'uid'          => 'rawa_usal_js',
				'label'        => __( 'Disable script', 'ra-widgets-animate' ),
				'section'      => 'usal_scripts',
				'type'         => 'checkbox',
				'supplimental' => __( 'Disable USAL script, e.g. already present on your theme or plugin', 'ra-widgets-animate' ),
				'options'      => array(
					'enabled' => __( 'Yes', 'ra-widgets-animate' ),
				),
				'default'      => array(),
			),
		);

		foreach ( $fields as $field ) {
			add_settings_field(
				$field['uid'],
				$field['label'],
				array( $this, 'rawa_fields_callback' ),
				'rawa_settings',
				$field['section'],
				$field
			);
			register_setting(
				'rawa_settings',
				$field['uid'],
				array(
					'type'              => $field['type'],
					'sanitize_callback' => array( $this, 'rawa_sanitize_callback' ),
					'default'           => $field['default'],
				)
			);
		}
	}

	/**
	 * Sanitize callback for settings fields.
	 *
	 * @param mixed $value Field value.
	 * @return mixed
	 */
	public function rawa_sanitize_callback( $value ) {
		if ( is_array( $value ) ) {
			return array_map( 'sanitize_text_field', $value );
		}
		if ( is_numeric( $value ) ) {
			return (int) $value;
		}
		return sanitize_text_field( $value );
	}

	/**
	 * Render settings field.
	 *
	 * @param array $arguments Field arguments.
	 */
	public function rawa_fields_callback( $arguments ) {
		$value = get_option( $arguments['uid'] );

		if ( ! $value ) {
			$value = $arguments['default'];
		}

		switch ( $arguments['type'] ) {
			case 'text':
			case 'password':
			case 'number':
				$extra = '';
				if ( isset( $arguments['min'] ) ) {
					$extra .= ' min="' . esc_attr( $arguments['min'] ) . '"';
				}
				if ( isset( $arguments['max'] ) ) {
					$extra .= ' max="' . esc_attr( $arguments['max'] ) . '"';
				}
				if ( isset( $arguments['step'] ) ) {
					$extra .= ' step="' . esc_attr( $arguments['step'] ) . '"';
				}
				printf( '<input class="rawa-settings-input" name="%1$s" id="%1$s" type="%2$s" placeholder="%3$s" value="%4$s"%5$s />', esc_attr( $arguments['uid'] ), esc_attr( $arguments['type'] ), esc_attr( isset( $arguments['placeholder'] ) ? $arguments['placeholder'] : '' ), esc_attr( $value ), $extra ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				break;
			case 'textarea':
				printf( '<textarea class="rawa-settings-input" name="%1$s" id="%1$s" placeholder="%2$s" rows="5" cols="50">%3$s</textarea>', esc_attr( $arguments['uid'] ), esc_attr( isset( $arguments['placeholder'] ) ? $arguments['placeholder'] : '' ), esc_textarea( $value ) );
				break;
			case 'select':
			case 'multiselect':
				if ( ! empty( $arguments['options'] ) && is_array( $arguments['options'] ) ) {
					$attributes     = '';
					$options_markup = '';
					foreach ( $arguments['options'] as $key => $label ) {
						$selected        = in_array( $key, (array) $value, true ) ? 'selected' : '';
						$options_markup .= sprintf( '<option value="%s" %s>%s</option>', esc_attr( $key ), $selected, esc_html( $label ) );
					}
					if ( 'multiselect' === $arguments['type'] ) {
						$attributes = ' multiple="multiple" ';
					}
					printf( '<select class="rawa-settings-input" name="%1$s[]" id="%1$s" %2$s>%3$s</select>', esc_attr( $arguments['uid'] ), $attributes, $options_markup ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				}
				break;
			case 'radio':
			case 'checkbox':
				if ( ! empty( $arguments['options'] ) && is_array( $arguments['options'] ) ) {
					$options_markup = '';
					$iterator       = 0;
					foreach ( $arguments['options'] as $key => $label ) {
						++$iterator;
						$checked         = in_array( $key, (array) $value, true ) ? 'checked' : '';
						$options_markup .= sprintf( '<label for="%1$s_%6$s"><input id="%1$s_%6$s" name="%1$s[]" type="%2$s" value="%3$s" %4$s /> %5$s</label><br/>', esc_attr( $arguments['uid'] ), esc_attr( $arguments['type'] ), esc_attr( $key ), $checked, esc_html( $label ), $iterator );
					}
					printf( '<fieldset>%s</fieldset>', $options_markup ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				}
				break;
		}
		$helper = isset( $arguments['helper'] ) ? $arguments['helper'] : '';
		if ( $helper ) {
			printf( '<span class="helper"> %s</span>', esc_html( $helper ) );
		}
		$supplimental = isset( $arguments['supplimental'] ) ? $arguments['supplimental'] : '';
		if ( $supplimental ) {
			printf( '<p class="description">%s</p>', esc_html( $supplimental ) );
		}
	}

	/**
	 * Render settings page content.
	 */
	public function rawa_settings_content() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		global $wp_settings_sections, $wp_settings_fields;

		$page = 'rawa_settings';
		?>
		<div class="wrap rawa-settings-wrap">
			<h1><?php esc_html_e( 'RA Widgets Animate Settings', 'ra-widgets-animate' ); ?></h1>
			<form action="options.php" method="post">
				<?php
				settings_fields( $page );
				if ( isset( $wp_settings_sections[ $page ] ) ) {
					foreach ( (array) $wp_settings_sections[ $page ] as $section ) {
						echo '<div class="rawa-settings-card">';
						if ( $section['title'] ) {
							echo '<h2>' . esc_html( $section['title'] ) . '</h2>';
						}
						if ( $section['callback'] ) {
							call_user_func( $section['callback'], $section );
						}
						if ( isset( $wp_settings_fields[ $page ][ $section['id'] ] ) ) {
							echo '<table class="form-table" role="presentation">';
							do_settings_fields( $page, $section['id'] );
							echo '</table>';
						}
						echo '</div>';
					}
				}
				submit_button();
				?>
			</form>
		</div>
		<?php
	}

	/**
	 * Output widget form animation fields.
	 *
	 * @param object $widget_obj Widget object.
	 * @param mixed  $unused     Unused parameter.
	 * @param array  $instance   Widget instance.
	 */
	public function rawa_in_widget_form( $widget_obj, $unused, $instance ) {
		$instance = wp_parse_args(
			(array) $instance,
			array(
				'title'     => '',
				'text'      => '',
				'animation' => '',
				'easing'    => '',
				'offset'    => '',
				'duration'  => '',
				'delay'     => '',
				'once'      => '',
			)
		);

		$animations = apply_filters( 'rawa_animations', Animations::get_list() );
		$easing     = Animations::get_easing();
		?>
		<div class="rawa-clearfix"></div>
		<div class="rawa-fields">
			<h3 class="rawa-toggle"><?php esc_html_e( 'Animation Settings', 'ra-widgets-animate' ); ?></h3>
			<div class="rawa-field" style="display: none;">
				<p>
					<label for="<?php echo esc_attr( $widget_obj->get_field_id( 'animation' ) ); ?>"><?php esc_html_e( 'Animation:', 'ra-widgets-animate' ); ?></label>
					<select class="widefat" id="<?php echo esc_attr( $widget_obj->get_field_id( 'animation' ) ); ?>" name="<?php echo esc_attr( $widget_obj->get_field_name( 'animation' ) ); ?>">
						<?php foreach ( $animations as $key => $value ) { ?>
							<option <?php selected( $instance['animation'], $key ); ?> value="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $value ); ?></option>
						<?php } ?>
					</select>
					<span><em><?php esc_html_e( 'Choose from several predefined animations.', 'ra-widgets-animate' ); ?></em></span>
				</p>
				<p>
					<label for="<?php echo esc_attr( $widget_obj->get_field_id( 'easing' ) ); ?>"><?php esc_html_e( 'Easing:', 'ra-widgets-animate' ); ?></label>
					<select class="widefat" id="<?php echo esc_attr( $widget_obj->get_field_id( 'easing' ) ); ?>" name="<?php echo esc_attr( $widget_obj->get_field_name( 'easing' ) ); ?>">
						<?php foreach ( $easing as $key => $value ) { ?>
							<option <?php selected( $instance['easing'], $key ); ?> value="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $value ); ?></option>
						<?php } ?>
					</select>
					<span><em><?php esc_html_e( 'Choose timing function to ease elements in different ways.', 'ra-widgets-animate' ); ?></em></span>
				</p>
				<p>
					<label for="<?php echo esc_attr( $widget_obj->get_field_id( 'offset' ) ); ?>"><?php esc_html_e( 'Offset:', 'ra-widgets-animate' ); ?></label>
					<input class="widefat" id="<?php echo esc_attr( $widget_obj->get_field_id( 'offset' ) ); ?>" name="<?php echo esc_attr( $widget_obj->get_field_name( 'offset' ) ); ?>" value="<?php echo esc_attr( $instance['offset'] ); ?>" type="number" />
					<span><em><?php esc_html_e( 'Change offset to trigger animations sooner or later (px).', 'ra-widgets-animate' ); ?></em></span>
				</p>
				<p>
					<label for="<?php echo esc_attr( $widget_obj->get_field_id( 'duration' ) ); ?>"><?php esc_html_e( 'Duration:', 'ra-widgets-animate' ); ?></label>
					<input class="widefat" id="<?php echo esc_attr( $widget_obj->get_field_id( 'duration' ) ); ?>" name="<?php echo esc_attr( $widget_obj->get_field_name( 'duration' ) ); ?>" value="<?php echo esc_attr( $instance['duration'] ); ?>" type="number" />
					<span><em><?php esc_html_e( 'Duration of animation (ms).', 'ra-widgets-animate' ); ?></em></span>
				</p>
				<p>
					<label for="<?php echo esc_attr( $widget_obj->get_field_id( 'delay' ) ); ?>"><?php esc_html_e( 'Delay:', 'ra-widgets-animate' ); ?></label>
					<input class="widefat" id="<?php echo esc_attr( $widget_obj->get_field_id( 'delay' ) ); ?>" name="<?php echo esc_attr( $widget_obj->get_field_name( 'delay' ) ); ?>" value="<?php echo esc_attr( $instance['delay'] ); ?>" type="number" />
					<span><em><?php esc_html_e( 'Delay animation (ms).', 'ra-widgets-animate' ); ?></em></span>
				</p>
				<p>
					<label for="<?php echo esc_attr( $widget_obj->get_field_id( 'once' ) ); ?>"><?php esc_html_e( 'Once:', 'ra-widgets-animate' ); ?>
					<input id="<?php echo esc_attr( $widget_obj->get_field_id( 'once' ) ); ?>" name="<?php echo esc_attr( $widget_obj->get_field_name( 'once' ) ); ?>" type="checkbox"<?php checked( $instance['once'] ); ?> />
					<span><em><?php esc_html_e( 'Choose whether animation should fire once, or every time you scroll up/down to element.', 'ra-widgets-animate' ); ?></em></span>
					</label>
				</p>
			</div>
		</div>
		<?php
	}

	/**
	 * Update widget form animation fields.
	 *
	 * @param array $instance     Widget instance.
	 * @param array $new_instance New widget instance.
	 * @param array $old_instance Old widget instance.
	 * @return array
	 */
	public function rawa_in_widget_form_update( $instance, $new_instance, $old_instance ) { // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed
		$new_instance          = wp_unslash( $new_instance );
		$instance['animation'] = sanitize_text_field( $new_instance['animation'] );
		$instance['easing']    = sanitize_text_field( $new_instance['easing'] );
		$instance['offset']    = (int) $new_instance['offset'];
		$instance['duration']  = (int) $new_instance['duration'];
		$instance['delay']     = (int) $new_instance['delay'];
		$instance['once']      = isset( $new_instance['once'] ) && $new_instance['once'] ? 1 : 0;

		return $instance;
	}

	/**
	 * Append data-usal attribute to widget output.
	 *
	 * @param array $params Sidebar params.
	 * @return array
	 */
	public function rawa_dynamic_sidebar_params( $params ) {
		global $wp_registered_widgets;

		$widget_id  = $params[0]['widget_id'];
		$widget_obj = $wp_registered_widgets[ $widget_id ];
		$widget_opt = get_option( $widget_obj['callback'][0]->option_name );
		$widget_num = $widget_obj['params'][0]['number'];

		$usal_parts = array();

		if ( isset( $widget_opt[ $widget_num ]['animation'] ) && ! empty( $widget_opt[ $widget_num ]['animation'] ) ) {
			$usal_animation = $this->rawa_map_animation( $widget_opt[ $widget_num ]['animation'] );
			$usal_parts[]   = $usal_animation;
		}

		if ( isset( $widget_opt[ $widget_num ]['duration'] ) && ! empty( $widget_opt[ $widget_num ]['duration'] ) ) {
			$usal_parts[] = 'duration-' . (int) $widget_opt[ $widget_num ]['duration'];
		}

		if ( isset( $widget_opt[ $widget_num ]['delay'] ) && ! empty( $widget_opt[ $widget_num ]['delay'] ) ) {
			$usal_parts[] = 'delay-' . (int) $widget_opt[ $widget_num ]['delay'];
		}

		if ( isset( $widget_opt[ $widget_num ]['easing'] ) && ! empty( $widget_opt[ $widget_num ]['easing'] ) ) {
			$usal_parts[] = 'easing-' . esc_attr( $widget_opt[ $widget_num ]['easing'] );
		}

		if ( isset( $widget_opt[ $widget_num ]['once'] ) && $widget_opt[ $widget_num ]['once'] ) {
			$usal_parts[] = 'once';
		}

		if ( ! empty( $usal_parts ) ) {
			$usal_value                 = implode( ' ', $usal_parts );
			$attr_string                = ' data-usal="' . esc_attr( $usal_value ) . '">';
			$params[0]['before_widget'] = preg_replace( '/>$/', $attr_string, $params[0]['before_widget'], 1 );
		}

		return $params;
	}

	/**
	 * Map user-facing animation name to USAL short code.
	 *
	 * @param string $animation Animation name.
	 * @return string
	 */
	private function rawa_map_animation( $animation ) {
		$map = Animations::get_map();
		return isset( $map[ $animation ] ) ? $map[ $animation ] : $animation;
	}

	/**
	 * Add animation group to SiteOrigin widget styles.
	 *
	 * @param array $groups Style groups.
	 * @return array
	 */
	public function rawa_siteorigin_style_groups( $groups ) {
		$groups['animation'] = array(
			'name'     => __( 'Animation', 'ra-widgets-animate' ),
			'priority' => 30,
		);
		return $groups;
	}

	/**
	 * Add animation fields to SiteOrigin widget styles.
	 *
	 * @param array $fields Style fields.
	 * @return array
	 */
	public function rawa_siteorigin_style_fields( $fields ) {
		$animations = apply_filters( 'rawa_animations', Animations::get_list() );
		$easing     = Animations::get_easing();

		$duration = array();
		foreach ( range( 0, 2000, 100 ) as $number ) {
			$duration[ $number ] = $number;
		}

		$fields['animation_type'] = array(
			'name'        => __( 'Type', 'ra-widgets-animate' ),
			'type'        => 'select',
			'options'     => (array) $animations,
			'group'       => 'animation',
			'description' => __( 'Choose from several predefined animations.', 'ra-widgets-animate' ),
			'priority'    => 5,
		);

		$fields['animation_easing'] = array(
			'name'        => __( 'Easing', 'ra-widgets-animate' ),
			'type'        => 'select',
			'options'     => (array) $easing,
			'group'       => 'animation',
			'description' => __( 'Choose timing function to ease elements in different ways.', 'ra-widgets-animate' ),
			'priority'    => 15,
		);

		$fields['animation_offset'] = array(
			'name'        => __( 'Threshold', 'ra-widgets-animate' ),
			'type'        => 'text',
			'group'       => 'animation',
			'description' => __( 'Percentage of element visible to trigger animation (0-100).', 'ra-widgets-animate' ),
			'priority'    => 20,
		);

		$fields['animation_duration'] = array(
			'name'        => __( 'Duration', 'ra-widgets-animate' ),
			'type'        => 'text',
			'group'       => 'animation',
			'description' => __( 'Duration of animation (ms).', 'ra-widgets-animate' ),
			'priority'    => 25,
		);

		$fields['animation_delay'] = array(
			'name'        => __( 'Delay', 'ra-widgets-animate' ),
			'type'        => 'text',
			'group'       => 'animation',
			'description' => __( 'Delay animation (ms).', 'ra-widgets-animate' ),
			'priority'    => 30,
		);

		$fields['animation_once'] = array(
			'name'        => __( 'Once', 'ra-widgets-animate' ),
			'type'        => 'checkbox',
			'group'       => 'animation',
			'description' => __( 'Choose whether animation should fire once, or every time you scroll up/down to element.', 'ra-widgets-animate' ),
			'priority'    => 35,
		);

		return $fields;
	}

	/**
	 * Add data-usal attribute to SiteOrigin widget output.
	 *
	 * @param array $atts  Attributes.
	 * @param array $value Values.
	 * @return array
	 */
	public function rawa_siteorigin_style_attributes( $atts, $value ) {
		if ( empty( $value['animation_type'] ) ) {
			return $atts;
		}

		$usal_parts = array();

		if ( ! empty( $value['animation_type'] ) ) {
			$usal_animation = $this->rawa_map_animation( $value['animation_type'] );
			$usal_parts[]   = $usal_animation;
		}

		if ( ! empty( $value['animation_duration'] ) && '0' !== $value['animation_duration'] ) {
			$usal_parts[] = 'duration-' . (int) $value['animation_duration'];
		}

		if ( ! empty( $value['animation_delay'] ) ) {
			$usal_parts[] = 'delay-' . (int) $value['animation_delay'];
		}

		if ( ! empty( $value['animation_easing'] ) ) {
			$usal_parts[] = 'easing-' . esc_attr( $value['animation_easing'] );
		}

		if ( ! empty( $value['animation_once'] ) ) {
			$usal_parts[] = 'once';
		}

		if ( ! empty( $usal_parts ) ) {
			$atts['data-usal'] = implode( ' ', $usal_parts );
		}

		return $atts;
	}

	/**
	 * Enqueue frontend scripts.
	 */
	public function rawa_enqueue_scripts() {
		$scripts = get_option( 'rawa_usal_js' );

		if ( ! is_array( $scripts ) ) {
			$scripts = array();
		}

		if ( ! is_admin() ) {
			wp_register_script( 'rawa-usal-js', plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'public/js/usal.min.js', array(), RA_WIDGETS_ANIMATE_VERSION, true );
			if ( ! isset( $scripts[0] ) || 'enabled' !== $scripts[0] ) {
				wp_enqueue_script( 'rawa-usal-js' );
			}

			wp_register_script( 'rawa-app-js', plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'public/js/rawa.min.js', array(), RA_WIDGETS_ANIMATE_VERSION, true );
			wp_enqueue_script( 'rawa-app-js' );

			$threshold = get_option( 'rawa_usal_threshold', '10' );
			$duration  = get_option( 'rawa_usal_duration', '1000' );
			$easing    = get_option( 'rawa_usal_easing', 'ease-out' );
			$delay     = get_option( 'rawa_usal_delay', 0 );
			$disable   = get_option( 'rawa_usal_disable', false );
			$custom    = get_option( 'rawa_usal_custom', '768' );
			$once      = get_option( 'rawa_usal_once' );

			if ( ! is_array( $disable ) ) {
				$disable = array();
			}
			if ( ! is_array( $once ) ) {
				$once = array();
			}

			wp_localize_script(
				'rawa-app-js',
				'rawa_usal',
				array(
					'threshold' => (int) $threshold,
					'duration'  => (int) $duration,
					'easing'    => $easing,
					'delay'     => (int) $delay,
					'disable'   => isset( $disable[0] ) && $disable[0] ? $disable[0] : 'false',
					'custom'    => (int) $custom,
					'once'      => ( isset( $once[0] ) && 'enabled' === $once[0] ) ? true : false,
				)
			);
		}
	}

	/**
	 * Enqueue admin scripts and styles.
	 */
	public function rawa_admin_enqueue_scripts() {
		$current_page = get_current_screen();

		if ( ! $current_page ) {
			return;
		}

		if ( 'widgets' === $current_page->id || is_customize_preview() ) {
			wp_enqueue_style( 'rawa-admin-css', plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'admin/css/rawa-admin.min.css', array(), RA_WIDGETS_ANIMATE_VERSION );
			wp_register_script( 'rawa-admin-js', plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'admin/js/rawa-admin.min.js', array( 'jquery' ), RA_WIDGETS_ANIMATE_VERSION, true );
			wp_enqueue_script( 'rawa-admin-js' );
		}

		if ( 'settings_page_rawa_settings' === $current_page->id ) {
			wp_enqueue_style( 'rawa-settings-css', plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'admin/css/rawa-settings.min.css', array(), RA_WIDGETS_ANIMATE_VERSION );
			wp_register_script( 'rawa-settings-js', plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'admin/js/rawa-settings.min.js', array( 'jquery' ), RA_WIDGETS_ANIMATE_VERSION, true );
			wp_enqueue_script( 'rawa-settings-js' );
		}
	}

	/**
	 * Enqueue SiteOrigin Panels admin scripts.
	 */
	public function rawa_siteorigin_panels_admin_scripts() {
		wp_register_script( 'rawa-siteorigin-panels-js', plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'admin/js/siteorigin-admin.min.js', array( 'jquery' ), RA_WIDGETS_ANIMATE_VERSION, true );
		wp_enqueue_script( 'rawa-siteorigin-panels-js' );
	}

	/**
	 * Enqueue Gutenberg block editor scripts.
	 */
	public function rawa_gutenberg_enqueue_scripts() {
		$current_screen = get_current_screen();

		if ( ! $current_screen || 'post' !== $current_screen->base || 'widgets' === $current_screen->id ) {
			return;
		}

		$handle = 'rawa-gutenberg-admin-js';
		wp_register_script( $handle, plugin_dir_url( RA_WIDGETS_ANIMATE_FILE ) . 'admin/js/gutenberg-admin.min.js', array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n', 'wp-compose', 'wp-hooks' ), RA_WIDGETS_ANIMATE_VERSION, true );

		wp_add_inline_script(
			$handle,
			'var rawaBlockData = ' . wp_json_encode(
				array(
					'animations'   => Animations::get_list(),
					'easing'       => Animations::get_easing(),
					'animationMap' => Animations::get_map(),
				)
			) . ';',
			'before'
		);

		wp_enqueue_script( $handle );
	}
}
