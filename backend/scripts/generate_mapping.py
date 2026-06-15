import urllib.request
import json
import re
import os

url = 'http://localhost:3001/api/products?limit=300'
req = urllib.request.Request(url)
try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
    
    products = data.get('products', [])
    
    categories = {}
    for p in products:
        cat = p.get('category', 'misc')
        if cat not in categories:
            categories[cat] = []
        
        name = p.get('name', '')
        slug = re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')
        categories[cat].append((name, slug + '.jpg'))
    
    md_content = '# Product Image Mapping\n\n'
    md_content += 'Save your images in `frontend/public/images/products/` with the exact filenames listed below to automatically override the default Unsplash images.\n\n'
    
    for cat in sorted(categories.keys()):
        items = categories[cat]
        md_content += f'## {cat.upper()} ({len(items)})\n\n'
        md_content += '| Product Name | File Name |\n'
        md_content += '| --- | --- |\n'
        for name, filename in sorted(items, key=lambda x: x[0]):
            md_content += f'| {name} | `{filename}` |\n'
        md_content += '\n'
    
    out_path = '/Users/sachin/.gemini/antigravity-ide/brain/5ff60c25-c9ec-41f7-9949-694581dad302/product_image_mapping.md'
    with open(out_path, 'w') as f:
        f.write(md_content)
    
    print('Generated mapping.')
except Exception as e:
    print(f"Error: {e}")
