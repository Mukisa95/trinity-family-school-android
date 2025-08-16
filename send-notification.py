#!/usr/bin/env python3

"""
Trinity Family School - Notification Sender (Python)

Simple Python script to send push notifications to the mobile app

Usage:
    python send-notification.py "Your Title" "Your message content"
    python send-notification.py --type announcement

Setup:
    1. Install dependencies: pip install requests
    2. Set your Firebase Server Key in the FIREBASE_SERVER_KEY variable below
    3. Run: python send-notification.py "Test Title" "Test message"
"""

import sys
import json
import requests
from datetime import datetime

# 🔧 Configuration - Replace with your Firebase Server Key
FIREBASE_SERVER_KEY = 'YOUR_FIREBASE_SERVER_KEY_HERE'
FCM_URL = 'https://fcm.googleapis.com/fcm/send'
TOPIC = 'school_updates'  # All app users

# 📱 Notification Templates
NOTIFICATION_TYPES = {
    'announcement': {
        'title': '📢 School Announcement',
        'default_message': 'Important announcement from Trinity Family School'
    },
    'fees': {
        'title': '💰 Fee Collection',
        'default_message': 'School fees are now due. Please make payment soon.'
    },
    'event': {
        'title': '🎉 School Event',
        'default_message': 'Exciting school event coming up!'
    },
    'emergency': {
        'title': '🚨 Important Notice',
        'default_message': 'Urgent information for all students and parents'
    },
    'test': {
        'title': '🧪 Test Notification',
        'default_message': 'This is a test notification from Trinity Family School'
    }
}

def send_notification(title, message, notification_type='custom'):
    """Send push notification to all app users"""
    
    # Validate server key
    if not FIREBASE_SERVER_KEY or FIREBASE_SERVER_KEY == 'YOUR_FIREBASE_SERVER_KEY_HERE':
        print('❌ Error: Please set your Firebase Server Key in the script')
        print('   Get it from: Firebase Console → Project Settings → Cloud Messaging')
        sys.exit(1)
    
    # Use template if type is specified
    if notification_type in NOTIFICATION_TYPES and not title and not message:
        template = NOTIFICATION_TYPES[notification_type]
        title = template['title']
        message = template['default_message']
    
    if not title or not message:
        print('❌ Error: Title and message are required')
        show_usage()
        sys.exit(1)
    
    payload = {
        'to': f'/topics/{TOPIC}',
        'notification': {
            'title': title,
            'body': message,
            'icon': 'ic_refresh',
            'sound': 'default',
            'click_action': 'FLUTTER_NOTIFICATION_CLICK'
        },
        'data': {
            'timestamp': datetime.now().isoformat(),
            'sender': 'Trinity Family School',
            'type': notification_type
        }
    }
    
    print('🚀 Sending notification...')
    print(f'📝 Title: {title}')
    print(f'💬 Message: {message}')
    print(f'📡 Target: All app users (topic: {TOPIC})')
    print('')
    
    headers = {
        'Authorization': f'key={FIREBASE_SERVER_KEY}',
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.post(FCM_URL, headers=headers, json=payload, timeout=30)
        result = response.json()
        
        if response.ok and result.get('success', 0) >= 1:
            print('✅ SUCCESS! Notification sent successfully')
            print(f'📱 Recipients: {result.get("success", 0)} device(s)')
            print(f'❌ Failed: {result.get("failure", 0)} device(s)')
            
            if result.get('results') and result['results'][0].get('message_id'):
                print(f'🆔 Message ID: {result["results"][0]["message_id"]}')
            
            print('')
            print('📋 Next steps:')
            print('   1. Check your Android device for the notification')
            print('   2. Tap the notification to open the Trinity Family School app')
            
        else:
            print('❌ FAILED! Error sending notification')
            print(f'Server response: {json.dumps(result, indent=2)}')
            
            if result.get('results') and result['results'][0].get('error'):
                error_code = result['results'][0]['error']
                print('\n🔧 Common solutions:')
                
                if error_code == 'InvalidRegistration':
                    print('   → The app may not be properly registered. Reinstall the app.')
                elif error_code == 'NotRegistered':
                    print('   → No devices are subscribed to this topic yet.')
                elif error_code == 'MismatchSenderId':
                    print('   → Check your Firebase project configuration.')
                else:
                    print('   → Check Firebase Console for more details.')
    
    except requests.exceptions.RequestException as e:
        print(f'❌ Network error: {e}')
        print('\n🔧 Troubleshooting:')
        print('   1. Check your internet connection')
        print('   2. Verify your Firebase Server Key is correct')
        print('   3. Ensure Firebase project is properly configured')
    except Exception as e:
        print(f'❌ Unexpected error: {e}')

def show_usage():
    """Show usage instructions"""
    print('📱 Trinity Family School Notification Sender')
    print('')
    print('Usage:')
    print('  python send-notification.py "Title" "Message"')
    print('  python send-notification.py --type [announcement|fees|event|emergency|test]')
    print('')
    print('Examples:')
    print('  python send-notification.py "Welcome!" "Welcome to Trinity Family School"')
    print('  python send-notification.py --type announcement')
    print('  python send-notification.py --type fees')
    print('')
    print('Available notification types:')
    
    for type_name, template in NOTIFICATION_TYPES.items():
        print(f'  {type_name:<12} → {template["title"]}: {template["default_message"]}')

def main():
    """Main execution function"""
    args = sys.argv[1:]
    
    if not args or '--help' in args or '-h' in args:
        show_usage()
        return
    
    # Check for type-based notification
    if len(args) >= 2 and args[0] == '--type':
        notification_type = args[1]
        if notification_type in NOTIFICATION_TYPES:
            send_notification(None, None, notification_type)
        else:
            print(f'❌ Unknown notification type: {notification_type}')
            show_usage()
        return
    
    # Custom notification
    if len(args) < 2:
        print('❌ Both title and message are required for custom notifications')
        show_usage()
        return
    
    title = args[0]
    message = args[1]
    send_notification(title, message, 'custom')

if __name__ == '__main__':
    main()
