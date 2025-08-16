@echo off
echo ================================================
echo Trinity Family School - GitHub Upload Preparation
echo ================================================
echo.

echo Creating upload-ready folder...
if exist "github-upload" rmdir /s /q "github-upload"
mkdir github-upload

echo Copying essential files for GitHub upload...

echo ✅ Copying app folder...
xcopy /E /I /Q app github-upload\app\

echo ✅ Copying gradle wrapper...
xcopy /E /I /Q gradle github-upload\gradle\

echo ✅ Copying build files...
copy build.gradle github-upload\
copy gradle.properties github-upload\
copy settings.gradle github-upload\

echo ✅ Copying Firebase configuration...
copy google-services.json github-upload\
copy service-account-key.json github-upload\

echo ✅ Creating README...
echo # Trinity Family School Android App > github-upload\README.md
echo. >> github-upload\README.md
echo Enhanced Android app with: >> github-upload\README.md
echo - Pull-to-refresh functionality >> github-upload\README.md
echo - Background persistence >> github-upload\README.md
echo - WhatsApp integration >> github-upload\README.md
echo - Firebase push notifications >> github-upload\README.md

echo.
echo ================================================
echo ✅ FILES READY FOR UPLOAD!
echo ================================================
echo.
echo NEXT STEPS:
echo 1. Go to your GitHub repository
echo 2. Click "uploading an existing file"
echo 3. Drag and drop everything from "github-upload" folder
echo 4. Commit the files
echo 5. Open Codespaces and build your APK!
echo.
echo Location: %CD%\github-upload\
echo ================================================
pause

explorer github-upload
