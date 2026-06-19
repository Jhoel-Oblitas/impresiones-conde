# Print Shop Orchestrator - Landing Page

Esta es la capa de presentación externa (Landing Page) para el sistema orquestador de imprentas industriales **Print Shop Orchestrator**, caso de estudio "Impresiones Conde".

La interfaz está diseñada bajo el principio de simplicidad de la Metodología XP, garantizando una alta conversión, rapidez (baja latencia) y seguridad en el frontend.

## Arquitectura Frontend
- **HTML5 Semántico**: Estructura limpia y accesible.
- **Tailwind CSS v4**: Estilizado mediante CDN para máxima ligereza y carga rápida, evitando dependencias pesadas en el entorno cliente.
- **JavaScript Vanilla (ES6+)**: Lógica de interacción y simulación asíncrona mediante Promesas (`HU-05`) sin necesidad de frameworks pesados de JS, cumpliendo con los requerimientos no funcionales de rendimiento.

## Requerimientos Satisfechos
- **RF-04 / HU-05 (Módulo Crítico)**: Formulario asíncrono que genera un pre-registro de orden en estado `DRAFT`.
- **RNF-01**: Baja latencia en la interacción del usuario. Procesamiento de imágenes o control de spooler excluido intencionalmente del frontend por rendimiento de navegador.
- **Seguridad Lógica (ISO 27001)**: El frontend no expone lógica de negocio profunda ni procesadores cromáticos; la responsabilidad de análisis pesado se delega al backend central.

## Estructura de Archivos
```text
print-shop-landing/
│
├── index.html          # Estructura limpia y semántica (HTML5)
├── README.md           # Documentación técnica, arquitectura y enlaces a los RFs
├── css/
│   └── styles.css      # Estilos optimizados
└── js/
    └── main.js         # Lógica frontend (Simulación de envío asíncrono)
```

## Documentación Académica
El sustento teórico, la justificación bajo normas ISO (25010 / 27001) y la estimación de costos COCOMO II de este proyecto están detallados en el documento de grado adjunto:

* [Descargar Proyecto Integrador Final - Jhoel Oblitas Colque](./proyecto-integrador.pdf)

## Despliegue
Este proyecto está optimizado y listo para ser desplegado directamente como un sitio estático en **GitHub Pages**, Vercel, Netlify o cualquier servidor web sin necesidad de procesos de compilación Node.js.
