@echo off
echo [1/3] Gereksiz dosyalar git belleginden siliniyor...
git rm -r --cached node_modules
echo [2/3] Temizleme commit'i yapiliyor...
git add .
git commit -m "fix: cleanup node_modules for vercel build"
echo [3/3] GitHub'a gonderiliyor...
git push
echo.
echo Temizlik tamamlandi! Vercel simdi duzelecektir.
pause
