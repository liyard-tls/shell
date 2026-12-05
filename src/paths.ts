export function get_current_path(): string {
    return (import.meta as any).url.split('://')[1].split('/').slice(0, -1).join('/');
}
