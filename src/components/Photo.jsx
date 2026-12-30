// Frame individual photographic regions of the approved VALMERK design artwork.
// Source dimensions and crop coordinates are in pixels. The text remains live HTML.
const files = {
  logo: ['valmerk-logo.png', 2172, 724],
  home: ['home-visuals.png', 1672, 941],
  products: ['product-visuals.png', 1024, 1536],
  crumb: ['crumb-applications.png', 1536, 1024],
  about: ['about-visuals.png', 1199, 1312],
  contact: ['contact-visuals.png', 1536, 1024],
  applications: ['other-applications.png', 1774, 887],
}
export default function Photo({ source, crop, alt = '', className = '', style = {} }) {
  const [filename, width, height] = files[source]
  const [x, y, w, h] = crop || [0, 0, width, height]
  const px = width === w ? 0 : x / (width - w) * 100
  const py = height === h ? 0 : y / (height - h) * 100
  return <div
    role={alt ? 'img' : undefined}
    aria-label={alt || undefined}
    aria-hidden={alt ? undefined : true}
    className={'photo ' + className}
    style={{
      aspectRatio: w / h,
      backgroundImage: `url(${import.meta.env.BASE_URL}images/${filename})`,
      backgroundSize: `${width/w*100}% ${height/h*100}%`,
      backgroundPosition: `${px}% ${py}%`,
      ...style,
    }}
  />
}
