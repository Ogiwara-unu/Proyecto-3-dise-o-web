@echo off
echo ============================================
echo  STRYDE - Generando sitio con InjaX...
echo ============================================

SET INJAX=injax.exe

echo [1/4] Generando index.html...
%INJAX% data\main.json templates\index-html.inja output\index.html

echo [2/4] Generando busqueda.html...
%INJAX% data\busqueda.json templates\busqueda-html.inja output\busqueda.html

echo [3/4] Generando productos...
%INJAX% data\productos templates\productos output\productos

echo [4/4] Generando paginas de categorias...
%INJAX% data\productos\categorias templates\productos\categorias output\productos\categorias

echo.
echo ============================================
echo  Listo! Archivos en: output\
echo ============================================
pause
