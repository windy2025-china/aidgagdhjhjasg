import { ArtStyle, StyleConfig } from './types';
import { Palette, Droplets, Zap, MonitorPlay, Brush, Box, Layers, PenTool, BookOpen, Camera, Grid, Edit3 } from 'lucide-react';
import React from 'react';

export const STYLES: (StyleConfig & { icon: React.ReactNode })[] = [
  {
    id: ArtStyle.Painting,
    name: '油画',
    description: '丰富的纹理，可见的笔触，古典美学风格。',
    promptModifier: 'Turn this into a high-quality oil painting with visible brushstrokes, rich textures, and dramatic lighting in the style of classical masters.',
    previewColor: 'from-amber-500 to-orange-600',
    icon: <Palette className="w-6 h-6" />
  },
  {
    id: ArtStyle.Watercolor,
    name: '水彩',
    description: '边缘柔和，色彩流动，充满艺术感的晕染效果。',
    promptModifier: 'Convert this into a soft watercolor painting with pastel tones, wet-on-wet techniques, fluid edges, and artistic paper texture.',
    previewColor: 'from-cyan-400 to-blue-500',
    icon: <Droplets className="w-6 h-6" />
  },
  {
    id: ArtStyle.Cyberpunk,
    name: '赛博朋克',
    description: '霓虹灯光，未来城市，高对比度，科幻氛围。',
    promptModifier: 'Reimagine this scene in a Cyberpunk style. Neon lights, chromatic aberration, futuristic technology, dark rainy atmosphere, high contrast, pink and blue color palette.',
    previewColor: 'from-fuchsia-500 to-purple-600',
    icon: <Zap className="w-6 h-6" />
  },
  {
    id: ArtStyle.Anime,
    name: '日系动漫',
    description: '日本动画风格，赛璐珞上色，色彩鲜艳，新海诚风格光影。',
    promptModifier: 'Transform this image into a high-quality anime style illustration. Vibrant colors, cel shading, expressive character designs, detailed background, Makoto Shinkai style lighting.',
    previewColor: 'from-pink-400 to-rose-500',
    icon: <MonitorPlay className="w-6 h-6" />
  },
  {
    id: ArtStyle.ChineseStyle,
    name: '中国风',
    description: '优雅典雅，传统纹饰，工笔或写意风格。',
    promptModifier: 'Render this image in a traditional Chinese art style. Elegant lines, muted earthy tones combined with cinnabar red, silk texture background, highly detailed.',
    previewColor: 'from-red-500 to-rose-700',
    icon: <Brush className="w-6 h-6" />
  },
  {
    id: ArtStyle.TwoDimensional,
    name: '二次元/扁平',
    description: '矢量风格，线条简洁，色块分明，极简主义。',
    promptModifier: 'Convert to 2D flat vector art. Clean lines, solid vibrant colors, no gradients, minimalist geometry, modern illustration style.',
    previewColor: 'from-green-400 to-emerald-600',
    icon: <Layers className="w-6 h-6" />
  },
  {
    id: ArtStyle.ThreeDimensional,
    name: '3D 渲染',
    description: 'Octane 渲染质感，逼真光照，塑料或粘土材质。',
    promptModifier: 'Make this look like a 3D rendering from Pixar or Blender. Soft global illumination, clay or plastic materials, cute aesthetics, depth of field, 4k resolution.',
    previewColor: 'from-indigo-400 to-blue-600',
    icon: <Box className="w-6 h-6" />
  },
  {
    id: ArtStyle.InkWash,
    name: '水墨画',
    description: '传统水墨丹青，黑白灰层次，留白意境，笔墨神韵。',
    promptModifier: 'Transform into a traditional Ink Wash painting (Sumi-e). Black ink on rice paper, varying brush pressure, negative space, monochromatic with shades of grey.',
    previewColor: 'from-gray-600 to-gray-900',
    icon: <PenTool className="w-6 h-6" />
  },
  {
    id: ArtStyle.AmericanComic,
    name: '美漫',
    description: '粗犷轮廓，半调网点，动态分镜，波普艺术。',
    promptModifier: 'Convert to a vintage American comic book style. Bold black outlines, halftone dot patterns, vibrant primary colors, dramatic shading, pop art aesthetic.',
    previewColor: 'from-yellow-400 to-orange-500',
    icon: <BookOpen className="w-6 h-6" />
  },
  {
    id: ArtStyle.Photorealistic,
    name: '真实摄影',
    description: '8K 超高清分辨率，细腻纹理，电影级光影质感。',
    promptModifier: 'Enhance this into a hyper-photorealistic 8K image. Perfect lighting, sharp textures, cinematic composition, remove any artifacts, extremely detailed.',
    previewColor: 'from-slate-400 to-slate-600',
    icon: <Camera className="w-6 h-6" />
  },
  {
    id: ArtStyle.PixelArt,
    name: '像素艺术',
    description: '复古 8 位或 16 位游戏像素风格。',
    promptModifier: 'Convert this image into high-quality pixel art. 16-bit aesthetic, limited color palette, dithering, retro video game style.',
    previewColor: 'from-purple-400 to-indigo-500',
    icon: <Grid className="w-6 h-6" />
  },
  {
    id: ArtStyle.Sketch,
    name: '素描',
    description: '石墨铅笔质感，粗糙线条，阴影排线，素描本效果。',
    promptModifier: 'Turn this into a realistic pencil sketch. Graphite textures, rough sketching lines, hatching and cross-hatching shading, white paper background.',
    previewColor: 'from-stone-400 to-stone-600',
    icon: <Edit3 className="w-6 h-6" />
  }
];
