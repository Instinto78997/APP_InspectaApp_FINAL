# InspectaApp
Aplicación móvil de inspecciones con evidencia. Ionic, Angular standalone, TypeScript y Capacitor.

Inspector: Henry Menendez. Carné: 202302200. Sufijo del código: 2200.
API móvil por USB: http://127.0.0.1:3000/api con adb reverse tcp:3000 tcp:3000. Si usas Wi-Fi, configura en src/environments/environment.ts la IP de esta PC.
Acceso local: consulta SEED_EMAIL y SEED_PASSWORD en Backend/.env.

## Ejecutar
1. Inicia PostgreSQL y el backend desde la carpeta Backend (npm run dev).
2. Para la web, ejecuta npm start.
3. Para Android: npm run build, npx cap sync android, luego cd android y .\gradlew.bat assembleDebug.
4. APK: android\app\build\outputs\apk\debug\app-debug.apk.

La PC y el móvil deben estar en la misma red Wi-Fi. Para producción usa HTTPS y cambia src/environments/environment.prod.ts.

## Evidencia
La cámara Capacitor toma fotos optimizadas a calidad 72 y ancho máximo 1280. Se envían como JPEG multipart/form-data. Se permiten 1–3 fotos; la severidad crítica exige dos.

