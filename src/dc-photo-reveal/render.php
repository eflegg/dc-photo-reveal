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

$render_responsive_picture = function ($desktop_id, $mobile_id) {
	if (! $desktop_id) {
		return '';
	}

	$mobile_src    = $mobile_id ? wp_get_attachment_image_url($mobile_id, 'large') : '';
	$mobile_srcset = $mobile_id ? wp_get_attachment_image_srcset($mobile_id, 'large') : '';

	ob_start();
?>
	<picture class="dual-responsive-images__picture">
		<?php if ($mobile_src) : ?>
			<source
				media="(max-width: 767px)"
				srcset="<?php echo esc_attr($mobile_srcset ? $mobile_srcset : $mobile_src); ?>" />
		<?php endif; ?>

		<?php
		// Outputs the desktop <img> with native srcset, sizes, alt text, and loading="lazy"
		echo wp_get_attachment_image(
			$desktop_id,
			'full',
			false,
			array('class' => 'dual-responsive-images__img')
		);
		?>
	</picture>
<?php
	return ob_get_clean();
};

$img_1_html = $render_responsive_picture($attributes['img1DesktopId'] ?? 0, $attributes['img1MobileId'] ?? 0);
$img_2_html = $render_responsive_picture($attributes['img2DesktopId'] ?? 0, $attributes['img2MobileId'] ?? 0);

if (! $img_1_html && ! $img_2_html) {
	return;
}
?>


<div class="outer" <?php echo get_block_wrapper_attributes(); ?>>

	<div class="inner">
		<figure class="image-effect fade-reveal">
			<img src="http://damsbaek-carpentry.local/wp-content/uploads/2026/10/slideupimage16-9.png" alt="">
		</figure>
		<figure class="image-effect fade-image">
			<img src="http://damsbaek-carpentry.local/wp-content/uploads/2026/11/illustration16-9.png" alt="">
		</figure>
	</div>

	<?php if ($img_1_html) : ?>
		<div class="dual-responsive-images__item">
			<?php echo $img_1_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped 
			?>
		</div>
	<?php endif; ?>

	<?php if ($img_2_html) : ?>
		<div class="dual-responsive-images__item">
			<?php echo $img_2_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped 
			?>
		</div>
	<?php endif; ?>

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