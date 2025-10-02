#!/usr/bin/env python3

from PIL import Image, ImageDraw, ImageFont
import os

def create_placeholder_image(filename, size, bg_color, text_color, text):
    """Create a simple placeholder image"""
    img = Image.new('RGB', size, bg_color)
    draw = ImageDraw.Draw(img)
    
    # Try to use a default font, fallback to basic if not available
    try:
        font_size = min(size) // 10
        font = ImageFont.truetype("/System/Library/Fonts/Arial.ttf", font_size)
    except:
        font = ImageFont.load_default()
    
    # Get text bounding box
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    # Center the text
    x = (size[0] - text_width) // 2
    y = (size[1] - text_height) // 2
    
    draw.text((x, y), text, fill=text_color, font=font)
    img.save(filename)
    print(f"Created {filename}")

# Create app assets
bg_color = (27, 94, 32)  # Islamic green #1B5E20
text_color = (255, 255, 255)  # White

create_placeholder_image('icon.png', (1024, 1024), bg_color, text_color, 'Muslim\nApp')
create_placeholder_image('adaptive-icon.png', (1024, 1024), bg_color, text_color, 'Muslim\nApp')
create_placeholder_image('splash.png', (1284, 2778), bg_color, text_color, 'Muslim App\nتطبيق المسلم')
create_placeholder_image('favicon.png', (48, 48), bg_color, text_color, 'M')

print("All placeholder assets created successfully!")