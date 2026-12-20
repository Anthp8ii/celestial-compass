// Service to manage character images (including user-uploaded images and localStorage cache)

export function getCharacterImage(characterId: string, defaultPath: string): string {
  try {
    const cached = localStorage.getItem(`sentinel_img_${characterId.toLowerCase()}`);
    // Only use cached value if it is a user-uploaded data URL or full URL
    if (cached && (cached.startsWith('data:image') || cached.startsWith('http'))) {
      return cached;
    }
  } catch (err) {
    console.warn('Could not read cached character image:', err);
  }
  return defaultPath;
}

export function saveCharacterImage(characterId: string, dataUrl: string): void {
  try {
    localStorage.setItem(`sentinel_img_${characterId.toLowerCase()}`, dataUrl);
    window.dispatchEvent(new CustomEvent('sentinel-image-updated', { detail: { characterId } }));
  } catch (err) {
    console.error('Failed to save character image to localStorage:', err);
  }
}

export function clearCharacterImage(characterId: string): void {
  try {
    localStorage.removeItem(`sentinel_img_${characterId.toLowerCase()}`);
    window.dispatchEvent(new CustomEvent('sentinel-image-updated', { detail: { characterId } }));
  } catch (err) {
    console.warn('Could not clear character image:', err);
  }
}
