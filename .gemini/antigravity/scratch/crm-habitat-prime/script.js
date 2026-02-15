// ===== DATOS DE EJEMPLO =====
const leadsData = [
    {
        id: 1,
        name: 'Ana Martínez',
        initials: 'AM',
        property: 'Apartamento en Polanco - $4.5M',
        phone: '+52 55 1234 5678',
        color: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        messages: [
            { text: 'Hola, me interesa el apartamento en Polanco', time: '10:30', sent: false },
            { text: 'Por supuesto, ¿le gustaría agendar una visita?', time: '10:32', sent: true },
            { text: 'Sí, ¿qué disponibilidad tienen?', time: '10:35', sent: false },
        ]
    },
    {
        id: 2,
        name: 'Carlos Rodríguez',
        initials: 'CR',
        property: 'Casa en Las Lomas - $8.2M',
        phone: '+52 55 2345 6789',
        color: 'linear-gradient(135deg, #10b981, #059669)',
        messages: [
            { text: 'Buenos días, ¿la casa sigue disponible?', time: '09:15', sent: false },
            { text: '¡Buenos días Carlos! Sí, la propiedad está disponible', time: '09:20', sent: true },
            { text: 'Excelente, me gustaría conocer más detalles', time: '09:25', sent: false },
        ]
    },
    {
        id: 3,
        name: 'María González',
        initials: 'MG',
        property: 'Penthouse en Santa Fe - $12M',
        phone: '+52 55 3456 7890',
        color: 'linear-gradient(135deg, #f59e0b, #d97706)',
        messages: [
            { text: 'Hola, vi el penthouse en su sitio web', time: '11:45', sent: false },
            { text: '¡Hola María! Es una propiedad espectacular', time: '11:50', sent: true },
            { text: '¿Podemos agendar una videollamada para verlo?', time: '11:55', sent: false },
        ]
    },
    {
        id: 4,
        name: 'Juan Pérez',
        initials: 'JP',
        property: 'Oficina en Reforma - $6.8M',
        phone: '+52 55 4567 8901',
        color: 'linear-gradient(135deg, #ef4444, #dc2626)',
        messages: [
            { text: 'Necesito información sobre la oficina', time: '14:20', sent: false },
            { text: 'Con gusto, ¿qué le gustaría saber?', time: '14:25', sent: true },
        ]
    },
    {
        id: 5,
        name: 'Laura Sánchez',
        initials: 'LS',
        property: 'Departamento en Condesa - $5.5M',
        phone: '+52 55 5678 9012',
        color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
        messages: [
            { text: 'Hola, ¿aceptan crédito hipotecario?', time: '16:10', sent: false },
            { text: '¡Hola Laura! Sí, trabajamos con varios bancos', time: '16:15', sent: true },
            { text: 'Perfecto, me gustaría más información', time: '16:20', sent: false },
        ]
    }
];

const propertiesData = [
    {
        id: 1,
        name: 'Penthouse Moderno',
        location: 'Santa Fe, CDMX',
        price: '$12,500,000',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=400&fit=crop'
    },
    {
        id: 2,
        name: 'Casa Residencial de Lujo',
        location: 'Las Lomas, CDMX',
        price: '$8,200,000',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=400&fit=crop'
    },
    {
        id: 3,
        name: 'Apartamento Premium',
        location: 'Polanco, CDMX',
        price: '$4,500,000',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=400&fit=crop'
    },
    {
        id: 4,
        name: 'Oficina Corporativa',
        location: 'Reforma, CDMX',
        price: '$6,800,000',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop'
    }
];

