# Bundles the prototype into one file, fonts included, so it opens anywhere.
import base64,re,urllib.request,pathlib
d=pathlib.Path(__file__).parent;css=(d/"sheet.css").read_text()
css="\n".join(l for l in css.splitlines() if not re.match(r"@font-face\{font-family:(Inter|Hanken|OMi|OMh)",l))
css=re.sub(r"url\((https://[^)]+)\)",lambda m:"url(data:font/woff2;base64,"+base64.b64encode(urllib.request.urlopen(m[1]).read()).decode()+")",css)
js="\n".join((d/n).read_text() for n in("data.js","graphics.js","app.js"))
(d/"index.html").write_text(f'<!doctype html>\n<!-- PROTOTYPE, throwaway. Three micrographic styles, ?variant=A|B|C. Built by build.py. -->\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PROTOTYPE: micrographics</title><style>{css}</style></head><body><div id="app"></div><div id="bar"></div><script>{js}</script></body></html>')
