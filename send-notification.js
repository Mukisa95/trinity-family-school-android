#!/usr/bin/env node

/**
 * Trinity Family School - Notification Sender
 * 
 * Simple Node.js script to send push notifications to the mobile app
 * 
 * Usage:
 *   node send-notification.js "Your Title" "Your message content"
 * 
 * Setup:
 *   1. Install dependencies: npm install node-fetch
 *   2. Set your Firebase Server Key in the FIREBASE_SERVER_KEY variable below
 *   3. Run: node send-notification.js "Test Title" "Test message"
 */

const fetch = require('node-fetch');

// 🔧 Configuration - Replace with your Firebase Server Key
const FIREBASE_SERVER_KEY = 'YOUR_FIREBASE_SERVER_KEY_HERE';
const FCM_URL = 'https://fcm.googleapis.com/fcm/send';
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
 * Send push notification to all app users
 */
async function sendNotification(title, message, type = 'custom') {
    // Validate server key
    if (!FIREBASE_SERVER_KEY || FIREBASE_SERVER_KEY === 'YOUR_FIREBASE_SERVER_KEY_HERE') {
        console.error('❌ Error: Please set your Firebase Server Key in the script');
        console.log('   Get it from: Firebase Console → Project Settings → Cloud Messaging');
        process.exit(1);
    }

    // Use template if type is specified
    if (NOTIFICATION_TYPES[type] && !title && !message) {
        title = NOTIFICATION_TYPES[type].title;
        message = NOTIFICATION_TYPES[type].defaultMessage;
    }

    if (!title || !message) {
        console.error('❌ Error: Title and message are required');
        showUsage();
        process.exit(1);
    }

    const payload = {
        to: `/topics/${TOPIC}`,
        notification: {
            title: title,
            body: message,
            icon: 'ic_refresh',
            sound: 'default',
            click_action: 'FLUTTER_NOTIFICATION_CLICK'
        },
        data: {
            timestamp: new Date().toISOString(),
            sender: 'Trinity Family School',
            type: type
        }
    };

    console.log('🚀 Sending notification...');
    console.log(`📝 Title: ${title}`);
    console.log(`💬 Message: ${message}`);
    console.log(`📡 Target: All app users (topic: ${TOPIC})`);
    console.log('');

    try {
        const response = await fetch(FCM_URL, {
            method: 'POST',
            headers: {
                'Authorization': `key=${FIREBASE_SERVER_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.success >= 1) {
            console.log('✅ SUCCESS! Notification sent successfully');
            console.log(`📱 Recipients: ${result.success} device(s)`);
            console.log(`❌ Failed: ${result.failure || 0} device(s)`);
            if (result.results && result.results[0] && result.results[0].message_id) {
                console.log(`🆔 Message ID: ${result.results[0].message_id}`);
            }
            console.log('');
            console.log('📋 Next steps:');
            console.log('   1. Check your Android device for the notification');
            console.log('   2. Tap the notification to open the Trinity Family School app');
        } else {
            console.error('❌ FAILED! Error sending notification');
            console.error(`Server response: ${JSON.stringify(result, null, 2)}`);
            
            if (result.results && result.results[0] && result.results[0].error) {
                console.log('\n🔧 Common solutions:');
                switch(result.results[0].error) {
                    case 'InvalidRegistration':
                        console.log('   → The app may not be properly registered. Reinstall the app.');
                        break;
                    case 'NotRegistered':
                        console.log('   → No devices are subscribed to this topic yet.');
                        break;
                    case 'MismatchSenderId':
                        console.log('   → Check your Firebase project configuration.');
                        break;
                    default:
                        console.log('   → Check Firebase Console for more details.');
                }
            }
        }

    } catch (error) {
        console.error('❌ Network error:', error.message);
        console.log('\n🔧 Troubleshooting:');
        console.log('   1. Check your internet connection');
        console.log('   2. Verify your Firebase Server Key is correct');
        console.log('   3. Ensure Firebase project is properly configured');
    }
}

/**
 * Show usage instructions
 */
function showUsage() {
    console.log('📱 Trinity Family School Notification Sender');
    console.log('');
    console.log('Usage:');
    console.log('  node send-notification.js "Title" "Message"');
    console.log('  node send-notification.js --type [announcement|fees|event|emergency|test]');
    console.log('');
    console.log('Examples:');
    console.log('  node send-notification.js "Welcome!" "Welcome to Trinity Family School"');
    console.log('  node send-notification.js --type announcement');
    console.log('  node send-notification.js --type fees');
    console.log('');
    console.log('Available notification types:');
    Object.keys(NOTIFICATION_TYPES).forEach(type => {
        const template = NOTIFICATION_TYPES[type];
        console.log(`  ${type.padEnd(12)} → ${template.title}: ${template.defaultMessage}`);
    });
}

// 🎯 Main execution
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

// Run the script
if (require.main === module) {
    main();
}

module.exports = { sendNotification };
