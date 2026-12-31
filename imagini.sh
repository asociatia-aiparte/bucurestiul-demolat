cd "$(dirname "$0")"
python3 - <<'P'
import glob,os
from PIL import Image
for f in glob.glob('bl/out/*.jpg'):
    d='site/randari/'+os.path.basename(f);im=Image.open(f).convert('RGB');im.save(d,quality=86,optimize=True,progressive=True)
P
