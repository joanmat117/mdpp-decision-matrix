# MDPP - Matriz de Decisión de Promedio Ponderado

![MDPP Screenshot](screenshot.png)

Una herramienta web simple e interactiva para tomar decisiones complejas mediante la metodología de Matriz de Decisión de Promedio Ponderado. Permite comparar múltiples opciones evaluando factores ponderados y obteniendo una puntuación numérica que indica la mejor alternativa.

## Características

- ✅ Compara entre **2 y 10 opciones** simultáneamente
- ✅ Agrega **factores ilimitados** con sus respectivos pesos (1-10)
- ✅ Puntúa cada opción por factor (0-10)
- ✅ Cálculo automático de promedios ponderados
- ✅ Identifica visualmente la opción recomendada
- ✅ Editable en tiempo real (nombres de opciones y factores)
- ✅ Botón de ejemplo genérico para comenzar rápido
- ✅ Modal de ayuda explicativa
- ✅ **Completamente responsive** (móvil, tablet y desktop)
- ✅ Sin dependencias pesadas (solo TailwindCSS + Font Awesome)

## Tecnologías utilizadas

- HTML5
- CSS3 (con TailwindCSS)
- JavaScript vanilla (sin frameworks)
- Font Awesome 6 para iconos

## Cómo usar

1. Define las **opciones** que quieres comparar (ej. carreras, ciudades, inversiones)
2. En cada fila, escribe un **factor importante** (ej. costo, calidad, ubicación)
3. Asigna un **peso (1-10)** a cada factor según su importancia para ti
4. Puntúa cada opción **del 0 al 10** según cómo se comporta en ese factor
5. Haz clic en **Calcular** para ver la puntuación total de cada opción
6. La opción con **mayor puntuación** es la más recomendada

## Estructura del proyecto

```
mdpp-decision-matrix/
├── index.html          # Estructura principal de la aplicación
├── styles.css          # Estilos personalizados y responsividad
├── script.js           # Lógica de la matriz y cálculos
└── README.md           # Este archivo
```

## Instalación y uso local

1. Clona el repositorio:
```bash
git clone https://github.com/joanmat117/mdpp-decision-matrix.git
```

2. Abre el archivo `index.html` en tu navegador web

No requiere instalación adicional ni servidor.

## Ejemplo de uso

**Decisión: ¿Qué carrera estudiar?**

| Factor | Peso | Ingeniería | Medicina | Derecho |
|--------|------|------------|----------|---------|
| Costo / Beca | 9 | 9 | 5 | 7 |
| Contenido interesante | 10 | 8 | 7 | 6 |
| Duración | 5 | 8 | 6 | 7 |

**Resultado:** Ingeniería obtiene mayor puntuación.

## Demo en vivo

https://mdpp-decision-matrix.vercel.app

## Licencia

MIT

## Autor

Joan Matias

---

_La MDPP es una herramienta subjetiva pero efectiva para visualizar tus prioridades y tomar decisiones más informadas._
