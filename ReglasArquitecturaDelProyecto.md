# Reglas de Arquitectura y Estándares de Ingeniería - Backoffice (Grado Bancario)

Este documento define las reglas inquebrantables de arquitectura, tipado, manejo de errores, estado y estilos para el proyecto. Cualquier Pull Request, módulo nuevo o refactorización debe cumplir el 100% de estos lineamientos antes de pasar a producción.

---

## 1. Arquitectura Modular Basada en Dominios (Feature-Sliced)

El proyecto prohíbe la organización por pantallas sueltas (`screens/`) y exige el agrupamiento por **Dominios de Negocio (`features/`)**. Todo lo que pertenece a un mismo contexto transaccional o de negocio vive junto.

### Estructura Oficial del Proyecto

```text
├── .env                          # Variables de entorno (SIEMPRE en la raíz, NUNCA en src/)
├── src/
│   ├── app/                      # Núcleo de inicialización de la aplicación
│   │   ├── router.tsx            # Enrutador global (consume rutas de features)
│   │   ├── providers.tsx         # Contextos de seguridad, sesión y proveedores globales
│   │   └── store/                # Estado global transversal (ej. Auth, Permisos RBAC)
│   │
│   ├── components/               # UI Kit Global (Design System puro y agnóstico al negocio)
│   │   ├── ui/                   # Átomos: Button, Input, Modal, Table, Badge, Select
│   │   └── layout/               # Sidebar, Topbar, PageContainer, AuthGuardLayout
│   │
│   ├── config/                   # Constantes del sistema, validación de variables de entorno
│   ├── hooks/                    # Hooks 100% agnósticos al negocio (useDebounce, usePagination)
│   ├── lib/                      # Clientes configurados (httpClient, logger, validadores)
│   ├── types/                    # Contratos globales (ApiResponse<T>, PaginatedResult<T>, ApiError)
│   ├── utils/                    # Funciones puras deterministas (formateo de moneda, fechas, cn)
│   │
│   └── features/                 # Módulos de Dominio de Negocio (Aislados)
│       ├── payments/             # Ejemplo: Dominio de Pagos (Agrupa Lista, Detalle, Reembolsos)
│       │   ├── api/              # Servicios HTTP exclusivos de pagos
│       │   ├── components/       # Componentes exclusivos del dominio de pagos
│       │   ├── hooks/            # Lógica de negocio y controladores de vista de pagos
│       │   ├── pages/            # Vistas de página (PaymentsPage.tsx, PaymentDetailPage.tsx)
│       │   ├── store/            # Estado local del módulo (si requiere persistencia en memoria)
│       │   ├── types/            # Contratos, DTOs y modelos exclusivos de pagos
│       │   ├── utils/            # Cálculos o validadores específicos de pagos
│       │   ├── routes.tsx        # Definición de sub-rutas con validación de roles
│       │   └── index.ts          # API Pública del módulo (Barrel file controlado)
│       │
│       ├── users/                # Agrupa Users, UserDetail, AdminUsers
│       ├── roles/
│       ├── coins/
│       ├── campaigns/
│       ├── reports/
│       └── videocalls/
```

---

## 2. Regla de Dependencia Unidireccional (Aislamiento Estricto)

Para evitar acoplamiento circular y garantizar que el sistema escale sin efectos colaterales:

1. **Flujo de Importación Permitido:**
   `utils / types / config` $\rightarrow$ `components / hooks / lib` $\rightarrow$ `features/*` $\rightarrow$ `app/*`
2. **Prohibición de Importación Inversa:** Ningún archivo dentro de `src/components/`, `src/hooks/` o `src/utils/` puede importar absolutamente nada que provenga de `src/features/`.
3. **Aislamiento entre Features (Cross-Feature Import):** Un módulo (ej. `features/payments`) **TIENE PROHIBIDO** importar archivos internos de otro módulo (ej. `features/users/components/UserAvatar.tsx`).
   * *Solución A:* Si el recurso solo expone datos de lectura, debe importarse únicamente desde el punto de entrada público (`features/users/index.ts`).
   * *Solución B:* Si el componente o utilidad se vuelve transversal a más de dos módulos, se promueve a `src/components/` o `src/utils/`.