// ===== RENDERIZADO DE LEADS =====
function renderLeads() {
    const leadsList = document.getElementById('leads-list');
    if (!leadsList) return;

    leadsList.innerHTML = leadsData.map(lead => `
        <div class="lead-item" data-lead-id="${lead.id}">
            <div class="lead-avatar" style="background: ${lead.color}">
                <span>${lead.initials}</span>
            </div>
            <div class="lead-info">
                <div class="lead-name">${lead.name}</div>
                <div class="lead-property">${lead.property}</div>
            </div>
            <div class="lead-actions">
                <button class="lead-action-btn whatsapp-btn" data-lead-id="${lead.id}" title="Abrir WhatsApp">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');

    // Agregar event listeners a los botones de WhatsApp
    document.querySelectorAll('.whatsapp-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const leadId = parseInt(btn.dataset.leadId);
            openWhatsAppModal(leadId);
        });
    });
}

// ===== RENDERIZADO DE PROPIEDADES =====
function renderProperties() {
    const propertiesList = document.getElementById('properties-list');
    if (!propertiesList) return;

    propertiesList.innerHTML = propertiesData.map(property => `
        <div class="property-item">
            <img src="${property.image}" alt="${property.name}" class="property-image" loading="lazy">
            <div class="property-info">
                <div class="property-name">${property.name}</div>
                <div class="property-location">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${property.location}
                </div>
                <div class="property-price">${property.price}</div>
            </div>
        </div>
    `).join('');
}

// ===== MODAL DE WHATSAPP =====
let currentLeadId = null;

function openWhatsAppModal(leadId) {
    const lead = leadsData.find(l => l.id === leadId);
    if (!lead) return;

    currentLeadId = leadId;

    const modal = document.getElementById('whatsapp-modal');
    const modalAvatar = document.getElementById('modal-avatar');
    const modalAvatarText = document.getElementById('modal-avatar-text');
    const modalContactName = document.getElementById('modal-contact-name');
    const chatMessages = document.getElementById('chat-messages');

    // Configurar información del contacto
    modalAvatar.style.background = lead.color;
    modalAvatarText.textContent = lead.initials;
    modalContactName.textContent = lead.name;

    // Renderizar mensajes
    chatMessages.innerHTML = lead.messages.map(msg => `
        <div class="chat-message ${msg.sent ? 'sent' : 'received'}">
            ${msg.text}
            <span class="message-time">${msg.time}</span>
        </div>
    `).join('');

    // Scroll al final de los mensajes
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 100);

    // Mostrar modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeWhatsAppModal() {
    const modal = document.getElementById('whatsapp-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentLeadId = null;
}

// ===== ENVIAR MENSAJE =====
function sendMessage() {
    const messageInput = document.getElementById('message-input');
    const message = messageInput.value.trim();

    if (!message || !currentLeadId) return;

    const lead = leadsData.find(l => l.id === currentLeadId);
    if (!lead) return;

    // Obtener hora actual
    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ':' +
        now.getMinutes().toString().padStart(2, '0');

    // Agregar mensaje al array
    lead.messages.push({
        text: message,
        time: time,
        sent: true
    });

    // Renderizar nuevo mensaje
    const chatMessages = document.getElementById('chat-messages');
    const messageElement = document.createElement('div');
    messageElement.className = 'chat-message sent';
    messageElement.innerHTML = `
        ${message}
        <span class="message-time">${time}</span>
    `;
    chatMessages.appendChild(messageElement);

    // Limpiar input y hacer scroll
    messageInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simular respuesta automática después de 2 segundos
    setTimeout(() => {
        const autoReply = {
            text: 'Mensaje recibido. Un asesor se pondrá en contacto pronto.',
            time: new Date().getHours().toString().padStart(2, '0') + ':' +
                new Date().getMinutes().toString().padStart(2, '0'),
            sent: false
        };

        lead.messages.push(autoReply);

        const replyElement = document.createElement('div');
        replyElement.className = 'chat-message received';
        replyElement.innerHTML = `
            ${autoReply.text}
            <span class="message-time">${autoReply.time}</span>
        `;
        chatMessages.appendChild(replyElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 2000);
}

// ===== GRÁFICO DE ACTIVIDAD =====
function createActivityChart() {
    const canvas = document.getElementById('activity-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = 300;
    canvas.width = width;
    canvas.height = height;

    // Datos de ejemplo para el último mes
    const data = [45, 52, 48, 65, 58, 72, 68, 85, 78, 92, 88, 95, 90, 105, 98, 110, 115, 108, 120, 125, 118, 132, 128, 140, 135, 145, 150, 142, 155, 148];
    const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'];

    const padding = 40;
    const graphWidth = width - padding * 2;
    const graphHeight = height - padding * 2;

    // Limpiar canvas
    ctx.clearRect(0, 0, width, height);

    // Gradiente para la línea
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, '#3b82f6');
    gradient.addColorStop(1, '#8b5cf6');

    // Gradiente para el área bajo la línea
    const areaGradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    areaGradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
    areaGradient.addColorStop(1, 'rgba(59, 130, 246, 0)');

    // Calcular valores máximos y mínimos
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);
    const valueRange = maxValue - minValue;

    // Dibujar grilla
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (graphHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Crear puntos
    const points = data.map((value, index) => {
        const x = padding + (graphWidth / (data.length - 1)) * index;
        const y = height - padding - ((value - minValue) / valueRange) * graphHeight;
        return { x, y, value };
    });

    // Dibujar área bajo la línea
    ctx.fillStyle = areaGradient;
    ctx.beginPath();
    ctx.moveTo(points[0].x, height - padding);
    points.forEach(point => {
        ctx.lineTo(point.x, point.y);
    });
    ctx.lineTo(points[points.length - 1].x, height - padding);
    ctx.closePath();
    ctx.fill();

    // Dibujar línea
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    points.forEach(point => {
        ctx.lineTo(point.x, point.y);
    });
    ctx.stroke();

    // Dibujar puntos
    points.forEach((point, index) => {
        if (index % 3 === 0) { // Mostrar solo algunos puntos para no saturar
            ctx.fillStyle = '#3b82f6';
            ctx.beginPath();
            ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
            ctx.fill();

            // Borde blanco
            ctx.strokeStyle = '#0a0e1a';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    });

    // Etiquetas del eje X
    ctx.fillStyle = '#9ca3af';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    labels.forEach((label, index) => {
        if (index % 5 === 0) { // Mostrar cada 5 días
            const x = padding + (graphWidth / (data.length - 1)) * index;
            ctx.fillText(label, x, height - padding + 20);
        }
    });

    // Etiquetas del eje Y
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = Math.round(minValue + (valueRange / 5) * (5 - i));
        const y = padding + (graphHeight / 5) * i;
        ctx.fillText(value.toString(), padding - 10, y + 4);
    }
}

// ===== RENDERIZADO DE TODAS LAS PÁGINAS NUEVAS =====

// Renderizar todos los leads (página de Leads)
function renderAllLeads() {
    const allLeadsList = document.getElementById('all-leads-list');
    if (!allLeadsList) return;

    allLeadsList.innerHTML = leadsData.map(lead => `
        <div class="lead-item" data-lead-id="${lead.id}">
            <div class="lead-avatar" style="background: ${lead.color}">
                <span>${lead.initials}</span>
            </div>
            <div class="lead-info">
                <div class="lead-name">${lead.name}</div>
                <div class="lead-property">${lead.property}</div>
            </div>
            <div class="lead-actions">
                <button class="lead-action-btn whatsapp-btn" data-lead-id="${lead.id}">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');

    // Agregar event listeners
    document.querySelectorAll('.whatsapp-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const leadId = parseInt(btn.dataset.leadId);
            openWhatsAppModal(leadId);
        });
    });
}

