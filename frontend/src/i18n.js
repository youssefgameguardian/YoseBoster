import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  es: {
    translation: {
      nav: {
        home: 'Inicio',
        services: 'Servicios',
        order: 'Crear Orden',
        support: 'Soporte',
        login: 'Iniciar Sesión',
        register: 'Registrarse',
        dashboard: 'Panel',
        logout: 'Cerrar Sesión'
      },
      hero: {
        title: 'Impulsa tu presencia en redes sociales',
        subtitle: 'Servicios profesionales de marketing para hacer crecer tu audiencia',
        cta: 'Ver Servicios'
      },
      services: {
        title: 'Nuestros Servicios',
        rate: 'Precio por 1000',
        min: 'Mínimo',
        max: 'Máximo',
        order: 'Ordenar Ahora'
      },
      order: {
        title: 'Crear Nueva Orden',
        selectService: 'Seleccionar Servicio',
        link: 'Enlace del Perfil',
        linkPlaceholder: 'https://instagram.com/tu-perfil',
        quantity: 'Cantidad',
        price: 'Precio Total',
        createOrder: 'Crear Orden',
        payNow: 'Pagar Ahora'
      },
      dashboard: {
        title: 'Mi Panel',
        orders: 'Historial de Órdenes',
        service: 'Servicio',
        link: 'Enlace',
        quantity: 'Cantidad',
        price: 'Precio',
        status: 'Estado',
        date: 'Fecha',
        noOrders: 'No tienes órdenes todavía'
      },
      auth: {
        loginTitle: 'Iniciar Sesión',
        registerTitle: 'Registrarse',
        email: 'Correo Electrónico',
        password: 'Contraseña',
        name: 'Nombre Completo',
        login: 'Iniciar Sesión',
        register: 'Registrarse',
        googleLogin: 'Continuar con Google',
        noAccount: '¿No tienes cuenta?',
        haveAccount: '¿Ya tienes cuenta?'
      },
      support: {
        title: 'Soporte',
        subtitle: 'Estamos aquí para ayudarte',
        email: 'Correo: support@yosebooster.com'
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        services: 'Services',
        order: 'Create Order',
        support: 'Support',
        login: 'Login',
        register: 'Register',
        dashboard: 'Dashboard',
        logout: 'Logout'
      },
      hero: {
        title: 'Boost Your Social Media Presence',
        subtitle: 'Professional marketing services to grow your audience',
        cta: 'View Services'
      },
      services: {
        title: 'Our Services',
        rate: 'Price per 1000',
        min: 'Minimum',
        max: 'Maximum',
        order: 'Order Now'
      },
      order: {
        title: 'Create New Order',
        selectService: 'Select Service',
        link: 'Profile Link',
        linkPlaceholder: 'https://instagram.com/your-profile',
        quantity: 'Quantity',
        price: 'Total Price',
        createOrder: 'Create Order',
        payNow: 'Pay Now'
      },
      dashboard: {
        title: 'My Dashboard',
        orders: 'Order History',
        service: 'Service',
        link: 'Link',
        quantity: 'Quantity',
        price: 'Price',
        status: 'Status',
        date: 'Date',
        noOrders: 'You have no orders yet'
      },
      auth: {
        loginTitle: 'Login',
        registerTitle: 'Register',
        email: 'Email',
        password: 'Password',
        name: 'Full Name',
        login: 'Login',
        register: 'Register',
        googleLogin: 'Continue with Google',
        noAccount: "Don't have an account?",
        haveAccount: 'Already have an account?'
      },
      support: {
        title: 'Support',
        subtitle: 'We are here to help you',
        email: 'Email: support@yosebooster.com'
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        services: 'الخدمات',
        order: 'إنشاء طلب',
        support: 'الدعم',
        login: 'تسجيل الدخول',
        register: 'التسجيل',
        dashboard: 'لوحة التحكم',
        logout: 'تسجيل الخروج'
      },
      hero: {
        title: 'عزز تواجدك على وسائل التواصل الاجتماعي',
        subtitle: 'خدمات تسويق احترافية لتنمية جمهورك',
        cta: 'عرض الخدمات'
      },
      services: {
        title: 'خدماتنا',
        rate: 'السعر لكل 1000',
        min: 'الحد الأدنى',
        max: 'الحد الأقصى',
        order: 'اطلب الآن'
      },
      order: {
        title: 'إنشاء طلب جديد',
        selectService: 'اختر الخدمة',
        link: 'رابط الملف الشخصي',
        linkPlaceholder: 'https://instagram.com/your-profile',
        quantity: 'الكمية',
        price: 'السعر الإجمالي',
        createOrder: 'إنشاء طلب',
        payNow: 'ادفع الآن'
      },
      dashboard: {
        title: 'لوحة التحكم',
        orders: 'سجل الطلبات',
        service: 'الخدمة',
        link: 'الرابط',
        quantity: 'الكمية',
        price: 'السعر',
        status: 'الحالة',
        date: 'التاريخ',
        noOrders: 'ليس لديك طلبات بعد'
      },
      auth: {
        loginTitle: 'تسجيل الدخول',
        registerTitle: 'التسجيل',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        name: 'الاسم الكامل',
        login: 'تسجيل الدخول',
        register: 'التسجيل',
        googleLogin: 'المتابعة مع جوجل',
        noAccount: 'ليس لديك حساب؟',
        haveAccount: 'لديك حساب بالفعل؟'
      },
      support: {
        title: 'الدعم',
        subtitle: 'نحن هنا لمساعدتك',
        email: 'البريد الإلكتروني: support@yosebooster.com'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es',
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false
    }
  });

// Manejo de RTL para árabe
i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') {
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  }
});

export default i18n;
