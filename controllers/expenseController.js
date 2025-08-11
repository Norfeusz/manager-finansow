const { getGoogleSheets } = require('../config/googleSheets');
const { CATEGORY_CONFIG } = require('../config/categoryConfig'); // <-- ZMIANA: Importujemy konfigurację
require('dotenv').config({ path: '../../.env' });

// Konfiguracja została przeniesiona do pliku categoryConfig.js

const addExpense = async (req, res) => {
  try {
    const { mainCategory, account, cost, date, subCategory, description } = req.body;

    if (!mainCategory || !account || !cost || !date) {
      return res.status(400).json({ message: 'Brakuje wymaganych pól.' });
    }

    const config = CATEGORY_CONFIG[mainCategory]; // Używamy zaimportowanej konfiguracji
    if (!config) {
        return res.status(400).json({ message: 'Nieprawidłowa kategoria główna.' });
    }

    let finalDescription = '';
    if (mainCategory === 'zakupy codzienne') {
        if (!subCategory) return res.status(400).json({ message: 'Wymagana podkategoria.' });
        finalDescription = subCategory;
    } else {
        finalDescription = description || '';
    }
    
    const newRowForSheet = [account, parseFloat(cost), finalDescription, date];
    const googleSheets = await getGoogleSheets();
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    const sheetName = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' }).format(new Date(date));
    
    const dataRange = `'${sheetName}'!${config.start}3:${config.end}1000`;
    let existingData = [];
    try {
        const getResponse = await googleSheets.spreadsheets.values.get({ spreadsheetId, range: dataRange });
        rawRows = getResponse.data.values || [];
        existingData = rawRows.map(row => row.slice(0, 4));
    } catch(err) {
        console.log(`Zakres ${dataRange} jest pusty, kontynuuję z pustą tablicą.`);
    }

    existingData.push(newRowForSheet);
    existingData.sort((a, b) => {
        if (!a[3] || !b[3]) return 0;
        return new Date(a[3]) - new Date(b[3]);
    });

    await googleSheets.spreadsheets.values.clear({ spreadsheetId, range: dataRange });

    const writeRange = `'${sheetName}'!${config.start}3`;
    await googleSheets.spreadsheets.values.update({
      spreadsheetId,
      range: writeRange,
      valueInputOption: 'USER_ENTERED',
      resource: {
        values: existingData,
      },
    });

    res.status(200).json({ message: `Dane w kategorii '${mainCategory}' zostały pomyślnie zaktualizowane i posortowane.` });

  } catch (error) {
    console.error(`Błąd krytyczny podczas operacji na kategorii '${req.body.mainCategory}':`, error);
    res.status(500).json({ message: 'Wystąpił krytyczny błąd po stronie serwera.', error: error.message });
  }
};

module.exports = {
  addExpense,
};