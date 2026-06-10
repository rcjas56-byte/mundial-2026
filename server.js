const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// API de Football-Data.org para obtener resultados en vivo
const FOOTBALL_DATA_API_KEY = process.env.FOOTBALL_DATA_API_KEY || 'your_api_key_here';
const COMPETITION_ID = '2000'; // ID para Mundial 2026

// Endpoint para obtener todos los partidos
app.get('/api/matches', async (req, res) => {
    try {
        const response = await axios.get(
            `https://api.football-data.org/v4/competitions/${COMPETITION_ID}/matches`,
            {
                headers: { 'X-Auth-Token': FOOTBALL_DATA_API_KEY }
            }
        );
        
        const matches = response.data.matches.map(match => ({
            id: match.id,
            date: match.utcDate,
            home: match.homeTeam.name,
            homeCode: match.homeTeam.code,
            homeFlagEmoji: getCountryFlag(match.homeTeam.code),
            away: match.awayTeam.name,
            awayCode: match.awayTeam.code,
            awayFlagEmoji: getCountryFlag(match.awayTeam.code),
            stage: match.stage,
            stadium: match.venue || 'Por confirmar',
            status: match.status,
            score: {
                home: match.score.fullTime.home,
                away: match.score.fullTime.away
            },
            broadcasts: getBroadcastChannels(match.homeTeam.code, match.awayTeam.code)
        }));
        
        res.json(matches);
    } catch (error) {
        console.error('Error fetching matches:', error.message);
        res.status(500).json({ error: 'Error fetching matches' });
    }
});

// Función para obtener emoji de bandera
function getCountryFlag(countryCode) {
    const flags = {
        'ARG': '🇦🇷', 'MEX': '🇲🇽', 'BRA': '🇧🇷', 'URY': '🇺🇾',
        'CHI': '🇨🇱', 'COL': '🇨🇴', 'PER': '🇵🇪', 'ECU': '🇪🇨',
        'VEN': '🇻🇪', 'PAR': '🇵🇾', 'BOL': '🇧🇴', 'GUY': '🇬🇾',
        'SUR': '🇸🇷', 'FRA': '🇫🇷', 'ENG': '🇬🇧', 'ESP': '🇪🇸',
        'DEU': '🇩🇪', 'ITA': '🇮🇹', 'POR': '🇵🇹', 'NED': '🇳🇱',
        'BEL': '🇧🇪', 'SUI': '🇨🇭', 'AUT': '🇦🇹', 'CZE': '🇨🇿',
        'POL': '🇵🇱', 'SWE': '🇸🇪', 'NOR': '🇳🇴', 'DEN': '🇩🇰',
        'USA': '🇺🇸', 'CAN': '🇨🇦', 'JAP': '🇯🇵', 'KOR': '🇰🇷',
        'CHN': '🇨🇳', 'IND': '🇮🇳', 'AUS': '🇦🇺', 'NZL': '🇳🇿',
        'RSA': '🇿🇦', 'EGY': '🇪🇬', 'NGA': '🇳🇬', 'MAR': '🇲🇦'
    };
    return flags[countryCode] || '🏴';
}

// Función para obtener canales de transmisión
function getBroadcastChannels(homeCode, awayCode) {
    const argentineChannels = ['TyC Sports', 'TV Pública', 'TyC Sports Play'];
    const mexicanChannels = ['Televisa', 'TV Azteca', 'ViX'];
    const usChannels = ['FOX', 'Telemundo', 'Peacock'];
    
    const channels = [];
    if (homeCode === 'ARG' || awayCode === 'ARG') {
        channels.push(...argentineChannels);
    }
    if (homeCode === 'MEX' || awayCode === 'MEX') {
        channels.push(...mexicanChannels);
    }
    
    // Agregar canales internacionales
    if (channels.length === 0) {
        channels.push(...usChannels);
    }
    
    return [...new Set(channels)]; // Eliminar duplicados
}

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Servidor activo' });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor de Mundial 2026 ejecutándose en puerto ${PORT}`);
});
