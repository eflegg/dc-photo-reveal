<?php
// This file is generated. Do not modify it manually.
return array(
	'dc-photo-reveal' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/dc-photo-reveal',
		'version' => '0.1.0',
		'title' => 'Dc Photo Reveal',
		'category' => 'widgets',
		'attributes' => array(
			'imageOneId' => array(
				'type' => 'number'
			),
			'imageOneUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageOneAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageOneMobileId' => array(
				'type' => 'number'
			),
			'imageOneMobileUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageTwoId' => array(
				'type' => 'number'
			),
			'imageTwoUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageTwoAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageTwoMobileId' => array(
				'type' => 'number'
			),
			'imageTwoMobileUrl' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'icon' => 'camera',
		'description' => 'Damsbaek Carpentry custom photo reveal effect block',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'dc-photo-reveal',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
