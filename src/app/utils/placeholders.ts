/**
 * Generates a placeholder image URL with customizable dimensions and text
 * Uses via.placeholder.com service for reliable placeholder images
 */
export function getPlaceholderImage(
  width: number = 400,
  height: number = 300,
  text: string = 'Image',
  bgColor: string = 'cccccc',
  textColor: string = '999999'
): string {
  const encodedText = encodeURIComponent(text);
  return `https://via.placeholder.com/${width}x${height}/${bgColor}/${textColor}?text=${encodedText}`;
}

/**
 * Get a placeholder image for a specific category
 */
export function getCategoryPlaceholder(categoryName: string): string {
  return getPlaceholderImage(300, 200, categoryName, 'e8f5e9', '27ae60');
}

/**
 * Get a placeholder image for a product
 */
export function getProductPlaceholder(productName: string = 'Product'): string {
  return getPlaceholderImage(400, 400, productName, 'ecf0f1', '34495e');
}

/**
 * Get a placeholder image for a blog post
 */
export function getBlogPlaceholder(title: string = 'Blog'): string {
  return getPlaceholderImage(600, 400, title, 'fef5e7', 'f39c12');
}

/**
 * Get a placeholder image for a logo
 */
export function getLogoPlaceholder(text: string = 'KHAD'): string {
  return getPlaceholderImage(200, 200, text, '2ecc71', 'ffffff');
}

/**
 * Get a placeholder image for certifications
 */
export function getCertificationPlaceholder(certName: string = 'Certified'): string {
  return getPlaceholderImage(150, 150, certName, 'e8eaf6', '3f51b5');
}
