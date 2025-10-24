# 🫁 Academia Cortex - Respiración Somática

## Descripción
Aplicación de meditación y respiración somática coherente con guía de audio y controles de volumen independientes.

## ✨ Características Implementadas

### 1. Contador de Preparación
- **Duración:** 1 minuto 10 segundos (1:10) en cuenta regresiva
- **Función:** Da tiempo al usuario para prepararse antes de iniciar la sesión de respiración
- **Comportamiento:** Al finalizar la cuenta regresiva, comienza automáticamente la sesión de respiración

### 2. Sesión de Respiración
- **Patrón:** 5 segundos inhalación - 5 segundos exhalación
- **Indicadores visuales:**
  - Círculo que se expande durante la inhalación
  - Círculo que se contrae durante la exhalación
  - Texto "INHALA" / "EXHALA" con efecto pulsante
  - Contador de tiempo por fase (5s, 4s, 3s, 2s, 1s)
- **Contador de respiraciones:** Muestra cuántas respiraciones completas se han realizado

### 3. Audios Integrados

#### Audio de Meditación Guiada
- **Archivo:** RESPIRACION_SOMATICA.mp3
- **Reproducción:** Se inicia automáticamente cuando comienza la sesión de respiración (después del contador de 1:10)
- **Control de volumen:** Control deslizante independiente (0-100%)
- **Icono:** 🎵 Meditación Guiada

#### Audios de Respiración
- **Inhalación:** inala.mp3 (se reproduce durante los 5 segundos de inhalación)
- **Exhalación:** exala.mp3 (se reproduce durante los 5 segundos de exhalación)
- **Control de volumen:** Control deslizante independiente para ambos audios (0-100%)
- **Icono:** 🫁 Inhala / Exhala

### 4. Controles de la Aplicación

#### Botón INICIAR
- Inicia el contador de preparación de 1:10
- Cambia a "PAUSAR" durante la sesión

#### Botón PAUSAR
- Pausa tanto el contador de preparación como la sesión de respiración
- Pausa todos los audios
- Cambia a "CONTINUAR" cuando está pausado

#### Botón REINICIAR
- Detiene completamente la sesión
- Reinicia todos los contadores a cero
- Detiene y reinicia todos los audios
- Se activa solo cuando hay una sesión en progreso o pausada

### 5. Elementos Visuales
- **Logo:** Academia Cortex (logo-07.png)
- **Título:** "ACADEMIA CORTEX"
- **Subtítulo:** "Respiración Somática"
- **Diseño:** Gradiente morado (tema relajante)
- **Responsive:** Adaptado para móviles y tablets

## 📱 Cómo Usar la Aplicación

### Paso 1: Preparación
1. Abre la aplicación en tu navegador
2. Ajusta los controles de volumen según tu preferencia:
   - Control superior: volumen de la meditación guiada
   - Control inferior: volumen de las instrucciones de respiración (inhala/exhala)

### Paso 2: Iniciar Sesión
1. Haz clic en el botón **"INICIAR"**
2. Aparecerá un contador de 1:10 minutos
3. Usa este tiempo para ponerte cómodo, cerrar los ojos y prepararte mentalmente

### Paso 3: Respiración Guiada
1. Cuando termine el contador, comenzará automáticamente la sesión
2. El audio de meditación guiada (RESPIRACION_SOMATICA.mp3) empezará a reproducirse
3. Sigue las instrucciones visuales y de audio:
   - Cuando veas "INHALA" y escuches el audio: inhala por la nariz durante 5 segundos
   - Cuando veas "EXHALA" y escuches el audio: exhala por la nariz durante 5 segundos
4. El círculo te ayudará visualmente:
   - Se expande = inhalar
   - Se contrae = exhalar

### Paso 4: Control Durante la Sesión
- **Pausar:** Haz clic en "PAUSAR" si necesitas detener temporalmente
- **Continuar:** Haz clic en "CONTINUAR" para reanudar desde donde pausaste
- **Reiniciar:** Haz clic en "REINICIAR" para volver al inicio

## 🎯 Beneficios de la Respiración Somática

- Reduce el estrés y la ansiedad
- Mejora la concentración
- Regula el sistema nervioso
- Aumenta la conexión mente-cuerpo
- Mejora la calidad del sueño
- Promueve la relajación profunda

## 🎨 Tecnología Utilizada

- **Frontend:** React.js
- **Estilos:** CSS3 con animaciones y transiciones suaves
- **Audio:** HTML5 Audio API
- **Diseño:** Responsive y adaptado para todos los dispositivos

## 📂 Archivos de Audio Incluidos

Todos los archivos de audio están ubicados en `/app/frontend/public/assets/audio/`:

1. **RESPIRACION_SOMATICA.mp3** - Audio de meditación guiada (9.3 MB)
   - Fuente: Dropbox (https://www.dropbox.com/scl/fi/ue2xqdpt1vcjifgwav06z/RESPIRACION-SOMATICA.MP3)
2. **inala.mp3** - Instrucción de inhalación (85 KB)
   - Fuente: Dropbox (https://www.dropbox.com/scl/fi/ycrq9e6r2jxsoomsgrss4/inala.MP3)
3. **exala.mp3** - Instrucción de exhalación (99 KB)
   - Fuente: Dropbox (https://www.dropbox.com/scl/fi/wozo3boatr88a3qj3ofla/exala.MP3)

Los audios se descargan automáticamente desde Dropbox durante el despliegue de la aplicación.

## 🖼️ Diseño Visual

### Logo y Título
- **Posición del Logo:** A la izquierda del título
- **Texto:** "ACADEMIA" y "CORTEX" (uno debajo del otro)
- **Ubicación del archivo:** `/app/frontend/public/assets/images/logo.png`

### Flor de la Vida
El símbolo de respiración utiliza el patrón de la **Flor de la Vida**, un símbolo geométrico sagrado compuesto por círculos superpuestos:
- **Estado normal (exhalación):** Tamaño base
- **Estado de inhalación:** Se expande a 1.6x su tamaño original
- **Animación:** Transición suave de 5 segundos
- **Efectos visuales:** Brillo y sombras que aumentan durante la inhalación

## ⚙️ Configuración Técnica

### Volúmenes Predeterminados
- Meditación Guiada: 50%
- Inhala/Exhala: 50%

### Tiempos
- Contador de preparación: 70 segundos (1:10)
- Fase de inhalación: 5 segundos
- Fase de exhalación: 5 segundos
- Ciclo completo: 10 segundos

### Comportamiento del Audio
- **Autoplay:** El audio de meditación se reproduce automáticamente al iniciar la sesión
- **Loop de respiración:** Los audios de inhala/exhala se reproducen en cada ciclo
- **Sincronización:** Los audios están sincronizados con las animaciones visuales

## 🔧 Solución de Problemas

### El audio no se reproduce
- Asegúrate de que tu navegador permita la reproducción automática de audio
- Verifica que el volumen del sistema no esté silenciado
- Intenta hacer clic en cualquier parte de la página antes de iniciar (algunos navegadores requieren interacción del usuario)

### La animación no se ve suave
- Cierra otras pestañas del navegador para liberar recursos
- Verifica que tu navegador esté actualizado

### Los controles de volumen no responden
- Refresca la página
- Verifica que los archivos de audio estén correctamente cargados

## 📞 Soporte

Para cualquier duda o problema con la aplicación, contacta a Academia Cortex.

---

**Versión:** 1.0  
**Fecha:** Octubre 2024  
**Desarrollado para:** Academia Cortex
