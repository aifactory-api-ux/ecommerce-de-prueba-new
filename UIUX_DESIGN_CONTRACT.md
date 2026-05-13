# Design Implementation Contract

- Version: `1.0`
- Project ID: `eb3ab0f9-5a33-4a5c-9246-f05bd9597a6e`
- Session ID: `8f12b658-5dd0-402b-815f-bbd9c1a13eee`
- Generated at: `2026-05-13T18:20:00.772647+00:00`
- Figma file: https://www.figma.com/design/oY8hz4bspBMipYIaxePe8E

## Implementation Goal

Implement the approved Figma design faithfully. The frontend developer should be able to reproduce layout, visual hierarchy, tokens, components, responsive behavior, and interactions from this contract without additional UI/UX conversation context.

## Fidelity Requirements

- Match spacing, sizing, typography, colors, radii, effects, and component states 1:1.
- Preserve Figma hierarchy and section order unless impossible in the target framework.
- Use Code Connect mappings when present before inventing new components.
- Prefer existing project components and design-system tokens when they match the Figma variables.
- Use screenshots as visual regression references during implementation.
- Document any unavoidable deviation with the affected Figma node ID.

## Source Of Truth Order

1. Figma screenshots and get_design_context output
2. Figma metadata/XML node hierarchy
3. Figma variables/styles
4. Code Connect mappings
5. UI/UX design_bundle and refinement history
6. Owner/Architect project context

## Design Bundle

