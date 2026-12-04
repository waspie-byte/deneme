#!/usr/bin/env python3
"""ortak/ortak.css ve ortak/ortak.js dosyalarını her sitenin index.html'ine gömer.
Siteler tek dosya kalır. Ortak dosyayı değiştirdikten sonra çalıştırın:
    python3 araclar/ortak-ekle.py
İşaretler: <style> içinde /*ORTAK-CSS*/ ... /*ORTAK-CSS-SON*/,
           <script id="ortak"> içinde /*ORTAK-JS*/ ... /*ORTAK-JS-SON*/
"""
import pathlib, re
kok = pathlib.Path(__file__).resolve().parent.parent
css = (kok / "ortak/ortak.css").read_text()
js = (kok / "ortak/ortak.js").read_text()
for site in ["berber", "kafe", "oto", "usta"]:
    p = kok / site / "index.html"
    s = p.read_text()
    s2 = re.sub(r"/\*ORTAK-CSS\*/.*?/\*ORTAK-CSS-SON\*/", lambda m: "/*ORTAK-CSS*/\n" + css + "/*ORTAK-CSS-SON*/", s, flags=re.S)
    s2 = re.sub(r"/\*ORTAK-JS\*/.*?/\*ORTAK-JS-SON\*/", lambda m: "/*ORTAK-JS*/\n" + js + "/*ORTAK-JS-SON*/", s2, flags=re.S)
    if "/*ORTAK-JS*/" not in s2:
        print(f"UYARI: {site} içinde işaret yok"); continue
    if s2 != s: p.write_text(s2); print(f"güncellendi: {site}")
    else: print(f"aynı: {site}")
