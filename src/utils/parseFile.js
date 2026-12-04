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
          const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
          if (lines.length === 0) throw new Error('Empty CSV file');
          const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
          const headerMap = {};
          required.forEach((k) => {
            const idx = headers.indexOf(k);
            if (idx !== -1) headerMap[k] = idx;
          });
          const missing = required.filter((k) => !(k in headerMap));
          if (missing.length > 0) throw new Error('Missing CSV headers: ' + missing.join(', '));
          const data = lines.slice(1).map((line) => {
            const cells = line.split(',').map((c) => c.trim());
            const item = {};
            Object.entries(headerMap).forEach(([key, idx]) => {
              if (cells[idx]) item[key] = cells[idx];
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

export function extractPdfSchedule(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
  const datePattern = /(\d{1,2})\s+(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember|Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)\s+(\d{4})/;
  const typePattern = /(Office|Pagi|Tengah|Siang|Malam|Libur)/;
  const timePattern = /(\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2})/;
  const events = [];

  for (let i = 0; i < lines.length - 1; i++) {
    const dateMatch = lines[i].match(datePattern);
    if (!dateMatch) continue;
    const typeMatch = lines[i].match(typePattern);
    const timeMatch = lines[i].match(timePattern);
    if (!typeMatch || !timeMatch) continue;

    const type = typeMatch[1].toLowerCase();
    const time = timeMatch[1];
    const dayNum = parseInt(dateMatch[1], 10);
    const monthName = dateMatch[2];
    const year = dateMatch[3];

    const dayMap = {
      Senin: 'Sen', Selasa: 'Sel', Rabu: 'Rab', Kamis: 'Kam',
      Jumat: 'Jum', Sabtu: 'Sab', Minggu: 'Min',
    };
    const shortDay = dayMap[monthName] || monthName.substring(0, 3);

    const partnerMatch = /(\S+)$/.exec(lines[i + 1] || '');
    const partner = partnerMatch ? partnerMatch[1] : '';

    events.push({
      date: `${dayNum} ${monthName} ${year}`,
      fullDate: `${dayNum} ${monthName} ${year}`,
      day: monthName,
      shortDay,
      week: '',
      type,
      label: type,
      time,
      partner,
    });
  }

  return events.length > 0 ? events : null;
}
