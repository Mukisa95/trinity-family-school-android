# 🔔 Firebase Push Notifications Setup Guide

## Step 1: Create Firebase Project

### 1.1 Go to Firebase Console
- Visit [https://console.firebase.google.com/](https://console.firebase.google.com/)
- Sign in with your Google account

### 1.2 Create New Project
1. Click **"Create a project"**
2. **Project name**: `Trinity Family School` (or any name you prefer)
3. **Project ID**: Will be auto-generated (note this down)
4. Continue through the setup wizard:
   - **Enable Google Analytics**: Choose "Yes" (recommended)
   - **Analytics account**: Use default or create new
   - Click **"Create project"**

### 1.3 Wait for Project Creation
- Firebase will set up your project (takes ~1-2 minutes)
- Click **"Continue"** when ready

## Step 2: Add Android App to Firebase

### 2.1 Add Your Android App
1. From the Firebase Console dashboard
2. Click the **Android icon** (or "Add app" if you see it)
3. Fill in the registration form:

**Important Details:**
```
Android package name: com.trinityfamilyschool.app
App nickname (optional): Trinity Family School Android
Debug signing certificate SHA-1: (leave empty for now)
```

4. Click **"Register app"**

### 2.2 Download google-services.json
1. Firebase will generate a `google-services.json` file
2. Click **"Download google-services.json"**
3. Save this file - you'll need it in the next step

### 2.3 Continue Through Setup
- Click **"Next"** through the remaining steps
- Firebase will show code snippets (already added to your project)
- Click **"Continue to console"**

## Step 3: Configure Your Project

### 3.1 Replace the Template File
1. Navigate to your project folder: `android-backup/app/`
2. You'll see `google-services.json.template`
3. **Delete** the template file
4. **Copy** your downloaded `google-services.json` to this location:
   ```
   android-backup/app/google-services.json
   ```

### 3.2 Verify File Structure
Your file should look similar to this:
```json
{
  "project_info": {
    "project_number": "123456789012",
    "project_id": "trinity-family-school-xxxxx",
    "storage_bucket": "trinity-family-school-xxxxx.appspot.com"
  },
  "client": [
    {
      "client_info": {
        "mobilesdk_app_id": "1:123456789012:android:abcdef...",
        "android_client_info": {
          "package_name": "com.trinityfamilyschool.app"
        }
      },
      // ... more configuration
    }
  ]
}
```

## Step 4: Enable Cloud Messaging

### 4.1 Navigate to Cloud Messaging
1. In Firebase Console, go to your project
2. Click **"Cloud Messaging"** in the left sidebar
3. You should see the Cloud Messaging dashboard

### 4.2 Note Your Server Key (Optional)
1. Click the **gear icon** ⚙️ next to "Project Overview"
2. Select **"Project settings"**
3. Go to **"Cloud Messaging"** tab
4. Note down your **"Server key"** (for advanced usage)

## Step 5: Build and Test the App

### 5.1 Build the Android App
```bash
cd android-backup
./gradlew clean build
```

### 5.2 Install on Device/Emulator
```bash
./gradlew installDebug
```

### 5.3 First Launch
1. Open the Trinity Family School app
2. **Grant notification permission** when prompted
3. Look at the top banner - it should show "NOTIFICATIONS ENABLED" when ready
4. The app automatically subscribes to "school_updates" topic

## Step 6: Send Your First Test Notification

### 6.1 Using Firebase Console (Easiest Method)
1. Go to Firebase Console → **Cloud Messaging**
2. Click **"Send your first message"**
3. Fill in the form:
   ```
   Notification title: Welcome to Trinity Family School!
   Notification text: Your app is now ready to receive notifications.
   ```
4. Click **"Next"**
5. **Target**: Select "Topic"
6. **Topic name**: Enter `school_updates`
7. Click **"Next"** → **"Next"** → **"Publish"**

### 6.2 Check Your Device
- Your phone should receive the notification immediately
- Tap the notification to open the app

## Step 7: Advanced - Server-Side Notification Sending

### 7.1 Using cURL (Command Line)
```bash
curl -X POST https://fcm.googleapis.com/fcm/send \
  -H "Authorization: key=YOUR_SERVER_KEY_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "/topics/school_updates",
    "notification": {
      "title": "Trinity Family School",
      "body": "Important: School will be closed tomorrow due to maintenance.",
      "icon": "ic_notification",
      "sound": "default"
    },
    "data": {
      "click_action": "FLUTTER_NOTIFICATION_CLICK",
      "page": "announcements"
    }
  }'
```

### 7.2 Using Node.js (Server Integration)
```javascript
const admin = require('firebase-admin');
const serviceAccount = require('./path/to/serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// Send to all app users subscribed to 'school_updates'
const message = {
  notification: {
    title: 'Trinity Family School',
    body: 'New announcement available!'
  },
  topic: 'school_updates'
};

admin.messaging().send(message)
  .then((response) => {
    console.log('Successfully sent message:', response);
  })
  .catch((error) => {
    console.log('Error sending message:', error);
  });
```

### 7.3 Using Python (Server Integration)
```python
from firebase_admin import messaging
import firebase_admin
from firebase_admin import credentials

# Initialize Firebase Admin SDK
cred = credentials.Certificate('path/to/serviceAccountKey.json')
firebase_admin.initialize_app(cred)

# Send notification
message = messaging.Message(
    notification=messaging.Notification(
        title='Trinity Family School',
        body='Fee collection starts tomorrow!'
    ),
    topic='school_updates'
)

response = messaging.send(message)
print('Successfully sent message:', response)
```

## Step 8: Testing Different Notification Types

### 8.1 Announcement Notifications
```json
{
  "to": "/topics/school_updates",
  "notification": {
    "title": "📢 School Announcement",
    "body": "Parent-teacher meeting scheduled for Friday 3 PM"
  }
}
```

### 8.2 Fee Collection Reminders
```json
{
  "to": "/topics/school_updates", 
  "notification": {
    "title": "💰 Fee Reminder",
    "body": "School fees for Term 2 are now due. Please make payment by Friday."
  }
}
```

### 8.3 Event Notifications
```json
{
  "to": "/topics/school_updates",
  "notification": {
    "title": "🎉 School Event",
    "body": "Sports Day celebration this Saturday at 9 AM. All parents invited!"
  }
}
```

## Step 9: Troubleshooting

### 9.1 Notifications Not Received
**Check these:**
- ✅ Notification permission granted in app settings
- ✅ `google-services.json` file in correct location
- ✅ App built and installed after adding Firebase
- ✅ Device has internet connection
- ✅ Topic name matches exactly (`school_updates`)

### 9.2 Build Errors
**Common fixes:**
```bash
# Clean and rebuild
./gradlew clean build

# Check if google-services.json exists
ls -la android-backup/app/google-services.json
```

### 9.3 Firebase Console Issues
- Make sure package name is exactly: `com.trinityfamilyschool.app`
- Download fresh `google-services.json` if needed
- Check project permissions in Firebase Console

## 🎯 Quick Test Checklist

✅ Firebase project created  
✅ Android app added to Firebase  
✅ `google-services.json` downloaded and placed correctly  
✅ App built and installed  
✅ Notification permission granted  
✅ Test message sent from Firebase Console  
✅ Notification received on device  

## 📱 How Students/Parents Will Use This

1. **Install the app** on their phones
2. **Grant notification permission** when prompted
3. **Automatically receive** school announcements
4. **Tap notifications** to open the app
5. **Stay updated** on school events, fees, and announcements

## 🚀 Next Steps

Once notifications are working:
1. **Create different topics** for different groups (e.g., "grade_1_parents", "teachers")
2. **Schedule notifications** for regular reminders
3. **Integrate with your website** to send notifications automatically
4. **Track notification performance** in Firebase Analytics

You're now ready to keep your school community informed with push notifications!
