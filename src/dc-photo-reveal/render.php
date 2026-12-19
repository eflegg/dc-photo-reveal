<?php

/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>
<div class="outer" <?php echo get_block_wrapper_attributes(); ?>>
	<!-- <?php esc_html_e('Dc Photo Reveal – hello from a dynamic block!', 'dc-photo-reveal'); ?> -->
	<div class="inner">
		<figure class="image-effect fade-reveal">
			<img src="http://damsbaek-carpentry.local/wp-content/uploads/2026/10/slideupimage16-9.png" alt="">
		</figure>
		<figure class="image-effect fade-image">
			<img src="http://damsbaek-carpentry.local/wp-content/uploads/2026/11/illustration16-9.png" alt="">
		</figure>
	</div>

</div>

<?php
$desktopImage = "http://damsbaek-carpentry.local/wp-content/uploads/2026/10/slideupimage16-9.png";
$mobileImage  = "http://damsbaek-carpentry.local/wp-content/uploads/2026/12/mobile-about-img.png";
$desktopGraphic = "http://damsbaek-carpentry.local/wp-content/uploads/2026/11/illustration16-9.png";
$mobileGraphic  = "http://damsbaek-carpentry.local/wp-content/uploads/2026/12/mobile-about-graphic.png";
?>

<picture>
	<!-- If screen size is 768px or wider, display desktop photo -->
	<source media="(min-width: 768px)" srcset="<?php echo $desktopImage; ?>">

	<!-- Otherwise (smaller than 768px), display mobile photo -->
	<img src="<?php echo $mobileImage; ?>" alt="Responsive Banner" style="width:100%;">
</picture>