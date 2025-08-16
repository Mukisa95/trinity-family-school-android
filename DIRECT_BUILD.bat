@echo off
echo ================================================
echo Trinity Family School - Direct APK Build
echo ================================================
echo.

echo Setting environment variables...
set GRADLE_USER_HOME=C:\gradle-home
set GRADLE_OPTS=-Dorg.gradle.daemon=false

echo Using downloaded Gradle directly...
cd /d "%~dp0"
set GRADLE_HOME=%CD%\temp\gradle-7.5
set PATH=%GRADLE_HOME%\bin;%PATH%

echo Building APK directly...
temp\gradle-7.5\bin\gradle.bat clean assembleDebug --no-daemon --gradle-user-home C:\gradle-home

if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo.
    echo ================================================
    echo ✅ SUCCESS! Enhanced APK built successfully!
    echo ================================================
    echo Location: app\build\outputs\apk\debug\app-debug.apk
    echo Size: 
    for %%I in (app\build\outputs\apk\debug\app-debug.apk) do echo %%~zI bytes
    echo.
    echo Your enhanced Trinity Family School app includes:
    echo ✅ Pull-to-refresh functionality
    echo ✅ Background persistence 
    echo ✅ WhatsApp direct integration
    echo ✅ Advanced notifications
    echo ✅ Modern UI improvements
    echo.
    echo Transfer this APK to your Android device and install!
    echo ================================================
) else (
    echo.
    echo ❌ Build failed. The system-level Gradle wrapper issue persists.
    echo.
    echo 💡 RECOMMENDED SOLUTIONS:
    echo 1. Try Android Studio with the settings above
    echo 2. Use a different Windows computer
    echo 3. Use online build service like GitHub Codespaces
    echo.
    echo ✅ Remember: Your notification system works perfectly!
    echo   You can send messages right now with:
    echo   node send-notification-v1.js "Your message" "Content here"
)

echo.
pause
