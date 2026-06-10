# ⚽ Mundial 2026 - App En Vivo

Aplicación interactiva para seguir todos los partidos del Mundial 2026 con:
- 📅 Fechas, horarios y banderas de todos los equipos
- 🔴 Resultados y estado de partidos en vivo
- 📺 Canales de transmisión para Argentina y México
- 🔄 Actualización automática cada 30 segundos
- 📱 Diseño responsive para cualquier dispositivo

## 🚀 Características

✅ **Actualización en Vivo**: Los resultados se actualizan automáticamente cada 30 segundos
✅ **Búsqueda de Equipos**: Filtra por equipos específicos
✅ **Filtros Inteligentes**: Todos, En Vivo, Próximos, Finalizados
✅ **Canales de Transmisión**: Enlaces directos a TyC Sports, Televisa, ViX, etc.
✅ **Totalmente Responsive**: Funciona en desktop, tablet y móvil
✅ **Pública y Accesible**: Cualquiera puede acceder desde cualquier dispositivo

## 📋 Contenido

- Todos los 104 partidos del Mundial 2026
- Fase de Grupos (16 grupos de 3 equipos)
- Fases Eliminatorias (Octavos, Cuartos, Semis, Final)
- Información de estadios
- Horarios actualizados

## 🌐 Canales de Transmisión

### 🇦🇷 Argentina
- TyC Sports
- TV Pública
- TyC Sports Play (Streaming)

### 🇲🇽 México
- Televisa
- TV Azteca
- ViX (Streaming Gratis)

### 🇺🇸 Estados Unidos
- FOX / FS1
- Telemundo / Universo
- Peacock / FOX Sports App

## 💻 Instalación

### Opción 1: Solo Frontend (Más Simple)
```bash
# No requiere instalación
# Solo abre index.html en tu navegador
```

### Opción 2: Con Backend (Datos en Vivo Reales)
```bash
# Instalar dependencias
npm install

# Configurar tu API key en .env
cp .env.example .env
# Edita .env y agrega tu clave de Football-Data.org

# Ejecutar servidor
npm start
```

## 🔑 Obtener API Key

1. Ve a https://www.football-data.org/
2. Regístrate gratuitamente
3. Obtén tu API key
4. Pégala en el archivo `.env`

## 🌐 Despliegue (Vercel - Recomendado)

### Pasos:
1. Ve a https://vercel.com
2. Conecta tu repositorio de GitHub
3. Vercel desplegará automáticamente
4. Comparte el link público

**Resultado**: Tu app estará disponible en una URL pública que funciona en cualquier dispositivo.

## 📱 Uso

1. **Buscar Equipo**: Escribe el nombre del equipo en la barra de búsqueda
2. **Filtrar**: Usa los botones para ver todos, en vivo, próximos o finalizados
3. **Ver Canales**: Haz clic en los links para acceder a los canales de transmisión
4. **Actualizaciones**: Los datos se actualizan automáticamente cada 30 segundos

## 📊 Estructura de Datos

Cada partido contiene:
- Fecha y hora
- Equipos con banderas
- Fase de la competencia
- Estadio
- Resultado (cuando está disponible)
- Canales de transmisión
- Estado (Próximo, En Vivo, Finalizado)

## 🛠️ Tecnologías Usadas

- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Backend**: Node.js, Express.js
- **API**: Football-Data.org
- **Hosting**: Vercel / Netlify
- **Estilos**: CSS moderno con gradientes y animaciones

## 📝 Creado por

**Rodrigo Cejas**

## 📄 Licencia

MIT

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Siéntete libre de hacer un fork y enviar un pull request.

---

**¡Disfruta el Mundial 2026!** ⚽🌍
