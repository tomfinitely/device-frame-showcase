
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	BlockControls,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	Button,
	TextControl,
	Placeholder,
	ToolbarGroup,
	ToolbarButton,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import './editor.scss';

const FRAME_OPTIONS = [
	{ label: __( 'Browser', 'device-frame-showcase' ), value: 'browser' },
	{ label: __( 'iPhone', 'device-frame-showcase' ), value: 'iphone' },
	{ label: __( 'MacBook', 'device-frame-showcase' ), value: 'macbook' },
	{ label: __( 'iPad', 'device-frame-showcase' ), value: 'ipad' },
	{ label: __( 'Android Phone', 'device-frame-showcase' ), value: 'android' },
];

const FRAME_ICONS = {
	browser: '🌐',
	iphone: '📱',
	macbook: '💻',
	ipad: '📋',
	android: '📱',
};

const WIDTH_UNITS = [
	{ value: 'px', label: 'px', default: 300 },
	{ value: '%', label: '%', default: 50 },
	{ value: 'vw', label: 'vw', default: 50 },
	{ value: 'em', label: 'em', default: 20 },
	{ value: 'rem', label: 'rem', default: 20 },
];

function BrowserChrome( { addressBarUrl } ) {
	return (
		<div className="tdf-browser-chrome">
			<div className="tdf-browser-dots">
				<span className="tdf-dot tdf-dot--red"></span>
				<span className="tdf-dot tdf-dot--yellow"></span>
				<span className="tdf-dot tdf-dot--green"></span>
			</div>
			<div className="tdf-browser-address-bar">
				<span className="tdf-address-text">{ addressBarUrl }</span>
			</div>
		</div>
	);
}

function DeviceFrame( { frameType, children } ) {
	if ( frameType === 'browser' ) {
		return <>{ children }</>;
	}
	return (
		<div className={ `tdf-device tdf-device--${ frameType }` }>
			<div className="tdf-device-screen">
				{ frameType === 'iphone' && (
					<div className="tdf-iphone-notch"></div>
				) }
				{ frameType === 'android' && (
					<div className="tdf-android-camera"></div>
				) }
				<div className="tdf-device-viewport">
					{ children }
				</div>
				{ ( frameType === 'iphone' || frameType === 'ipad' ) && (
					<div className="tdf-home-indicator"></div>
				) }
				{ frameType === 'android' && (
					<div className="tdf-android-nav">
						<span></span>
						<span></span>
						<span></span>
					</div>
				) }
			</div>
			{ frameType === 'macbook' && (
				<div className="tdf-macbook-base">
					<div className="tdf-macbook-notch"></div>
				</div>
			) }
		</div>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const {
		frameType,
		mediaId,
		mediaUrl,
		mediaAlt,
		addressBarUrl,
		minWidth,
		maxWidth,
	} = attributes;

	const inlineStyles = {};
	if ( minWidth ) {
		inlineStyles.minWidth = minWidth;
	}
	if ( maxWidth ) {
		inlineStyles.maxWidth = maxWidth;
	}

	const blockProps = useBlockProps( {
		className: `tdf-frame tdf-frame--${ frameType }`,
		style: inlineStyles,
	} );

	const onSelectMedia = ( media ) => {
		setAttributes( {
			mediaId: media.id,
			mediaUrl: media.url,
			mediaAlt: media.alt || '',
		} );
	};

	const onRemoveMedia = () => {
		setAttributes( {
			mediaId: 0,
			mediaUrl: '',
			mediaAlt: '',
		} );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Frame Settings', 'device-frame-showcase' ) }
					initialOpen={ true }
				>
					<SelectControl
						label={ __( 'Frame Type', 'device-frame-showcase' ) }
						value={ frameType }
						options={ FRAME_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { frameType: value } )
						}
					/>
					{ frameType === 'browser' && (
						<TextControl
							label={ __(
								'Address Bar URL',
								'device-frame-showcase'
							) }
							value={ addressBarUrl }
							onChange={ ( value ) =>
								setAttributes( { addressBarUrl: value } )
							}
						/>
					) }
				</PanelBody>
				<PanelBody
					title={ __( 'Size Constraints', 'device-frame-showcase' ) }
					initialOpen={ false }
				>
					<UnitControl
						label={ __( 'Min Width', 'device-frame-showcase' ) }
						value={ minWidth }
						units={ WIDTH_UNITS }
						onChange={ ( value ) =>
							setAttributes( { minWidth: value || '' } )
						}
						min={ 0 }
					/>
					<div style={ { marginTop: '16px' } }>
						<UnitControl
							label={ __( 'Max Width', 'device-frame-showcase' ) }
							value={ maxWidth }
							units={ WIDTH_UNITS }
							onChange={ ( value ) =>
								setAttributes( { maxWidth: value || '' } )
							}
							min={ 0 }
						/>
					</div>
					{ ( minWidth || maxWidth ) && (
						<div style={ { marginTop: '12px' } }>
							<Button
								variant="link"
								isDestructive
								onClick={ () =>
									setAttributes( {
										minWidth: '',
										maxWidth: '',
									} )
								}
							>
								{ __(
									'Reset size constraints',
									'device-frame-showcase'
								) }
							</Button>
						</div>
					) }
				</PanelBody>
			</InspectorControls>
			<BlockControls>
				<ToolbarGroup>
					{ FRAME_OPTIONS.map( ( option ) => (
						<ToolbarButton
							key={ option.value }
							label={ option.label }
							showTooltip={ true }
							isPressed={ frameType === option.value }
							onClick={ () =>
								setAttributes( { frameType: option.value } )
							}
						>
							{ FRAME_ICONS[ option.value ] }
						</ToolbarButton>
					) ) }
				</ToolbarGroup>
			</BlockControls>
			<div { ...blockProps }>
				{ frameType === 'browser' && (
					<BrowserChrome addressBarUrl={ addressBarUrl } />
				) }
				<DeviceFrame frameType={ frameType }>
					{ mediaUrl ? (
						<div className="tdf-image-wrapper">
							<img
								src={ mediaUrl }
								alt={ mediaAlt }
								className="tdf-image"
							/>
						</div>
					) : (
						<MediaUploadCheck>
							<MediaUpload
								onSelect={ onSelectMedia }
								allowedTypes={ [ 'image' ] }
								value={ mediaId }
								render={ ( { open } ) => (
									<Placeholder
										icon="format-image"
										label={ __(
											'Device Frame Showcase',
											'device-frame-showcase'
										) }
										instructions={ __(
											'Upload or select a screenshot to display inside the device frame.',
											'device-frame-showcase'
										) }
									>
										<Button
											variant="primary"
											onClick={ open }
										>
											{ __(
												'Select Image',
												'device-frame-showcase'
											) }
										</Button>
									</Placeholder>
								) }
							/>
						</MediaUploadCheck>
					) }
				</DeviceFrame>
				{ mediaUrl && (
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ onSelectMedia }
							allowedTypes={ [ 'image' ] }
							value={ mediaId }
							render={ ( { open } ) => (
								<div className="tdf-replace-controls">
									<Button
										variant="secondary"
										onClick={ open }
										size="small"
									>
										{ __(
											'Replace',
											'device-frame-showcase'
										) }
									</Button>
									<Button
										variant="link"
										isDestructive
										onClick={ onRemoveMedia }
										size="small"
									>
										{ __(
											'Remove',
											'device-frame-showcase'
										) }
									</Button>
								</div>
							) }
						/>
					</MediaUploadCheck>
				) }
			</div>
		</>
	);
}
