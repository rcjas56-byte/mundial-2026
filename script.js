// Datos de los partidos del Mundial 2026
const worldCupMatches = [
    // Grupo A
    { date: '2026-06-11', time: '15:00', home: 'México', homeCode: 'MEX', homeFlagEmoji: '🇲🇽', away: 'Sudáfrica', awayCode: 'RSA', awayFlagEmoji: '🇿🇦', stage: 'Fase de Grupos - Grupo A', stadium: 'Estadio Azteca, México', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },
    { date: '2026-06-11', time: '22:00', home: 'Corea del Sur', homeCode: 'KOR', homeFlagEmoji: '🇰🇷', away: 'República Checa', awayCode: 'CZE', awayFlagEmoji: '🇨🇿', stage: 'Fase de Grupos - Grupo A', stadium: 'Estadio Akron, Zapopan', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'A' },
    { date: '2026-06-16', time: '18:00', home: 'México', homeCode: 'MEX', homeFlagEmoji: '🇲🇽', away: 'Corea del Sur', awayCode: 'KOR', awayFlagEmoji: '🇰🇷', stage: 'Fase de Grupos - Grupo A', stadium: 'Estadio BBVA, Monterrey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },
    { date: '2026-06-16', time: '21:00', home: 'República Checa', homeCode: 'CZE', homeFlagEmoji: '🇨🇿', away: 'Sudáfrica', awayCode: 'RSA', awayFlagEmoji: '🇿🇦', stage: 'Fase de Grupos - Grupo A', stadium: 'Estadio NRG, Houston', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'A' },
    { date: '2026-06-20', time: '18:00', home: 'Sudáfrica', homeCode: 'RSA', homeFlagEmoji: '🇿🇦', away: 'Corea del Sur', awayCode: 'KOR', awayFlagEmoji: '🇰🇷', stage: 'Fase de Grupos - Grupo A', stadium: 'Estadio de Los Ángeles', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'A' },
    { date: '2026-06-20', time: '21:00', home: 'República Checa', homeCode: 'CZE', homeFlagEmoji: '🇨🇿', away: 'México', awayCode: 'MEX', awayFlagEmoji: '🇲🇽', stage: 'Fase de Grupos - Grupo A', stadium: 'Estadio de Dallas', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },

    // Grupo B
    { date: '2026-06-12', time: '15:00', home: 'Canadá', homeCode: 'CAN', homeFlagEmoji: '🇨🇦', away: 'Bosnia y Herzegovina', awayCode: 'BIH', awayFlagEmoji: '🇧🇦', stage: 'Fase de Grupos - Grupo B', stadium: 'BMO Field, Toronto', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-12', time: '21:00', home: 'Qatar', homeCode: 'QAT', homeFlagEmoji: '🇶🇦', away: 'Suiza', awayCode: 'SUI', awayFlagEmoji: '🇨🇭', stage: 'Fase de Grupos - Grupo B', stadium: 'Levi\'s Stadium, Santa Clara', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-17', time: '15:00', home: 'Canadá', homeCode: 'CAN', homeFlagEmoji: '🇨🇦', away: 'Qatar', awayCode: 'QAT', awayFlagEmoji: '🇶🇦', stage: 'Fase de Grupos - Grupo B', stadium: 'Estadio de Filadelfia', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-17', time: '21:00', home: 'Suiza', homeCode: 'SUI', homeFlagEmoji: '🇨🇭', away: 'Bosnia y Herzegovina', awayCode: 'BIH', awayFlagEmoji: '🇧🇦', stage: 'Fase de Grupos - Grupo B', stadium: 'Estadio de Miami', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-21', time: '18:00', home: 'Bosnia y Herzegovina', homeCode: 'BIH', homeFlagEmoji: '🇧🇦', away: 'Canadá', awayCode: 'CAN', awayFlagEmoji: '🇨🇦', stage: 'Fase de Grupos - Grupo B', stadium: 'Estadio de Seattle', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-21', time: '21:00', home: 'Suiza', homeCode: 'SUI', homeFlagEmoji: '🇨🇭', away: 'Qatar', awayCode: 'QAT', awayFlagEmoji: '🇶🇦', stage: 'Fase de Grupos - Grupo B', stadium: 'Estadio de Los Ángeles', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },

    // Grupo C
    { date: '2026-06-13', time: '18:00', home: 'Brasil', homeCode: 'BRA', homeFlagEmoji: '🇧🇷', away: 'Marruecos', awayCode: 'MAR', awayFlagEmoji: '🇲🇦', stage: 'Fase de Grupos - Grupo C', stadium: 'MetLife Stadium, New Jersey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-13', time: '21:00', home: 'Haití', homeCode: 'HAI', homeFlagEmoji: '🇭🇹', away: 'Escocia', awayCode: 'SCO', awayFlagEmoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', stage: 'Fase de Grupos - Grupo C', stadium: 'Gillette Stadium, Foxborough', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'C' },
    { date: '2026-06-18', time: '15:00', home: 'Brasil', homeCode: 'BRA', homeFlagEmoji: '🇧🇷', away: 'Haití', awayCode: 'HAI', awayFlagEmoji: '🇭🇹', stage: 'Fase de Grupos - Grupo C', stadium: 'Estadio de Filadelfia', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-18', time: '21:00', home: 'Escocia', homeCode: 'SCO', homeFlagEmoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', away: 'Marruecos', awayCode: 'MAR', awayFlagEmoji: '🇲🇦', stage: 'Fase de Grupos - Grupo C', stadium: 'Estadio de New Jersey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'C' },
    { date: '2026-06-22', time: '18:00', home: 'Marruecos', homeCode: 'MAR', homeFlagEmoji: '🇲🇦', away: 'Haití', awayCode: 'HAI', awayFlagEmoji: '🇭🇹', stage: 'Fase de Grupos - Grupo C', stadium: 'Estadio de Kansas City', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-22', time: '21:00', home: 'Escocia', homeCode: 'SCO', homeFlagEmoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', away: 'Brasil', awayCode: 'BRA', awayFlagEmoji: '🇧🇷', stage: 'Fase de Grupos - Grupo C', stadium: 'Estadio de Nueva York', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },

    // Grupo D
    { date: '2026-06-14', time: '21:00', home: 'Estados Unidos', homeCode: 'USA', homeFlagEmoji: '🇺🇸', away: 'Paraguay', awayCode: 'PAR', awayFlagEmoji: '🇵🇾', stage: 'Fase de Grupos - Grupo D', stadium: 'SoFi Stadium, Inglewood', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
    { date: '2026-06-15', time: '01:00', home: 'Alemania', homeCode: 'GER', homeFlagEmoji: '🇩🇪', away: 'Curazao', awayCode: 'CUW', awayFlagEmoji: '🇨🇼', stage: 'Fase de Grupos - Grupo D', stadium: 'NRG Stadium, Houston', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
];

let allMatches = [...worldCupMatches];
let filteredMatches = [...worldCupMatches];
let currentFilter = 'all';
let currentGroup = 'all';

// Elementos del DOM
const matchesGrid = document.getElementById('matchesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const groupButtons = document.querySelectorAll('.group-btn');
const searchInput = document.getElementById('searchTeam');
const lastUpdateSpan = document.getElementById('lastUpdate');
const refreshIcon = document.getElementById('refreshIcon');

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderMatches();
    setupEventListeners();
    startAutoRefresh();
    updateLastUpdateTime();
});

// Event Listeners
function setupEventListeners() {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            applyFilter();
        });
    });

    groupButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            groupButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentGroup = e.target.dataset.group;
            applyFilter();
        });
    });

    searchInput.addEventListener('input', (e) => {
        applySearch(e.target.value);
    });
}