4. **Prohibición de carpeta `helpers/`:** Queda eliminada la carpeta `helpers/`. Toda función auxiliar pura debe residir en `utils/`.

---

## 3. Tipado Estricto de Grado Bancario (TypeScript)

En entornos financieros y administrativos, un dato mal interpretado equivale a corrupción de información o fallos transaccionales.

1. **Tolerancia Cero a `any`:** El uso de `any` está terminantemente prohibido. Si un tipo externo es desconocido al momento de recepción, debe tiparse como `unknown` y pasar por un *Type Guard* o esquema de validación antes de procesarse.
2. **Configuración Obligatoria en `tsconfig.json`:**
   * `"strict": true`
   * `"noImplicitAny": true`
   * `"strictNullChecks": true`
   * `"noUncheckedIndexedAccess": true`
3. **Prohibición de `enum` nativos:** Se prohíbe el uso de `enum` de TypeScript por generar código residual en tiempo de ejecución. Se deben usar objetos constantes con `as const` y tipos derivados:
   ```typescript
   export const PAYMENT_STATUS = {
     PENDING: 'PENDING',
     COMPLETED: 'COMPLETED',
     REJECTED: 'REJECTED',
   } as const;

   export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS];
   ```
4. **Tipado Explícito en Firmas:** Toda función de servicio, hook personalizado o utilidad debe declarar explícitamente el tipo de sus parámetros y su tipo de retorno (`Promise<Result<T>>`, `UsePaymentsReturn`, etc.).

---

## 4. Principio de Responsabilidad Única (SRP) y Código Limpio

1. **Vistas Tontas (Dumb Pages/Components):**
   * Los archivos dentro de `pages/` y `components/` **solo renderizan JSX** y disparan eventos.
   * Está prohibido hacer llamadas HTTP directas, transformaciones complejas de datos o cálculos financieros dentro del cuerpo de un componente React.
2. **Hooks como Controladores de Caso de Uso:**
   * Toda la lógica de estado, llamadas a servicios, manejo de carga (`isLoading`) y errores de una vista debe encapsularse en un custom hook dentro de `features/<modulo>/hooks/` (ej. `usePaymentDetail.ts`).
3. **Tamaño de Componentes (Guía, no regla rígida):**
   * Se recomienda que un componente no supere las **~180 líneas**. Por encima de **300 líneas** es obligatorio subdividirlo en sub-componentes locales dentro de la carpeta `components/` del feature.
   * No se debe partir un componente solo para cumplir el número si eso empeora la legibilidad.
4. **Código Autodocumentado:**
   * Los nombres de variables, funciones y tipos deben ser descriptivos.
   * Se priorizan los comentarios que explican el *porqué* (reglas de negocio, restricciones externas). Los comentarios existentes se conservan.

---

## 5. Manejo de Errores, Red y Resiliencia (`try/catch` Estricto)

Ninguna operación asíncrona puede quedar sin captura y normalización de errores.

1. **Estructura Obligatoria en Capa `api/` y `hooks/`:**
   Toda petición externa o lectura crítica debe envolverse en bloques `try/catch` estandarizados, normalizando el error a un contrato predecible (`AppError`):
   ```typescript
   export const getPaymentById = async (paymentId: string): Promise<PaymentDetail> => {
     try {
       const response = await httpClient.get<ApiResponse<PaymentDetail>>(`/payments/${paymentId}`);
       return response.data.payload;
     } catch (error: unknown) {
       throw normalizeApiError(error, 'PAYMENT_FETCH_FAILED');
     }
   };
   ```
2. **Prohibición de Fallos Silenciosos:** Está prohibido dejar un bloque `catch (error) {}` vacío o con solo un `console.log`. Todo error capturado debe:
   * Actualizar el estado de error correspondiente en el hook para informar al usuario en la UI.
   * Evitar exponer trazas técnicas del servidor al usuario final.