// Renderizar todas las propiedades (página de Propiedades)
function renderAllProperties() {
    const allPropertiesGrid = document.getElementById('all-properties-grid');
    if (!allPropertiesGrid) return;

    // Agregar más propiedades para llenar la página
    const extendedProperties = [
        ...propertiesData,
        { id: 5, name: 'Villa Moderna', location: 'Interlomas, CDMX', price: '$15,200,000', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=400&fit=crop' },
        { id: 6, name: 'Loft Industrial', location: 'Roma Norte, CDMX', price: '$3,800,000', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=400&fit=crop' },
        { id: 7, name: 'Residencia Familiar', location: 'Pedregal, CDMX', price: '$9,500,000', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop' },
        { id: 8, name: 'Departamento Vista Mar', location: 'Acapulco, GRO', price: '$5,200,000', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=400&fit=crop' }
    ];

    allPropertiesGrid.parentElement.innerHTML = extendedProperties.map(property => `
        <div class="property-item" style="display: flex; flex-direction: column;">
            <img src="${property.image}" alt="${property.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 1rem;">
            <div>
                <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.5rem;">${property.name}</div>
                <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 4px;">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${property.location}
                </div>
                <div style="font-size: 1.25rem; font-weight: 700; background: linear-gradient(135deg, #f59e0b, #fbbf24); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;">${property.price}</div>
            </div>
        </div>
    `).join('');
}

// Renderizar gráfico de ganancias (página de Análisis)
function createRevenueChart() {
    const canvas = document.getElementById('revenue-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = 300;
    canvas.width = width;
    canvas.height = height;

    // Datos mensuales
    const data = [85000, 92000, 105000, 98000, 115000, 125400];
    const labels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];

    const padding = 40; const graphWidth = width - padding * 2;
    const graphHeight = height - padding * 2;
    const maxValue = Math.max(...data);
    const barWidth = graphWidth / (data.length * 2);

    ctx.clearRect(0, 0, width, height);

    // Dibujar barras
    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * graphHeight;
        const x = padding + (index * (graphWidth / data.length)) + barWidth / 2;
        const y = height - padding - barHeight;

        // Gradiente para la barra
        const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
        gradient.addColorStop(0, '#3b82f6');
        gradient.addColorStop(1, '#8b5cf6');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Etiquetas
        ctx.fillStyle = '#9ca3af';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x + barWidth / 2, height - padding + 20);

        // Valores
        ctx.fillStyle = '#f9fafb';
        ctx.fillText('$' + (value / 1000).toFixed(0) + 'K', x + barWidth / 2, y - 10);
    });
}

// Renderizar tabla de clientes (página de Clientes)
function renderClientsTable() {
    const clientsTableBody = document.getElementById('clients-table-body');
    if (!clientsTableBody) return;

    const clientsData = [
        { name: 'Ana Martínez', email: 'ana.martinez@email.com', phone: '+52 55 1234 5678', properties: 2, status: 'Activo' },
        { name: 'Carlos Rodríguez', email: 'carlos.rod@email.com', phone: '+52 55 2345 6789', properties: 1, status: 'Activo' },
        { name: 'María González', email: 'maria.g@email.com', phone: '+52 55 3456 7890', properties: 3, status: 'VIP' },
        { name: 'Juan Pérez', email: 'juan.perez@email.com', phone: '+52 55 4567 8901', properties: 1, status: 'Activo' },
        { name: 'Laura Sánchez', email: 'laura.s@email.com', phone: '+52 55 5678 9012', properties: 2, status: 'Activo' },
        { name: 'Roberto López', email: 'roberto.l@email.com', phone: '+52 55 6789 0123', properties: 4, status: 'VIP' },
        { name: 'Patricia Torres', email: 'patricia.t@email.com', phone: '+52 55 7890 1234', properties: 1, status: 'Activo' }
    ];

    clientsTableBody.innerHTML = clientsData.map(client => `
        <tr style="border-bottom: 1px solid var(--border-color);">
            <td style="padding: 1rem;">
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #3b82f6, #8b5cf6); display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.875rem;">
                        ${client.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span style="color: var(--text-primary); font-weight: 500;">${client.name}</span>
                </div>
            </td>
            <td style="padding: 1rem; color: var(--text-secondary);">${client.email}</td>
            <td style="padding: 1rem; color: var(--text-secondary);">${client.phone}</td>
            <td style="padding: 1rem; color: var(--text-primary); font-weight: 600;">${client.properties}</td>
            <td style="padding: 1rem;">
                <span style="padding: 0.25rem 0.75rem; background: ${client.status === 'VIP' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'rgba(16, 185, 129, 0.2)'}; color: ${client.status === 'VIP' ? 'white' : '#10b981'}; border-radius: 12px; font-size: 0.75rem; font-weight: 600;">
                    ${client.status}
                </span>
            </td>
        </tr>
    `).join('');
}

// Renderizar calendario (página de Calendario)
function renderCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    if (!calendarGrid) return;

    const daysInMonth = 29; // Febrero 2026
    const firstDayOfWeek = 6; // Febrero 1, 2026 es sábado
    const days = [];

    // Días vacíos al inicio
    for (let i = 0; i < firstDayOfWeek; i++) {
        days.push('<div style="padding: 0.75rem;"></div>');
    }

    // Días del mes
    for (let i = 1; i <= daysInMonth; i++) {
        const isToday = i === 14;
        const hasEvent = [14, 15, 16, 20, 24].includes(i);

        days.push(`
            <div style="
                padding: 0.75rem;
                text-align: center;
                background: ${isToday ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : hasEvent ? 'var(--bg-card)' : 'transparent'};
                border: 1px solid ${hasEvent ? 'var(--border-color)' : 'transparent'};
                border-radius: 8px;
                color: ${isToday ? 'white' : 'var(--text-primary)'};
                font-weight: ${isToday ? '700' : '500'};
                cursor: pointer;
                transition: all 0.2s ease;
                position: relative;
            " onmouseover="this.style.background='var(--bg-hover)'; this.style.borderColor='var(--color-primary)';" 
               onmouseout="this.style.background='${isToday ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : hasEvent ? 'var(--bg-card)' : 'transparent'}'; this.style.borderColor='${hasEvent ? 'var(--border-color)' : 'transparent'}';">
                ${i}
                ${hasEvent ? '<div style="width: 6px; height: 6px; background: #10b981; border-radius: 50%; position: absolute; top: 6px; right: 6px;"></div>' : ''}
            </div>
        `);
    }

    calendarGrid.innerHTML = '<div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5rem;">' + days.join('') + '</div>';
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', () => {
    // Renderizar contenido
    renderLeads();
    renderProperties();
    createActivityChart();

    // Botón de cerrar modal
    const closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeWhatsAppModal);
    }

    // Click en backdrop para cerrar modal
    const modalBackdrop = document.querySelector('.modal-backdrop');
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', closeWhatsAppModal);
    }

    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeWhatsAppModal();
        }
    });

    // Botón de enviar mensaje
    const sendBtn = document.getElementById('send-message');
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    // Enviar mensaje con Enter
    const messageInput = document.getElementById('message-input');
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Navegación entre páginas
    const navItems = document.querySelectorAll('.nav-item');
    const pages = {
        'dashboard': document.getElementById('dashboard-page'),
        'leads': document.getElementById('leads-page'),
        'properties': document.getElementById('properties-page'),
        'analytics': document.getElementById('analytics-page'),
        'clients': document.getElementById('clients-page'),
        'calendar': document.getElementById('calendar-page')
    };

    // Función para cambiar de página
    function navigateToPage(pageName) {
        // Ocultar todas las páginas
        Object.values(pages).forEach(page => {
            if (page) page.style.display = 'none';
        });

        // Mostrar la página seleccionada
        if (pages[pageName]) {
            pages[pageName].style.display = 'block';

            // Renderizar contenido específico de la página
            if (pageName === 'dashboard') {
                createActivityChart();
            } else if (pageName === 'leads') {
                renderAllLeads();
            } else if (pageName === 'properties') {
                renderAllProperties();
            } else if (pageName === 'analytics') {
                createRevenueChart();
            } else if (pageName === 'clients') {
                renderClientsTable();
            } else if (pageName === 'calendar') {
                renderCalendar();
            }
        }

        // Actualizar el título de la página
        const titles = {
            'dashboard': 'Habitat Prime CRM - Dashboard',
            'leads': 'Habitat Prime CRM - Leads',
            'properties': 'Habitat Prime CRM - Propiedades',
            'analytics': 'Habitat Prime CRM - Análisis',
            'clients': 'Habitat Prime CRM - Clientes',
            'calendar': 'Habitat Prime CRM - Calendario'
        };
        document.title = titles[pageName] || 'Habitat Prime CRM';
    }

    // Event listeners para navegación
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Actualizar clases activas
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Navegar a la página
            const pageName = item.dataset.page;
            if (pageName) {
                navigateToPage(pageName);
            }
        });
    });

    // Redimensionar gráfico cuando cambia el tamaño de la ventana
    window.addEventListener('resize', () => {
        createActivityChart();
    });

    // Animación de entrada para las cards
    const cards = document.querySelectorAll('.card, .stat-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideUp 0.5s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });

    // ===== FUNCIONALIDAD DE TODOS LOS BOTONES =====

    // Función helper para mostrar notificación
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
            z-index: 10000;
            font-weight: 600;
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Agregar animaciones para notificaciones
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(notificationStyle);

    // Botones principales "Nueva Propiedad", "Nuevo Lead", etc.
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.btn-primary');
        if (!target) return;

        const text = target.textContent.trim();

        if (text.includes('Nueva Propiedad')) {
            showNotification('✨ Formulario de nueva propiedad (próximamente)', 'info');
            console.log('Abrir modal para agregar nueva propiedad');
        } else if (text.includes('Nuevo Lead')) {
            showNotification('👤 Formulario de nuevo lead (próximamente)', 'info');
            console.log('Abrir modal para agregar nuevo lead');
        } else if (text.includes('Nuevo Cliente')) {
            showNotification('🆕 Formulario de nuevo cliente (próximamente)', 'info');
            console.log('Abrir modal para agregar nuevo cliente');
        } else if (text.includes('Nueva Cita')) {
            showNotification('📅 Formulario de nueva cita (próximamente)', 'info');
            console.log('Abrir modal para agendar nueva cita');
        }
    });

    // Botones secundarios "Ver todos", "Ver todas"
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.btn-secondary-small');
        if (!target) return;

        const text = target.textContent.trim();

        if (text.includes('Ver todos') || text.includes('Ver todas')) {
            const parentCard = target.closest('.card');
            const cardTitle = parentCard?.querySelector('.card-title')?.textContent || '';

            if (cardTitle.includes('Leads')) {
                // Navegar a página de Leads
                document.querySelector('[data-page="leads"]')?.click();
                showNotification('📋 Mostrando todos los leads', 'success');
            } else if (cardTitle.includes('Propiedades')) {
                // Navegar a página de Propiedades
                document.querySelector('[data-page="properties"]')?.click();
                showNotification('🏠 Mostrando todas las propiedades', 'success');
            }
        }
    });

    // Botones de Acciones Rápidas
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.action-btn');
        if (!target) return;

        const text = target.textContent.trim();

        if (text.includes('Nuevo Lead')) {
            showNotification('👤 Formulario de nuevo lead (próximamente)', 'info');
        } else if (text.includes('Nueva Propiedad')) {
            showNotification('🏠 Formulario de nueva propiedad (próximamente)', 'info');
        } else if (text.includes('Agendar Visita')) {
            showNotification('📅 Agendar visita (próximamente)', 'info');
        } else if (text.includes('Enviar Mensaje')) {
            showNotification('💬 Enviar mensaje (próximamente)', 'info');
        }
    });

    // Botón de notificaciones
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            showNotification('🔔 3 notificaciones nuevas', 'info');
            console.log('Mostrar panel de notificaciones');
        });
    }

    // Botón de configuración
    const settingsBtn = document.querySelector('.settings-btn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            showNotification('⚙️ Configuración (próximamente)', 'info');
            console.log('Abrir panel de configuración');
        });
    }

    // Perfil de usuario
    const userProfile = document.querySelector('.user-profile');
    if (userProfile) {
        userProfile.addEventListener('click', () => {
            showNotification('👤 Perfil de usuario (próximamente)', 'info');
            console.log('Abrir perfil de usuario');
        });
    }

    // Hacer que los items de leads sean clicables
    document.addEventListener('click', (e) => {
        const leadItem = e.target.closest('.lead-item');
        if (!leadItem) return;

        // Si el clic fue en el botón de WhatsApp, no hacer nada aquí
        if (e.target.closest('.whatsapp-btn')) return;

        const leadId = leadItem.dataset.leadId;
        if (leadId) {
            showNotification(`📋 Detalles del lead #${leadId} (próximamente)`, 'info');
            console.log('Mostrar detalles del lead:', leadId);
        }
    });

    // Hacer que los items de propiedades sean clicables
    document.addEventListener('click', (e) => {
        const propertyItem = e.target.closest('.property-item');
        if (!propertyItem) return;

        showNotification('🏠 Detalles de la propiedad (próximamente)', 'info');
        console.log('Mostrar detalles de la propiedad');
    });

    // Funcionalidad de búsqueda global
    const searchInput = document.querySelector('.top-bar .search-input');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            const query = e.target.value.trim();

            if (query.length > 0) {
                searchTimeout = setTimeout(() => {
                    showNotification(`🔍 Buscando: "${query}"`, 'info');
                    console.log('Buscar:', query);
                }, 500);
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (query) {
                    showNotification(`🔍 Resultados para: "${query}" (próximamente)`, 'info');
                    console.log('Ejecutar búsqueda:', query);
                }
            }
        });
    }

    // Funcionalidad de filtros y selectores
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('select-small')) {
            const value = e.target.value;
            showNotification(`✅ Filtro aplicado: ${value}`, 'success');
            console.log('Filtro seleccionado:', value);
        }
    });

    // Hacer clicables las tarjetas de estadísticas
    document.addEventListener('click', (e) => {
        const statCard = e.target.closest('.stat-card');
        if (!statCard) return;

        const label = statCard.querySelector('.stat-label')?.textContent || '';
        showNotification(`📊 Detalles de "${label}" (próximamente)`, 'info');
        console.log('Mostrar detalles de:', label);
    });

    // Hacer clicables los días del calendario
    document.addEventListener('click', (e) => {
        const calendarDay = e.target;
        if (!calendarDay.parentElement?.id?.includes('calendar-grid')) return;

        const dayNumber = calendarDay.textContent.trim();
        if (dayNumber && !isNaN(dayNumber)) {
            showNotification(`📅 Eventos del día ${dayNumber} (próximamente)`, 'info');
            console.log('Ver eventos del día:', dayNumber);
        }
    });

    // Hacer clicables las filas de la tabla de clientes
    document.addEventListener('click', (e) => {
        const tableRow = e.target.closest('#clients-table-body tr');
        if (!tableRow) return;

        const clientName = tableRow.querySelector('span')?.textContent || '';
        showNotification(`👤 Perfil de ${clientName} (próximamente)`, 'info');
        console.log('Mostrar perfil de cliente:', clientName);
    });

    // Hover effects adicionales para mejorar la interactividad
    document.querySelectorAll('.stat-card, .property-item, .lead-item').forEach(item => {
        item.style.cursor = 'pointer';
    });

    console.log('✅ CRM Habitat Prime - Todos los eventos interactivos configurados');
});

// ===== ANIMACIONES ADICIONALES =====
// Efecto de partículas en el fondo (sutil)
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    `;
    document.body.prepend(particlesContainer);

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(59, 130, 246, 0.3);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${10 + Math.random() * 20}s linear infinite;
            animation-delay: ${Math.random() * -20}s;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Crear partículas al cargar
document.addEventListener('DOMContentLoaded', createParticles);

// Agregar animación de float para las partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
        }
        10% {
            opacity: 0.3;
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5);
            opacity: 0.5;
        }
        90% {
            opacity: 0.3;
        }
    }
`;
document.head.appendChild(style);
