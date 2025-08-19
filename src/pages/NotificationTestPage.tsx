import React from 'react';
import { NotificationTest } from '@/components/debug/NotificationTest';
import { NotificationDatabaseChecker } from '@/components/debug/NotificationDatabaseChecker';
import { NotificationSetup } from '@/components/ui/notification-setup';
import { NotificationBell } from '@/components/ui/notification-bell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { Bell, Settings, TestTube, Database } from 'lucide-react';

export default function NotificationTestPage() {
  const { language } = useLanguage();
  
  // Test user data - in a real app, this would come from authentication
  const testUserId = '+966123456789';
  const userType = 'admin';

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Bell className="w-8 h-8" />
              {language === 'ar' ? 'اختبار نظام الإشعارات' : 'Notification System Test'}
            </h1>
            <p className="text-muted-foreground mt-2">
              {language === 'ar' 
                ? 'صفحة اختبار شاملة لنظام الإشعارات المباشرة'
                : 'Comprehensive testing page for the push notification system'}
            </p>
          </div>
          
          {/* Notification Bell Demo */}
          <div className="flex items-center gap-4">
            <Badge variant="outline">
              {language === 'ar' ? 'مستخدم تجريبي:' : 'Test User:'} {testUserId}
            </Badge>
            <NotificationBell userId={testUserId} />
          </div>
        </div>

        {/* Database Status */}
        <NotificationDatabaseChecker />

        {/* System Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              {language === 'ar' ? 'نظرة عامة على النظام' : 'System Overview'}
            </CardTitle>
            <CardDescription>
              {language === 'ar' 
                ? 'مكونات نظام الإشعارات المثبتة والمتاحة'
                : 'Installed and available notification system components'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">Service Worker</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'يدير الإشعارات في الخلفية' : 'Handles background notifications'}
                </p>
                <code className="text-xs bg-muted p-1 rounded mt-2 block">
                  /service-worker.js
                </code>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">Edge Function</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'يرسل الإشعارات للمستخدمين' : 'Sends notifications to users'}
                </p>
                <code className="text-xs bg-muted p-1 rounded mt-2 block">
                  send-notification
                </code>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">Database Tables</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'يخزن الإشعارات والاشتراكات' : 'Stores notifications & subscriptions'}
                </p>
                <code className="text-xs bg-muted p-1 rounded mt-2 block">
                  notifications, notification_subscriptions
                </code>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">UI Components</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'واجهة المستخدم للإشعارات' : 'User interface for notifications'}
                </p>
                <code className="text-xs bg-muted p-1 rounded mt-2 block">
                  NotificationBell, NotificationSetup
                </code>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Setup */}
        <NotificationSetup 
          userId={testUserId} 
          userType={userType}
        />

        {/* Test Interface */}
        <NotificationTest />

        {/* Usage Instructions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              {language === 'ar' ? 'تعليمات الاستخدام' : 'Usage Instructions'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">
                  {language === 'ar' ? '1. تفعيل الإشعارات' : '1. Enable Notifications'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' 
                    ? 'انقر على زر التفعيل في بطاقة إعدادات الإشعارات للسماح بالإشعارات في المتصفح'
                    : 'Click the enable toggle in the notification settings card to allow notifications in your browser'}
                </p>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">
                  {language === 'ar' ? '2. اختبار الإشعارات' : '2. Test Notifications'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' 
                    ? 'استخدم نموذج الاختبار لإرسال إشعارات تجريبية أو اختر من القوالب المحددة مسبقاً'
                    : 'Use the test form to send custom notifications or choose from predefined templates'}
                </p>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">
                  {language === 'ar' ? '3. مراقبة الإشعارات' : '3. Monitor Notifications'}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' 
                    ? 'انقر على أيقونة الجرس في الأعلى لعرض الإشعارات الواردة'
                    : 'Click the bell icon at the top to view incoming notifications'}
                </p>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <h4 className="font-medium mb-2 text-blue-900 dark:text-blue-100">
                  {language === 'ar' ? 'ملاحظة مهمة' : 'Important Note'}
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {language === 'ar' 
                    ? 'يجب تطبيق مخطط قاعدة البيانات قبل الاستخدام. تشغيل الملف: supabase/migrations/20241205_create_notifications_tables.sql'
                    : 'The database schema must be applied before use. Run the file: supabase/migrations/20241205_create_notifications_tables.sql'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Integration Examples */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TestTube className="w-5 h-5" />
              {language === 'ar' ? 'أمثلة التكامل' : 'Integration Examples'}
            </CardTitle>
            <CardDescription>
              {language === 'ar' 
                ? 'كيفية استخدام النظام في الكود'
                : 'How to use the system in your code'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">
                  {language === 'ar' ? 'إرسال إشعار مخصص:' : 'Send Custom Notification:'}
                </h4>
                <pre className="bg-muted p-3 rounded text-sm overflow-x-auto">
{`import { notificationService } from '@/services/notificationService';

// Send custom notification
await notificationService.sendNotification({
  recipient_type: 'customer',
  recipient_id: '+966123456789',
  message: 'تم إنشاء طلبك بنجاح',
  prompt: {
    title: 'تم إنشاء طلبك',
    message: 'تم إنشاء طلبك رقم ORD-001 بنجاح',
    type: 'customer',
    order_id: 'order-123',
    url: '/my-orders/order-123'
  }
});`}
                </pre>
              </div>

              <div>
                <h4 className="font-medium mb-2">
                  {language === 'ar' ? 'إرسال إشعار بقالب:' : 'Send Template Notification:'}
                </h4>
                <pre className="bg-muted p-3 rounded text-sm overflow-x-auto">
{`// Send template notification
await notificationService.sendOrderNotification(
  'order_created_customer',
  '+966123456789',
  {
    order_id: 'order-123',
    order_code: 'ORD-001',
    customer_name: 'أحمد محمد'
  }
);`}
                </pre>
              </div>

              <div>
                <h4 className="font-medium mb-2">
                  {language === 'ar' ? 'تفعيل الإشعارات للمستخدم:' : 'Enable Notifications for User:'}
                </h4>
                <pre className="bg-muted p-3 rounded text-sm overflow-x-auto">
{`// Subscribe user to notifications
await notificationService.subscribeToPushNotifications(
  '+966123456789',
  'customer'
);`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
