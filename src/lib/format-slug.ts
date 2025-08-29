export default function formatSlug(name: string) {
    return name
        .toLowerCase()
        .trim()
        .replace(/[-’/~!#*$@_%+=.,^&(){}\[\]|;:”<>?\\]/g, '')
        .replace(/  +/g, ' ')
        .replace(/\s+/g, '-');
}