```json
{
  "visual_direction": "Diseño limpio, moderno y acogedor, centrado en la experiencia del usuario dueño de gatos. Uso de colores cálidos y naturales, tipografía legible, imágenes de productos de alta calidad y elementos visuales que evoquen la ternura y el cuidado felino. La interfaz debe ser intuitiva, con énfasis en la navegación sencilla y el proceso de compra fluido.",
  "design_tokens": {
    "colors": {
      "primary": "#F28C28",
      "primary_dark": "#D97A1E",
      "primary_light": "#FDE0B2",
      "secondary": "#4CAF50",
      "secondary_dark": "#388E3C",
      "secondary_light": "#C8E6C9",
      "background": "#FFF8F0",
      "surface": "#FFFFFF",
      "text_primary": "#212121",
      "text_secondary": "#757575",
      "text_on_primary": "#FFFFFF",
      "error": "#D32F2F",
      "success": "#388E3C",
      "border": "#E0E0E0"
    },
    "typography": {
      "font_family": "'Inter', sans-serif",
      "headings": {
        "h1": {
          "size": "32px",
          "weight": 700,
          "line_height": "1.2"
        },
        "h2": {
          "size": "24px",
          "weight": 600,
          "line_height": "1.3"
        },
        "h3": {
          "size": "20px",
          "weight": 600,
          "line_height": "1.4"
        },
        "h4": {
          "size": "18px",
          "weight": 500,
          "line_height": "1.4"
        }
      },
      "body": {
        "large": {
          "size": "16px",
          "weight": 400,
          "line_height": "1.5"
        },
        "regular": {
          "size": "14px",
          "weight": 400,
          "line_height": "1.5"
        },
        "small": {
          "size": "12px",
          "weight": 400,
          "line_height": "1.4"
        }
      },
      "button": {
        "size": "16px",
        "weight": 600,
        "line_height": "1.2"
      }
    },
    "spacing": {
      "xs": "4px",
      "sm": "8px",
      "md": "16px",
      "lg": "24px",
      "xl": "32px",
      "xxl": "48px"
    },
    "border_radius": {
      "small": "4px",
      "medium": "8px",
      "large": "12px",
      "pill": "24px"
    },
    "shadows": {
      "card": "0 2px 8px rgba(0,0,0,0.08)",
      "dropdown": "0 4px 16px rgba(0,0,0,0.12)",
      "button": "0 2px 4px rgba(0,0,0,0.1)"
    },
    "icon_style": "Iconos lineales con grosor de 2px, redondeados, en color primario o neutro según contexto.",
    "image_style": "Fotografías de productos con fondo blanco o natural, iluminación suave, recortes limpios. Imágenes de gatos en contexto de uso del producto, estilo lifestyle.",
    "motion": "Transiciones suaves de 0.3s ease-in-out para hover, focus y cambios de estado. Microinteracciones en botones y tarjetas."
  },
  "page_structure": [
    "Inicio",
    "Catálogo de productos",
    "Detalle de producto",
    "Carrito de compras",
    "Checkout",
    "Perfil de usuario",
    "Historial de pedidos",
    "Panel de administración"
  ],
  "base_components": [
    {
      "name": "Navbar principal",
      "description": "Barra de navegación superior con logo, enlaces a Inicio, Catálogo, Carrito, Perfil (si está logueado) y búsqueda. Versión responsive con menú hamburguesa en móvil."
    },
    {
      "name": "CTA Button",
      "description": "Botón principal de llamada a la acción, color primario, con hover oscuro. Variantes: primario, secundario, outline, deshabilitado. Tamaños: pequeño, mediano, grande."
    },
    {
      "name": "Card de producto",
      "description": "Tarjeta que muestra imagen del producto, nombre, precio, valoración y botón 'Añadir al carrito'. Incluye hover con sombra y efecto de elevación."
    },
    {
      "name": "Input de formulario",
      "description": "Campo de texto con etiqueta flotante, borde redondeado, estados: default, focus, error, deshabilitado. Incluye variante para búsqueda con icono."
    },
    {
      "name": "Footer",
      "description": "Pie de página con enlaces a políticas, contacto, redes sociales y suscripción a newsletter."
    }
  ],
  "figma_layout_plan": {
    "frames": [
      {
        "name": "Inicio",
        "description": "Página de aterrizaje con hero banner, categorías destacadas, productos populares y testimonios. Diseño atractivo que invite a explorar el catálogo."
      },
      {
        "name": "Catálogo de productos",
        "description": "Listado de productos con filtros por categoría, precio, marca. Vista en cuadrícula con cards de producto. Paginación o carga infinita."
      },
      {
        "name": "Detalle de producto",
        "description": "Página individual de producto con imágenes ampliables, descripción detallada, especificaciones, precio, selector de cantidad y botón de añadir al carrito. Sección de reseñas."
      },
      {
        "name": "Carrito de compras",
        "description": "Resumen del carrito con lista de productos, cantidades, subtotal, total y botón para proceder al checkout. Opción de aplicar cupón de descuento."
      }
    ],
    "responsive_notes": "Diseño mobile-first. En móviles, navegación en menú hamburguesa, catálogo en lista vertical, carrito y checkout en una sola columna. En tablet y desktop, layout de múltiples columnas y navegación completa.",
    "layout_strategy": "Uso de sistema de rejilla de 12 columnas para desktop, 8 para tablet y 4 para móvil. Contenido centrado con ancho máximo de 1200px. Espaciado consistente usando tokens de spacing."
  },
  "phase_1_recap": {
    "preliminary_spec": {
      "site_goal": "Establecer una plataforma de comercio electrónico altamente especializada, dedicada exclusivamente a la venta de productos para gatos, ofreciendo un catálogo curado y específico para los dueños de gatos.",
      "audience": "Dueños de gatos que buscan productos específicos y de calidad para sus mascotas, necesitando una plataforma fácil de navegar con descripciones detalladas y un proceso de compra eficiente.",
      "readiness_reason": "El usuario ha confirmado explícitamente que se puede proceder y que se ha proporcionado todo el contexto necesario para avanzar a la siguiente fase.",
      "visual_references": [],
      "constraints": [
        "Presupuesto: No definido, pero se espera un límite razonable para un MVP funcional.",
        "Timeline: No hay fecha límite específica, pero se busca una entrega ágil del MVP.",
        "Tecnológicas: Priorizar tecnologías modernas y escalables, evitando dependencias de sistemas legacy.",
        "Regulatorias: Cumplimiento con normativas de comercio electrónico y protección de datos (ej. GDPR/LOPD).",
        "Recursos: La disponibilidad del equipo de desarrollo y marketing es clave.",
        "Infraestructura: Solución de hosting en la nube con escalabilidad y alta disponibilidad."
      ],
      "sections_or_pages": [
        "Catálogo de productos",
        "Carrito de compras",
        "Pasarela de pagos segura",
        "Perfiles de usuario personalizados",
        "Panel de administración (para gestión de productos, pedidos, clientes y contenido)"
      ],
      "confirmed_assumptions": [],
      "design_requirements": {
        "content_needs": "Catálogo curado y específico con descripciones detalladas de productos.",
        "interaction_needs": "Experiencia de compra intuitiva y satisfactoria, proceso de compra eficiente y facilidad de uso.",
        "responsive_accessibility": "Acceso a través de dispositivos web (ordenadores, tablets y móviles).",
        "visual_style": "Interfaz intuitiva y fácil de navegar."
      },
      "ready_for_phase_2": true,
      "status": "complete",
      "open_questions": [],
      "gaps_to_resolve": [
        "Diferenciación en el mercado competitivo de mascotas a través de curación de productos excepcional, enfoque en nicho (solo gatos) y experiencia de usuario superior, apoyado por estrategias de marketing digital dirigidas.",
        "Implementar un sistema robusto de gestión de inventario desde el inicio y establecer acuerdos claros con proveedores logísticos, con planes de contingencia para la cadena de suministro."
      ]
    },
    "inherited_project_brief": {
      "context_snippets": [
        "ecommerce de prueba new",
        "El proyecto consiste en el desarrollo de una plataforma de comercio electrónico dedicada exclusivamente a la venta de productos para gatos. La iniciativa surge de la necesidad de ofrecer a los dueños de gatos un espacio especializado y curado para adquirir artículos de alta calidad, superando la oferta genérica del mercado actual. La solución propuesta incluirá un catálogo de productos, un sistema de carrito de compras, una pasarela de pagos segura y perfiles de usuario personalizados, todo ello diseñado para proporcionar una experiencia de compra intuitiva y satisfactoria. Los principales beneficiarios serán los dueños de gatos, quienes encontrarán en esta plataforma un referente para las necesidades de sus mascotas. Se espera que el proyecto impulse las ventas en un nicho específico, mejore la satisfacción del cliente y establezca una marca sólida en el sector felino, aunque se deben c",
        "completed",
        "El objetivo principal es establecer una plataforma de comercio electrónico altamente especializada, dedicada exclusivamente a la venta de productos para gatos. Este proyecto busca resolver la necesidad de los dueños de gatos de encontrar un catálogo curado y específico, evitando la dispersión y la oferta genérica de las tiendas de mascotas tradicionales. La solución generará beneficios al ofrecer una experiencia de compra enfocada, con productos de calidad y una interfaz intuitiva, lo que se espera fomente la lealtad de los clientes y posicione la marca como referente en el nicho felino. El alcance inicial incluye la gestión de productos, carrito de compras, pasarela de pagos y perfiles de usuario. Se priorizará la facilidad de uso y la calidad del catálogo para asegurar una rápida adopción y satisfacción del cliente.",
        "Los usuarios primarios serán los dueños de gatos, quienes buscan productos específicos y de calidad para sus mascotas. Necesitan una plataforma fácil de navegar, con descripciones detalladas de productos y un proceso de compra eficiente. Se estima una base inicial de usuarios que crecerá con estrategias de marketing digital. Los usuarios secundarios podrían incluir criadores de gatos o pequeños refugios que busquen compras al por mayor o productos especializados. Los administradores del sistema serán los encargados de la gestión de productos, pedidos, clientes y contenido, requiriendo acceso a un panel de control robusto. El acceso será principalmente a través de dispositivos web (ordenadores, tablets y móviles).",
        "Para medir el éxito del proyecto, se establecerán varias métricas clave. El KPI principal será el Volumen de Ventas, con un objetivo de X ventas mensuales en los primeros 3 meses y un incremento del Y% trimestral. Otro KPI importante será la Tasa de Conversión, buscando alcanzar un Z% de visitantes que completen una compra. La Satisfacción del Cliente se medirá a través de encuestas post-compra (CSAT) y un Net Promoter Score (NPS) trimestral, con un objetivo de NPS > 50. También se monitoreará la Retención de Clientes, buscando que un porcentaje significativo de compradores realicen compras recurrentes. Finalmente, la Disponibilidad de la Plataforma será un NFR crítico, con un objetivo de 99.9% de uptime mensual, medido con herramientas de monitoreo de infraestructura.",
        "- - - Sponsor Ejecutivo: Responsable de la visión estratégica y la aprobación de recursos y presupuesto para el proyecto. - - - Product Owner: Encargado de definir las prioridades del producto, gestionar el backlog y asegurar que el desarrollo se alinee con los objetivos de negocio. - - - Usuarios Finales (Dueños de Gatos): Los clientes que interactuarán directamente con la plataforma para explorar y comprar productos. - - - Equipo de Desarrollo: Responsables de la implementación técnica de la plataforma, incluyendo frontend, backend y base de datos. - - - Equipo de Marketing: Encargados de la promoción del ecommerce y la captación de clientes. - - - Proveedores de Productos: Empresas que suministrarán los artículos para el catálogo del ecommerce.",
        "- - - Presupuesto: Actualmente no definido, pero se espera un límite razonable para el desarrollo de un MVP funcional. - - - Timeline: No se ha establecido una fecha límite específica para el lanzamiento, pero se buscará una entrega ágil del MVP. - - - Tecnológicas: Se priorizará el uso de tecnologías modernas y escalables, evitando dependencias excesivas de sistemas legacy. - - - Regulatorias: Cumplimiento con normativas de comercio electrónico y protección de datos (ej. GDPR/LOPD si aplica al mercado objetivo). - - - Recursos: La disponibilidad del equipo de desarrollo y marketing será un factor clave para la velocidad de ejecución. - - - Infraestructura: Se buscará una solución de hosting en la nube que ofrezca escalabilidad y alta disponibilidad.",
        "Competencia en el mercado de mascotas",
        "El mercado de productos para mascotas es competitivo, con grandes minoristas y tiendas especializadas ya establecidas.",
        "Alto",
        "Media",
        "Diferenciación a través de una curación de productos excepcional, enfoque en nicho (solo gatos), y una experiencia de usuario superior. Estrategias de marketing digital dirigidas.",
        "Logística y gestión de inventario",
        "Dificultades en la gestión de stock, almacenamiento, y cumplimiento de pedidos, especialmente con productos variados y posibles problemas de cadena de suministro.",
        "Medio",
        "Media",
        "Implementar un sistema robusto de gestión de inventario desde el inicio. Establecer acuerdos claros con proveedores logísticos y tener planes de contingencia para la cadena de suministro."
      ],
      "guardrails": [
        "Treat inherited Owner/Architect context as authoritative over short confirmation messages.",
        "Use context_snippets to determine the product domain and design direction."
      ]
    },
    "conversation_history": [
      {
        "role": "user",
        "content": "procede"
      },
      {
        "role": "assistant",
        "content": "¡Excelente! Con toda la información proporcionada, tenemos una base sólida para el proyecto. Hemos definido el objetivo, la audiencia, las funcionalidades clave y las restricciones. Estoy listo para pasar a la Fase 2 y empezar a detallar el backlog de producto."
      }
    ]
  },
  "shared_ui_contract": {
    "product_name": "ecommerce de prueba new",
    "site_goal": "Establecer una plataforma de comercio electrónico altamente especializada, dedicada exclusivamente a la venta de productos para gatos, ofreciendo un catálogo curado y específico para los dueños de gatos.",
    "audience": "Dueños de gatos que buscan productos específicos y de calidad para sus mascotas, necesitando una plataforma fácil de navegar con descripciones detalladas y un proceso de compra eficiente.",
    "canonical_screens": [
      {
        "key": "inicio",
        "canonical_title": "Inicio",
        "purpose": "",
        "sections": [],
        "variants": [
          {
            "page_name": "Inicio",
            "viewport": "default"
          }
        ]
      },
      {
        "key": "catálogo de productos",
        "canonical_title": "Catálogo de productos",
        "purpose": "",
        "sections": [],
        "variants": [
          {
            "page_name": "Catálogo de productos",
            "viewport": "default"
          }
        ]
      },
      {
        "key": "detalle de producto",
        "canonical_title": "Detalle de producto",
        "purpose": "",
        "sections": [],
        "variants": [
          {
            "page_name": "Detalle de producto",
            "viewport": "default"
          }
        ]
      },
      {
        "key": "carrito de compras",
        "canonical_title": "Carrito de compras",
        "purpose": "",
        "sections": [],
        "variants": [
          {
            "page_name": "Carrito de compras",
            "viewport": "default"
          }
        ]
      }
    ],
    "navigation_labels": [
      "Inicio",
      "Catálogo de productos",
      "Detalle de producto",
      "Carrito de compras"
    ],
    "component_names": [
      "Navbar principal",
      "CTA Button",
      "Card de producto",
      "Input de formulario",
      "Footer"
    ],
    "content_consistency_rules": [
      "Use these exact canonical screen titles and navigation labels across every viewport.",
      "For mobile/tablet/desktop variants of the same screen, preserve the same content, terminology, CTAs, entities, and section order; only layout density may change.",
      "Do not translate, rename, abbreviate, or invent synonyms for product features, menu labels, cards, or CTAs between pages.",
      "If a page brief is sparse, reuse the canonical sections and purpose from this contract instead of inventing unrelated content."
    ]
  },
  "figma_project": {
    "file_key": "oY8hz4bspBMipYIaxePe8E",
    "file_url": "https://www.figma.com/design/oY8hz4bspBMipYIaxePe8E",
    "node_id": "8:2",
    "source": "existing_figma_file"
  },
  "figma_frame_specs": [
    {
      "page": "Design System",
      "frames": [
        {
          "name": "Design System Overview",
          "type": "FRAME",
          "width": 1440,
          "height": 2320,
          "background": "#FFF8F0",
          "sections": [
            {
              "name": "Header warm band",
              "type": "RECTANGLE",
              "width": 1440,
              "height": 220,
              "fill": "#FDE0B2"
            },
            {
              "name": "Design System Overview",
              "type": "TEXT",
              "width": 620,
              "height": 48,
              "fill": "#212121"
            },
            {
              "name": "Ecommerce especializado en productos para gatos",
              "type": "TEXT",
              "width": 760,
              "height": 30,
              "fill": "#212121"
            },
            {
              "name": "Sistema visual calido, limpio y confiable para una experiencia de compra intuitiva, con catalogo curado, carrito, pagos seguros y perfiles de usuario.",
              "type": "TEXT",
              "width": 960,
              "height": 44,
              "fill": "#4F4F4F"
            },
            {
              "name": "Primary logo mark sample",
              "type": "RECTANGLE",
              "width": 96,
              "height": 96,
              "fill": "#F28C28"
            },
            {
              "name": "CAT",
              "type": "TEXT",
              "width": 58,
              "height": 30,
              "fill": "#FFFFFF"
            },
            {
              "name": "MVP web responsive",
              "type": "TEXT",
              "width": 180,
              "height": 24,
              "fill": "#212121"
            },
            {
              "name": "Color Palette",
              "type": "TEXT",
              "width": 360,
              "height": 36,
              "fill": "#212121"
            },
            {
              "name": "Color token primary",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "primary swatch",
                "primary",
                "#F28C28"
              ]
            },
            {
              "name": "Color token primary_dark",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "primary_dark swatch",
                "primary_dark",
                "#D97A1E"
              ]
            },
            {
              "name": "Color token primary_light",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "primary_light swatch",
                "primary_light",
                "#FDE0B2"
              ]
            },
            {
              "name": "Color token secondary",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "secondary swatch",
                "secondary",
                "#4CAF50"
              ]
            },
            {
              "name": "Color token secondary_dark",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "secondary_dark swatch",
                "secondary_dark",
                "#388E3C"
              ]
            },
            {
              "name": "Color token secondary_light",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "secondary_light swatch",
                "secondary_light",
                "#C8E6C9"
              ]
            },
            {
              "name": "Color token background",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "background swatch",
                "background",
                "#FFF8F0"
              ]
            },
            {
              "name": "Color token surface",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "surface swatch",
                "surface",
                "#FFFFFF"
              ]
            },
            {
              "name": "Color token text_primary",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "text_primary swatch",
                "text_primary",
                "#212121"
              ]
            },
            {
              "name": "Color token text_secondary",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "text_secondary swatch",
                "text_secondary",
                "#757575"
              ]
            },
            {
              "name": "Color token text_on_primary",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "text_on_primary swatch",
                "text_on_primary",
                "#FFFFFF"
              ]
            },
            {
              "name": "Color token error",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "error swatch",
                "error",
                "#D32F2F"
              ]
            },
            {
              "name": "Color token success",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "success swatch",
                "success",
                "#388E3C"
              ]
            },
            {
              "name": "Color token border",
              "type": "FRAME",
              "width": 160,
              "height": 124,
              "fill": "#FFFFFF",
              "children": [
                "border swatch",
                "border",
                "#E0E0E0"
              ]
            },
            {
              "name": "Typography Scale",
              "type": "TEXT",
              "width": 360,
              "height": 36,
              "fill": "#212121"
            },
            {
              "name": "Typography specimens",
              "type": "FRAME",
              "width": 1296,
              "height": 320,
              "fill": "#FFFFFF",
              "children": [
                "H1 / 32px / 700",
                "Encuentra lo mejor para tu gato",
                "Typography divider 0",
                "H2 / 24px / 600",
                "Productos destacados",
                "Typography divider 1",
                "H3 / 20px / 600",
                "Rascadores premium",
                "Typography divider 2",
                "H4 / 18px / 500",
                "Entrega rapida y segura",
                "Typography divider 3",
                "Body large / 16px / 400",
                "Descripcion clara del producto, beneficios y cuidado recomendado.",
                "Typography divider 4",
                "Body regular / 14px / 400",
                "Texto de catalogo, filtros, precios secundarios y ayuda contextual.",
                "Typography divider 5",
                "Body small / 12px / 400",
                "Etiquetas, estados, metadatos y mensajes breves.",
                "Typography divider 6",
                "Button / 16px / 600",
                "Anadir al carrito"
              ]
            },
            {
              "name": "Spacing, Radius and Shadows",
              "type": "TEXT",
              "width": 520,
              "height": 36,
              "fill": "#212121"
            },
            {
              "name": "Spacing scale",
              "type": "FRAME",
              "width": 410,
              "height": 300,
              "fill": "#FFFFFF",
              "children": [
                "Spacing",
                "xs",
                "xs spacing sample",
                "4px",
                "sm",
                "sm spacing sample",
                "8px",
                "md",
                "md spacing sample",
                "16px",
                "lg",
                "lg spacing sample",
                "24px",
                "xl",
                "xl spacing sample",
                "32px",
                "xxl",
                "xxl spacing sample",
                "48px"
              ]
            },
            {
              "name": "Radius scale",
              "type": "FRAME",
              "width": 410,
              "height": 300,
              "fill": "#FFFFFF",
              "children": [
                "Radius",
                "small radius sample",
                "small",
                "4px",
                "medium radius sample",
                "medium",
                "8px",
                "large radius sample",
                "large",
                "12px",
                "pill radius sample",
                "pill",
                "24px",
                "Los radios mantienen una interfaz amable sin perder claridad en tarjetas, inputs y botones."
              ]
            },
            {
              "name": "Shadow examples",
              "type": "FRAME",
              "width": 408,
              "height": 300,
              "fill": "#FFFFFF",
              "children": [
                "Shadows",
                "card shadow sample",
                "card",
                "dropdown shadow sample",
                "dropdown",
                "button shadow sample",
                "button",
                "Usar elevacion solo para jerarquia funcional: tarjetas de producto, menus y acciones principales."
              ]
            },
            {
              "name": "Component Reference Grid",
              "type": "TEXT",
              "width": 520,
              "height": 36,
              "fill": "#212121"
            },
            {
              "name": "Component Navbar principal",
              "type": "FRAME",
              "width": 396,
              "height": 148,
              "fill": "#FFFFFF",
              "children": [
                "component icon surface",
                "component icon line 1",
                "component icon line 2",
                "Navbar principal",
                "Logo, enlaces Inicio, Catalogo, Carrito, Perfil y busqueda; menu hamburguesa en movil."
              ]
            },
            {
              "name": "Component CTA Button",
              "type": "FRAME",
              "width": 396,
              "height": 148,
              "fill": "#FFFFFF",
              "children": [
                "component icon surface",
                "component icon line 1",
                "component icon line 2",
                "CTA Button",
                "Variantes primario, secundario, outline y deshabilitado; tamanos pequeno, mediano y grande."
              ]
            },
            {
              "name": "Component Card de producto",
              "type": "FRAME",
              "width": 396,
              "height": 148,
              "fill": "#FFFFFF",
              "children": [
                "component icon surface",
                "component icon line 1",
                "component icon line 2",
                "Card de producto",
                "Imagen, nombre, precio, valoracion y boton Anadir al carrito con elevacion en hover."
              ]
            },
            {
              "name": "Component Input de formulario",
              "type": "FRAME",
              "width": 396,
              "height": 148,
              "fill": "#FFFFFF",
              "children": [
                "component icon surface",
                "component icon line 1",
                "component icon line 2",
                "Input de formulario",
                "Etiqueta flotante, borde redondeado y estados default, focus, error y deshabilitado."
              ]
            },
            {
              "name": "Component Footer",
              "type": "FRAME",
              "width": 396,
              "height": 148,
              "fill": "#FFFFFF",
              "children": [
                "component icon surface",
                "component icon line 1",
                "component icon line 2",
                "Footer",
                "Politicas, contacto, redes sociales y suscripcion a newsletter."
              ]
            },
            {
              "name": "Product and Domain Notes",
              "type": "TEXT",
              "width": 520,
              "height": 36,
              "fill": "#212121"
            },
            {
              "name": "Product domain notes",
              "type": "FRAME",
              "width": 1296,
              "height": 184,
              "fill": "#FFFFFF",
              "children": [
                "Direccion visual",
                "Diseno limpio, moderno y acogedor, con colores calidos y naturales. La jerarquia debe favorecer exploracion de catalogo, confianza de compra y proceso de checkout fluido.",
                "Contexto del producto",
                "Plataforma ecommerce exclusiva para productos de gatos: catalogo curado, carrito, pagos seguros, perfiles personalizados y panel admin para productos, pedidos, clientes y contenido.",
                "Imagenes y motion",
                "Fotografia de producto limpia y lifestyle con gatos. Iconos lineales de 2px. Transiciones suaves de 0.3s ease-in-out para hover, focus y cambios de estado."
              ]
            }
          ]
        }
      ]
    },
    {
      "page": "Inicio",
      "frames": [
        {
          "name": "Inicio - Ecommerce gatos",
          "type": "FRAME",
          "width": 1440,
          "height": 1830,
          "background": "#FFF8F0",
          "sections": [
            {
              "name": "Navbar principal background",
              "type": "RECTANGLE",
              "width": 1440,
              "height": 88,
              "fill": "#FFFFFF"
            },
            {
              "name": "Navbar divider",
              "type": "RECTANGLE",
              "width": 1440,
              "height": 1,
              "fill": "#E0E0E0"
            },
            {
              "name": "Logo mark",
              "type": "ELLIPSE",
              "width": 40,
              "height": 40,
              "fill": "#F28C28"
            },
            {
              "name": "Logo text",
              "type": "TEXT",
              "width": 250,
              "height": 28,
              "fill": "#212121"
            },
            {
              "name": "Nav Inicio",
              "type": "TEXT",
              "width": 70,
              "height": 22,
              "fill": "#D97A1E"
            },
            {
              "name": "Nav Catálogo de productos",
              "type": "TEXT",
              "width": 170,
              "height": 22,
              "fill": "#212121"
            },
            {
              "name": "Nav Detalle de producto",
              "type": "TEXT",
              "width": 150,
              "height": 22,
              "fill": "#212121"
            },
            {
              "name": "Nav Carrito de compras",
              "type": "TEXT",
              "width": 150,
              "height": 22,
              "fill": "#212121"
            },
            {
              "name": "Search input",
              "type": "RECTANGLE",
              "width": 170,
              "height": 40,
              "fill": "#FFFFFF"
            },
            {
              "name": "Search placeholder",
              "type": "TEXT",
              "width": 90,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Cart button bg",
              "type": "RECTANGLE",
              "width": 86,
              "height": 40,
              "fill": "#F28C28"
            },
            {
              "name": "Cart button label",
              "type": "TEXT",
              "width": 86,
              "height": 20,
              "fill": "#FFFFFF"
            },
            {
              "name": "Hero background panel",
              "type": "RECTANGLE",
              "width": 1280,
              "height": 420,
              "fill": "#FDE0B2"
            },
            {
              "name": "Screen title",
              "type": "TEXT",
              "width": 480,
              "height": 44,
              "fill": "#212121"
            },
            {
              "name": "Hero headline",
              "type": "TEXT",
              "width": 580,
              "height": 96,
              "fill": "#212121"
            },
            {
              "name": "Hero copy",
              "type": "TEXT",
              "width": 560,
              "height": 58,
              "fill": "#757575"
            },
            {
              "name": "Hero primary CTA bg",
              "type": "RECTANGLE",
              "width": 180,
              "height": 52,
              "fill": "#F28C28"
            },
            {
              "name": "Hero primary CTA label",
              "type": "TEXT",
              "width": 180,
              "height": 20,
              "fill": "#FFFFFF"
            },
            {
              "name": "Hero secondary CTA bg",
              "type": "RECTANGLE",
              "width": 150,
              "height": 52,
              "fill": "#FFFFFF"
            },
            {
              "name": "Hero secondary CTA label",
              "type": "TEXT",
              "width": 150,
              "height": 20,
              "fill": "#D97A1E"
            },
            {
              "name": "Hero image card",
              "type": "RECTANGLE",
              "width": 430,
              "height": 300,
              "fill": "#FFFFFF"
            },
            {
              "name": "Hero cat head",
              "type": "ELLIPSE",
              "width": 160,
              "height": 130,
              "fill": "#F7C77E"
            },
            {
              "name": "Hero cat body",
              "type": "ELLIPSE",
              "width": 260,
              "height": 110,
              "fill": "#F2B66D"
            },
            {
              "name": "Hero product bag",
              "type": "RECTANGLE",
              "width": 100,
              "height": 130,
              "fill": "#C8E6C9"
            },
            {
              "name": "Hero image label",
              "type": "TEXT",
              "width": 260,
              "height": 24,
              "fill": "#212121"
            },
            {
              "name": "Categorías title",
              "type": "TEXT",
              "width": 420,
              "height": 32,
              "fill": "#212121"
            },
            {
              "name": "Categorías subtitle",
              "type": "TEXT",
              "width": 420,
              "height": 24,
              "fill": "#757575"
            },
            {
              "name": "Categoría - Alimento",
              "type": "RECTANGLE",
              "width": 270,
              "height": 148,
              "fill": "#FFFFFF"
            },
            {
              "name": "Icono categoría Alimento",
              "type": "ELLIPSE",
              "width": 52,
              "height": 52,
              "fill": "#FDE0B2"
            },
            {
              "name": "Nombre categoría Alimento",
              "type": "TEXT",
              "width": 160,
              "height": 28,
              "fill": "#212121"
            },
            {
              "name": "Descripción categoría Alimento",
              "type": "TEXT",
              "width": 160,
              "height": 44,
              "fill": "#757575"
            },
            {
              "name": "CTA categoría Alimento",
              "type": "TEXT",
              "width": 150,
              "height": 22,
              "fill": "#D97A1E"
            },
            {
              "name": "Categoría - Juguetes",
              "type": "RECTANGLE",
              "width": 270,
              "height": 148,
              "fill": "#FFFFFF"
            },
            {
              "name": "Icono categoría Juguetes",
              "type": "ELLIPSE",
              "width": 52,
              "height": 52,
              "fill": "#C8E6C9"
            },
            {
              "name": "Nombre categoría Juguetes",
              "type": "TEXT",
              "width": 160,
              "height": 28,
              "fill": "#212121"
            },
            {
              "name": "Descripción categoría Juguetes",
              "type": "TEXT",
              "width": 160,
              "height": 44,
              "fill": "#757575"
            },
            {
              "name": "CTA categoría Juguetes",
              "type": "TEXT",
              "width": 150,
              "height": 22,
              "fill": "#D97A1E"
            },
            {
              "name": "Categoría - Higiene",
              "type": "RECTANGLE",
              "width": 270,
              "height": 148,
              "fill": "#FFFFFF"
            },
            {
              "name": "Icono categoría Higiene",
              "type": "ELLIPSE",
              "width": 52,
              "height": 52,
              "fill": "#E8F5E9"
            },
            {
              "name": "Nombre categoría Higiene",
              "type": "TEXT",
              "width": 160,
              "height": 28,
              "fill": "#212121"
            },
            {
              "name": "Descripción categoría Higiene",
              "type": "TEXT",
              "width": 160,
              "height": 44,
              "fill": "#757575"
            },
            {
              "name": "CTA categoría Higiene",
              "type": "TEXT",
              "width": 150,
              "height": 22,
              "fill": "#D97A1E"
            },
            {
              "name": "Categoría - Descanso",
              "type": "RECTANGLE",
              "width": 270,
              "height": 148,
              "fill": "#FFFFFF"
            },
            {
              "name": "Icono categoría Descanso",
              "type": "ELLIPSE",
              "width": 52,
              "height": 52,
              "fill": "#FCE4EC"
            },
            {
              "name": "Nombre categoría Descanso",
              "type": "TEXT",
              "width": 160,
              "height": 28,
              "fill": "#212121"
            },
            {
              "name": "Descripción categoría Descanso",
              "type": "TEXT",
              "width": 160,
              "height": 44,
              "fill": "#757575"
            },
            {
              "name": "CTA categoría Descanso",
              "type": "TEXT",
              "width": 150,
              "height": 22,
              "fill": "#D97A1E"
            },
            {
              "name": "Populares title",
              "type": "TEXT",
              "width": 420,
              "height": 32,
              "fill": "#212121"
            },
            {
              "name": "Populares subtitle",
              "type": "TEXT",
              "width": 520,
              "height": 24,
              "fill": "#757575"
            },
            {
              "name": "View catalog CTA bg",
              "type": "RECTANGLE",
              "width": 226,
              "height": 48,
              "fill": "#FFFFFF"
            },
            {
              "name": "View catalog CTA label",
              "type": "TEXT",
              "width": 226,
              "height": 20,
              "fill": "#D97A1E"
            },
            {
              "name": "Card de producto - Arena natural aglomerante",
              "type": "RECTANGLE",
              "width": 260,
              "height": 340,
              "fill": "#FFFFFF"
            },
            {
              "name": "Imagen producto - Arena natural aglomerante",
              "type": "RECTANGLE",
              "width": 228,
              "height": 152,
              "fill": "#FAFAFA"
            },
            {
              "name": "Producto visual Arena natural aglomerante 1",
              "type": "ELLIPSE",
              "width": 104,
              "height": 80,
              "fill": "#C8E6C9"
            },
            {
              "name": "Producto visual Arena natural aglomerante 2",
              "type": "ELLIPSE",
              "width": 56,
              "height": 56,
              "fill": "#FDE0B2"
            },
            {
              "name": "Etiqueta imagen Arena natural aglomerante",
              "type": "TEXT",
              "width": 196,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Nombre Arena natural aglomerante",
              "type": "TEXT",
              "width": 228,
              "height": 48,
              "fill": "#212121"
            },
            {
              "name": "Rating Arena natural aglomerante",
              "type": "TEXT",
              "width": 120,
              "height": 20,
              "fill": "#757575"
            },
            {
              "name": "Precio Arena natural aglomerante",
              "type": "TEXT",
              "width": 90,
              "height": 26,
              "fill": "#D97A1E"
            },
            {
              "name": "Añadir Arena natural aglomerante bg",
              "type": "RECTANGLE",
              "width": 228,
              "height": 44,
              "fill": "#F28C28"
            },
            {
              "name": "Añadir Arena natural aglomerante label",
              "type": "TEXT",
              "width": 228,
              "height": 20,
              "fill": "#FFFFFF"
            },
            {
              "name": "Card de producto - Rascador modular compacto",
              "type": "RECTANGLE",
              "width": 260,
              "height": 340,
              "fill": "#FFFFFF"
            },
            {
              "name": "Imagen producto - Rascador modular compacto",
              "type": "RECTANGLE",
              "width": 228,
              "height": 152,
              "fill": "#FAFAFA"
            },
            {
              "name": "Producto visual Rascador modular compacto 1",
              "type": "ELLIPSE",
              "width": 104,
              "height": 80,
              "fill": "#FDE0B2"
            },
            {
              "name": "Producto visual Rascador modular compacto 2",
              "type": "ELLIPSE",
              "width": 56,
              "height": 56,
              "fill": "#FDE0B2"
            },
            {
              "name": "Etiqueta imagen Rascador modular compacto",
              "type": "TEXT",
              "width": 196,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Nombre Rascador modular compacto",
              "type": "TEXT",
              "width": 228,
              "height": 48,
              "fill": "#212121"
            },
            {
              "name": "Rating Rascador modular compacto",
              "type": "TEXT",
              "width": 120,
              "height": 20,
              "fill": "#757575"
            },
            {
              "name": "Precio Rascador modular compacto",
              "type": "TEXT",
              "width": 90,
              "height": 26,
              "fill": "#D97A1E"
            },
            {
              "name": "Añadir Rascador modular compacto bg",
              "type": "RECTANGLE",
              "width": 228,
              "height": 44,
              "fill": "#F28C28"
            },
            {
              "name": "Añadir Rascador modular compacto label",
              "type": "TEXT",
              "width": 228,
              "height": 20,
              "fill": "#FFFFFF"
            },
            {
              "name": "Card de producto - Pienso salmón premium",
              "type": "RECTANGLE",
              "width": 260,
              "height": 340,
              "fill": "#FFFFFF"
            },
            {
              "name": "Imagen producto - Pienso salmón premium",
              "type": "RECTANGLE",
              "width": 228,
              "height": 152,
              "fill": "#FAFAFA"
            },
            {
              "name": "Producto visual Pienso salmón premium 1",
              "type": "ELLIPSE",
              "width": 104,
              "height": 80,
              "fill": "#E3F2FD"
            },
            {
              "name": "Producto visual Pienso salmón premium 2",
              "type": "ELLIPSE",
              "width": 56,
              "height": 56,
              "fill": "#FDE0B2"
            },
            {
              "name": "Etiqueta imagen Pienso salmón premium",
              "type": "TEXT",
              "width": 196,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Nombre Pienso salmón premium",
              "type": "TEXT",
              "width": 228,
              "height": 48,
              "fill": "#212121"
            },
            {
              "name": "Rating Pienso salmón premium",
              "type": "TEXT",
              "width": 120,
              "height": 20,
              "fill": "#757575"
            },
            {
              "name": "Precio Pienso salmón premium",
              "type": "TEXT",
              "width": 90,
              "height": 26,
              "fill": "#D97A1E"
            },
            {
              "name": "Añadir Pienso salmón premium bg",
              "type": "RECTANGLE",
              "width": 228,
              "height": 44,
              "fill": "#F28C28"
            },
            {
              "name": "Añadir Pienso salmón premium label",
              "type": "TEXT",
              "width": 228,
              "height": 20,
              "fill": "#FFFFFF"
            },
            {
              "name": "Card de producto - Varita interactiva plumas",
              "type": "RECTANGLE",
              "width": 260,
              "height": 340,
              "fill": "#FFFFFF"
            },
            {
              "name": "Imagen producto - Varita interactiva plumas",
              "type": "RECTANGLE",
              "width": 228,
              "height": 152,
              "fill": "#FAFAFA"
            },
            {
              "name": "Producto visual Varita interactiva plumas 1",
              "type": "ELLIPSE",
              "width": 104,
              "height": 80,
              "fill": "#FCE4EC"
            },
            {
              "name": "Producto visual Varita interactiva plumas 2",
              "type": "ELLIPSE",
              "width": 56,
              "height": 56,
              "fill": "#FDE0B2"
            },
            {
              "name": "Etiqueta imagen Varita interactiva plumas",
              "type": "TEXT",
              "width": 196,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Nombre Varita interactiva plumas",
              "type": "TEXT",
              "width": 228,
              "height": 48,
              "fill": "#212121"
            },
            {
              "name": "Rating Varita interactiva plumas",
              "type": "TEXT",
              "width": 120,
              "height": 20,
              "fill": "#757575"
            },
            {
              "name": "Precio Varita interactiva plumas",
              "type": "TEXT",
              "width": 90,
              "height": 26,
              "fill": "#D97A1E"
            },
            {
              "name": "Añadir Varita interactiva plumas bg",
              "type": "RECTANGLE",
              "width": 228,
              "height": 44,
              "fill": "#F28C28"
            },
            {
              "name": "Añadir Varita interactiva plumas label",
              "type": "TEXT",
              "width": 228,
              "height": 20,
              "fill": "#FFFFFF"
            },
            {
              "name": "Compra segura strip",
              "type": "RECTANGLE",
              "width": 1280,
              "height": 120,
              "fill": "#FFFFFF"
            },
            {
              "name": "Benefit 1 title",
              "type": "TEXT",
              "width": 280,
              "height": 24,
              "fill": "#212121"
            },
            {
              "name": "Benefit 1 copy",
              "type": "TEXT",
              "width": 300,
              "height": 40,
              "fill": "#757575"
            },
            {
              "name": "Benefit 2 title",
              "type": "TEXT",
              "width": 220,
              "height": 24,
              "fill": "#212121"
            },
            {
              "name": "Benefit 2 copy",
              "type": "TEXT",
              "width": 300,
              "height": 40,
              "fill": "#757575"
            },
            {
              "name": "Benefit 3 title",
              "type": "TEXT",
              "width": 240,
              "height": 24,
              "fill": "#212121"
            },
            {
              "name": "Benefit 3 copy",
              "type": "TEXT",
              "width": 320,
              "height": 40,
              "fill": "#757575"
            },
            {
              "name": "Testimonios title",
              "type": "TEXT",
              "width": 500,
              "height": 32,
              "fill": "#212121"
            },
            {
              "name": "Testimonio - María G.",
              "type": "RECTANGLE",
              "width": 360,
              "height": 178,
              "fill": "#FFFFFF"
            },
            {
              "name": "Texto testimonio María G.",
              "type": "TEXT",
              "width": 312,
              "height": 74,
              "fill": "#212121"
            },
            {
              "name": "Avatar María G.",
              "type": "ELLIPSE",
              "width": 42,
              "height": 42,
              "fill": "#C8E6C9"
            },
            {
              "name": "Nombre testimonio María G.",
              "type": "TEXT",
              "width": 200,
              "height": 22,
              "fill": "#212121"
            },
            {
              "name": "Rol testimonio María G.",
              "type": "TEXT",
              "width": 180,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Testimonio - Carlos R.",
              "type": "RECTANGLE",
              "width": 360,
              "height": 178,
              "fill": "#FFFFFF"
            },
            {
              "name": "Texto testimonio Carlos R.",
              "type": "TEXT",
              "width": 312,
              "height": 74,
              "fill": "#212121"
            },
            {
              "name": "Avatar Carlos R.",
              "type": "ELLIPSE",
              "width": 42,
              "height": 42,
              "fill": "#C8E6C9"
            },
            {
              "name": "Nombre testimonio Carlos R.",
              "type": "TEXT",
              "width": 200,
              "height": 22,
              "fill": "#212121"
            },
            {
              "name": "Rol testimonio Carlos R.",
              "type": "TEXT",
              "width": 180,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Testimonio - Lucía P.",
              "type": "RECTANGLE",
              "width": 360,
              "height": 178,
              "fill": "#FFFFFF"
            },
            {
              "name": "Texto testimonio Lucía P.",
              "type": "TEXT",
              "width": 312,
              "height": 74,
              "fill": "#212121"
            },
            {
              "name": "Avatar Lucía P.",
              "type": "ELLIPSE",
              "width": 42,
              "height": 42,
              "fill": "#C8E6C9"
            },
            {
              "name": "Nombre testimonio Lucía P.",
              "type": "TEXT",
              "width": 200,
              "height": 22,
              "fill": "#212121"
            },
            {
              "name": "Rol testimonio Lucía P.",
              "type": "TEXT",
              "width": 180,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Footer background",
              "type": "RECTANGLE",
              "width": 1440,
              "height": 1,
              "fill": "#FFF8F0"
            }
          ]
        }
      ]
    },
    {
      "page": "Catálogo de productos",
      "frames": [
        {
          "name": "Catálogo de productos - Desktop",
          "type": "FRAME",
          "width": 1440,
          "height": 1320,
          "background": "#FFF8F0",
          "sections": [
            {
              "name": "Navbar principal",
              "type": "FRAME",
              "width": 1440,
              "height": 88,
              "layout": "HORIZONTAL",
              "fill": "#FFFFFF",
              "children": [
                "Logo ecommerce de prueba new",
                "Navigation labels",
                "Search and cart actions"
              ]
            },
            {
              "name": "Hero catálogo",
              "type": "FRAME",
              "width": 1280,
              "height": 220,
              "layout": "HORIZONTAL",
              "fill": "#FDE0B2",
              "children": [
                "Hero copy",
                "Lifestyle product visual"
              ]
            },
            {
              "name": "Catalog content area",
              "type": "FRAME",
              "width": 1280,
              "height": 850,
              "layout": "HORIZONTAL",
              "fill": "#000000",
              "children": [
                "Filtros por categoría, precio y marca",
                "Listado de productos"
              ]
            },
            {
              "name": "Paginación y confianza de compra",
              "type": "FRAME",
              "width": 1280,
              "height": 70,
              "layout": "HORIZONTAL",
              "fill": "#000000",
              "children": [
                "Trust copy",
                "Paginación"
              ]
            }
          ]
        }
      ]
    },
    {
      "page": "Detalle de producto",
      "frames": [
        {
          "name": "Detalle de producto - Product Detail Screen",
          "type": "FRAME",
          "width": 1440,
          "height": 1640,
          "background": "#FFF8F0",
          "sections": [
            {
              "name": "Navbar principal background",
              "type": "RECTANGLE",
              "width": 1440,
              "height": 88,
              "fill": "#FFFFFF"
            },
            {
              "name": "Navbar bottom border",
              "type": "RECTANGLE",
              "width": 1440,
              "height": 1,
              "fill": "#E0E0E0"
            },
            {
              "name": "Logo mark",
              "type": "ELLIPSE",
              "width": 40,
              "height": 40,
              "fill": "#F28C28"
            },
            {
              "name": "Logo text",
              "type": "TEXT",
              "width": 260,
              "height": 28,
              "fill": "#212121"
            },
            {
              "name": "Nav label Inicio",
              "type": "TEXT",
              "width": 132,
              "height": 22,
              "fill": "#757575"
            },
            {
              "name": "Nav label Catálogo de productos",
              "type": "TEXT",
              "width": 155,
              "height": 22,
              "fill": "#757575"
            },
            {
              "name": "Nav label Detalle de producto",
              "type": "TEXT",
              "width": 142,
              "height": 22,
              "fill": "#F28C28"
            },
            {
              "name": "Nav label Carrito de compras",
              "type": "TEXT",
              "width": 132,
              "height": 22,
              "fill": "#757575"
            },
            {
              "name": "Active nav underline",
              "type": "RECTANGLE",
              "width": 132,
              "height": 3,
              "fill": "#F28C28"
            },
            {
              "name": "Search field",
              "type": "RECTANGLE",
              "width": 188,
              "height": 44,
              "fill": "#FAFAFA"
            },
            {
              "name": "Search placeholder",
              "type": "TEXT",
              "width": 120,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Search icon circle",
              "type": "ELLIPSE",
              "width": 13,
              "height": 13
            },
            {
              "name": "Search icon handle",
              "type": "VECTOR",
              "width": 8,
              "height": 8
            },
            {
              "name": "Cart icon container",
              "type": "RECTANGLE",
              "width": 52,
              "height": 44,
              "fill": "#FDE0B2"
            },
            {
              "name": "Cart icon",
              "type": "TEXT",
              "width": 36,
              "height": 16,
              "fill": "#D97A1E"
            },
            {
              "name": "Cart count bg",
              "type": "RECTANGLE",
              "width": 22,
              "height": 22,
              "fill": "#F28C28"
            },
            {
              "name": "Cart count label",
              "type": "TEXT",
              "width": 22,
              "height": 20,
              "fill": "#FFFFFF"
            },
            {
              "name": "Profile button bg",
              "type": "RECTANGLE",
              "width": 72,
              "height": 44,
              "fill": "#FFFFFF"
            },
            {
              "name": "Profile button label",
              "type": "TEXT",
              "width": 72,
              "height": 22,
              "fill": "#212121"
            },
            {
              "name": "Breadcrumb",
              "type": "TEXT",
              "width": 760,
              "height": 20,
              "fill": "#757575"
            },
            {
              "name": "Screen title",
              "type": "TEXT",
              "width": 640,
              "height": 44,
              "fill": "#212121"
            },
            {
              "name": "Free shipping promo bg",
              "type": "RECTANGLE",
              "width": 250,
              "height": 38,
              "fill": "#C8E6C9"
            },
            {
              "name": "Free shipping promo label",
              "type": "TEXT",
              "width": 250,
              "height": 20,
              "fill": "#388E3C"
            },
            {
              "name": "Product image background",
              "type": "RECTANGLE",
              "width": 600,
              "height": 520,
              "fill": "#FFFFFF"
            },
            {
              "name": "Warm product backdrop",
              "type": "RECTANGLE",
              "width": 516,
              "height": 452,
              "fill": "#FFF1DE"
            },
            {
              "name": "Rascador base",
              "type": "RECTANGLE",
              "width": 280,
              "height": 28,
              "fill": "#D8B07A"
            },
            {
              "name": "Rascador poste izquierdo",
              "type": "RECTANGLE",
              "width": 34,
              "height": 160,
              "fill": "#C79A62"
            },
            {
              "name": "Rascador poste derecho",
              "type": "RECTANGLE",
              "width": 34,
              "height": 210,
              "fill": "#C79A62"
            },
            {
              "name": "Plataforma felpa inferior",
              "type": "RECTANGLE",
              "width": 210,
              "height": 46,
              "fill": "#FDE0B2"
            },
            {
              "name": "Plataforma felpa superior",
              "type": "RECTANGLE",
              "width": 190,
              "height": 46,
              "fill": "#FDE0B2"
            },
            {
              "name": "Lifestyle cat silhouette",
              "type": "ELLIPSE",
              "width": 118,
              "height": 80,
              "fill": "#F7C891"
            },
            {
              "name": "Cat head",
              "type": "ELLIPSE",
              "width": 58,
              "height": 54,
              "fill": "#F7C891"
            },
            {
              "name": "Cat ear left",
              "type": "REGULAR_POLYGON",
              "width": 25,
              "height": 25,
              "fill": "#F7C891"
            },
            {
              "name": "Cat ear right",
              "type": "REGULAR_POLYGON",
              "width": 29,
              "height": 29,
              "fill": "#F7C891"
            },
            {
              "name": "Product zoom button",
              "type": "RECTANGLE",
              "width": 46,
              "height": 46,
              "fill": "#FFFFFF"
            },
            {
              "name": "Zoom icon handle",
              "type": "VECTOR",
              "width": 10,
              "height": 10
            },
            {
              "name": "Zoom icon circle",
              "type": "ELLIPSE",
              "width": 18,
              "height": 18
            },
            {
              "name": "Thumbnail Vista principal",
              "type": "RECTANGLE",
              "width": 124,
              "height": 96,
              "fill": "#FDE0B2"
            },
            {
              "name": "Thumbnail label Vista principal",
              "type": "TEXT",
              "width": 104,
              "height": 18,
              "fill": "#D97A1E"
            },
            {
              "name": "Thumbnail Detalle textura",
              "type": "RECTANGLE",
              "width": 124,
              "height": 96,
              "fill": "#FFFFFF"
            },
            {
              "name": "Thumbnail label Detalle textura",
              "type": "TEXT",
              "width": 104,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Thumbnail En uso",
              "type": "RECTANGLE",
              "width": 124,
              "height": 96,
              "fill": "#FFFFFF"
            },
            {
              "name": "Thumbnail label En uso",
              "type": "TEXT",
              "width": 104,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Thumbnail Medidas",
              "type": "RECTANGLE",
              "width": 124,
              "height": 96,
              "fill": "#FFFFFF"
            },
            {
              "name": "Thumbnail label Medidas",
              "type": "TEXT",
              "width": 104,
              "height": 18,
              "fill": "#757575"
            },
            {
              "name": "Product purchase panel",
              "type": "FRAME",
              "width": 640,
              "height": 640,
              "fill": "#FFFFFF",
              "children": [
                "Category pill bg",
                "Category pill label",
                "Product name",
                "Star rating",
                "Star rating",
                "Star rating",
                "Star rating",
                "Star rating",
                "Rating text",
                "Product short description",
                "Price",
                "Stock status",
                "Purchase divider",
                "Quantity label",
                "Quantity selector",
                "Quantity minus",
                "Quantity value",
                "Quantity plus",
                "Add to cart CTA bg",
                "Add to cart CTA label",
                "Checkout CTA bg",
                "Checkout CTA label",
                "Delivery card",
                "Delivery title",
                "Delivery body",
                "Care card",
                "Care title",
                "Care body"
              ]
            },
            {
              "name": "Product details section",
              "type": "FRAME",
              "width": 600,
              "height": 320,
              "fill": "#FFFFFF",
              "children": [
                "Details heading",
                "Details copy",
                "Feature dot",
                "Feature 0",
                "Feature dot",
                "Feature 1",
                "Feature dot",
                "Feature 2"
              ]
            },
            {
              "name": "Specifications section",
              "type": "FRAME",
              "width": 640,
              "height": 320,
              "fill": "#FFFFFF",
              "children": [
                "Specs heading",
                "Spec label 0",
                "Spec value 0",
                "Spec divider 1",
                "Spec label 1",
                "Spec value 1",
                "Spec divider 2",
                "Spec label 2",
                "Spec value 2",
                "Spec divider 3",
                "Spec label 3",
                "Spec value 3",
                "Spec divider 4",
                "Spec label 4",
                "Spec value 4"
              ]
            },
            {
              "name": "Reviews section",
              "type": "FRAME",
              "width": 810,
              "height": 250,
              "fill": "#FFFFFF",
              "children": [
                "Reviews heading",
                "Reviews summary",
                "Review card 0",
                "Reviewer 0",
                "Star rating",
                "Star rating",
                "Star rating",
                "Star rating",
                "Star rating",
                "Review body 0",
                "Review card 1",
                "Reviewer 1",
                "Star rating",
                "Star rating",
                "Star rating",
                "Star rating",
                "Star rating",
                "Review body 1"
              ]
            },
            {
              "name": "Related products section",
              "type": "FRAME",
              "width": 430,
              "height": 250,
              "fill": "#FFFFFF",
              "children": [
                "Related heading",
                "Related image 0",
                "Related name 0",
                "Related price 0",
                "Related add 0 bg",
                "Related add 0 label",
                "Related image 1",
                "Related name 1",
                "Related price 1",
                "Related add 1 bg",
                "Related add 1 label"
              ]
            },
            {
              "name": "Footer background",
              "type": "RECTANGLE",
              "width": 1440,
              "height": 60,
              "fill": "#212121"
            },
            {
              "name": "Footer brand",
              "type": "TEXT",
              "width": 240,
              "height": 22,
              "fill": "#FFFFFF"
            },
            {
              "name": "Footer links",
              "type": "TEXT",
              "width": 420,
              "height": 22,
              "fill": "#F5F5F5"
            }
          ]
        }
      ]
    },
    {
      "page": "Carrito de compras",
      "frames": [
        {
          "name": "Carrito de compras - Main Screen",
          "type": "FRAME",
          "width": 1440,
          "height": 1120,
          "background": "#FFF8F0",
          "sections": [
            {
              "name": "Navbar principal",
              "type": "FRAME",
              "width": 1145,
              "height": 88,
              "layout": "HORIZONTAL",
              "fill": "#FFFFFF",
              "children": [
                "Logo ecommerce de prueba new",
                "Navigation labels",
                "Search and cart actions"
              ]
            },
            {
              "name": "Header Carrito de compras",
              "type": "FRAME",
              "width": 1018,
              "height": 150,
              "layout": "HORIZONTAL",
              "fill": "#FFFFFF",
              "children": [
                "Hero copy",
                "Checkout secure signal"
              ]
            },
            {
              "name": "Cart content layout",
              "type": "FRAME",
              "width": 1296,
              "height": 600,
              "layout": "HORIZONTAL",
              "fill": "#000000",
              "children": [
                "Lista de productos en carrito",
                "Resumen y cupón"
              ]
            },
            {
              "name": "También te puede interesar",
              "type": "FRAME",
              "width": 1077,
              "height": 108,
              "layout": "HORIZONTAL",
              "fill": "#FFFFFF",
              "children": [
                "Recommended copy",
                "Card de producto - Snacks de salmón $8.90",
                "Card de producto - Fuente silenciosa $34.90",
                "Card de producto - Cepillo suave $12.50"
              ]
            },
            {
              "name": "Footer",
              "type": "FRAME",
              "width": 323,
              "height": 28,
              "layout": "HORIZONTAL",
              "fill": "#FFF8F0",
              "children": [
                "Footer Políticas",
                "Footer Contacto",
                "Footer Redes sociales",
                "Footer Newsletter"
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

## Figma MCP Artifacts

### get_metadata

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "get_metadata",
    "auth_required": false,
    "message": "Retrieved top-level Figma document metadata.",
    "figma": {
      "file_key": "oY8hz4bspBMipYIaxePe8E",
      "pages": [
        {
          "node_id": "0:1",
          "name": "Design System"
        }
      ],
      "metadata": "No nodeId was provided. Top-level pages of the document:\n- 0:1: Design System"
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```

