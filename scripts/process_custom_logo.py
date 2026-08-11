import os
from PIL import Image

def process_logo(input_logo='logo.png'):
    project_dir = '/home/saven/Codding Projects/dev bay/DevNotion'
    input_path = os.path.join(project_dir, input_logo)
    
    if not os.path.exists(input_path):
        print(f"File {input_logo} not found. Please place your logo as '{input_logo}' in the project folder.")
        return False
        
    img = Image.open(input_path).convert('RGBA')
    print(f"Original logo dimensions: {img.width}x{img.height}")
    
    # 1. Generate icon-192.png (192x192)
    icon_192 = Image.new('RGBA', (192, 192), (9, 9, 11, 255))
    resized_192 = img.resize((150, 150), Image.Resampling.LANCZOS)
    icon_192.paste(resized_192, (21, 21), resized_192)
    icon_192.save(os.path.join(project_dir, 'icon-192.png'), 'PNG')
    print("Generated icon-192.png")
    
    # 2. Generate icon-512.png (512x512)
    icon_512 = Image.new('RGBA', (512, 512), (9, 9, 11, 255))
    resized_512 = img.resize((400, 400), Image.Resampling.LANCZOS)
    icon_512.paste(resized_512, (56, 56), resized_512)
    icon_512.save(os.path.join(project_dir, 'icon-512.png'), 'PNG')
    print("Generated icon-512.png")
    
    return True

if __name__ == '__main__':
    process_logo()
