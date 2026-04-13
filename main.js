document.addEventListener('DOMContentLoaded', () => {
    console.log('Portal de Transparencia Asistentes initialized.');

    // --- CATASTRO FORMULARIO (Vinculación a Google Sheets) ---
    const catastroForm = document.getElementById('catastro-form');
    // IMPORTANTE: Aquí deberás colocar la URL que te devuelva Google Apps Script al implementar.
    const googleAppsScriptURL = 'https://script.google.com/macros/s/AKfycbz_tu_URL_DUMMY_AQUI/exec'; 
    
    if (catastroForm) {
        catastroForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('cat-submit');
            const statusText = document.getElementById('cat-status');
            
            submitBtn.textContent = 'Enviando Datos...';
            submitBtn.disabled = true;
            statusText.style.display = 'none';

            const formData = new FormData(catastroForm);

            fetch(googleAppsScriptURL, {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if(data.result === 'success') {
                    statusText.textContent = '✅ Registro exitoso. Tus datos fueron añadidos a la hoja de ' + formData.get('comuna') + '.';
                    statusText.style.color = '#4ade80';
                    statusText.style.background = 'rgba(74, 222, 128, 0.1)';
                    statusText.style.display = 'block';
                    catastroForm.reset();
                } else {
                    throw new Error(data.error);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                statusText.textContent = '❌ Error al enviar. Asegúrate de haber puesto tu URL real de Apps Script.';
                statusText.style.color = '#ef4444';
                statusText.style.background = 'rgba(239, 68, 68, 0.1)';
                statusText.style.display = 'block';
            })
            .finally(() => {
                submitBtn.textContent = 'Enviar Registro al Catastro';
                submitBtn.disabled = false;
            });
        });
    }

    // --- GENERADOR DE DENUNCIAS ---
    const denunciaForm = document.getElementById('denuncia-form');
    
    if (denunciaForm) {
        denunciaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const rut = document.getElementById('rut').value;
            const comuna = document.getElementById('comuna').value;

            if (!nombre || !rut || !comuna) {
                alert('Por favor, completa todos los campos para generar tu documento.');
                return;
            }

            // Simulación de generación de documento legal
            generateDraft(nombre, rut, comuna);
        });
    }

    function generateDraft(nombre, rut, comuna) {
        const date = new Date().toLocaleDateString();
        
        const template = `
        DOCUMENTO DE DENUNCIA ADMINISTRATIVA
        ------------------------------------
        FECHA: ${date}
        PARA: Contraloría General de la República / Inspección del Trabajo
        DE: ${nombre} (RUT: ${rut})
        COMUNA: ${comuna}
        
        MOTIVO: Incumplimiento Grave de la Ley 21.109 por parte del SLEP Los Álamos.
        
        FUNDAMENTOS LEGALES:
        1. VULNERACIÓN ART. 23 Y 24: Falta de escrituración de anexos de contrato y descripción de funciones.
        2. VULNERACIÓN ART. QUINTO TRANSITORIO: Incumplimiento de los plazos legales para el encasillamiento.
        3. VULNERACIÓN ART. 37: Vicios de legalidad en el traspaso de personal.
        
        SOLICITUD:
        Se solicita la fiscalización inmediata del SLEP Los Álamos y la regularización de las remuneraciones 
        adeudadas, bajo el amparo del Artículo 160 del Estatuto Administrativo.
        
        ------------------------------------
        DOCUMENTO GENERADO POR EL PORTAL DE TRANSPARENCIA INTERCOMUNAL
        `;

        // Crear un blob y descargar como archivo de texto (simulando PDF para esta demo)
        const blob = new Blob([template], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Denuncia_${nombre.replace(' ', '_')}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        alert('¡Borrador generado con éxito! El documento se ha descargado. Este es el primer paso de nuestra defensa.');
    }

    // --- ANIMACIONES DE SCROLL ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('reveal-on-scroll');
        observer.observe(section);
    });

    // --- SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
