import { slugify } from 'slugify';

const generateSlug = (name: string): string => {
    return slugify(name, {
        lower: true,
        strict: true,
    });
};

export default generateSlug;