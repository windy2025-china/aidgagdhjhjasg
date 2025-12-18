export enum ArtStyle {
  Painting = 'Oil Painting',
  Watercolor = 'Watercolor',
  Cyberpunk = 'Cyberpunk',
  Anime = 'Anime',
  ChineseStyle = 'Chinese Traditional',
  TwoDimensional = '2D Flat Art',
  ThreeDimensional = '3D Render',
  InkWash = 'Ink Wash',
  AmericanComic = 'American Comic',
  Photorealistic = 'Photorealistic',
  PixelArt = 'Pixel Art',
  Sketch = 'Pencil Sketch'
}

export interface StyleConfig {
  id: ArtStyle;
  name: string;
  description: string;
  promptModifier: string;
  previewColor: string;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  resultImage: string | null;
}
