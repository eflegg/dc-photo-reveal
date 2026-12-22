import { useBlockProps } from '@wordpress/block-editor';

function PictureSlot( { url, alt, mobileUrl, customClasses } ) {
	if ( ! url ) {
		return null;
	}

	return (
		<picture className="image-effect">
			{ mobileUrl && <source media="(max-width: 767px)" srcSet={ mobileUrl } /> }
			<img src={ url } alt={ alt } loading="lazy" />
		</picture>
	);
}

export default function Save( { attributes } ) {
	const blockProps = useBlockProps.save( { className: 'dual-responsive-images' } );
	const {
		imageOneUrl, imageOneAlt, imageOneMobileUrl,
		imageTwoUrl, imageTwoAlt, imageTwoMobileUrl,
	} = attributes;

	return (
		<div { ...blockProps }>
            <div className="outer">
                 <div className="inner">
			<PictureSlot url={ imageOneUrl } alt={ imageOneAlt } mobileUrl={ imageOneMobileUrl } />
			<PictureSlot url={ imageTwoUrl } alt={ imageTwoAlt } mobileUrl={ imageTwoMobileUrl } />
            </div>
            </div>
		</div>
	);
}