### get_design_context

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "get_design_context",
    "auth_required": false,
    "message": "Retrieved React + TypeScript-oriented Figma design context for the Design System Overview frame.",
    "figma": {
      "file_key": "oY8hz4bspBMipYIaxePe8E",
      "file_url": "https://www.figma.com/design/oY8hz4bspBMipYIaxePe8E",
      "page": {
        "node_id": "0:1",
        "name": "Design System"
      },
      "main_frame": {
        "node_id": "2:2",
        "name": "Design System Overview",
        "width": 1440,
        "height": 2320
      },
      "context": {
        "frameworks": [
          "React"
        ],
        "languages": [
          "TypeScript"
        ],
        "implementation_target": "React + TypeScript + Tailwind CSS",
        "summary": "Design system overview for a responsive ecommerce product focused on cat products. Includes warm orange/green palette, Inter typography scale, spacing/radius/shadow examples, component reference cards, and product/domain notes.",
        "tokens": {
          "colors": {
            "primary": "#F28C28",
            "primary_dark": "#D97A1E",
            "primary_light": "#FDE0B2",
            "secondary": "#4CAF50",
            "secondary_dark": "#388E3C",
            "secondary_light": "#C8E6C9",
            "background": "#FFF8F0",
            "surface": "#FFFFFF",
            "text_primary": "#212121",
            "text_secondary": "#757575",
            "text_on_primary": "#FFFFFF",
            "error": "#D32F2F",
            "success": "#388E3C",
            "border": "#E0E0E0"
          },
          "typography": {
            "font_family": "Inter",
            "h1": "32px / 700",
            "h2": "24px / 600",
            "h3": "20px / 600",
            "h4": "18px / 500",
            "body_large": "16px / 400",
            "body_regular": "14px / 400",
            "body_small": "12px / 400",
            "button": "16px / 600"
          },
          "spacing": {
            "xs": "4px",
            "sm": "8px",
            "md": "16px",
            "lg": "24px",
            "xl": "32px",
            "xxl": "48px"
          },
          "radius": {
            "small": "4px",
            "medium": "8px",
            "large": "12px",
            "pill": "24px"
          }
        },
        "components": [
          "Navbar principal",
          "CTA Button",
          "Card de producto",
          "Input de formulario",
          "Footer"
        ],
        "asset_urls": {
          "typography_divider": "https://www.figma.com/api/mcp/asset/d832c406-9107-40ae-8bdb-10d97ef7dcf5"
        }
      }
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```

### get_variable_defs

```json
{
  "success": false,
  "result": {
    "success": false,
    "action": "get_variable_defs",
    "auth_required": false,
    "message": "Figma get_variable_defs could not return variables because no layer is selected in the file. Select a layer or provide a node_id and retry.",
    "figma": {
      "file_key": "oY8hz4bspBMipYIaxePe8E",
      "file_url": "https://www.figma.com/design/oY8hz4bspBMipYIaxePe8E",
      "debug_uuid": "62dcb2cc-f6b0-46fb-b21f-ac06412edfb2",
      "variables": []
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null,
  "error": "Figma get_variable_defs could not return variables because no layer is selected in the file. Select a layer or provide a node_id and retry."
}
```

### get_code_connect_map

```json
{
  "success": false,
  "result": {
    "success": false,
    "action": "get_code_connect_map",
    "auth_required": false,
    "message": "Code Connect map could not be retrieved: the authenticated Figma account needs a Developer seat in an Organization or Enterprise plan to access Code Connect.",
    "figma": {
      "file_key": "oY8hz4bspBMipYIaxePe8E",
      "file_url": "https://www.figma.com/design/oY8hz4bspBMipYIaxePe8E",
      "debug_uuid": "a1888b32-97c5-4de1-b147-849d1edca137",
      "code_connect_map": {}
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null,
  "error": "Code Connect map could not be retrieved: the authenticated Figma account needs a Developer seat in an Organization or Enterprise plan to access Code Connect."
}
```

### get_screenshot

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "get_screenshot",
    "auth_required": false,
    "message": "Screenshot generated for the Design System Overview frame.",
    "figma": {
      "file_key": "oY8hz4bspBMipYIaxePe8E",
      "node_id": "2:2",
      "node_name": "Design System Overview",
      "image_url": "https://www.figma.com/api/mcp/asset/92825c9e-5534-43a7-bf25-944ec9277a17",
      "width": 1272,
      "height": 2048,
      "format": "png",
      "original_width": 1440,
      "original_height": 2320
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```

### create_design_system_rules

```json
{
  "success": true,
  "result": {
    "success": true,
    "action": "create_design_system_rules",
    "auth_required": false,
    "message": "Generated React + TypeScript + Tailwind CSS design system implementation rules for the Figma file.",
    "figma": {
      "file_key": "oY8hz4bspBMipYIaxePe8E",
      "file_url": "https://www.figma.com/design/oY8hz4bspBMipYIaxePe8E",
      "rules": "Use the Figma file as the source of truth for visual hierarchy, spacing, color, typography, component states, and responsive behavior. Implement screens in React with TypeScript and Tailwind CSS. Prefer semantic React components mapped to visible Figma components and sections. Translate Figma color, typography, spacing, radius, and shadow tokens into Tailwind theme tokens or CSS variables before using raw values. Preserve page titles, navigation labels, CTAs, content order, and component naming from the design. Use Tailwind utility classes for layout, spacing, typography, and states, but extract repeated UI patterns into typed reusable components. Match desktop, tablet, and mobile layouts by preserving content and changing only density, wrapping, and layout structure. Use accessible HTML semantics, keyboard-focus states, aria labels where needed, and maintain sufficient contrast. Treat generated Figma code as reference only; adapt it to the project architecture and existing component conventions.",
      "suggested_path": "docs/design-system-rules.md"
    }
  },
  "auth_required": false,
  "provider": "codex",
  "return_code": 0,
  "model": null
}
```