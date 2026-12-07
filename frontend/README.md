# Frontend de Clínica Serena

Portal de pacientes desarrollado con React, TypeScript y Vite. La paleta visual está definida en [PALETA.md](./PALETA.md) y sus variables se declaran al inicio de `src/styles.css`.

## Desarrollo local

Requisitos: Node.js 20.19+ o 22.12+, pnpm 10+ y la API iniciada en `http://localhost:8080`.

```powershell
pnpm install
pnpm dev
```

Vite abre el portal en `http://localhost:5173` y reenvía las rutas `/api` a `http://localhost:8081`. Puedes cambiar ese destino con `VITE_API_PROXY_TARGET` en `.env.local`.

## Construcción

```powershell
pnpm build
pnpm preview
```

Para apuntar a otra URL de API, copia `.env.example` como `.env.local`, configura `VITE_API_URL` y vuelve a compilar. Cuando frontend y API se sirvan desde orígenes distintos, configura `CLINICA_CORS_ORIGINS` en Quarkus con el origen exacto del frontend.

## Conexión actual

- Inicio de sesión y cierre con token Bearer.
- Carga de citas propias, perfil, consultas, alergias y antecedentes.
- Cancelación de una cita desde el portal.
- Edición del perfil propio.
- Solicitud de recuperación de contraseña y formulario para confirmar el token recibido por correo. La URL base de recuperación del backend apunta al puerto Vite local por defecto.
- La creación de una cuenta requiere que el paciente ya tenga un perfil registrado por recepción, tal como exige `/api/auth/register`.
- La reserva en línea queda pendiente de rutas de lectura para que pacientes consulten profesionales, sedes, consultorios y disponibilidad. El portal dirige esa acción a recepción hasta que el backend exponga esos datos con autorización de paciente.

Los errores de red o permisos se muestran en la interfaz y ofrecen una acción para reintentar, sin crear datos de demostración en el perfil de una persona.
