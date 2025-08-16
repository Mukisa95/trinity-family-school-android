# Quick Build Guide - Trinity Family School Android App

## Option 1: Use Android Studio (Recommended) ⭐

### Step 1: Install Android Studio
1. Download from: https://developer.android.com/studio
2. Install with default settings
3. Open Android Studio

### Step 2: Create New Project
1. **File → New → New Project**
2. **Select "Empty Activity"**
3. **Configure:**
   - Name: `Trinity Family School`
   - Package: `com.trinityfamilyschool.app`
   - Language: `Kotlin`
   - Minimum SDK: `API 24`
   - Click **Finish**

### Step 3: Replace Files
Copy these files from our `android` folder to your new project:

**Copy to your new project:**
```
📁 app/src/main/
├── AndroidManifest.xml          ← Replace
├── java/com/trinityfamilyschool/app/
│   └── MainActivity.kt          ← Replace
└── res/
    ├── layout/activity_main.xml ← Replace
    ├── values/strings.xml       ← Replace
    ├── values/themes.xml        ← Replace
    ├── values/colors.xml        ← Replace
    └── drawable/splash_background.xml ← Add

📁 app/
└── build.gradle                 ← Replace (app level)
```

### Step 4: Build APK
1. **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. **Wait for build to complete**
3. **Click "locate" to find your APK**

### Step 5: Install APK
- **Enable "Unknown Sources"** on your Android device
- **Transfer APK** to phone via USB/email/cloud
- **Install** the APK file

---

## Option 2: Command Line (If you have Java/Android SDK)

### Prerequisites
```bash
# Install Java JDK 8 or higher
# Install Android SDK
# Set ANDROID_HOME environment variable
```

### Build Commands
```bash
# Navigate to android folder
cd android

# Make gradlew executable (Linux/Mac)
chmod +x gradlew

# Build debug APK
./gradlew assembleDebug        # Linux/Mac
gradlew.bat assembleDebug      # Windows

# Find APK at:
# app/build/outputs/apk/debug/app-debug.apk
```

---

## Option 3: Online Build Service

### APK Builder (Easiest for beginners)
1. Go to: https://appsgeyser.com or similar service
2. **Choose "Website to App"**
3. **Enter URL:** `https://trinityfamilyschool.vercel.app`
4. **Customize:** App name, icon, colors
5. **Build & Download** APK

### Advantages:
- ✅ No technical setup required
- ✅ Quick 5-minute process
- ✅ Ready-to-install APK
- ✅ Basic WebView functionality

### Limitations:
- ❌ Less customization
- ❌ May include ads/branding
- ❌ Limited control over features

---

## Troubleshooting

### Common Issues:

#### 1. Gradle Build Errors
**Solution:** Use Android Studio - it handles Gradle automatically

#### 2. Permission Errors
**Solution:** Run Android Studio as Administrator

#### 3. SDK Not Found
**Solution:** Let Android Studio download SDK automatically

#### 4. Java Not Found
**Solution:** Install JDK 8+ and set JAVA_HOME

#### 5. APK Not Installing
**Solution:** Enable "Install Unknown Apps" in Android settings

---

## What You'll Get

### 📱 **Professional Android App**
- Native app icon on home screen
- Full-screen web app experience
- Offline detection and error pages
- File download support
- Camera and location permissions
- Material Design styling
- Android back button support

### 🚀 **Ready for Distribution**
- Install directly on any Android device
- Share APK file with users
- Optional: Publish to Google Play Store

---

## Need Help?

### Quick Support:
1. **Android Studio Issues:** Check official documentation
2. **Build Errors:** Try "Clean Project" → "Rebuild Project"
3. **APK Issues:** Check Android device settings
4. **Permissions:** Enable all requested permissions

### Alternative Apps:
If you need a simpler solution, users can also:
1. Open Chrome on Android
2. Go to your website
3. Tap "Add to Home Screen" (PWA)
4. App appears on home screen

Your PWA is already working perfectly! 🎉 