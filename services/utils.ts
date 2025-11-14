
export const timestampToSeconds = (timestamp: string): number => {
    if (!timestamp || typeof timestamp !== 'string') {
        return 0;
    }
    const parts = timestamp.split(':').map(Number);
    if (parts.some(isNaN)) {
        return 0;
    }

    if (parts.length === 2) { // MM:SS
        return parts[0] * 60 + parts[1];
    }
    if (parts.length === 3) { // HH:MM:SS
        return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    return 0; // fallback
};