// Aplicar filtro
function applyFilter() {
    let result = [...allMatches];

    // Filtrar por estado
    if (currentFilter !== 'all') {
        result = result.filter(match => match.status === currentFilter);
    }

    // Filtrar por grupo
    if (currentGroup !== 'all') {
        result = result.filter(match => match.group === currentGroup);
    }

    // Si hay búsqueda activa, aplicarla también
    const searchTerm = searchInput.value.trim().toLowerCase();
    if (searchTerm) {
        result = result.filter(match => 
            match.home.toLowerCase().includes(searchTerm) || 
            match.away.toLowerCase().includes(searchTerm)
        );
    }

    filteredMatches = result;
    renderMatches();
}

// Buscar equipo
function applySearch(searchTerm) {
    searchTerm = searchTerm.toLowerCase();
    
    let result = [...allMatches];

    // Aplicar filtros de estado y grupo
    if (currentFilter !== 'all') {
        result = result.filter(m => m.status === currentFilter);
    }
    if (currentGroup !== 'all') {
        result = result.filter(m => m.group === currentGroup);
    }

    // Aplicar búsqueda
    if (searchTerm) {
        result = result.filter(match =>
            match.home.toLowerCase().includes(searchTerm) || 
            match.away.toLowerCase().includes(searchTerm)
        );
    }

    filteredMatches = result;
    renderMatches();
}