3. **Idempotencia en Transacciones Críticas:**
   * Acciones sensibles (aprobar pagos, asignar monedas, cambiar roles de administrador) deben deshabilitar inmediatamente el disparador en la UI (`isSubmitting`) y prevenir envíos duplicados por doble clic.

---

## 6. Reglas para Datos Financieros, Monedas y Auditoría

1. **Prohibición de Aritmética Flotante Directa:** En pantallas como `Payments`, `PaymentDetail` y `Coins`, jamás se deben sumar o multiplicar decimales directamente en JavaScript (`0.1 + 0.2`). Los montos deben operarse como enteros (en centavos/unidades mínimas) o mediante utilidades de precisión decimal en `src/utils/currency.ts`.
2. **Formateo Centralizado:** Ningún componente puede concatenar símbolos de moneda a mano (ej. `` `$${amount}` ``). Todo monto debe pasar por el formateador oficial en `src/utils/formatCurrency.ts` utilizando `Intl.NumberFormat`.
3. **Fechas en UTC:** El intercambio de fechas con el backend se realiza estrictamente en formato ISO 8601 (UTC). La conversión a zona horaria local se hace únicamente en la capa de presentación mediante `src/utils/date.ts`.

---

## 7. Estándares de UI y Escalabilidad con Tailwind CSS

1. **Cero Archivos CSS por Componente:** Se elimina `App.css` y se prohíbe crear archivos `.css` por módulo. Todo el estilizado se construye con utilidades de Tailwind CSS y tokens configurados en el tema global (`index.css` / configuración de Tailwind).
2. **Fusión Segura de Clases (`cn`):** Todo componente en `src/components/ui/` que acepte la prop `className` debe fusionar sus estilos usando la utilidad `cn()` (`clsx` + `tailwind-merge`) ubicada en `src/utils/cn.ts`.
3. **Prohibición de Strings Dinámicos Interpolados:** Tailwind no detecta clases construidas dinámicamente en tiempo de ejecución.
   * **Incorrecto:** ``className={`bg-${color}-500`}``
   * **Correcto:** Mapear variantes completas mediante un diccionario tipado (`Record<StatusVariant, string>`) o utilizar `class-variance-authority` (CVA).

---

## 8. Seguridad y Variables de Entorno

1. **Ubicación y Validación de `.env`:**
   * Los archivos `.env` viven exclusivamente en la raíz del repositorio y jamás se suben al control de versiones (`.gitignore`).
   * En `src/config/env.ts` se deben validar todas las variables `import.meta.env` al iniciar la aplicación. Si falta una variable crítica (como `VITE_API_URL`), la aplicación debe lanzar un error explícito en el arranque (Fail-Fast).
2. **Control de Acceso Basado en Roles (RBAC):**
   * Toda ruta declarada en `features/<modulo>/routes.tsx` debe especificar los roles o permisos requeridos en su definición para que el guardián de navegación bloquee el acceso tanto a nivel de ruta como de renderizado de acciones sensibles.

---

## 9. Plan de Migración Incremental (sin romper lo existente)

La migración se hace paso a paso. Lo que ya funciona se mantiene y se adapta de forma gradual.

1. [x] Mover el `.env` de `src/` a la raíz (`.env.development`, `.env.production`, `.env.example`).
2. [x] Eliminar `App.css` (no se importaba en ningún archivo).
3. [x] Validación Fail-Fast de variables de entorno en `src/config/env.ts`.
4. [x] Utilidad `cn()` en `src/utils/cn.ts` (`clsx` + `tailwind-merge`).
5. [x] Contratos globales de error (`AppError`, `normalizeApiError`) y utilidades de moneda/fecha.
6. [ ] Piloto: migrar **`Payments`** y **`PaymentDetail`** a `src/features/payments/`.
7. [ ] Migrar el resto de dominios, uno a la vez.
8. [ ] Activar `strict` en `tsconfig` y corregir errores.