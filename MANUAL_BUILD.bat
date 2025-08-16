@echo off
echo ================================================
echo Trinity Family School - Manual APK Build
echo ================================================
echo.

REM Create temp directory
if not exist "temp" mkdir temp
cd temp

echo Downloading Gradle 7.5...
curl -L -o gradle-7.5-bin.zip "https://services.gradle.org/distributions/gradle-7.5-bin.zip"

echo Extracting Gradle...
powershell -command "Expand-Archive -Path 'gradle-7.5-bin.zip' -DestinationPath '.'"

echo Setting up Gradle...
set GRADLE_HOME=%CD%\gradle-7.5
set PATH=%GRADLE_HOME%\bin;%PATH%

cd ..

echo Building APK...
temp\gradle-7.5\bin\gradle clean assembleDebug

echo.
if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo ================================================
    echo ✅ SUCCESS! APK built successfully!
    echo Location: app\build\outputs\apk\debug\app-debug.apk
    echo ================================================
) else (
    echo ❌ Build failed. Check the output above for errors.
)

pause
