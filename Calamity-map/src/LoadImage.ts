export interface LoadedMap {
  url: string; 
  width: number; 
  height: number;
  name: string; 
}

export async function loadImage(file: File): Promise<LoadedMap> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (PNG, JPG, WebP...).');
  }

  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;
  bitmap.close();

  return {
    url: URL.createObjectURL(file),
    width,
    height,
    name: file.name,
  };
}