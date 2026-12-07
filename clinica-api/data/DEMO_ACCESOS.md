# Datos de demostración en MariaDB

Los registros que se describen aquí se cargaron mediante la API del backend en la base MariaDB remota configurada para la aplicación. Los perfiles y datos clínicos son ficticios. El administrador ya existía en esa base.

## Accesos

| Perfil | Correo | Contraseña |
|---|---|---|
| Administrador | `admin@clinica.local` | `CambiaEstaClave123!` |
| Recepción | `recepcion.demo@clinica.local` | `PersonalDemo2026!` |
| Farmacia | `farmacia.demo@clinica.local` | `PersonalDemo2026!` |
| Dra. Valentina Ríos | `dra.valentina@clinica.local` | `PersonalDemo2026!` |
| Dr. Mateo Ariza | `dr.mateo@clinica.local` | `PersonalDemo2026!` |
| Dra. Camila Torres | `dra.camila@clinica.local` | `PersonalDemo2026!` |
| Paciente ficticia Ana María Rojas | `ana.rojas@example.com` | `PacienteDemo2026!` |
| Otros 9 pacientes ficticios | `julian.pardo`, `lucia.benitez`, `samuel.cardenas`, `sofia.montoya`, `nicolas.pena`, `elena.marquez`, `andres.suarez`, `maria.ospina`, `carlos.rincon` + `@example.com` | `PacienteDemo2026!` |

Las contraseñas repetidas son deliberadas para facilitar una presentación. No uses estas cuentas ni contraseñas fuera de la base de demostración.

## Contenido cargado

- 1 clínica, 2 sedes, 6 consultorios, horarios semanales, 1 festivo y 1 aviso para pacientes.
- 4 especialidades y 4 servicios con precios en COP.
- 3 médicos, además de cuentas de recepción y farmacia. La cuenta administradora ya existía.
- 10 pacientes ficticios con cuentas de portal.
- 10 citas para el 14 de diciembre de 2026: 6 solicitadas, 3 confirmadas y 1 en consulta.
- 1 encuentro clínico visible en el portal, con signos vitales, alergia, antecedente, orden de examen con resultado y fórmula.
- 4 medicamentos, 4 lotes, 1 movimiento de salida, y alertas de bajo inventario y próximo vencimiento.
- 1 factura pagada de COP 168.000 y 1 solicitud de lista de espera.

El resumen está en `demo-seed-complete.json`. Durante la carga, el mailer estuvo en modo simulado; no se enviaron correos reales. Para iniciar luego el backend conectado a MariaDB, ejecuta `scripts/iniciar-api-remota.ps1`. El script solicita la contraseña de la base sin guardarla en el repositorio.
