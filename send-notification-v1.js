#!/usr/bin/env node

/**
 * Trinity Family School - Modern Notification Sender (Firebase Admin SDK)
 * 
 * Uses the new Firebase Admin SDK (HTTP v1) instead of legacy server key
 * 
 * Setup:
 *   1. Get service account key from Firebase Console → Settings → Service Accounts
 *   2. Save it as 'service-account-key.json' in this directory
 *   3. npm install firebase-admin
 *   4. node send-notification-v1.js "Title" "Message"
 */

const admin = require('firebase-admin');
const path = require('path');

// 🔧 Configuration
const SERVICE_ACCOUNT_PATH = './service-account-key.json';
const TOPIC = 'school_updates'; // All app users

// 📱 Notification Templates
const NOTIFICATION_TYPES = {
    announcement: {
        title: '📢 School Announcement',
        defaultMessage: 'Important announcement from Trinity Family School'
    },
    fees: {
        title: '💰 Fee Collection',
        defaultMessage: 'School fees are now due. Please make payment soon.'
    },
    event: {
        title: '🎉 School Event',
        defaultMessage: 'Exciting school event coming up!'
    },
    emergency: {
        title: '🚨 Important Notice',
        defaultMessage: 'Urgent information for all students and parents'
    },
    test: {
        title: '🧪 Test Notification',
        defaultMessage: 'This is a test notification from Trinity Family School'
    }
};

/**
 * Initialize Firebase Admin SDK
 */
function initializeFirebase() {
    try {
        const serviceAccount = require(path.resolve(SERVICE_ACCOUNT_PATH));
        
        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount),
                projectId: 'trinity-family-school'
            });
        }
        
        return true;
    } catch (error) {
        console.error('❌ Error initializing Firebase:');
        
        if (error.code === 'MODULE_NOT_FOUND') {
            console.log('   📁 service-account-key.json not found');
            console.log('   💡 Get it from: Firebase Console → Settings → Service Accounts → Generate new private key');
        } else {
            console.log(`   ${error.message}`);
        }
        
        return false;
    }
}

/**
 * Send push notification using Firebase Admin SDK
 */
async function sendNotification(title, messageText, notificationType = 'custom') {
    // Initialize Firebase
    if (!initializeFirebase()) {
        process.exit(1);
    }

    // Use template if type is specified
    if (NOTIFICATION_TYPES[notificationType] && !title && !messageText) {
        const template = NOTIFICATION_TYPES[notificationType];
        title = template.title;
        messageText = template.defaultMessage;
    }

    if (!title || !messageText) {
        console.error('❌ Error: Title and message are required');
        showUsage();
        process.exit(1);
    }

    const message = {
        notification: {
            title: title,
            body: messageText,
        },
        data: {
            timestamp: new Date().toISOString(),
            sender: 'Trinity Family School',
            type: notificationType,
            click_action: 'FLUTTER_NOTIFICATION_CLICK'
        },
        topic: TOPIC,
        android: {
            notification: {
                icon: 'ic_refresh',
                sound: 'default',
                channelId: 'trinity_notifications'
            }
        }
    };

    console.log('🚀 Sending notification using Firebase Admin SDK...');
    console.log(`📝 Title: ${title}`);
    console.log(`💬 Message: ${messageText}`);
    console.log(`📡 Target: Topic "${TOPIC}" (all app users)`);
    console.log('');

    try {
        const response = await admin.messaging().send(message);
        
        console.log('✅ SUCCESS! Notification sent successfully');
        console.log(`🆔 Message ID: ${response}`);
        console.log('');
        console.log('📋 Next steps:');
        console.log('   1. Check your Android device for the notification');
        console.log('   2. Tap the notification to open the Trinity Family School app');
        console.log('   3. If no notification appears, check app permissions and internet connection');

    } catch (error) {
        console.error('❌ FAILED! Error sending notification:');
        console.error(`   ${error.message}`);
        
        console.log('\n🔧 Troubleshooting:');
        
        if (error.code === 'messaging/registration-token-not-registered') {
            console.log('   → No devices are subscribed to this topic yet');
            console.log('   → Install the Trinity Family School app and grant notification permission');
        } else if (error.code === 'messaging/invalid-argument') {
            console.log('   → Check your message format and topic name');
        } else if (error.code === 'messaging/authentication-error') {
            console.log('   → Verify your service-account-key.json is correct');
            console.log('   → Download a fresh key from Firebase Console');
        } else {
            console.log('   → Check Firebase Console for more details');
            console.log('   → Ensure your app is properly configured with google-services.json');
        }
    }
}

/**
 * Show usage instructions
 */
function showUsage() {
    console.log('📱 Trinity Family School - Modern Notification Sender');
    console.log('');
    console.log('Setup:');
    console.log('  1. npm install firebase-admin');
    console.log('  2. Get service account key from Firebase Console → Settings → Service Accounts');
    console.log('  3. Save it as "service-account-key.json" in this directory');
    console.log('');
    console.log('Usage:');
    console.log('  node send-notification-v1.js "Title" "Message"');
    console.log('  node send-notification-v1.js --type [announcement|fees|event|emergency|test]');
    console.log('');
    console.log('Examples:');
    console.log('  node send-notification-v1.js "Welcome!" "Welcome to Trinity Family School"');
    console.log('  node send-notification-v1.js --type announcement');
    console.log('  node send-notification-v1.js --type test');
    console.log('');
    console.log('Available notification types:');
    Object.keys(NOTIFICATION_TYPES).forEach(type => {
        const template = NOTIFICATION_TYPES[type];
        console.log(`  ${type.padEnd(12)} → ${template.title}: ${template.defaultMessage}`);
    });
}

/**
 * Main execution
 */
function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
        showUsage();
        return;
    }

    // Check for type-based notification
    if (args[0] === '--type' && args[1]) {
        const type = args[1];
        if (NOTIFICATION_TYPES[type]) {
            sendNotification(null, null, type);
        } else {
            console.error(`❌ Unknown notification type: ${type}`);
            showUsage();
        }
        return;
    }

    // Custom notification
    const title = args[0];
    const message = args[1];
    
    if (!title || !message) {
        console.error('❌ Both title and message are required for custom notifications');
        showUsage();
        return;
    }

    sendNotification(title, message, 'custom');
}

// Check if firebase-admin is installed
try {
    require.resolve('firebase-admin');
} catch (e) {
    console.error('❌ firebase-admin not installed');
    console.log('Run: npm install firebase-admin');
    process.exit(1);
}

// Run the script
if (require.main === module) {
    main();
}

module.exports = { sendNotification };
