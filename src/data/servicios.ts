export interface Beneficio {
    titulo: string;
    texto: string;
}

export interface Service {
    slug: string;
    title: string;
    eyebrow: string;
    intro: string;
    contexto?: string;
    beneficios: Beneficio[];
    cierre?: string;
}

export const servicios: Service[] = [
    {
        slug: "internet",
        title: "Servicio de Internet",
        eyebrow: "Connectividad",
        intro: "Averigua qué ofrecemos como proveedor de servicios de Internet en Nicaragua.",
        contexto:
            "Como proveedor de servicios de Internet, podemos decirte que hay varias ventajas en contratar nuestros servicios en lugar de otros proveedores:",
        beneficios: [
            {
                titulo: "Velocidad de conexión",
                texto: "Nuestra empresa ofrece una conexión de Internet rápida y confiable que te permitirá navegar por la web sin interrupciones ni retrasos. Nuestra red de fibra óptica de alta velocidad garantiza una conexión fluida para que puedas disfrutar de una experiencia de navegación óptima.",
            },
            {
                titulo: "Variedad de planes",
                texto: "Ofrecemos una variedad de planes que se adaptan a las necesidades y presupuestos de cada cliente. Desde planes básicos para uso doméstico hasta planes empresariales que incluyen servicios adicionales como VPN, seguridad en línea y copias de seguridad en la nube.",
            },
            {
                titulo: "Soporte técnico",
                texto: "Nuestro equipo de soporte técnico está disponible 24/7 para ayudarte con cualquier problema que puedas tener con tu conexión de Internet. Desde la instalación inicial hasta la solución de problemas técnicos, estamos aquí para ayudarte en todo momento.",
            },
            {
                titulo: "Flexibilidad",
                texto: "Nos esforzamos por ofrecer a nuestros clientes flexibilidad en cuanto a la duración de los contratos, los planes y las tarifas. Entendemos que las necesidades de los clientes pueden cambiar con el tiempo y nos aseguramos de que puedas actualizar tus planes y tarifas de acuerdo a tus necesidades.",
            },
            {
                titulo: "Seguridad",
                texto: "Nuestra red está protegida con los últimos estándares de seguridad en línea para proteger tu información personal y empresarial. Además, ofrecemos opciones adicionales de seguridad en línea, como antivirus y antimalware, para que puedas navegar por la web con tranquilidad.",
            },
        ],
        cierre:
            "Si decides contratar nuestros servicios de Internet, puedes esperar una conexión rápida y confiable, variedad de planes que se adaptan a tus necesidades, soporte técnico 24/7, flexibilidad en planes y tarifas, y seguridad en línea de vanguardia. ¡Gracias por considerar nuestra empresa como tu proveedor de Internet!",
    },
    {
        slug: "cloud-computing",
        title: "Cloud Computing",
        eyebrow: "Cloud",
        intro: "Aquí te presento algunas de las ventajas de contratar nuestros servicios de Cloud Computing.",
        beneficios: [
            {
                titulo: "Escalabilidad y control de costos",
                texto: "Con nuestros servicios de Cloud Computing, tu empresa puede acceder a recursos informáticos de manera flexible y escalable. Esto significa que puedes aumentar o disminuir los recursos informáticos según las necesidades de tu empresa, lo que te permite controlar los costos y ajustar tus servicios según las demandas del negocio.",
            },
            {
                titulo: "Alta disponibilidad y rendimiento",
                texto: "Nuestros servicios de Cloud Computing están diseñados para ofrecer alta disponibilidad y rendimiento en todo momento. Esto significa que tus aplicaciones y datos estarán disponibles y accesibles en todo momento, lo que te permite trabajar de manera eficiente y efectiva.",
            },
            {
                titulo: "Seguridad avanzada",
                texto: "Ofrecemos opciones avanzadas de seguridad en línea, como firewalls, cifrado y autenticación de usuarios, para proteger tus datos y aplicaciones en la nube. Además, realizamos monitoreo constante de la red para garantizar que tu información esté protegida en todo momento.",
            },
            {
                titulo: "Backup y recuperación ante desastres",
                texto: "Ofrecemos servicios de backup y recuperación ante desastres para garantizar que tus datos y aplicaciones estén seguros en caso de cualquier interrupción en el servicio. Esto te permite tener tranquilidad y la confianza de que tus datos están protegidos.",
            },
        ],
        cierre:
            "Estamos comprometidos en ofrecer un servicio de Cloud Computing que se adapte a las necesidades de tu empresa y que te permita crecer y tener éxito en el mundo digital. ¡Gracias por considerar nuestra empresa como tu proveedor de servicios de Cloud Computing!",
    },
    {
        slug: "fibra-oscura",
        title: "Arrendamiento de Fibra Oscura",
        eyebrow: "Connectividad",
        intro: "Para empresas y organizaciones que requieren una conectividad de alta velocidad y confiable.",
        contexto:
            "Nuestros servicios de arrendamiento de fibra oscura ofrecen una conectividad de alta velocidad y confiabilidad para tus aplicaciones críticas de negocio. La fibra oscura es una tecnología de conectividad avanzada que puede transportar grandes cantidades de datos a altas velocidades.",
        beneficios: [
            {
                titulo: "Control total de la red",
                texto: "Con nuestros servicios de arrendamiento de fibra oscura, tu empresa tiene un control total sobre la red y puede personalizarla según las necesidades específicas de tu negocio. Esto te permite tener un mayor control sobre el rendimiento y la seguridad de tu red.",
            },
            {
                titulo: "Escalabilidad de ancho de banda",
                texto: "Nuestros servicios de arrendamiento de fibra oscura son escalables y pueden crecer con las necesidades de tu empresa. Esto significa que puedes aumentar o disminuir el ancho de banda según las demandas del negocio, lo que te permite controlar los costos y ajustar tus servicios según las necesidades de tu empresa.",
            },
            {
                titulo: "Seguridad avanzada",
                texto: "Ofrecemos opciones avanzadas de seguridad en línea, como firewalls, cifrado y autenticación de usuarios, para proteger tus datos y aplicaciones en la red. Además, realizamos monitoreo constante de la red para garantizar que tu información esté protegida en todo momento.",
            },
            {
                titulo: "Soporte técnico 24/7",
                texto: "Nuestro equipo de soporte técnico está formado por expertos en fibra óptica y está disponible 24/7 para resolver cualquier problema que puedas tener. Ya sea para la instalación inicial o para la solución de problemas técnicos, nuestro equipo está aquí para ayudarte.",
            },
        ],
        cierre:
            "Nuestros servicios de arrendamiento de fibra oscura garantizan conectividad de alta velocidad, control total de la red, escalabilidad y seguridad avanzada.",
    },
    {
        slug: "enlaces-de-datos",
        title: "Enlaces de Datos",
        eyebrow: "Connectividad",
        intro: "Si tienes varias oficinas o quieres conectarte con otras empresas de manera segura, esto es para ti.",
        contexto:
            "Nuestra especialidad es ofrecer servicios de enlace de datos para empresas y organizaciones.",
        beneficios: [
            {
                titulo: "Conexión dedicada",
                texto: "Ofrecemos conexiones de enlace de datos dedicadas, lo que significa que tendrás una línea exclusiva para tu empresa sin compartir ancho de banda con otros usuarios. Esto garantiza la conexión más rápida y confiable para tus necesidades empresariales.",
            },
            {
                titulo: "Ancho de banda escalable",
                texto: "Entendemos que las necesidades de ancho de banda de una empresa pueden variar con el tiempo. Por lo tanto, ofrecemos planes escalables que se pueden adaptar a medida que tu empresa crece y se expande.",
            },
            {
                titulo: "Seguridad con firewalls y VPN",
                texto: "Nuestra red cuenta con opciones de seguridad en línea avanzadas, como firewalls y VPN, para proteger la conexión de enlace de datos de tu empresa contra amenazas en línea. Además, realizamos monitoreo constante de la red para garantizar que tu conexión de enlace de datos esté protegida en todo momento.",
            },
            {
                titulo: "Soporte técnico especializado",
                texto: "Nuestro equipo de soporte técnico está formado por expertos en enlaces de datos y está disponible 24/7 para resolver cualquier problema que puedas tener. Ya sea para la instalación inicial o para la solución de problemas técnicos, nuestro equipo está aquí para ayudarte.",
            },
            {
                titulo: "Servicio personalizado",
                texto: "Nos esforzamos por entender las necesidades específicas de cada empresa y personalizamos nuestro servicio de enlace de datos para satisfacer esas necesidades. Ya sea para una empresa pequeña o una gran organización, estamos comprometidos en ofrecer un servicio que se adapte a sus necesidades empresariales.",
            },
        ],
        cierre:
            "Si decides contratar nuestro servicio de enlace de datos, puedes esperar una conexión dedicada, ancho de banda escalable, conexión segura, soporte técnico especializado y un servicio personalizado adaptado a las necesidades de tu empresa. ¡Gracias por considerar nuestra empresa como tu proveedor de enlace de datos!",
    },
    {
        slug: "licenciamientos",
        title: "Licenciamientos",
        eyebrow: "Software",
        intro: "Proveemos licenciamientos de software para empresas y organizaciones de todos los tamaños.",
        beneficios: [
            {
                titulo: "Costos más bajos",
                texto: "Comprar y renovar licenciamientos de software con nosotros puede ser más económico que comprar licencias de forma individual. Además, ofrecemos opciones de licenciamiento flexibles que se adaptan a las necesidades y presupuesto de tu empresa.",
            },
            {
                titulo: "Mantenimiento y soporte",
                texto: "Ofrecemos servicios de mantenimiento y soporte técnico para asegurarnos de que tus licencias de software estén siempre actualizadas y en perfecto funcionamiento. Además, nuestro equipo de soporte técnico está disponible para resolver cualquier problema técnico que puedas tener.",
            },
            {
                titulo: "Última tecnología",
                texto: "Con nuestras licencias de software, tienes acceso a la última tecnología y a las últimas actualizaciones de software. Esto te permite mantener tus aplicaciones actualizadas y optimizadas, lo que aumenta la eficiencia y productividad de tu empresa.",
            },
            {
                titulo: "Cumplimiento de normas",
                texto: "Nuestras licencias de software cumplen con todas las regulaciones y estándares de la industria, lo que garantiza que tu empresa esté siempre cumpliendo con las normas y regulaciones necesarias.",
            },
        ],
        cierre:
            "En resumen, si decides comprar o renovar tus licenciamientos de software con nosotros, puedes esperar ahorrar costos, tener acceso a la última tecnología, cumplimiento de regulaciones y soporte técnico de alta calidad. ¡Gracias por considerar nuestra empresa como tu proveedor de licenciamiento de software!",
    },
    {
        slug: "video-vigilancia",
        title: "Video Vigilancia",
        eyebrow: "Seguridad",
        intro: "Instalación de cámaras de video vigilancia para empresas y organizaciones.",
        beneficios: [
            {
                titulo: "Monitoreo en tiempo real",
                texto: "Las cámaras de video vigilancia son una herramienta efectiva para mejorar la seguridad de tus instalaciones. Con nuestro servicio de instalación de cámaras, podrás monitorear y registrar actividades en tiempo real, lo que te permitirá prevenir y reducir el riesgo de robos, vandalismo y otros actos delictivos.",
            },
            {
                titulo: "Acceso remoto",
                texto: "Configuramos herramientas de acceso remoto, lo que significa que podrás monitorear tus instalaciones desde cualquier lugar y en cualquier momento. Esto es especialmente útil para aquellos que tienen múltiples ubicaciones o necesitan monitorear actividades en diferentes horarios.",
            },
            {
                titulo: "Protección de activos",
                texto: "Las cámaras de video vigilancia también pueden proteger tus activos, como inventarios, equipo y propiedades. Con una vigilancia constante, podrás identificar cualquier actividad sospechosa y tomar medidas inmediatas para prevenir pérdidas.",
            },
            {
                titulo: "Tecnología avanzada",
                texto: "Podemos cotizarte cámaras de video vigilancia que utilizan tecnología avanzada, incluyendo cámaras de alta definición, software de reconocimiento facial y análisis de datos, lo que te permitirá obtener información valiosa sobre tus instalaciones y mejorar la eficiencia de tus operaciones.",
            },
            {
                titulo: "Soporte técnico 24/7",
                texto: "Nuestro equipo de soporte técnico está formado por expertos en cámaras de video vigilancia y está disponible 24/7 para resolver cualquier problema que puedas tener. Ya sea para la instalación inicial o para la solución de problemas técnicos, nuestro equipo está aquí para ayudarte.",
            },
        ],
    },
];
