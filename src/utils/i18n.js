/**
 * Internationalization (i18n) system for Arabic, English, and Sorani Kurdish
 */

export const LANGUAGES = {
  EN: 'en',
  AR: 'ar',
  KU: 'ku',
};

export const LANGUAGE_NAMES = {
  [LANGUAGES.EN]: 'English',
  [LANGUAGES.AR]: 'العربية',
  [LANGUAGES.KU]: 'سۆرانی',
};

/**
 * Complete translations dictionary
 */
export const translations = {
  [LANGUAGES.EN]: {
    // Navigation
    nav: {
      registerComplaint: 'Register Complaint',
      investigateComplaints: 'Investigate Complaints',
      analytics: 'Analytics',
      userActivity: 'User Activity',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      profile: 'Profile',
      settings: 'Settings',
    },
    
    // Common
    common: {
      submit: 'Submit',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      warning: 'Warning',
      information: 'Information',
      confirmDelete: 'Are you sure you want to delete this?',
      yes: 'Yes',
      no: 'No',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      language: 'Language',
      selectLanguage: 'Select Language',
    },
    
    // Auth
    auth: {
      signIn: 'Sign In',
      email: 'Email',
      password: 'Password',
      rememberMe: 'Remember me',
      forgotPassword: 'Forgot password?',
      noAccount: "Don't have an account?",
      haveAccount: 'Already have an account?',
      signUp: 'Sign Up',
      signInWithGoogle: 'Sign in with Google',
      invalidCredentials: 'Invalid email or password',
      signInSuccess: 'Signed in successfully',
      signOutSuccess: 'Signed out successfully',
      unauthorized: 'You are not authorized to access this page',
    },
    
    // Landing Page
    landing: {
      welcome: 'Welcome to Customer Feedback',
      subtitle: 'Share Your Feedback & Complaints',
      description: 'We value your feedback. Please use this form to report any complaints or suggestions about our products and services.',
      badge: 'Share Your Feedback',
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      employeeLogin: 'Staff sign-in',
      formTitle: 'Send Your Feedback',
      formSubtitle: 'Tell us what you think. We listen and act.',
      feedbackType: 'Feedback Type',
      typeComplaint: 'Complaint',
      typeSuggestion: 'Suggestion',
      yourInfo: 'Your Information',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      phone: 'Phone Number',
      email: 'Email (Optional)',
      location: 'Location',
      locationPlaceholder: 'City / Region',
      address: 'Address (Optional)',
      addressPlaceholder: 'Street, building, house number',
      message: 'Your Message',
      messagePlaceholder: 'Please provide detailed information about your feedback...',
      attachments: 'Attachment Links (Optional)',
      submitting: 'Submitting...',
      submit: 'Send Feedback',
      viewAllComplaints: 'View All Complaints',
      aboutUs: 'About Us',
      products: 'Our Products',
      contactUs: 'Contact Us',
    },
    
    // Complaint Form
    complaint: {
      complaintForm: 'Complaint Form',
      customerName: 'Customer Name',
      customerEmail: 'Customer Email',
      customerPhone: 'Customer Phone',
      productCategory: 'Product Category',
      product: 'Product',
      description: 'Complaint Description',
      attachmentLinks: 'Attachment Links',
      channel: 'How did you hear about us?',
      receivedDate: 'Date Received',
      status: 'Status',
      pending: 'Pending',
      investigating: 'Investigating',
      resolved: 'Resolved',
      closed: 'Closed',
      registerComplaint: 'Register Complaint',
      complaintRegistered: 'Thank you for helping us improve',
      complaintRegisteredDesc: 'Thank you for helping us enhance our services and products.',
      failedToSave: 'Failed to Save Complaint',
      requiredFieldsMissing: 'Please fill in all required fields',
      phoneRequired: 'Phone number is required for follow-up',
      attachmentAdded: 'Attachment added',
      attachmentRemoved: 'Attachment removed',
    },
    
    // Analytics
    analytics: {
      analytics: 'Analytics',
      totalComplaints: 'Total Complaints',
      resolvedComplaints: 'Resolved Complaints',
      pendingComplaints: 'Pending Complaints',
      complaintsOverTime: 'Complaints Over Time',
      complaintsByCategory: 'Complaints by Category',
      complaintsByStatus: 'Complaints by Status',
      complaintsByProduct: 'Complaints by Product',
      averageResolutionTime: 'Average Resolution Time',
      satisfactionRate: 'Customer Satisfaction Rate',
    },
    
    // User Activity
    activity: {
      userActivity: 'User Activity',
      onlineUsers: 'Online Users',
      lastActivity: 'Last Activity',
      userId: 'User ID',
      userName: 'User Name',
      email: 'Email',
      role: 'Role',
      status: 'Status',
      lastActivityTime: 'Last Activity Time',
      loginTime: 'Login Time',
      logoutTime: 'Logout Time',
      noUsersOnline: 'No users currently online',
    },
    
    // Errors
    errors: {
      pageNotFound: 'Page Not Found',
      unauthorized: 'Unauthorized Access',
      serverError: 'Server Error',
      tryAgain: 'Try Again',
      goHome: 'Go Home',
    },
  },
  
  [LANGUAGES.AR]: {
    // Navigation
    nav: {
      registerComplaint: 'تسجيل شكوى',
      investigateComplaints: 'التحقق من الشكاوى',
      analytics: 'التحليلات',
      userActivity: 'نشاط المستخدم',
      signIn: 'تسجيل الدخول',
      signOut: 'تسجيل الخروج',
      profile: 'الملف الشخصي',
      settings: 'الإعدادات',
    },
    
    // Common
    common: {
      submit: 'إرسال',
      cancel: 'إلغاء',
      save: 'حفظ',
      delete: 'حذف',
      edit: 'تعديل',
      loading: 'جاري التحميل...',
      error: 'خطأ',
      success: 'نجح',
      warning: 'تحذير',
      information: 'معلومات',
      confirmDelete: 'هل أنت متأكد من أنك تريد حذف هذا؟',
      yes: 'نعم',
      no: 'لا',
      close: 'إغلاق',
      back: 'رجوع',
      next: 'التالي',
      language: 'اللغة',
      selectLanguage: 'اختر اللغة',
    },
    
    // Auth
    auth: {
      signIn: 'تسجيل الدخول',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      rememberMe: 'تذكرني',
      forgotPassword: 'هل نسيت كلمة المرور؟',
      noAccount: 'ليس لديك حساب؟',
      haveAccount: 'هل لديك حساب بالفعل؟',
      signUp: 'إنشاء حساب',
      signInWithGoogle: 'تسجيل الدخول باستخدام جوجل',
      invalidCredentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
      signInSuccess: 'تم تسجيل الدخول بنجاح',
      signOutSuccess: 'تم تسجيل الخروج بنجاح',
      unauthorized: 'أنت غير مصرح للوصول إلى هذه الصفحة',
    },
    
    // Landing Page
    landing: {
      welcome: 'مرحباً بكم في بوابة ملاحظات العملاء',
      subtitle: 'شارك ملاحظاتك وشكاواك',
      description: 'نقدّر ملاحظاتك. يرجى استخدام هذا النموذج للإبلاغ عن أي شكاوى أو اقتراحات حول منتجاتنا وخدماتنا.',
      badge: 'شارك ملاحظاتك',
      getStarted: 'ابدأ الآن',
      learnMore: 'اعرف المزيد',
      employeeLogin: 'دخول الموظفين',
      formTitle: 'أرسل ملاحظاتك',
      formSubtitle: 'أخبرنا برأيك. نحن نستمع ونتصرف.',
      feedbackType: 'نوع الملاحظة',
      typeComplaint: 'شكوى',
      typeSuggestion: 'اقتراح',
      yourInfo: 'معلوماتك',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'أدخل اسمك الكامل',
      phone: 'رقم الهاتف',
      email: 'البريد الإلكتروني (اختياري)',
      location: 'الموقع',
      locationPlaceholder: 'المدينة / المنطقة',
      address: 'العنوان (اختياري)',
      addressPlaceholder: 'الشارع، المبنى، رقم المنزل',
      message: 'رسالتك',
      messagePlaceholder: 'يرجى تقديم معلومات مفصلة عن ملاحظاتك...',
      attachments: 'روابط المرفقات (اختياري)',
      submitting: 'جاري الإرسال...',
      submit: 'إرسال الملاحظات',
      viewAllComplaints: 'عرض جميع الشكاوى',
      aboutUs: 'معلومات عنا',
      products: 'منتجاتنا',
      contactUs: 'اتصل بنا',
    },
    
    // Complaint Form
    complaint: {
      complaintForm: 'نموذج الشكوى',
      customerName: 'اسم العميل',
      customerEmail: 'بريد العميل الإلكتروني',
      customerPhone: 'هاتف العميل',
      productCategory: 'فئة المنتج',
      product: 'المنتج',
      description: 'وصف الشكوى',
      attachmentLinks: 'روابط المرفقات',
      channel: 'كيف سمعت عنا؟',
      receivedDate: 'تاريخ الاستقبال',
      status: 'الحالة',
      pending: 'قيد الانتظار',
      investigating: 'قيد التحقيق',
      resolved: 'تم حلها',
      closed: 'مغلقة',
      registerComplaint: 'تسجيل الشكوى',
      complaintRegistered: 'شكرًا لمساهمتك في تحسين خدماتنا',
      complaintRegisteredDesc: 'شكرًا لك على مساعدتنا في تحسين خدماتنا ومنتجاتنا.',
      failedToSave: 'فشل في حفظ الشكوى',
      requiredFieldsMissing: 'يرجى ملء جميع الحقول المطلوبة',
      phoneRequired: 'رقم الهاتف مطلوب للمتابعة',
      attachmentAdded: 'تم إضافة المرفق',
      attachmentRemoved: 'تم إزالة المرفق',
    },
    
    // Analytics
    analytics: {
      analytics: 'التحليلات',
      totalComplaints: 'إجمالي الشكاوى',
      resolvedComplaints: 'الشكاوى المحلولة',
      pendingComplaints: 'الشكاوى المعلقة',
      complaintsOverTime: 'الشكاوى بمرور الوقت',
      complaintsByCategory: 'الشكاوى حسب الفئة',
      complaintsByStatus: 'الشكاوى حسب الحالة',
      complaintsByProduct: 'الشكاوى حسب المنتج',
      averageResolutionTime: 'متوسط وقت الحل',
      satisfactionRate: 'معدل رضا العملاء',
    },
    
    // User Activity
    activity: {
      userActivity: 'نشاط المستخدم',
      onlineUsers: 'المستخدمون المتصلون',
      lastActivity: 'آخر نشاط',
      userId: 'معرف المستخدم',
      userName: 'اسم المستخدم',
      email: 'البريد الإلكتروني',
      role: 'الدور',
      status: 'الحالة',
      lastActivityTime: 'آخر وقت نشاط',
      loginTime: 'وقت تسجيل الدخول',
      logoutTime: 'وقت تسجيل الخروج',
      noUsersOnline: 'لا توجد مستخدمين متصلين حالياً',
    },
    
    // Errors
    errors: {
      pageNotFound: 'الصفحة غير موجودة',
      unauthorized: 'وصول غير مصرح',
      serverError: 'خطأ في الخادم',
      tryAgain: 'حاول مرة أخرى',
      goHome: 'العودة إلى الرئيسية',
    },
  },
  
  [LANGUAGES.KU]: {
    // Navigation
    nav: {
      registerComplaint: 'تۆمارکردنی شکایت',
      investigateComplaints: 'چاودێریکردنی شکایات',
      analytics: 'ئاناليز',
      userActivity: 'چالاکی بەکارهێنەر',
      signIn: 'چوونە ژوورەوە',
      signOut: 'دەرچوون',
      profile: 'پرۆفایل',
      settings: 'ڕێکخستنەکان',
    },
    
    // Common
    common: {
      submit: 'ناردن',
      cancel: 'هەڵوەشاندن',
      save: 'تێپەڕین',
      delete: 'سڕینەوە',
      edit: 'دەستکاری',
      loading: 'بارکردن...',
      error: 'هەڵە',
      success: 'سەرکەوتوو',
      warning: 'ئاگاداری',
      information: 'زانیاری',
      confirmDelete: 'ئایا دڵنیای دەتەوێت ئەمە بسڕیتەوە؟',
      yes: 'بەڵێ',
      no: 'نەخێر',
      close: 'داخستن',
      back: 'گڕانەوە',
      next: 'دواتر',
      language: 'زمان',
      selectLanguage: 'زمان هەڵبژێرە',
    },
    
    // Auth
    auth: {
      signIn: 'چوونە ژوورەوە',
      email: 'ئیمەیل',
      password: 'تێپاسەوۆرد',
      rememberMe: 'منیان بیر دەبێتەوە',
      forgotPassword: 'تێپاسەوۆردت هەڵتێداوە؟',
      noAccount: 'ئایا ئەکاونتی نیە؟',
      haveAccount: 'ئەکاونتی هەبووە؟',
      signUp: 'کۆمەپێدان',
      signInWithGoogle: 'چوونە ژوورەوە بە گوگڵ',
      invalidCredentials: 'ئیمەیل یان تێپاسەوۆرد هەڵە',
      signInSuccess: 'سەرکەوتوو چووتە ژوورەوە',
      signOutSuccess: 'سەرکەوتوو دەرچوو',
      unauthorized: 'تۆ مۆڵەت نیە بۆ گەیاندن بە ئەم پەڕەیە',
    },
    
    // Landing Page
    landing: {
      welcome: 'بەخێربێیت بۆ پۆرتاڵی بۆچوونی کڕیاران',
      subtitle: 'بۆچوون و سکاڵاکانت بنێرە',
      description: 'ئێمە بۆچوونەکانت بە گرنگ دەزانین. تکایە ئەم فۆرمە بەکاربهێنە بۆ ڕاپۆرتکردنی هەر سکاڵە یان پێشنیارێک دەربارەی بەرهەم و خزمەتگوزارییەکانمان.',
      badge: 'بۆچوونەکانت بنێرە',
      getStarted: 'دەستپێبکە',
      learnMore: 'زیاتر بزانە',
      employeeLogin: 'چوونەژوورەوەی کارمەندان',
      formTitle: 'بۆچوونت بنێرە',
      formSubtitle: 'پێمان بڵێ چیت بیر دەکاتەوە. گوێ دەگرین و کار دەکەین.',
      feedbackType: 'جۆری بۆچوون',
      typeComplaint: 'شکایت',
      typeSuggestion: 'پێشنیار',
      yourInfo: 'زانیارییەکانت',
      fullName: 'ناوی تەواو',
      fullNamePlaceholder: 'ناوی تەواوت بنووسە',
      phone: 'ژمارەی تەلەفۆن',
      email: 'ئیمەیل (ئارەزوومەندانە)',
      location: 'شوێن',
      locationPlaceholder: 'شار / ناوچە',
      address: 'ناونیشان (ئارەزوومەندانە)',
      addressPlaceholder: 'شەقام، بینا، ژمارەی خانوو',
      message: 'پەیامەکەت',
      messagePlaceholder: 'تکایە زانیاری ورد دەربارەی بۆچوونەکەت بنووسە...',
      attachments: 'بەستەری پاڵاویس (ئارەزوومەندانە)',
      submitting: 'ناردن...',
      submit: 'ناردنی بۆچوون',
      viewAllComplaints: 'هەموو شکایەتەکان بنیشان بدە',
      aboutUs: 'دەربارەی ئێمە',
      products: 'بەرهەمەکانمان',
      contactUs: 'پەیوەندی بکە',
    },
    
    // Complaint Form
    complaint: {
      complaintForm: 'فۆرمی شکایت',
      customerName: 'ناوی کڕیار',
      customerEmail: 'ئیمەیلی کڕیار',
      customerPhone: 'تێلەفۆنی کڕیار',
      productCategory: 'بەشی بەرهەم',
      product: 'بەرهەم',
      description: 'شرۆڤەی شکایت',
      attachmentLinks: 'بەستەری پاڵاویس',
      channel: 'چۆن لێت زانی؟',
      receivedDate: 'بەروار پسوڕاندن',
      status: 'بارودۆخ',
      pending: 'چاوەڕێ',
      investigating: 'لەژێر بررسی',
      resolved: 'چارەسەر کرا',
      closed: 'داخراوە',
      registerComplaint: 'تۆمارکردنی شکایت',
      complaintRegistered: 'سوپاس بۆ یارمەتیدانی ماڵپەرییەکەمان بۆ باشترکردن',
      complaintRegisteredDesc: 'سوپاس بۆ یارمەتیدانت بۆ باشترکردنی خزمەتگوزاری و بەرهەمەکانمان.',
      failedToSave: 'شکست لە پاشەکەی شکایت',
      requiredFieldsMissing: 'تکایە هەموو خانەکان پڕ بکە',
      phoneRequired: 'ژمارەی تێلەفۆن لازم بۆ شوێنکردنەوە',
      attachmentAdded: 'پاڵاویس زیادکرا',
      attachmentRemoved: 'پاڵاویس لابرا',
    },
    
    // Analytics
    analytics: {
      analytics: 'ئاناليز',
      totalComplaints: 'کۆی شکایات',
      resolvedComplaints: 'شکایاتی چارەسەرکراو',
      pendingComplaints: 'شکایاتی چاوەڕێ',
      complaintsOverTime: 'شکایات لە دێمەنێ',
      complaintsByCategory: 'شکایات بە بەشی',
      complaintsByStatus: 'شکایات بە بارودۆخ',
      complaintsByProduct: 'شکایات بە بەرهەم',
      averageResolutionTime: 'نيّوەڕاستەی کاتی چارەسەر',
      satisfactionRate: 'ڕێژەی تێبینی کڕیار',
    },
    
    // User Activity
    activity: {
      userActivity: 'چالاکی بەکارهێنەر',
      onlineUsers: 'بەکارهێنەری سەرلاین',
      lastActivity: 'دواتریش چالاکی',
      userId: 'ناسنامەی بەکارهێنەر',
      userName: 'ناوی بەکارهێنەر',
      email: 'ئیمەیل',
      role: 'رۆل',
      status: 'بارودۆخ',
      lastActivityTime: 'دواتریش کاتی چالاکی',
      loginTime: 'کاتی چوونە ژوورەوە',
      logoutTime: 'کاتی دەرچوون',
      noUsersOnline: 'هیچ بەکارهێنەریەک سەرلاین نیە',
    },
    
    // Errors
    errors: {
      pageNotFound: 'پەڕە نەدۆزرایەوە',
      unauthorized: 'دەستڕێژی بێ مۆڵەت',
      serverError: 'هەڵەی سێرڤەر',
      tryAgain: 'دیسان هەوڵبدە',
      goHome: 'بڕۆ بۆ ماڵ',
    },
  },
};

/**
 * Get translation for a key using dot notation
 * @param {string} key - Translation key (e.g., 'common.submit')
 * @param {string} language - Language code
 * @returns {string} - Translated text
 */
export function t(key, language = LANGUAGES.EN) {
  const keys = key.split('.');
  let value = translations[language];
  
  for (const k of keys) {
    if (value?.[k]) {
      value = value[k];
    } else {
      console.warn(`Translation missing for key: ${key} in language: ${language}`);
      return key;
    }
  }
  
  return value || key;
}

/**
 * Get all translations for a section
 */
export function getTranslations(section, language = LANGUAGES.EN) {
  return translations[language]?.[section] || {};
}
