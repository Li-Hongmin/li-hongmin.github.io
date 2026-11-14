#!/bin/sh
# Build exports/cv.pdf from exports/cv.md (AI-math block: two columns, small type)
cd "$(dirname "$0")/../.." && pandoc exports/cv.md -o exports/cv.pdf --pdf-engine=xelatex \
  --lua-filter tools/profile/cv-aimath.lua -V geometry:margin=2cm -V CJKmainfont="Hiragino Sans GB" \
  -V header-includes='\usepackage{multicol}\setlength{\columnsep}{1.2em}' -V colorlinks=true
