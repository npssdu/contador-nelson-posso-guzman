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

// Render calendar — split into 2 independent tables (compact layout)
function renderCalTable(tbodyId, data) {
    const tbody = document.getElementById(tbodyId);
    data.forEach(row => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${row.nit}</td><td>${row.fecha}</td>`;
    tbody.appendChild(tr);
    });
}
const calHalf = Math.ceil(calData.length / 2);
renderCalTable('calTableBody1', calData.slice(0, calHalf));
renderCalTable('calTableBody2', calData.slice(calHalf));

// Cédula lookup — toma automáticamente los últimos dos dígitos
function consultarNIT() {
    const raw = document.getElementById('nitInput').value.trim();
    const resultDiv = document.getElementById('nitResult');
    if (!raw) {
    resultDiv.style.display = 'none';
    return;
    }

    const digits = raw.replace(/\D/g, '');
    if (!digits) {
    resultDiv.className = 'nit-result not-found';
    resultDiv.innerHTML = 'Por favor ingresa un número de cédula válido.';
    resultDiv.style.display = 'block';
    return;
    }

    const lastTwo = digits.slice(-2);
    const val = parseInt(lastTwo, 10);

    // Find matching row
    let found = null;
    calData.forEach(row => {
    const parts = row.nit.split(' y ');
    const lo = parseInt(parts[0]);
    const hi = parseInt(parts[1]);
    if (val >= lo && val <= hi) {
        found = row;
    }
    });

    // Handle 00
    if (val === 0 && !found) {
    found = calData[calData.length - 1];
    }

    if (found) {
    resultDiv.className = 'nit-result found';
    resultDiv.innerHTML = `
      <div class="nit-result-header">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="15" height="15"><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>
        Declaración de Renta 2026 · Fecha límite
      </div>
      <div class="nit-result-body">
        <div class="nit-result-row">
          <span class="nit-result-label">Cédula terminada en</span>
          <span class="nit-result-value">${lastTwo.padStart(2,'0')}</span>
        </div>
        <div class="nit-result-row">
          <span class="nit-result-label">Fecha límite para declarar</span>
          <span class="nit-result-value nit-result-date">${found.fecha}</span>
        </div>
      </div>
      <div class="nit-result-warning">
        <div class="nit-result-warning-title">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
          Sanción por extemporaneidad
        </div>
        <p>La sanción mínima por no presentar tu declaración a tiempo es de <strong>$523.740</strong> (10 UVT) — la asumes aunque no tengas impuesto a cargo. Agiliza la recolección de tus documentos: <a href="#documentos">ver documentos requeridos ↓</a></p>
      </div>
      <div class="nit-result-signature">
        <img src="assets/Solo-LOGO-NPG.jpg" alt="Nelson Posso Guzmán" class="nit-result-signature-logo" />
        <div class="nit-result-signature-text">
          <p>Atentamente,</p>
          <p><strong>Nelson Posso Guzmán</strong></p>
          <p>Contador Público · Asesoría Tributaria</p>
        </div>
      </div>
    `;
    } else {
    resultDiv.className = 'nit-result not-found';
    resultDiv.innerHTML = 'No se encontró fecha para ese dígito. Verifica tu número de cédula.';
    }
    resultDiv.style.display = 'block';
}

// Allow Enter key
document.getElementById('nitInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') consultarNIT();
});