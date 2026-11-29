"""Private local inventory; prints counts only, never personal data. pip install openpyxl"""
from pathlib import Path
from openpyxl import load_workbook
import sys
for p in sorted(Path(sys.argv[1]).glob('*.xlsx')):
    w=load_workbook(p,read_only=True,data_only=True)
    for s in w:
        print(p.name,s.title,sum(any(v is not None and v!='' for v in r) for r in s.values))
    w.close()
