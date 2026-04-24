# Test Plan: form-iepb-members

## Application Overview

Web application for managing church member records (IEBP). Built with Express.js and PostgreSQL.

**Base URL:** `http://localhost:3000`

---

## Pages Under Test

| Page | File | Purpose |
|------|------|---------|
| Home | `home.html` | Main navigation menu |
| Register | `index.html` | New member registration form |
| Edit | `editar.html` | Edit existing member records |
| View | `ver.html` | Search and view member information |

---

## Test Suites

### 1. Navigation & Routing

| Test Case | Description | Expected Result |
|-----------|-------------|------------------|
| TC-001 | Access home page | Home page loads with 3 menu buttons |
| TC-002 | Click "Registrar Miembros" | Navigate to registration form (index.html) |
| TC-003 | Click "Editar Miembros" | Navigate to edit form (editar.html) |
| TC-004 | Click "Ver Información" | Navigate to view page (ver.html) |
| TC-005 | Click home button on any page | Return to home.html |

---

### 2. Registration Form (index.html)

| Test Case | Description | Expected Result |
|-----------|-------------|------------------|
| TC-101 | Load registration form | All form fields render correctly |
| TC-102 | Submit form with all valid fields | Member registered successfully |
| TC-103 | Submit form with empty required fields | Validation error displayed |
| TC-104 | Submit form with invalid email format | Email validation error |
| TC-105 | Submit form with invalid phone format | Phone validation error |
| TC-106 | Test field character limits | Fields accept up to defined maxlength |
| TC-107 | Clear form after successful submission | All fields reset to empty |
| TC-108 | Search autocomplete functionality | Dropdown shows matching results as user types |

---

### 3. Edit Form (editar.html)

| Test Case | Description | Expected Result |
|-----------|-------------|------------------|
| TC-201 | Load edit form | Form loads with empty or pre-filled fields |
| TC-202 | Search for member to edit | Member data populates form fields |
| TC-203 | Modify member information | Changes reflected in form |
| TC-204 | Save edited member | Updated successfully in database |
| TC-205 | Cancel edit operation | Form resets or returns to previous state |
| TC-206 | Edit non-existent member | Appropriate error message shown |

---

### 4. View/Query Page (ver.html)

| Test Case | Description | Expected Result |
|-----------|-------------|------------------|
| TC-301 | Load view page | Page renders with search input |
| TC-302 | Search with valid member name | Matching results displayed in list |
| TC-303 | Search with partial name | All matching members shown |
| TC-304 | Search with no results | "Sin resultados" message displayed |
| TC-305 | Click on search result | Member details shown |
| TC-306 | Clear search input | Full list or empty state displayed |

---

### 5. Form Validation

| Test Case | Field Type | Test Scenario |
|-----------|------------|---------------|
| TC-401 | Nombre | Empty submission → error |
| TC-402 | Nombre | Special characters → validate handling |
| TC-403 | Apellido | Empty submission → error |
| TC-404 | Cédula | Invalid format → validation error |
| TC-405 | Cédula | Duplicate entry → appropriate message |
| TC-406 | Fecha de Nacimiento | Future date → error |
| TC-407 | Teléfono | Non-numeric input → error |
| TC-408 | Email | Invalid format → error |
| TC-409 | Dirección | Very long input → truncation or error |

---

### 6. UI/UX Tests

| Test Case | Description |
|-----------|-------------|
| TC-501 | Page responsive on mobile viewport (375px) |
| TC-502 | Page responsive on tablet viewport (768px) |
| TC-503 | Page responsive on desktop viewport (1280px) |
| TC-504 | All buttons have hover state |
| TC-505 | Form labels properly associated with inputs |
| TC-506 | Error messages are accessible via screen reader |
| TC-507 | Loading states shown during async operations |

---

### 7. Data Integrity

| Test Case | Description |
|-----------|-------------|
| TC-601 | Data persists after page refresh |
| TC-602 | Special characters saved correctly in database |
| TC-603 | Unicode characters handled properly |
| TC-604 | Date formats consistent across application |

---

## Test Execution Order

```
1. Navigation & Routing (TC-001 to TC-005)
2. UI/UX Tests (TC-501 to TC-507) - Foundation layer
3. Registration Form (TC-101 to TC-108)
4. Edit Form (TC-201 to TC-206)
5. View Page (TC-301 to TC-306)
6. Form Validation (TC-401 to TC-409)
7. Data Integrity (TC-601 to TC-604)
```

---

## Environment Requirements

- **Base URL:** `http://localhost:3000`
- **Browser:** Chromium (Playwright default)
- **Database:** PostgreSQL (configured via .env)

---

## Notes

- Test data should be isolated using unique identifiers
- Clean up test data after each test execution
- Use explicit waits for dynamic content
- Mock external API calls if applicable
