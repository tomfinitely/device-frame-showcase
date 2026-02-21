<?php
// This file is generated. Do not modify it manually.
return array(
	'build' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'telex/block-device-frame-showcase',
		'version' => '0.1.0',
		'title' => 'Device Frame Showcase',
		'category' => 'media',
		'icon' => 'laptop',
		'description' => 'Display screenshots inside beautiful device frames — browser, iPhone, MacBook, iPad, and Android.',
		'example' => array(
			'attributes' => array(
				'frameType' => 'browser',
				'mediaUrl' => 'https://s.w.org/images/core/5.8/architecture-suspended.jpg',
				'mediaAlt' => 'Example screenshot'
			)
		),
		'attributes' => array(
			'frameType' => array(
				'type' => 'string',
				'default' => 'browser'
			),
			'mediaId' => array(
				'type' => 'number',
				'default' => 0
			),
			'mediaUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'mediaAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'addressBarUrl' => array(
				'type' => 'string',
				'default' => 'https://example.com'
			),
			'minWidth' => array(
				'type' => 'string',
				'default' => ''
			),
			'maxWidth' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'spacing' => array(
				'margin' => true,
				'padding' => false
			),
			'dimensions' => array(
				'minHeight' => false
			),
			'color' => array(
				'background' => false,
				'text' => false
			)
		),
		'textdomain' => 'device-frame-showcase',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	)
);
