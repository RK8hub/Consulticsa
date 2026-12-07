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
        eyebrow: "Conectividad",
        intro: "Conectividad de fibra óptica para hogares y empresas en Nicaragua.",
        contexto:
            "La red de fibra óptica de CONSULTICSA cubre las principales ciudades del país y se complementa con soporte técnico permanente y planes adaptados a cada tipo de cliente.",
        beneficios: [
            {
                titulo: "Velocidad de conexión",
                texto: "La red de fibra óptica ofrece una conexión estable y de alta velocidad, sin interrupciones ni retrasos en el tráfico diario.",
            },
            {
                titulo: "Variedad de planes",
                texto: "Planes residenciales y empresariales ajustados a distintas necesidades y presupuestos. Los planes corporativos incluyen VPN, seguridad en línea y respaldo en la nube.",
            },
            {
                titulo: "Soporte técnico",
                texto: "El equipo de soporte técnico atiende de forma permanente, desde la instalación inicial hasta la resolución de incidencias.",
            },
            {
                titulo: "Flexibilidad",
                texto: "Contratos, planes y tarifas flexibles, con posibilidad de actualización conforme cambian las necesidades de la empresa.",
            },
            {
                titulo: "Seguridad",
                texto: "La red opera bajo estándares actuales de seguridad. Se ofrecen además capas adicionales de protección, como antivirus y antimalware.",
            },
        ],
        cierre:
            "El servicio de Internet combina cobertura de fibra óptica, planes flexibles, soporte permanente y seguridad de red, con condiciones adaptadas a cada cliente.",
    },
    {
        slug: "cloud-computing",
        title: "Cloud Computing",
        eyebrow: "Cloud",
        intro: "Infraestructura y servicios en la nube para empresas que requieren flexibilidad operativa.",
        beneficios: [
            {
                titulo: "Escalabilidad y control de costos",
                texto: "Los recursos informáticos se ajustan a la demanda del negocio. La empresa puede ampliar o reducir capacidad y mantener el costo alineado al uso real.",
            },
            {
                titulo: "Alta disponibilidad y rendimiento",
                texto: "La infraestructura está diseñada para mantener aplicaciones y datos disponibles, con rendimiento constante durante la operación.",
            },
            {
                titulo: "Seguridad avanzada",
                texto: "Se aplican firewalls, cifrado y autenticación de usuarios, con monitoreo continuo de la red para proteger la información.",
            },
            {
                titulo: "Respaldo y recuperación ante desastres",
                texto: "Se incluyen servicios de respaldo y recuperación que permiten restablecer datos y aplicaciones ante una interrupción del servicio.",
            },
        ],
        cierre:
            "Cloud Computing permite operar con infraestructura escalable, disponibilidad controlada y respaldo de la información, sin inversión en capacidad ociosa.",
    },
    {
        slug: "fibra-oscura",
        title: "Arrendamiento de Fibra Oscura",
        eyebrow: "Conectividad",
        intro: "Conectividad dedicada de alta capacidad para operaciones que exigen control total de la red.",
        contexto:
            "El arrendamiento de fibra oscura provee un medio de transmisión dedicado para aplicaciones críticas, con capacidad para transportar grandes volúmenes de datos a alta velocidad.",
        beneficios: [
            {
                titulo: "Control total de la red",
                texto: "La empresa administra la red de extremo a extremo y la configura según los requerimientos de su operación, incluidos rendimiento y seguridad.",
            },
            {
                titulo: "Escalabilidad de ancho de banda",
                texto: "La capacidad se amplía o reduce conforme a la demanda, lo que permite ajustar el servicio y controlar el costo.",
            },
            {
                titulo: "Seguridad avanzada",
                texto: "Se aplican firewalls, cifrado y autenticación de usuarios, con monitoreo continuo de la red para proteger la información.",
            },
            {
                titulo: "Soporte técnico 24/7",
                texto: "El equipo de soporte está integrado por especialistas en fibra óptica y atiende instalación, configuración y resolución de incidencias.",
            },
        ],
        cierre:
            "El arrendamiento de fibra oscura ofrece conectividad dedicada, control de la red, escalabilidad de ancho de banda y seguridad para aplicaciones críticas.",
    },
    {
        slug: "enlaces-de-datos",
        title: "Enlaces de Datos",
        eyebrow: "Conectividad",
        intro: "Interconexión segura entre sedes, sucursales y socios de negocio.",
        contexto:
            "CONSULTICSA diseña e implementa enlaces de datos dedicados para empresas y organizaciones con operaciones distribuidas.",
        beneficios: [
            {
                titulo: "Conexión dedicada",
                texto: "Cada enlace dispone de una línea exclusiva, sin compartir ancho de banda con otros usuarios, lo que garantiza velocidad y estabilidad para la operación.",
            },
            {
                titulo: "Ancho de banda escalable",
                texto: "La capacidad del enlace se ajusta al crecimiento de la empresa mediante planes escalables.",
            },
            {
                titulo: "Seguridad con firewalls y VPN",
                texto: "La red incorpora firewalls y VPN para proteger el enlace contra amenazas, con monitoreo continuo del tráfico.",
            },
            {
                titulo: "Soporte técnico especializado",
                texto: "El equipo de soporte está integrado por especialistas en enlaces de datos y atiende instalación, configuración y resolución de incidencias.",
            },
            {
                titulo: "Servicio personalizado",
                texto: "El diseño del enlace se define a partir de las necesidades de cada organización, desde una pyme hasta una operación con múltiples sedes.",
            },
        ],
        cierre:
            "Los enlaces de datos dedicados garantizan conexión exclusiva, ancho de banda escalable, seguridad de red y soporte especializado.",
    },
    {
        slug: "licenciamientos",
        title: "Licenciamientos",
        eyebrow: "Software",
        intro: "Adquisición y renovación de licencias de software para empresas y organizaciones.",
        beneficios: [
            {
                titulo: "Costos más bajos",
                texto: "La compra y renovación centralizada de licencias reduce el costo frente a la adquisición individual. Se ofrecen modalidades flexibles según el presupuesto de cada empresa.",
            },
            {
                titulo: "Mantenimiento y soporte",
                texto: "El servicio incluye mantenimiento y soporte técnico para mantener las licencias actualizadas y operativas.",
            },
            {
                titulo: "Última tecnología",
                texto: "Las licencias dan acceso a las versiones y actualizaciones vigentes del software, lo que mantiene las aplicaciones al día.",
            },
            {
                titulo: "Cumplimiento de normas",
                texto: "Las licencias provienen de canales oficiales y cumplen con las regulaciones y estándares de la industria.",
            },
        ],
        cierre:
            "La gestión de licenciamientos permite reducir costos, mantener el software actualizado, cumplir con las regulaciones vigentes y contar con soporte técnico.",
    },
    {
        slug: "video-vigilancia",
        title: "Video Vigilancia",
        eyebrow: "Seguridad",
        intro: "Instalación y configuración de sistemas de video vigilancia para empresas y organizaciones.",
        beneficios: [
            {
                titulo: "Monitoreo en tiempo real",
                texto: "Los sistemas instalados permiten monitorear y registrar la actividad de las instalaciones en tiempo real, lo que reduce el riesgo de robos y vandalismo.",
            },
            {
                titulo: "Acceso remoto",
                texto: "Las herramientas de acceso remoto permiten supervisar una o varias ubicaciones desde cualquier lugar y en cualquier horario.",
            },
            {
                titulo: "Protección de activos",
                texto: "La vigilancia constante permite identificar actividades sospechosas y actuar a tiempo para proteger inventarios, equipos y propiedades.",
            },
            {
                titulo: "Tecnología avanzada",
                texto: "Se cotizan cámaras de alta definición, con opciones de reconocimiento facial y análisis de datos para obtener información útil sobre la operación.",
            },
            {
                titulo: "Soporte técnico 24/7",
                texto: "El equipo de soporte está integrado por especialistas en video vigilancia y atiende instalación, configuración y resolución de incidencias.",
            },
        ],
    },
];
