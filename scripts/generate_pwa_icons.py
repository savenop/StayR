import os
from PIL import Image, ImageDraw

def create_icon(size, filename):
    img = Image.new('RGBA', (size, size), color=(9, 9, 11, 255)) # dark background #09090b
    draw = ImageDraw.Draw(img)
    
    # Outer glowing ring
    padding = size // 6
    bbox = [padding, padding, size - padding, size - padding]
    draw.ellipse(bbox, fill=(24, 24, 27, 255), outline=(16, 185, 129, 255), width=size // 25)
    
    # Inner target circle
    inner_pad = int(size // 3.2)
    inner_bbox = [inner_pad, inner_pad, size - inner_pad, size - inner_pad]
    draw.ellipse(inner_bbox, fill=None, outline=(52, 211, 153, 255), width=size // 35)
    
    # Center dot
    dot_pad = int(size // 2.3)
    dot_bbox = [dot_pad, dot_pad, size - dot_pad, size - dot_pad]
    draw.ellipse(dot_bbox, fill=(16, 185, 129, 255))
    
    out_path = os.path.join('/home/saven/Codding Projects/dev bay/DevNotion', filename)
    img.save(out_path, 'PNG')
    print(f"Generated {filename} ({size}x{size})")

if __name__ == '__main__':
    create_icon(192, 'icon-192.png')
    create_icon(512, 'icon-512.png')
