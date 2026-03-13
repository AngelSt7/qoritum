export const resolvePath = (image: any): string => {
    if (!image) return '';

    if (typeof image === 'object' && image.src) {
        return image.src;
    }

    if (typeof image === 'string' && (image.startsWith('http') || image.startsWith('/'))) {
        return image;
    }

    return `/${image}`;
};