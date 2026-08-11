import os
from PIL import Image, ImageDraw

def create_rounded_icon(logo_path, size, out_name):
    # Load original logo
    logo = Image.open(logo_path).convert('RGBA')
    
    # Create pure black canvas #000000
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 255))
    
    # Calculate scaled dimensions preserving aspect ratio with padding
    padding = int(size * 0.08) # 8% padding
    target_size = size - (padding * 2)
    
    logo_w, logo_h = logo.size
    ratio = min(target_size / logo_w, target_size / logo_h)
    new_w = int(logo_w * ratio)
    new_h = int(logo_h * ratio)
    
    resized_logo = logo.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Center logo on canvas
    paste_x = (size - new_w) // 2
    paste_y = (size - new_h) // 2
    canvas.paste(resized_logo, (paste_x, paste_y), resized_logo)
    
    # Apply rounded rectangle mask (squircle style - rounded edges, not full circle)
    mask = Image.new('L', (size, size), 0)
    draw = ImageDraw.Draw(mask)
    corner_radius = int(size * 0.22) # 22% corner radius for rounded rect
    draw.rounded_rectangle([0, 0, size, size], radius=corner_radius, fill=255)
    
    # Apply mask
    output = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    output.paste(canvas, (0, 0), mask)
    
    output.save(out_name, 'PNG')
    print(f"Successfully generated {out_name} ({size}x{size}) with rounded edges")

if __name__ == '__main__':
    project_dir = '/home/saven/Codding Projects/dev bay/DevNotion'
    logo_file = os.path.join(project_dir, 'logo.png')
    
    create_rounded_icon(logo_file, 192, os.path.join(project_dir, 'icon-192.png'))
    create_rounded_icon(logo_file, 512, os.path.join(project_dir, 'icon-512.png'))
