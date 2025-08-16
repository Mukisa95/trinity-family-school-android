@echo off
echo ================================================
echo Trinity Family School - Path Fix Build
echo ================================================
echo.
echo Moving project to shorter path to avoid Windows path issues...

REM Create short path directory  
if not exist "C:\Trinity" mkdir C:\Trinity
if not exist "C:\Trinity\app" mkdir C:\Trinity\app

echo Copying project files...
xcopy /E /I /Y "%~dp0*" "C:\Trinity\app\"

echo Changing to short path...
cd /d C:\Trinity\app

echo Setting GRADLE_USER_HOME to short path...
set GRADLE_USER_HOME=C:\Trinity\.gradle
if not exist "C:\Trinity\.gradle" mkdir "C:\Trinity\.gradle"

echo Building from short path location...
gradlew.bat clean assembleDebug

echo.
if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo ================================================
    echo ✅ SUCCESS! APK built successfully!  
    echo Location: C:\Trinity\app\app\build\outputs\apk\debug\app-debug.apk
    echo ================================================
    echo Copying APK back to original location...
    copy "app\build\outputs\apk\debug\app-debug.apk" "%~dp0trinity-family-school-enhanced.apk"
    echo ✅ APK copied to: %~dp0trinity-family-school-enhanced.apk
) else (
    echo ❌ Build still failed. Try Solution 2: Android Studio
)

pause