// Renderizar partidos
function renderMatches() {
    if (filteredMatches.length === 0) {
        matchesGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <p>No se encontraron partidos</p>
            </div>
        `;
        return;
    }

    matchesGrid.innerHTML = filteredMatches.map(match => `
        <div class="match-card ${match.status}">
            <div class="match-header">
                <span class="match-date">${formatDate(match.date)}</span>
                <span class="match-status status-${match.status}">
                    ${getStatusText(match.status)}
                </span>
            </div>
            
            <div class="match-body">
                <div class="team">
                    <div class="team-flag">${match.homeFlagEmoji}</div>
                    <div class="team-name">${match.home}</div>
                </div>
                
                <div class="score">
                    ${match.score.home !== null ? `
                        <div class="score-number">${match.score.home} - ${match.score.away}</div>
                    ` : `
                        <div class="vs">VS</div>
                    `}
                </div>
                
                <div class="team">
                    <div class="team-flag">${match.awayFlagEmoji}</div>
                    <div class="team-name">${match.away}</div>
                </div>
            </div>
            
            <div class="match-time">${match.time}</div>
            
            <div class="match-info">
                <div class="stage"><i class="fas fa-trophy"></i> ${match.stage}</div>
            </div>
            
            <div class="stadium">
                <i class="fas fa-map-marker-alt"></i> ${match.stadium}
            </div>
            
            <div class="broadcast-channels">
                ${match.broadcasts.map(channel => `
                    <span class="broadcast-badge">
                        <i class="fas fa-tv"></i> ${channel}
                    </span>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Formatear fecha
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('es-AR', { weekday: 'short', month: 'short', day: 'numeric' });
}

// Obtener texto del estado
function getStatusText(status) {
    const statusMap = {
        'live': '🔴 EN VIVO',
        'finished': '✅ FINALIZADO',
        'upcoming': '⏰ PRÓXIMO'
    };
    return statusMap[status] || status;
}

// Actualización automática en vivo
function startAutoRefresh() {
    setInterval(() => {
        updateMatchesStatus();
        updateLastUpdateTime();
    }, 30000); // Actualizar cada 30 segundos
}

// Simular actualización de resultados en vivo
function updateMatchesStatus() {
    const now = new Date();
    
    allMatches.forEach(match => {
        const matchDateTime = new Date(`${match.date}T${match.time}:00`);
        const timeDiff = now - matchDateTime;
        const minutesPassed = Math.floor(timeDiff / (1000 * 60));
        
        if (minutesPassed >= -5 && minutesPassed <= 150) {
            // El partido está o está cerca de empezar
            if (match.status !== 'live' && minutesPassed >= 0) {
                match.status = 'live';
                // Simular puntuación en vivo
                if (match.score.home === null) {
                    match.score.home = 0;
                    match.score.away = 0;
                }
            }
        } else if (minutesPassed > 150) {
            // El partido terminó
            match.status = 'finished';
            if (match.score.home === null) {
                match.score.home = Math.floor(Math.random() * 4);
                match.score.away = Math.floor(Math.random() * 4);
            }
        }
    });
    
    applyFilter();
}

// Actualizar hora de última actualización
function updateLastUpdateTime() {
    const now = new Date();
    lastUpdateSpan.textContent = now.toLocaleTimeString('es-AR');
}

// Simular cambios en puntuaciones en vivo cada 3-5 minutos
setInterval(() => {
    allMatches.forEach(match => {
        if (match.status === 'live' && Math.random() < 0.3) {
            if (Math.random() < 0.5) {
                match.score.home += 1;
            } else {
                match.score.away += 1;
            }
            applyFilter();
        }
    });
}, 180000); // Cada 3 minutos
