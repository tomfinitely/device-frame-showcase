<?php
/**
 * Render callback for the Device Frame Showcase block.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Block content.
 * @param WP_Block $block      Block instance.
 */

$frame_type     = isset( $attributes['frameType'] ) ? $attributes['frameType'] : 'browser';
$media_url      = isset( $attributes['mediaUrl'] ) ? $attributes['mediaUrl'] : '';
$media_alt      = isset( $attributes['mediaAlt'] ) ? $attributes['mediaAlt'] : '';
$address_bar    = isset( $attributes['addressBarUrl'] ) ? $attributes['addressBarUrl'] : 'https://example.com';
$min_width      = isset( $attributes['minWidth'] ) ? $attributes['minWidth'] : '';
$max_width      = isset( $attributes['maxWidth'] ) ? $attributes['maxWidth'] : '';

if ( empty( $media_url ) ) {
	return;
}

$inline_styles = '';
if ( ! empty( $min_width ) ) {
	$inline_styles .= 'min-width:' . esc_attr( $min_width ) . ';';
}
if ( ! empty( $max_width ) ) {
	$inline_styles .= 'max-width:' . esc_attr( $max_width ) . ';';
}

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'tdf-frame tdf-frame--' . esc_attr( $frame_type ),
		'style' => $inline_styles,
	)
);

$image_markup = sprintf(
	'<div class="tdf-image-wrapper"><img class="tdf-image" src="%s" alt="%s" loading="lazy" /></div>',
	esc_url( $media_url ),
	esc_attr( $media_alt )
);
?>
<div <?php echo $wrapper_attributes; ?>>
<?php if ( 'browser' === $frame_type ) : ?>
	<div class="tdf-browser-chrome">
		<div class="tdf-browser-dots">
			<span class="tdf-dot tdf-dot--red"></span>
			<span class="tdf-dot tdf-dot--yellow"></span>
			<span class="tdf-dot tdf-dot--green"></span>
		</div>
		<div class="tdf-browser-address-bar">
			<span class="tdf-address-text"><?php echo esc_html( $address_bar ); ?></span>
		</div>
	</div>
	<?php echo $image_markup; ?>
<?php else : ?>
	<div class="tdf-device tdf-device--<?php echo esc_attr( $frame_type ); ?>">
		<div class="tdf-device-screen">
			<?php if ( 'iphone' === $frame_type ) : ?>
				<div class="tdf-iphone-notch"></div>
			<?php elseif ( 'android' === $frame_type ) : ?>
				<div class="tdf-android-camera"></div>
			<?php endif; ?>
			<div class="tdf-device-viewport">
				<?php echo $image_markup; ?>
			</div>
			<?php if ( 'iphone' === $frame_type || 'ipad' === $frame_type ) : ?>
				<div class="tdf-home-indicator"></div>
			<?php endif; ?>
			<?php if ( 'android' === $frame_type ) : ?>
				<div class="tdf-android-nav">
					<span></span>
					<span></span>
					<span></span>
				</div>
			<?php endif; ?>
		</div>
		<?php if ( 'macbook' === $frame_type ) : ?>
			<div class="tdf-macbook-base">
				<div class="tdf-macbook-notch"></div>
			</div>
		<?php endif; ?>
	</div>
<?php endif; ?>
</div>
