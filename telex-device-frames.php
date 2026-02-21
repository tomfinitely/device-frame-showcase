<?php
/**
 * Plugin Name:       Device Frame Showcase
 * Description:       Display screenshots inside beautiful device frames — browser, iPhone, MacBook, iPad, and Android.
 * Version:           0.1.0
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Author:            WordPress Telex
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       telex-device-frames
 *
 * @package TelexDeviceFrames
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

if ( ! function_exists( 'telex_device_frames_block_init' ) ) {
	/**
	 * Registers the block using the metadata loaded from the `block.json` file.
	 */
	function telex_device_frames_block_init() {
		register_block_type( __DIR__ . '/build/' );
	}
	add_action( 'init', 'telex_device_frames_block_init' );
}
