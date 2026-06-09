// ===== CALENDAR DATA =====
const calData = [
    {"nit":"01 y 02","fecha":"12 de agosto del 2026"},
    {"nit":"03 y 04","fecha":"13 de agosto del 2026"},
    {"nit":"05 y 06","fecha":"14 de agosto del 2026"},
    {"nit":"07 y 08","fecha":"18 de agosto del 2026"},
    {"nit":"09 y 10","fecha":"19 de agosto del 2026"},
    {"nit":"11 y 12","fecha":"20 de agosto del 2026"},
    {"nit":"13 y 14","fecha":"21 de agosto del 2026"},
    {"nit":"15 y 16","fecha":"24 de agosto del 2026"},
    {"nit":"17 y 18","fecha":"25 de agosto del 2026"},
    {"nit":"19 y 20","fecha":"26 de agosto del 2026"},
    {"nit":"21 y 22","fecha":"27 de agosto del 2026"},
    {"nit":"23 y 24","fecha":"28 de agosto del 2026"},
    {"nit":"25 y 26","fecha":"31 de agosto del 2026"},
    {"nit":"27 y 28","fecha":"1 de septiembre del 2026"},
    {"nit":"29 y 30","fecha":"2 de septiembre del 2026"},
    {"nit":"31 y 32","fecha":"3 de septiembre del 2026"},
    {"nit":"33 y 34","fecha":"4 de septiembre del 2026"},
    {"nit":"35 y 36","fecha":"7 de septiembre del 2026"},
    {"nit":"37 y 38","fecha":"8 de septiembre del 2026"},
    {"nit":"39 y 40","fecha":"9 de septiembre del 2026"},
    {"nit":"41 y 42","fecha":"10 de septiembre del 2026"},
    {"nit":"43 y 44","fecha":"11 de septiembre del 2026"},
    {"nit":"45 y 46","fecha":"14 de septiembre del 2026"},
    {"nit":"47 y 48","fecha":"15 de septiembre del 2026"},
    {"nit":"49 y 50","fecha":"16 de septiembre del 2026"},
    {"nit":"51 y 52","fecha":"17 de septiembre del 2026"},
    {"nit":"53 y 54","fecha":"18 de septiembre del 2026"},
    {"nit":"55 y 56","fecha":"21 de septiembre del 2026"},
    {"nit":"57 y 58","fecha":"22 de septiembre del 2026"},
    {"nit":"59 y 60","fecha":"23 de septiembre del 2026"},
    {"nit":"61 y 62","fecha":"24 de septiembre del 2026"},
    {"nit":"63 y 64","fecha":"28 de septiembre del 2026"},
    {"nit":"65 y 66","fecha":"6 de octubre del 2026"},
    {"nit":"67 y 68","fecha":"7 de octubre del 2026"},
    {"nit":"69 y 70","fecha":"8 de octubre del 2026"},
    {"nit":"71 y 72","fecha":"9 de octubre del 2026"},
    {"nit":"73 y 74","fecha":"10 de octubre del 2026"},
    {"nit":"75 y 76","fecha":"13 de octubre del 2026"},
    {"nit":"77 y 78","fecha":"14 de octubre del 2026"},
    {"nit":"79 y 80","fecha":"15 de octubre del 2026"},
    {"nit":"81 y 82","fecha":"16 de octubre del 2026"},
    {"nit":"83 y 84","fecha":"19 de octubre del 2026"},
    {"nit":"85 y 86","fecha":"20 de octubre del 2026"},
    {"nit":"87 y 88","fecha":"21 de octubre del 2026"},
    {"nit":"89 y 90","fecha":"22 de octubre del 2026"},
    {"nit":"91 y 92","fecha":"23 de octubre del 2026"},
    {"nit":"93 y 94","fecha":"24 de octubre del 2026"},
    {"nit":"95 y 96","fecha":"25 de octubre del 2026"},
    {"nit":"97 y 98","fecha":"25 de octubre del 2026"},
    {"nit":"99 y 00","fecha":"26 de octubre del 2026"}
];

// Render table
const tbody = document.getElementById('calTableBody');
calData.forEach((row, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${row.nit}</td><td>${row.fecha}</td>`;
    tbody.appendChild(tr);
});

// NIT lookup
function consultarNIT() {
    const raw = document.getElementById('nitInput').value.trim();
    const resultDiv = document.getElementById('nitResult');
    if (!raw) {
    resultDiv.style.display = 'none';
    return;
    }
    const val = parseInt(raw, 10);
    if (isNaN(val) || val < 0 || val > 99) {
    resultDiv.className = 'nit-result not-found';
    resultDiv.innerHTML = '⚠️ Por favor ingresa un número entre 00 y 99.';
    resultDiv.style.display = 'block';
    return;
    }

    // Find matching row
    let found = null;
    let foundIdx = -1;
    calData.forEach((row, i) => {
    const parts = row.nit.split(' y ');
    const lo = parseInt(parts[0]);
    const hi = parseInt(parts[1]);
    if (val >= lo && val <= hi) {
        found = row;
        foundIdx = i;
    }
    });

    // Handle 00
    if (val === 0 && !found) {
    found = calData[calData.length - 1];
    foundIdx = calData.length - 1;
    }

    // Clear highlights
    document.querySelectorAll('.cal-table tbody tr').forEach(r => r.classList.remove('highlight-row'));

    if (found) {
    resultDiv.className = 'nit-result found';
    resultDiv.innerHTML = `✅ NIT terminado en <strong>${String(val).padStart(2,'0')}</strong>: tu fecha límite es <strong>${found.fecha}</strong>.`;
    resultDiv.style.display = 'block';
    // Highlight row
    const rows = document.querySelectorAll('.cal-table tbody tr');
    if (rows[foundIdx]) {
        rows[foundIdx].classList.add('highlight-row');
        rows[foundIdx].scrollIntoView({behavior:'smooth', block:'nearest'});
    }
    } else {
    resultDiv.className = 'nit-result not-found';
    resultDiv.innerHTML = '❌ No se encontró fecha para ese dígito. Verifica tu NIT en el RUT.';
    resultDiv.style.display = 'block';
    }
}

// Allow Enter key
document.getElementById('nitInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') consultarNIT();
});