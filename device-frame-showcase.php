<?php
/**
 * Plugin Name:       Device Frame Showcase
 * Description:       Display screenshots inside beautiful device frames — browser, iPhone, MacBook, iPad, and Android.
 * Version:           0.1.0
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Author:            Device Frame Showcase
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       device-frame-showcase
 *
 * @package DeviceFrameShowcase
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

if ( ! function_exists( 'device_frame_showcase_block_init' ) ) {
	/**
	 * Registers the block using the metadata loaded from the `block.json` file.
	 */
	function device_frame_showcase_block_init() {
		register_block_type( __DIR__ . '/build/' );
	}
	add_action( 'init', 'device_frame_showcase_block_init' );
}
