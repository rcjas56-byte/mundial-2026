// Datos correctos del Mundial 2026 - Fechas 1, 2 y 3
const worldCupMatches = [
    // FECHA 1
    // GRUPO A
    { date: '2026-06-11', time: '16:00', home: 'México', homeCode: 'MEX', homeFlagEmoji: '🇲🇽', away: 'Sudáfrica', awayCode: 'RSA', awayFlagEmoji: '🇿🇦', stage: 'Fase de Grupos', stadium: 'Estadio Ciudad de México', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },
    { date: '2026-06-11', time: '23:00', home: 'Corea del Sur', homeCode: 'KOR', homeFlagEmoji: '🇰🇷', away: 'República Checa', awayCode: 'CZE', awayFlagEmoji: '🇨🇿', stage: 'Fase de Grupos', stadium: 'Estadio Guadalajara', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },

    // GRUPO B
    { date: '2026-06-12', time: '16:00', home: 'Canadá', homeCode: 'CAN', homeFlagEmoji: '🇨🇦', away: 'Bosnia', awayCode: 'BIH', awayFlagEmoji: '🇧🇦', stage: 'Fase de Grupos', stadium: 'Toronto Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-13', time: '16:00', home: 'Qatar', homeCode: 'QAT', homeFlagEmoji: '🇶🇦', away: 'Suiza', awayCode: 'SUI', awayFlagEmoji: '🇨🇭', stage: 'Fase de Grupos', stadium: 'San Francisco Bay Area Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },

    // GRUPO C
    { date: '2026-06-13', time: '19:00', home: 'Brasil', homeCode: 'BRA', homeFlagEmoji: '🇧🇷', away: 'Marruecos', awayCode: 'MAR', awayFlagEmoji: '🇲🇦', stage: 'Fase de Grupos', stadium: 'Nueva York / Nueva Jersey Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-13', time: '22:00', home: 'Haití', homeCode: 'HAI', homeFlagEmoji: '🇭🇹', away: 'Escocia', awayCode: 'SCO', awayFlagEmoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', stage: 'Fase de Grupos', stadium: 'Boston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'C' },

    // GRUPO D
    { date: '2026-06-12', time: '22:00', home: 'Estados Unidos', homeCode: 'USA', homeFlagEmoji: '🇺🇸', away: 'Paraguay', awayCode: 'PAR', awayFlagEmoji: '🇵🇾', stage: 'Fase de Grupos', stadium: 'Los Angeles Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
    { date: '2026-06-14', time: '01:00', home: 'Australia', homeCode: 'AUS', homeFlagEmoji: '🇦🇺', away: 'Turquía', awayCode: 'TUR', awayFlagEmoji: '🇹🇷', stage: 'Fase de Grupos', stadium: 'BC Place Vancouver', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },

    // GRUPO E
    { date: '2026-06-14', time: '14:00', home: 'Alemania', homeCode: 'GER', homeFlagEmoji: '🇩🇪', away: 'Curazao', awayCode: 'CUW', awayFlagEmoji: '🇨🇼', stage: 'Fase de Grupos', stadium: 'Houston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },
    { date: '2026-06-14', time: '20:00', home: 'Costa de Marfil', homeCode: 'CIV', homeFlagEmoji: '🇨🇮', away: 'Ecuador', awayCode: 'ECU', awayFlagEmoji: '🇪🇨', stage: 'Fase de Grupos', stadium: 'Philadelphia Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },

    // GRUPO F
    { date: '2026-06-14', time: '17:00', home: 'Países Bajos', homeCode: 'NED', homeFlagEmoji: '🇳🇱', away: 'Japón', awayCode: 'JPN', awayFlagEmoji: '🇯🇵', stage: 'Fase de Grupos', stadium: 'Dallas Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'F' },
    { date: '2026-06-14', time: '23:00', home: 'Suecia', homeCode: 'SWE', homeFlagEmoji: '🇸🇪', away: 'Túnez', awayCode: 'TUN', awayFlagEmoji: '🇹🇳', stage: 'Fase de Grupos', stadium: 'Estadio Monterrey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'F' },

    // GRUPO G
    { date: '2026-06-15', time: '16:00', home: 'Bélgica', homeCode: 'BEL', homeFlagEmoji: '🇧🇪', away: 'Egipto', awayCode: 'EGY', awayFlagEmoji: '🇪🇬', stage: 'Fase de Grupos', stadium: 'Seattle Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'G' },
    { date: '2026-06-15', time: '22:00', home: 'Irán', homeCode: 'IRN', homeFlagEmoji: '🇮🇷', away: 'Nueva Zelanda', awayCode: 'NZL', awayFlagEmoji: '🇳🇿', stage: 'Fase de Grupos', stadium: 'Los Ángeles Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },

    // GRUPO H
    { date: '2026-06-15', time: '13:00', home: 'España', homeCode: 'ESP', homeFlagEmoji: '🇪🇸', away: 'Cabo Verde', awayCode: 'CPV', awayFlagEmoji: '🇨🇻', stage: 'Fase de Grupos', stadium: 'Atlanta Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'H' },
    { date: '2026-06-15', time: '19:00', home: 'Arabia Saudita', homeCode: 'KSA', homeFlagEmoji: '🇸🇦', away: 'Uruguay', awayCode: 'URU', awayFlagEmoji: '🇺🇾', stage: 'Fase de Grupos', stadium: 'Miami Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'H' },

    // GRUPO I
    { date: '2026-06-16', time: '16:00', home: 'Francia', homeCode: 'FRA', homeFlagEmoji: '🇫🇷', away: 'Senegal', awayCode: 'SEN', awayFlagEmoji: '🇸🇳', stage: 'Fase de Grupos', stadium: 'New York / New Jersey Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'I' },
    { date: '2026-06-16', time: '19:00', home: 'Irak', homeCode: 'IRQ', homeFlagEmoji: '🇮🇶', away: 'Noruega', awayCode: 'NOR', awayFlagEmoji: '🇳🇴', stage: 'Fase de Grupos', stadium: 'Boston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'I' },

    // GRUPO J
    { date: '2026-06-16', time: '22:00', home: 'Argentina', homeCode: 'ARG', homeFlagEmoji: '🇦🇷', away: 'Argelia', awayCode: 'ALG', awayFlagEmoji: '🇩🇿', stage: 'Fase de Grupos', stadium: 'Kansas City Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['TyC Sports', 'TV Pública'], group: 'J' },
    { date: '2026-06-17', time: '01:00', home: 'Austria', homeCode: 'AUT', homeFlagEmoji: '🇦🇹', away: 'Jordania', awayCode: 'JOR', awayFlagEmoji: '🇯🇴', stage: 'Fase de Grupos', stadium: 'San Francisco Bay Area Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },

    // GRUPO K
    { date: '2026-06-17', time: '14:00', home: 'Portugal', homeCode: 'POR', homeFlagEmoji: '🇵🇹', away: 'República Democrática del Congo', awayCode: 'COD', awayFlagEmoji: '🇨🇩', stage: 'Fase de Grupos', stadium: 'Houston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'K' },
    { date: '2026-06-17', time: '23:00', home: 'Uzbekistán', homeCode: 'UZB', homeFlagEmoji: '🇺🇿', away: 'Colombia', awayCode: 'COL', awayFlagEmoji: '🇨🇴', stage: 'Fase de Grupos', stadium: 'Estadio Ciudad de México', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'K' },

    // GRUPO L
    { date: '2026-06-17', time: '17:00', home: 'Inglaterra', homeCode: 'ENG', homeFlagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', away: 'Croacia', awayCode: 'CRO', awayFlagEmoji: '🇭🇷', stage: 'Fase de Grupos', stadium: 'Dallas Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'L' },
    { date: '2026-06-17', time: '20:00', home: 'Ghana', homeCode: 'GHA', homeFlagEmoji: '🇬🇭', away: 'Panamá', awayCode: 'PAN', awayFlagEmoji: '🇵🇦', stage: 'Fase de Grupos', stadium: 'Toronto Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'L' },

    // FECHA 2
    // GRUPO A
    { date: '2026-06-18', time: '13:00', home: 'República Checa', homeCode: 'CZE', homeFlagEmoji: '🇨🇿', away: 'Sudáfrica', awayCode: 'RSA', awayFlagEmoji: '🇿🇦', stage: 'Fase de Grupos', stadium: 'Atlanta Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'A' },
    { date: '2026-06-18', time: '22:00', home: 'México', homeCode: 'MEX', homeFlagEmoji: '🇲🇽', away: 'Corea del Sur', awayCode: 'KOR', awayFlagEmoji: '🇰🇷', stage: 'Fase de Grupos', stadium: 'Estadio Guadalajara', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },

    // GRUPO B
    { date: '2026-06-18', time: '16:00', home: 'Suiza', homeCode: 'SUI', homeFlagEmoji: '🇨🇭', away: 'Bosnia', awayCode: 'BIH', awayFlagEmoji: '🇧🇦', stage: 'Fase de Grupos', stadium: 'Los Angeles Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-18', time: '19:00', home: 'Canadá', homeCode: 'CAN', homeFlagEmoji: '🇨🇦', away: 'Qatar', awayCode: 'QAT', awayFlagEmoji: '🇶🇦', stage: 'Fase de Grupos', stadium: 'BC Place Vancouver', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'B' },

    // GRUPO C
    { date: '2026-06-19', time: '16:00', home: 'Estados Unidos', homeCode: 'USA', homeFlagEmoji: '🇺🇸', away: 'Australia', awayCode: 'AUS', awayFlagEmoji: '🇦🇺', stage: 'Fase de Grupos', stadium: 'Seattle Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
    { date: '2026-06-19', time: '19:00', home: 'Escocia', homeCode: 'SCO', homeFlagEmoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', away: 'Marruecos', awayCode: 'MAR', awayFlagEmoji: '🇲🇦', stage: 'Fase de Grupos', stadium: 'Boston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'C' },
    { date: '2026-06-19', time: '22:00', home: 'Brasil', homeCode: 'BRA', homeFlagEmoji: '🇧🇷', away: 'Haití', awayCode: 'HAI', awayFlagEmoji: '🇭🇹', stage: 'Fase de Grupos', stadium: 'Philadelphia Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },

    // GRUPO D
    { date: '2026-06-20', time: '00:00', home: 'Turquía', homeCode: 'TUR', homeFlagEmoji: '🇹🇷', away: 'Paraguay', awayCode: 'PAR', awayFlagEmoji: '🇵🇾', stage: 'Fase de Grupos', stadium: 'San Francisco Bay Area Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },

    // GRUPO E
    { date: '2026-06-20', time: '14:00', home: 'Países Bajos', homeCode: 'NED', homeFlagEmoji: '🇳🇱', away: 'Suecia', awayCode: 'SWE', awayFlagEmoji: '🇸🇪', stage: 'Fase de Grupos', stadium: 'Houston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'F' },
    { date: '2026-06-20', time: '17:00', home: 'Alemania', homeCode: 'GER', homeFlagEmoji: '🇩🇪', away: 'Costa de Marfil', awayCode: 'CIV', awayFlagEmoji: '🇨🇮', stage: 'Fase de Grupos', stadium: 'Toronto Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },
    { date: '2026-06-20', time: '21:00', home: 'Curazao', homeCode: 'CUW', homeFlagEmoji: '🇨🇼', away: 'Ecuador', awayCode: 'ECU', awayFlagEmoji: '🇪🇨', stage: 'Fase de Grupos', stadium: 'Kansas City Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'E' },

    // GRUPO F
    { date: '2026-06-21', time: '01:00', home: 'Japón', homeCode: 'JPN', homeFlagEmoji: '🇯🇵', away: 'Túnez', awayCode: 'TUN', awayFlagEmoji: '🇹🇳', stage: 'Fase de Grupos', stadium: 'Estadio Monterrey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'F' },

    // GRUPO G
    { date: '2026-06-21', time: '13:00', home: 'España', homeCode: 'ESP', homeFlagEmoji: '🇪🇸', away: 'Arabia Saudita', awayCode: 'KSA', awayFlagEmoji: '🇸🇦', stage: 'Fase de Grupos', stadium: 'Atlanta Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'H' },
    { date: '2026-06-21', time: '16:00', home: 'Bélgica', homeCode: 'BEL', homeFlagEmoji: '🇧🇪', away: 'Irán', awayCode: 'IRN', awayFlagEmoji: '🇮🇷', stage: 'Fase de Grupos', stadium: 'Los Angeles Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'G' },
    { date: '2026-06-21', time: '19:00', home: 'Cabo Verde', homeCode: 'CPV', homeFlagEmoji: '🇨🇻', away: 'Uruguay', awayCode: 'URU', awayFlagEmoji: '🇺🇾', stage: 'Fase de Grupos', stadium: 'Miami Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'H' },
    { date: '2026-06-21', time: '22:00', home: 'Egipto', homeCode: 'EGY', homeFlagEmoji: '🇪🇬', away: 'Nueva Zelanda', awayCode: 'NZL', awayFlagEmoji: '🇳🇿', stage: 'Fase de Grupos', stadium: 'BC Place Vancouver', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },

    // GRUPO I
    { date: '2026-06-22', time: '14:00', home: 'Argentina', homeCode: 'ARG', homeFlagEmoji: '🇦🇷', away: 'Austria', awayCode: 'AUT', awayFlagEmoji: '🇦🇹', stage: 'Fase de Grupos', stadium: 'Dallas Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['TyC Sports', 'TV Pública'], group: 'J' },
    { date: '2026-06-22', time: '18:00', home: 'Francia', homeCode: 'FRA', homeFlagEmoji: '🇫🇷', away: 'Irak', awayCode: 'IRQ', awayFlagEmoji: '🇮🇶', stage: 'Fase de Grupos', stadium: 'Philadelphia Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'I' },
    { date: '2026-06-22', time: '21:00', home: 'Noruega', homeCode: 'NOR', homeFlagEmoji: '🇳🇴', away: 'Senegal', awayCode: 'SEN', awayFlagEmoji: '🇸🇳', stage: 'Fase de Grupos', stadium: 'New York / New Jersey Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'I' },

    // GRUPO J
    { date: '2026-06-23', time: '00:00', home: 'Jordania', homeCode: 'JOR', homeFlagEmoji: '🇯🇴', away: 'Argelia', awayCode: 'ALG', awayFlagEmoji: '🇩🇿', stage: 'Fase de Grupos', stadium: 'San Francisco Bay Area Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },

    // GRUPO K
    { date: '2026-06-23', time: '14:00', home: 'Portugal', homeCode: 'POR', homeFlagEmoji: '🇵🇹', away: 'Uzbekistán', awayCode: 'UZB', awayFlagEmoji: '🇺🇿', stage: 'Fase de Grupos', stadium: 'Houston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'K' },
    { date: '2026-06-23', time: '23:00', home: 'República Democrática del Congo', homeCode: 'COD', homeFlagEmoji: '🇨🇩', away: 'Colombia', awayCode: 'COL', awayFlagEmoji: '🇨🇴', stage: 'Fase de Grupos', stadium: 'Estadio Guadalajara', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'K' },

    // GRUPO L
    { date: '2026-06-23', time: '17:00', home: 'Inglaterra', homeCode: 'ENG', homeFlagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', away: 'Ghana', awayCode: 'GHA', awayFlagEmoji: '🇬🇭', stage: 'Fase de Grupos', stadium: 'Boston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'L' },
    { date: '2026-06-23', time: '20:00', home: 'Croacia', homeCode: 'CRO', homeFlagEmoji: '🇭🇷', away: 'Panamá', awayCode: 'PAN', awayFlagEmoji: '🇵🇦', stage: 'Fase de Grupos', stadium: 'Toronto Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'L' },

    // FECHA 3
    // GRUPO A
    { date: '2026-06-24', time: '22:00', home: 'República Checa', homeCode: 'CZE', homeFlagEmoji: '🇨🇿', away: 'México', awayCode: 'MEX', awayFlagEmoji: '🇲🇽', stage: 'Fase de Grupos', stadium: 'Estadio Ciudad de México', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },
    { date: '2026-06-24', time: '22:00', home: 'Sudáfrica', homeCode: 'RSA', homeFlagEmoji: '🇿🇦', away: 'Corea del Sur', awayCode: 'KOR', awayFlagEmoji: '🇰🇷', stage: 'Fase de Grupos', stadium: 'Estadio Monterrey', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'A' },

    // GRUPO B
    { date: '2026-06-24', time: '16:00', home: 'Suiza', homeCode: 'SUI', homeFlagEmoji: '🇨🇭', away: 'Canadá', awayCode: 'CAN', awayFlagEmoji: '🇨🇦', stage: 'Fase de Grupos', stadium: 'BC Place Vancouver', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'B' },
    { date: '2026-06-24', time: '16:00', home: 'Bosnia', homeCode: 'BIH', homeFlagEmoji: '🇧🇦', away: 'Qatar', awayCode: 'QAT', awayFlagEmoji: '🇶🇦', stage: 'Fase de Grupos', stadium: 'Seattle Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'B' },

    // GRUPO C
    { date: '2026-06-24', time: '19:00', home: 'Escocia', homeCode: 'SCO', homeFlagEmoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', away: 'Brasil', awayCode: 'BRA', awayFlagEmoji: '🇧🇷', stage: 'Fase de Grupos', stadium: 'Miami Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'C' },
    { date: '2026-06-24', time: '19:00', home: 'Marruecos', homeCode: 'MAR', homeFlagEmoji: '🇲🇦', away: 'Haití', awayCode: 'HAI', awayFlagEmoji: '🇭🇹', stage: 'Fase de Grupos', stadium: 'Atlanta Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'C' },

    // GRUPO D
    { date: '2026-06-25', time: '23:00', home: 'Turquía', homeCode: 'TUR', homeFlagEmoji: '🇹🇷', away: 'Estados Unidos', awayCode: 'USA', awayFlagEmoji: '🇺🇸', stage: 'Fase de Grupos', stadium: 'Los Angeles Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },
    { date: '2026-06-25', time: '23:00', home: 'Paraguay', homeCode: 'PAR', homeFlagEmoji: '🇵🇾', away: 'Australia', awayCode: 'AUS', awayFlagEmoji: '🇦🇺', stage: 'Fase de Grupos', stadium: 'San Francisco Bay Area Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'D' },

    // GRUPO E
    { date: '2026-06-25', time: '17:00', home: 'Ecuador', homeCode: 'ECU', homeFlagEmoji: '🇪🇨', away: 'Alemania', awayCode: 'GER', awayFlagEmoji: '🇩🇪', stage: 'Fase de Grupos', stadium: 'New York / New Jersey Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'E' },
    { date: '2026-06-25', time: '17:00', home: 'Curazao', homeCode: 'CUW', homeFlagEmoji: '🇨🇼', away: 'Costa de Marfil', awayCode: 'CIV', awayFlagEmoji: '🇨🇮', stage: 'Fase de Grupos', stadium: 'Philadelphia Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'E' },

    // GRUPO F
    { date: '2026-06-25', time: '20:00', home: 'Túnez', homeCode: 'TUN', homeFlagEmoji: '🇹🇳', away: 'Países Bajos', awayCode: 'NED', awayFlagEmoji: '🇳🇱', stage: 'Fase de Grupos', stadium: 'Dallas Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'F' },
    { date: '2026-06-25', time: '20:00', home: 'Japón', homeCode: 'JPN', homeFlagEmoji: '🇯🇵', away: 'Suecia', awayCode: 'SWE', awayFlagEmoji: '🇸🇪', stage: 'Fase de Grupos', stadium: 'Kansas City Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'F' },

    // GRUPO G
    { date: '2026-06-26', time: '16:00', home: 'Noruega', homeCode: 'NOR', homeFlagEmoji: '🇳🇴', away: 'Francia', awayCode: 'FRA', awayFlagEmoji: '🇫🇷', stage: 'Fase de Grupos', stadium: 'Boston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'I' },
    { date: '2026-06-26', time: '16:00', home: 'Senegal', homeCode: 'SEN', homeFlagEmoji: '🇸🇳', away: 'Irak', awayCode: 'IRQ', awayFlagEmoji: '🇮🇶', stage: 'Fase de Grupos', stadium: 'Toronto Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'I' },

    // GRUPO H
    { date: '2026-06-26', time: '21:00', home: 'Uruguay', homeCode: 'URU', homeFlagEmoji: '🇺🇾', away: 'España', awayCode: 'ESP', awayFlagEmoji: '🇪🇸', stage: 'Fase de Grupos', stadium: 'Estadio Guadalajara', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['Televisa', 'ViX'], group: 'H' },
    { date: '2026-06-26', time: '21:00', home: 'Cabo Verde', homeCode: 'CPV', homeFlagEmoji: '🇨🇻', away: 'Arabia Saudita', awayCode: 'KSA', awayFlagEmoji: '🇸🇦', stage: 'Fase de Grupos', stadium: 'Houston Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'H' },

    // GRUPO G
    { date: '2026-06-27', time: '00:00', home: 'Nueva Zelanda', homeCode: 'NZL', homeFlagEmoji: '🇳🇿', away: 'Bélgica', awayCode: 'BEL', awayFlagEmoji: '🇧🇪', stage: 'Fase de Grupos', stadium: 'BC Place Vancouver', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'G' },
    { date: '2026-06-27', time: '00:00', home: 'Egipto', homeCode: 'EGY', homeFlagEmoji: '🇪🇬', away: 'Irán', awayCode: 'IRN', awayFlagEmoji: '🇮🇷', stage: 'Fase de Grupos', stadium: 'Seattle Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'G' },

    // GRUPO L
    { date: '2026-06-27', time: '18:00', home: 'Panamá', homeCode: 'PAN', homeFlagEmoji: '🇵🇦', away: 'Inglaterra', awayCode: 'ENG', awayFlagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', stage: 'Fase de Grupos', stadium: 'New York / New Jersey Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'L' },
    { date: '2026-06-27', time: '18:00', home: 'Croacia', homeCode: 'CRO', homeFlagEmoji: '🇭🇷', away: 'Ghana', awayCode: 'GHA', awayFlagEmoji: '🇬🇭', stage: 'Fase de Grupos', stadium: 'Philadelphia Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'Telemundo'], group: 'L' },

    // GRUPO K
    { date: '2026-06-27', time: '20:30', home: 'Colombia', homeCode: 'COL', homeFlagEmoji: '🇨🇴', away: 'Portugal', awayCode: 'POR', awayFlagEmoji: '🇵🇹', stage: 'Fase de Grupos', stadium: 'Miami Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'K' },
    { date: '2026-06-27', time: '20:30', home: 'República Democrática del Congo', homeCode: 'COD', homeFlagEmoji: '🇨🇩', away: 'Uzbekistán', awayCode: 'UZB', awayFlagEmoji: '🇺🇿', stage: 'Fase de Grupos', stadium: 'Atlanta Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'K' },

    // GRUPO J
    { date: '2026-06-27', time: '23:00', home: 'Jordania', homeCode: 'JOR', homeFlagEmoji: '🇯🇴', away: 'Argentina', awayCode: 'ARG', awayFlagEmoji: '🇦🇷', stage: 'Fase de Grupos', stadium: 'Dallas Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['TyC Sports', 'TV Pública'], group: 'J' },
    { date: '2026-06-27', time: '23:00', home: 'Argelia', homeCode: 'ALG', homeFlagEmoji: '🇩🇿', away: 'Austria', awayCode: 'AUT', awayFlagEmoji: '🇦🇹', stage: 'Fase de Grupos', stadium: 'Kansas City Stadium', status: 'upcoming', score: { home: null, away: null }, broadcasts: ['FOX', 'FS1'], group: 'J' },
];

let allMatches = [...worldCupMatches];
let filteredMatches = [...worldCupMatches];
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
                <div class="stage"><i class="fas fa-trophy"></i> Grupo ${match.group}</div>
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
