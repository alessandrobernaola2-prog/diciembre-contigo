# Diciembre Contigo · Para Ivone 💌

Calendario interactivo de cumpleaños y adviento (**1 al 24 de diciembre**), diseñado con estética de papelería artesanal en tonos crema, borgoña profundo y dorado antiguo.

## Estructura del proyecto

```text
diciembre-contigo/
├── index.html                  # Estructura principal y modal de lectura
├── css/
│   └── styles.css              # Diseño editorial mobile-first y animaciones
├── js/
│   └── app.js                  # Lógica de zona horaria (America/Lima), localStorage y confeti
├── data/
│   └── letters.js              # 👈 ÚNICO ARCHIVO A EDITAR (tus 24 cartas + cartas de amigos)
├── assets/
│   └── fotos/                  # Carpeta opcional para tus fotografías
├── .nojekyll                   # Despliegue directo en GitHub Pages
└── .github/workflows/deploy.yml# Workflow automático opcional de GitHub Pages
```

## Cómo personalizar tus cartas

Abre **`data/letters.js`** y edita:
1. **`window.ADVENT_CONFIG`**: Textos de portada, remitente y zona horaria (`America/Lima`).
2. **`window.FRIEND_LETTERS`**: Todas las cartas escritas por los amigos de Ivone para el **1 de diciembre**.
3. **`window.ADVENT_LETTERS`**: Tus 24 cartas del **1 al 24 de diciembre** (`dia`, `titulo`, `autor`, `mensaje`, `foto` opcional y `cancion` opcional de Spotify o YouTube).

## Modo Vista Previa Oculto (para probar antes de enviárselo)

Agrega estos parámetros al final de la URL (el modo vista previa usa almacenamiento separado para no alterar el progreso real):

- **Desbloquear los 24 días:** `?preview=true`
- **Simular su cumpleaños (1 de diciembre):** `?date=2026-12-01`
- **Simular cruce de medianoche en vivo (faltando 8 segundos):** `?date=2026-11-30T23:59:52`
- **Simular mitad de mes:** `?date=2026-12-12`

## Publicar en GitHub Pages en 2 minutos

1. Crea un repositorio nuevo y vacío en GitHub llamado **`diciembre-contigo`** (sin marcar README ni .gitignore).
2. En tu terminal, dentro de esta carpeta, conecta y sube el código:

```powershell
git remote add origin https://github.com/TU-USUARIO/diciembre-contigo.git
git push -u origin main
```

3. En GitHub, entra a **Settings → Pages**:
   - En **Source**, elige **Deploy from a branch** → rama **`main`** (`/(root)`) y guarda *(o elige **GitHub Actions**, ya incluido en `.github/workflows/deploy.yml`)*.
   - En ~1 minuto quedará publicado en `https://TU-USUARIO.github.io/diciembre-contigo/`.
