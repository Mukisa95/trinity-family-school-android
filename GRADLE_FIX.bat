@echo off
echo ================================================
echo Trinity Family School - Gradle Fix
echo ================================================
echo.
echo This will fix the Gradle permission issue
echo.
pause

echo Cleaning Gradle cache...
if exist "%USERPROFILE%\.gradle" rmdir /s /q "%USERPROFILE%\.gradle"

echo Creating Gradle directory with proper permissions...
mkdir "%USERPROFILE%\.gradle"
mkdir "%USERPROFILE%\.gradle\wrapper"
mkdir "%USERPROFILE%\.gradle\wrapper\dists"

echo Setting permissions...
icacls "%USERPROFILE%\.gradle" /grant %USERNAME%:F /T

echo.
echo ================================================
echo Fix applied! Try building again:
echo gradlew.bat clean assembleDebug
echo ================================================
pause
