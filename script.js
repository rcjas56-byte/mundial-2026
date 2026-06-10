// Datos completos del Mundial 2026 - 12 Grupos, 48 Países
const worldCupMatches = [
    // GRUPO A
    { date: '2026-06-11', time: '15:00', home: 'México', homeCode: 'MEX', homeFlagEmoji: '🇲🇽', away: 'Sudáfrica', awayCode: 'RSA', awayFlagEmoji: '🇿🇦', stage: 'Fase de Grupos', stadium: 'Estadio Azteca, México', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },
    { date: '2026-06-12', time: '18:00', home: 'Uruguay', homeCode: 'URU', homeFlagEmoji: '🇺🇾', away: 'Panamá', awayCode: 'PAN', awayFlagEmoji: '🇵🇦', stage: 'Fase de Grupos', stadium: 'Estadio BBVA, Monterrey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },
    { date: '2026-06-17', time: '15:00', home: 'México', homeCode: 'MEX', homeFlagEmoji: '🇲🇽', away: 'Uruguay', awayCode: 'URU', awayFlagEmoji: '🇺🇾', stage: 'Fase de Grupos', stadium: 'Estadio Akron, Zapopan', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },
    { date: '2026-06-17', time: '18:00', home: 'Panamá', awayCode: 'PAN', homeFlagEmoji: '🇵🇦', away: 'Sudáfrica', awayCode: 'RSA', awayFlagEmoji: '🇿🇦', stage: 'Fase de Grupos', stadium: 'Estadio NRG, Houston', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'A' },
    { date: '2026-06-21', time: '21:00', home: 'Sudáfrica', homeCode: 'RSA', homeFlagEmoji: '🇿🇦', away: 'Uruguay', awayCode: 'URU', awayFlagEmoji: '🇺🇾', stage: 'Fase de Grupos', stadium: 'Estadio de Los Ángeles', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'A' },
    { date: '2026-06-22', time: '21:00', home: 'Panamá', homeCode: 'PAN', homeFlagEmoji: '🇵🇦', away: 'México', awayCode: 'MEX', awayFlagEmoji: '🇲🇽', stage: 'Fase de Grupos', stadium: 'Estadio de Dallas', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },

    // GRUPO B
    { date: '2026-06-11', time: '18:00', home: 'Argentina', homeCode: 'ARG', homeFlagEmoji: '🇦🇷', away: 'Marruecos', awayCode: 'MAR', awayFlagEmoji: '🇲🇦', stage: 'Fase de Grupos', stadium: 'Estadio River Plate, Buenos Aires', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['TyC Sports', 'TV Pública'], group: 'B' },
    { date: '2026-06-12', time: '21:00', home: 'Perú', homeCode: 'PER', homeFlagEmoji: '🇵🇪', away: 'Paraguay', awayCode: 'PAR', awayFlagEmoji: '🇵🇾', stage: 'Fase de Grupos', stadium: 'Estadio Monumental, Lima', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-18', time: '15:00', home: 'Argentina', homeCode: 'ARG', homeFlagEmoji: '🇦🇷', away: 'Perú', awayCode: 'PER', awayFlagEmoji: '🇵🇪', stage: 'Fase de Grupos', stadium: 'Estadio de Nueva Jersey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['TyC Sports', 'TV Pública'], group: 'B' },
    { date: '2026-06-18', time: '21:00', home: 'Paraguay', homeCode: 'PAR', homeFlagEmoji: '🇵🇾', away: 'Marruecos', awayCode: 'MAR', awayFlagEmoji: '🇲🇦', stage: 'Fase de Grupos', stadium: 'Estadio MetLife, New Jersey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-23', time: '18:00', home: 'Marruecos', homeCode: 'MAR', homeFlagEmoji: '🇲🇦', away: 'Perú', awayCode: 'PER', awayFlagEmoji: '🇵🇪', stage: 'Fase de Grupos', stadium: 'Estadio de Seattle', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-23', time: '21:00', home: 'Paraguay', homeCode: 'PAR', homeFlagEmoji: '🇵🇾', away: 'Argentina', awayCode: 'ARG', awayFlagEmoji: '🇦🇷', stage: 'Fase de Grupos', stadium: 'Estadio de Los Ángeles', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['TyC Sports', 'TV Pública'], group: 'B' },

    // GRUPO C
    { date: '2026-06-13', time: '15:00', home: 'Brasil', homeCode: 'BRA', homeFlagEmoji: '🇧🇷', away: 'España', awayCode: 'ESP', awayFlagEmoji: '🇪🇸', stage: 'Fase de Grupos', stadium: 'Estadio Maracaná, Río de Janeiro', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-13', time: '21:00', home: 'Costa Rica', homeCode: 'CRC', homeFlagEmoji: '🇨🇷', away: 'Nueva Zelanda', awayCode: 'NZL', awayFlagEmoji: '🇳🇿', stage: 'Fase de Grupos', stadium: 'Estadio Nacional, San José', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'ViX'], group: 'C' },
    { date: '2026-06-19', time: '15:00', home: 'Brasil', homeCode: 'BRA', homeFlagEmoji: '🇧🇷', away: 'Costa Rica', awayCode: 'CRC', awayFlagEmoji: '🇨🇷', stage: 'Fase de Grupos', stadium: 'Estadio de São Paulo', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-19', time: '21:00', home: 'Nueva Zelanda', homeCode: 'NZL', homeFlagEmoji: '🇳🇿', away: 'España', awayCode: 'ESP', awayFlagEmoji: '🇪🇸', stage: 'Fase de Grupos', stadium: 'Estadio de Vancouver', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-24', time: '18:00', home: 'España', homeCode: 'ESP', homeFlagEmoji: '🇪🇸', away: 'Costa Rica', awayCode: 'CRC', awayFlagEmoji: '🇨🇷', stage: 'Fase de Grupos', stadium: 'Estadio de Miami', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-24', time: '21:00', home: 'Nueva Zelanda', homeCode: 'NZL', homeFlagEmoji: '🇳🇿', away: 'Brasil', awayCode: 'BRA', awayFlagEmoji: '🇧🇷', stage: 'Fase de Grupos', stadium: 'Estadio de Auckland', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },

    // GRUPO D
    { date: '2026-06-14', time: '15:00', home: 'Francia', homeCode: 'FRA', homeFlagEmoji: '🇫🇷', away: 'Holanda', awayCode: 'NED', awayFlagEmoji: '🇳🇱', stage: 'Fase de Grupos', stadium: 'Estadio de París', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
    { date: '2026-06-14', time: '21:00', home: 'Polonia', homeCode: 'POL', homeFlagEmoji: '🇵🇱', away: 'Senegal', awayCode: 'SEN', awayFlagEmoji: '🇸🇳', stage: 'Fase de Grupos', stadium: 'Estadio de Varsovia', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'D' },
    { date: '2026-06-20', time: '15:00', home: 'Francia', homeCode: 'FRA', homeFlagEmoji: '🇫🇷', away: 'Polonia', awayCode: 'POL', awayFlagEmoji: '🇵🇱', stage: 'Fase de Grupos', stadium: 'Estadio de Marsella', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
    { date: '2026-06-20', time: '21:00', home: 'Senegal', homeCode: 'SEN', homeFlagEmoji: '🇸🇳', away: 'Holanda', awayCode: 'NED', awayFlagEmoji: '🇳🇱', stage: 'Fase de Grupos', stadium: 'Estadio de Dakar', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'D' },
    { date: '2026-06-25', time: '18:00', home: 'Holanda', homeCode: 'NED', homeFlagEmoji: '🇳🇱', away: 'Polonia', awayCode: 'POL', awayFlagEmoji: '🇵🇱', stage: 'Fase de Grupos', stadium: 'Estadio de Ámsterdam', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
    { date: '2026-06-25', time: '21:00', home: 'Senegal', homeCode: 'SEN', homeFlagEmoji: '🇸🇳', away: 'Francia', awayCode: 'FRA', awayFlagEmoji: '🇫🇷', stage: 'Fase de Grupos', stadium: 'Estadio de Lyon', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },

    // GRUPO E
    { date: '2026-06-15', time: '15:00', home: 'Alemania', homeCode: 'GER', homeFlagEmoji: '🇩🇪', away: 'Estados Unidos', awayCode: 'USA', awayFlagEmoji: '🇺🇸', stage: 'Fase de Grupos', stadium: 'Estadio de Berlín', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },
    { date: '2026-06-15', time: '21:00', home: 'Japón', homeCode: 'JPN', homeFlagEmoji: '🇯🇵', away: 'Marruecos', awayCode: 'MAR', awayFlagEmoji: '🇲🇦', stage: 'Fase de Grupos', stadium: 'Estadio Olímpico, Tokio', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'E' },
    { date: '2026-06-21', time: '15:00', home: 'Alemania', homeCode: 'GER', homeFlagEmoji: '🇩🇪', away: 'Japón', awayCode: 'JPN', awayFlagEmoji: '🇯🇵', stage: 'Fase de Grupos', stadium: 'Estadio de Múnich', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },
    { date: '2026-06-21', time: '18:00', home: 'Marruecos', homeCode: 'MAR', homeFlagEmoji: '🇲🇦', away: 'Estados Unidos', awayCode: 'USA', awayFlagEmoji: '🇺🇸', stage: 'Fase de Grupos', stadium: 'Estadio de Nueva York', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },
    { date: '2026-06-26', time: '18:00', home: 'Estados Unidos', homeCode: 'USA', homeFlagEmoji: '🇺🇸', away: 'Japón', awayCode: 'JPN', awayFlagEmoji: '🇯🇵', stage: 'Fase de Grupos', stadium: 'Estadio de Chicago', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },
    { date: '2026-06-26', time: '21:00', home: 'Marruecos', homeCode: 'MAR', homeFlagEmoji: '🇲🇦', away: 'Alemania', awayCode: 'GER', awayFlagEmoji: '🇩🇪', stage: 'Fase de Grupos', stadium: 'Estadio de Marrakech', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },

    // GRUPO F
    { date: '2026-06-16', time: '15:00', home: 'Bélgica', homeCode: 'BEL', homeFlagEmoji: '🇧🇪', away: 'Portugal', awayCode: 'POR', awayFlagEmoji: '🇵🇹', stage: 'Fase de Grupos', stadium: 'Estadio de Bruselas', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'F' },
    { date: '2026-06-16', time: '21:00', home: 'Eslovaquia', homeCode: 'SVK', homeFlagEmoji: '🇸🇰', away: 'Canadá', awayCode: 'CAN', awayFlagEmoji: '🇨🇦', stage: 'Fase de Grupos', stadium: 'Estadio de Bratislava', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'F' },
    { date: '2026-06-22', time: '15:00', home: 'Bélgica', homeCode: 'BEL', homeFlagEmoji: '🇧🇪', away: 'Eslovaquia', awayCode: 'SVK', awayFlagEmoji: '🇸🇰', stage: 'Fase de Grupos', stadium: 'Estadio de Amberes', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'F' },
    { date: '2026-06-22', time: '18:00', home: 'Canadá', homeCode: 'CAN', homeFlagEmoji: '🇨🇦', away: 'Portugal', awayCode: 'POR', awayFlagEmoji: '🇵🇹', stage: 'Fase de Grupos', stadium: 'Estadio BMO, Toronto', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'F' },
    { date: '2026-06-27', time: '18:00', home: 'Portugal', homeCode: 'POR', homeFlagEmoji: '🇵🇹', away: 'Eslovaquia', awayCode: 'SVK', awayFlagEmoji: '🇸🇰', stage: 'Fase de Grupos', stadium: 'Estadio do Dragão, Oporto', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'F' },
    { date: '2026-06-27', time: '21:00', home: 'Canadá', homeCode: 'CAN', homeFlagEmoji: '🇨🇦', away: 'Bélgica', awayCode: 'BEL', awayFlagEmoji: '🇧🇪', stage: 'Fase de Grupos', stadium: 'Estadio de Vancouver', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'F' },

    // GRUPO G
    { date: '2026-06-17', time: '21:00', home: 'Dinamarca', homeCode: 'DEN', homeFlagEmoji: '🇩🇰', away: 'Túnez', awayCode: 'TUN', awayFlagEmoji: '🇹🇳', stage: 'Fase de Grupos', stadium: 'Estadio de Copenhague', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },
    { date: '2026-06-18', time: '18:00', home: 'Sudán', homeCode: 'SDN', homeFlagEmoji: '🇸🇩', away: 'Islas Salomón', awayCode: 'SLB', awayFlagEmoji: '🇸🇧', stage: 'Fase de Grupos', stadium: 'Estadio de Jartum', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },
    { date: '2026-06-23', time: '15:00', home: 'Dinamarca', homeCode: 'DEN', homeFlagEmoji: '🇩🇰', away: 'Sudán', awayCode: 'SDN', awayFlagEmoji: '🇸🇩', stage: 'Fase de Grupos', stadium: 'Estadio de Aarhus', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },
    { date: '2026-06-23', time: '21:00', home: 'Islas Salomón', homeCode: 'SLB', homeFlagEmoji: '🇸🇧', away: 'Túnez', awayCode: 'TUN', awayFlagEmoji: '🇹🇳', stage: 'Fase de Grupos', stadium: 'Estadio de Honiara', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },
    { date: '2026-06-28', time: '18:00', home: 'Túnez', homeCode: 'TUN', homeFlagEmoji: '🇹🇳', away: 'Sudán', awayCode: 'SDN', awayFlagEmoji: '🇸🇩', stage: 'Fase de Grupos', stadium: 'Estadio de Túnez', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },
    { date: '2026-06-28', time: '21:00', home: 'Islas Salomón', homeCode: 'SLB', homeFlagEmoji: '🇸🇧', away: 'Dinamarca', awayCode: 'DEN', awayFlagEmoji: '🇩🇰', stage: 'Fase de Grupos', stadium: 'Estadio de Apia', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },

    // GRUPO H
    { date: '2026-06-11', time: '21:00', home: 'Inglaterra', homeCode: 'ENG', homeFlagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', away: 'Serbia', awayCode: 'SRB', awayFlagEmoji: '🇷🇸', stage: 'Fase de Grupos', stadium: 'Estadio de Wembley, Londres', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'H' },
    { date: '2026-06-12', time: '18:00', home: 'Chile', homeCode: 'CHI', homeFlagEmoji: '🇨🇱', away: 'Bolivia', awayCode: 'BOL', awayFlagEmoji: '🇧🇴', stage: 'Fase de Grupos', stadium: 'Estadio Nacional, Santiago', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'H' },
    { date: '2026-06-19', time: '18:00', home: 'Inglaterra', homeCode: 'ENG', homeFlagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', away: 'Chile', awayCode: 'CHI', awayFlagEmoji: '🇨🇱', stage: 'Fase de Grupos', stadium: 'Estadio de Manchester', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'H' },
    { date: '2026-06-19', time: '21:00', home: 'Bolivia', homeCode: 'BOL', homeFlagEmoji: '🇧🇴', away: 'Serbia', awayCode: 'SRB', awayFlagEmoji: '🇷🇸', stage: 'Fase de Grupos', stadium: 'Estadio de La Paz', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'H' },
    { date: '2026-06-24', time: '15:00', home: 'Serbia', homeCode: 'SRB', homeFlagEmoji: '🇷🇸', away: 'Chile', awayCode: 'CHI', awayFlagEmoji: '🇨🇱', stage: 'Fase de Grupos', stadium: 'Estadio de Belgrado', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'H' },
    { date: '2026-06-24', time: '21:00', home: 'Bolivia', homeCode: 'BOL', homeFlagEmoji: '🇧🇴', away: 'Inglaterra', awayCode: 'ENG', awayFlagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', stage: 'Fase de Grupos', stadium: 'Estadio de Oruro', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'H' },

    // GRUPO I
    { date: '2026-06-13', time: '18:00', home: 'Italia', homeCode: 'ITA', homeFlagEmoji: '🇮🇹', away: 'Colombia', awayCode: 'COL', awayFlagEmoji: '🇨🇴', stage: 'Fase de Grupos', stadium: 'Estadio Olímpico, Roma', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'I' },
    { date: '2026-06-14', time: '18:00', home: 'Ecuador', homeCode: 'ECU', homeFlagEmoji: '🇪🇨', away: 'Guinea', awayCode: 'GIN', awayFlagEmoji: '🇬🇳', stage: 'Fase de Grupos', stadium: 'Estadio de Quito', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'I' },
    { date: '2026-06-20', time: '18:00', home: 'Italia', homeCode: 'ITA', homeFlagEmoji: '🇮🇹', away: 'Ecuador', awayCode: 'ECU', awayFlagEmoji: '🇪🇨', stage: 'Fase de Grupos', stadium: 'Estadio de Mila', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'I' },
    { date: '2026-06-21', time: '21:00', home: 'Guinea', homeCode: 'GIN', homeFlagEmoji: '🇬🇳', away: 'Colombia', awayCode: 'COL', awayFlagEmoji: '🇨🇴', stage: 'Fase de Grupos', stadium: 'Estadio de Conakry', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'I' },
    { date: '2026-06-25', time: '21:00', home: 'Colombia', homeCode: 'COL', homeFlagEmoji: '🇨🇴', away: 'Ecuador', awayCode: 'ECU', awayFlagEmoji: '🇪🇨', stage: 'Fase de Grupos', stadium: 'Estadio El Campín, Bogotá', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'I' },
    { date: '2026-06-26', time: '18:00', home: 'Guinea', homeCode: 'GIN', homeFlagEmoji: '🇬🇳', away: 'Italia', awayCode: 'ITA', awayFlagEmoji: '🇮🇹', stage: 'Fase de Grupos', stadium: 'Estadio de Kindia', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'I' },

    // GRUPO J
    { date: '2026-06-14', time: '21:00', home: 'Croacia', homeCode: 'CRO', homeFlagEmoji: '🇭🇷', away: 'Tailandia', awayCode: 'THA', awayFlagEmoji: '🇹🇭', stage: 'Fase de Grupos', stadium: 'Estadio Maksimir, Zagreb', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },
    { date: '2026-06-15', time: '18:00', home: 'Grecia', homeCode: 'GRE', homeFlagEmoji: '🇬🇷', away: 'Irlanda del Norte', awayCode: 'NIR', awayFlagEmoji: '🏴󠁧󠁢󠁮󠁩󠁲󠁿', stage: 'Fase de Grupos', stadium: 'Estadio Olímpico, Atenas', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },
    { date: '2026-06-22', time: '21:00', home: 'Croacia', homeCode: 'CRO', homeFlagEmoji: '🇭🇷', away: 'Grecia', awayCode: 'GRE', awayFlagEmoji: '🇬🇷', stage: 'Fase de Grupos', stadium: 'Estadio de Split', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },
    { date: '2026-06-23', time: '18:00', home: 'Irlanda del Norte', homeCode: 'NIR', homeFlagEmoji: '🏴󠁧󠁢󠁮󠁩󠁲󠁿', away: 'Tailandia', awayCode: 'THA', awayFlagEmoji: '🇹🇭', stage: 'Fase de Grupos', stadium: 'Estadio de Windsor Park, Belfast', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },
    { date: '2026-06-27', time: '15:00', home: 'Tailandia', homeCode: 'THA', homeFlagEmoji: '🇹🇭', away: 'Grecia', awayCode: 'GRE', awayFlagEmoji: '🇬🇷', stage: 'Fase de Grupos', stadium: 'Estadio de Bangkok', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },
    { date: '2026-06-27', time: '21:00', home: 'Irlanda del Norte', homeCode: 'NIR', homeFlagEmoji: '🏴󠁧󠁢󠁮󠁩󠁲󠁿', away: 'Croacia', awayCode: 'CRO', awayFlagEmoji: '🇭🇷', stage: 'Fase de Grupos', stadium: 'Estadio de Bangor', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },

    // GRUPO K
    { date: '2026-06-16', time: '18:00', home: 'Suiza', homeCode: 'SUI', homeFlagEmoji: '🇨🇭', away: 'Qatar', awayCode: 'QAT', awayFlagEmoji: '🇶🇦', stage: 'Fase de Grupos', stadium: 'Estadio de Basilea', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'K' },
    { date: '2026-06-17', time: '18:00', home: 'Camerún', homeCode: 'CMR', homeFlagEmoji: '🇨🇲', away: 'Uzbekistán', awayCode: 'UZB', awayFlagEmoji: '🇺🇿', stage: 'Fase de Grupos', stadium: 'Estadio de Yaoundé', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'K' },
    { date: '2026-06-23', time: '18:00', home: 'Suiza', homeCode: 'SUI', homeFlagEmoji: '🇨🇭', away: 'Camerún', awayCode: 'CMR', awayFlagEmoji: '🇨🇲', stage: 'Fase de Grupos', stadium: 'Estadio de Berna', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'K' },
    { date: '2026-06-24', time: '18:00', home: 'Uzbekistán', homeCode: 'UZB', homeFlagEmoji: '🇺🇿', away: 'Qatar', awayCode: 'QAT', awayFlagEmoji: '🇶🇦', stage: 'Fase de Grupos', stadium: 'Estadio de Samarcanda', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'K' },
    { date: '2026-06-28', time: '15:00', home: 'Qatar', homeCode: 'QAT', homeFlagEmoji: '🇶🇦', away: 'Camerún', awayCode: 'CMR', awayFlagEmoji: '🇨🇲', stage: 'Fase de Grupos', stadium: 'Estadio de Doha', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'K' },
    { date: '2026-06-28', time: '21:00', home: 'Uzbekistán', homeCode: 'UZB', homeFlagEmoji: '🇺🇿', away: 'Suiza', awayCode: 'SUI', awayFlagEmoji: '🇨🇭', stage: 'Fase de Grupos', stadium: 'Estadio de Tashkent', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'K' },

    // GRUPO L
    { date: '2026-06-18', time: '18:00', home: 'Austria', homeCode: 'AUT', homeFlagEmoji: '🇦🇹', away: 'Kazajistán', awayCode: 'KAZ', awayFlagEmoji: '🇰🇿', stage: 'Fase de Grupos', stadium: 'Estadio Ernst Happel, Viena', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'L' },
    { date: '2026-06-18', time: '21:00', home: 'Noruega', homeCode: 'NOR', homeFlagEmoji: '🇳🇴', away: 'Gales', awayCode: 'WAL', awayFlagEmoji: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', stage: 'Fase de Grupos', stadium: 'Estadio de Oslo', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'L' },
    { date: '2026-06-24', time: '15:00', home: 'Austria', homeCode: 'AUT', homeFlagEmoji: '🇦🇹', away: 'Noruega', awayCode: 'NOR', awayFlagEmoji: '🇳🇴', stage: 'Fase de Grupos', stadium: 'Estadio de Salzburgo', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'L' },
    { date: '2026-06-25', time: '15:00', home: 'Gales', homeCode: 'WAL', homeFlagEmoji: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', away: 'Kazajistán', awayCode: 'KAZ', awayFlagEmoji: '🇰🇿', stage: 'Fase de Grupos', stadium: 'Estadio de Cardiff', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'L' },
    { date: '2026-06-29', time: '18:00', home: 'Kazajistán', homeCode: 'KAZ', homeFlagEmoji: '🇰🇿', away: 'Noruega', awayCode: 'NOR', awayFlagEmoji: '🇳🇴', stage: 'Fase de Grupos', stadium: 'Estadio de Núrsmiltan', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'L' },
    { date: '2026-06-29', time: '21:00', home: 'Gales', homeCode: 'WAL', homeFlagEmoji: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', away: 'Austria', awayCode: 'AUT', awayFlagEmoji: '🇦🇹', stage: 'Fase de Grupos', stadium: 'Estadio de Swansea', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'L' },
];

let allMatches = [...worldCupMatches];
let filteredMatches = [...worldCupMatches];
let currentFilter = 'all';
let currentGroup = 'all';

// Elementos del DOM
const matchesGrid = document.getElementById('matchesGrid');
const groupButtons = document.querySelectorAll('.group-btn');
const searchInput = document.getElementById('searchTeam');
const lastUpdateSpan = document.getElementById('lastUpdate');

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderMatches();
    setupEventListeners();
    startAutoRefresh();
    updateLastUpdateTime();
});

// Event Listeners
function setupEventListeners() {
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

    // Aplicar filtro de grupo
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
                <div class="stage"><i class="fas fa-trophy"></i> ${match.stage} - ${match.group}</div>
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

// Simular cambios en puntuaciones en vivo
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
