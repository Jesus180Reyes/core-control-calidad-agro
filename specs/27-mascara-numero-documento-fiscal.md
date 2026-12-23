# SPEC 27 — Máscara del número de documento fiscal

> **Status:** Implemented  **Depends on:** el formulario `CreateDocumentoFiscalForm` ya existente
> **Date:** 2026-12-22
> **Objective:** Que el campo "Número del documento" se formatee solo como `000-001-01-00000001` mientras el usuario escribe.

---

## Why this spec exists

El backend dejó de validar el formato de `numero_completo` (antes lo comparaba contra `paises_config.patron_numero` y rechazaba con 400 todo número que no fuera exactamente 3-3-2-8 dígitos con guiones). Ahora lo acepta como texto libre: solo exige que no esté vacío, que no pase de 50 caracteres y que no esté repetido.

Se decidió que el formato lo ayude a armar el front, no que lo imponga el backend. El usuario escribe solo los dígitos y el campo pone los guiones.

---

## Scope

**In:**

- Máscara en el input `numero_completo` de `src/presentation/components/documentos-fiscales/CreateDocumentoFiscalForm.tsx`, con patrón `000-000-00-00000000` (3-3-2-8, 16 dígitos, 19 caracteres con guiones).
- Al escribir, el campo acepta solo dígitos y mete los guiones en su lugar. Pegar `00000101000000 01`, `000-001-01-00000001` o `0000010100000001` deja el mismo valor formateado.
- El valor que se envía al backend es el formateado, con guiones (`000-001-01-00000001`).
- Validación en `src/presentation/schema/documentos-fiscales/create-documento-fiscal-schema.ts`: si el número no tiene los 16 dígitos, mensaje "El número debe tener el formato 000-001-01-00000001".

**Out of scope:**

- Máscara del CAI (`autorizacion`). El backend también lo acepta libre y opcional; si se quiere, es otro spec.
- Formatos de otros países. Hoy solo opera Honduras.

---

## Data model

No cambia nada. El cuerpo de `POST /documentos-fiscales` sigue igual; `numero_completo` viaja como string con guiones.

---

## Implementation plan

1. Escribir un helper puro `formatearNumeroDocumento(valor: string): string` que quite todo lo que no sea dígito, corte a 16 y meta guiones después de las posiciones 3, 6 y 8. Probarlo con los tres ejemplos de arriba.
2. Usarlo en el `onChange` del input `numero_completo` (o con la librería de máscara que ya use el proyecto, si hay una). Quitar `uppercase`, que ya no aplica.
3. Añadir al schema la regla `^\d{3}-\d{3}-\d{2}-\d{8}$` con el mensaje de arriba.

---

## Acceptance criteria

- [ ] Escribir `0000010100000001` muestra `000-001-01-00000001`.
- [ ] Escribir letras o símbolos no cambia el campo.
- [ ] No se puede escribir más allá del dígito 16.
- [ ] Pegar `000 001 01 00000001` deja `000-001-01-00000001`.
- [ ] Borrar con backspace funciona sin que el cursor salte a lugares raros.
- [ ] Enviar con menos de 16 dígitos muestra el error del schema y no llama al backend.
- [ ] El `POST` envía `numero_completo` con guiones.

---

## Decisions

- **Sí:** el formato lo arma el front. El backend lo dejó libre para no depender de `paises_config` ni bloquear documentos válidos.
- **Sí:** se guarda con guiones, igual que lo que ya hay en la base. Así no conviven dos formatos para el mismo número y el `UNIQUE` sigue detectando duplicados.
- **No:** validarlo también en el backend. Se decidió no hacerlo.

---

## What is **not** in this spec

- Máscara del CAI.
- Formatos por país.
