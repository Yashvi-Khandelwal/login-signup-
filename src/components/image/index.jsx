export const Image = ( props) =>{
    const { src, alt, className, ...rest} = props
    return(
        <>
        <img
            src={src}
            alt={alt || "app-image"} // Fallback alt text for accessibility
            className={className}
            loading="lazy" 
            {...rest} // Spreads extra props (onClick, width, id, etc.)
        />
        </>
    )
}