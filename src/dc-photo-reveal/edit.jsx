/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';
/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */

import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
import { InspectorControls, MediaUpload, MediaUploadCheck, useBlockProps } from '@wordpress/block-editor';
import { Button, PanelBody } from '@wordpress/components';

function MediaSlot( { label, id, url, onSelect, onClear } ) {
	return (
		<MediaUploadCheck>
			<MediaUpload
				onSelect={ onSelect }
				allowedTypes={ [ 'image' ] }
				value={ id }
				render={ ( { open } ) => (
					<div className="slot-control">
						{ url && <img src={ url } alt="" style={ { maxWidth: '100%', height: 'auto' } } /> }
						<Button variant="secondary" onClick={ open }>
							{ url ? `Replace ${ label }` : `Select ${ label }` }
						</Button>
						{ url && (
							<Button variant="link" isDestructive onClick={ onClear }>
								Remove
							</Button>
						) }
					</div>
				) }
			/>
		</MediaUploadCheck>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const blockProps = useBlockProps( { className: 'dual-responsive-images' } );
	const {
		imageOneId, imageOneUrl, imageOneAlt, imageOneMobileId, imageOneMobileUrl,
		imageTwoId, imageTwoUrl, imageTwoAlt, imageTwoMobileId, imageTwoMobileUrl,
	} = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title="Mobile Image Variants" initialOpen={ true }>
					<MediaSlot
						label="Image 1 (Mobile)"
						id={ imageOneMobileId }
						url={ imageOneMobileUrl }
						onSelect={ ( media ) =>
							setAttributes( { imageOneMobileId: media.id, imageOneMobileUrl: media.url } )
						}
						onClear={ () => setAttributes( { imageOneMobileId: undefined, imageOneMobileUrl: '' } ) }
					/>
					<MediaSlot
						label="Image 2 (Mobile)"
						id={ imageTwoMobileId }
						url={ imageTwoMobileUrl }
						onSelect={ ( media ) =>
							setAttributes( { imageTwoMobileId: media.id, imageTwoMobileUrl: media.url } )
						}
						onClear={ () => setAttributes( { imageTwoMobileId: undefined, imageTwoMobileUrl: '' } ) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="dual-responsive-images__item">
					<MediaSlot
						label="Image 1"
						id={ imageOneId }
						url={ imageOneUrl }
						onSelect={ ( media ) =>
							setAttributes( {
								imageOneId: media.id,
								imageOneUrl: media.url,
								imageOneAlt: media.alt || '',
							} )
						}
						onClear={ () =>
							setAttributes( { imageOneId: undefined, imageOneUrl: '', imageOneAlt: '' } )
						}
					/>
				</div>
				<div className="dual-responsive-images__item">
					<MediaSlot
						label="Image 2"
						id={ imageTwoId }
						url={ imageTwoUrl }
						onSelect={ ( media ) =>
							setAttributes( {
								imageTwoId: media.id,
								imageTwoUrl: media.url,
								imageTwoAlt: media.alt || '',
							} )
						}
						onClear={ () =>
							setAttributes( { imageTwoId: undefined, imageTwoUrl: '', imageTwoAlt: '' } )
						}
					/>
				</div>
			</div>
		</>
	);
}