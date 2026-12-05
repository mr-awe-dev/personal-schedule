export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((cells) => cells.some((cell) => cell.trim().length > 0));
}

export function parseUploadedFile(file) {
  return new Promise((resolve, reject) => {
    const name = file.name.toLowerCase();
    const required = ['date', 'fullDate', 'day', 'shortDay', 'week', 'type', 'label', 'time', 'partner'];

    if (name.endsWith('.json')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (!Array.isArray(data)) throw new Error('JSON data must be an array');
          const missing = data.filter((item) => !required.every((k) => k in item));
          if (missing.length > 0) throw new Error('Missing required fields');
          resolve(data);
        } catch (err) {
          reject(err.message || 'Invalid JSON file');
        }
      };
      reader.readAsText(file);
      return;
    }

    if (name.endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target.result;
          const rows = parseCsv(text);
          if (rows.length === 0) throw new Error('Empty CSV file');
          const headers = rows[0].map((h) => h.trim().toLowerCase());
          const headerMap = {};
          required.forEach((k) => {
            const idx = headers.indexOf(k.toLowerCase());
            if (idx !== -1) headerMap[k] = idx;
          });
          const missing = required.filter((k) => !(k in headerMap));
          if (missing.length > 0) throw new Error('Missing CSV headers: ' + missing.join(', '));
          const data = rows.slice(1).map((cells) => {
            const item = {};
            Object.entries(headerMap).forEach(([key, idx]) => {
              if (cells[idx]) item[key] = cells[idx].trim();
            });
            return item;
          }).filter((item) => item.date && item.type);
          resolve(data);
        } catch (err) {
          reject(err.message || 'Invalid CSV file');
        }
      };
      reader.readAsText(file);
      return;
    }

    if (name.endsWith('.pdf')) {
      reject('PDF parsing requires server-side extraction. Use JSON or CSV format.');
      return;
    }

    reject('Unsupported file format. Use .json or .csv');
  });
}

