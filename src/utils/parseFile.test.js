import { describe, expect, it } from 'vitest';
import { parseUploadedFile } from './parseFile.js';

const fileFrom = (name, content) => new File([content], name, { type: 'text/plain' });

const rosterItem = {
  date: '5 Des',
  fullDate: '5 Desember 2026',
  day: 'Sabtu',
  shortDay: 'Sab',
  week: 1,
  type: 'libur',
  label: 'Libur',
  time: '-',
  partner: '-',
};

describe('parseUploadedFile', () => {
  it('parses a valid JSON roster', async () => {
    const file = fileFrom('roster.json', JSON.stringify([rosterItem]));
    await expect(parseUploadedFile(file)).resolves.toEqual([rosterItem]);
  });

  it('rejects JSON that is not an array', async () => {
    const file = fileFrom('roster.json', JSON.stringify(rosterItem));
    await expect(parseUploadedFile(file)).rejects.toBe('JSON data must be an array');
  });

  it('rejects JSON with missing required fields', async () => {
    const { partner: _partner, ...incomplete } = rosterItem;
    const file = fileFrom('roster.json', JSON.stringify([incomplete]));
    await expect(parseUploadedFile(file)).rejects.toBe('Missing required fields');
  });

  it('parses a valid CSV roster', async () => {
    const headers = Object.keys(rosterItem).join(',');
    const values = Object.values(rosterItem).join(',');
    const file = fileFrom('roster.csv', `${headers}\n${values}`);
    await expect(parseUploadedFile(file)).resolves.toEqual([{ ...rosterItem, week: '1' }]);
  });

  it('keeps commas inside quoted CSV fields', async () => {
    const csv = [
      'date,fullDate,day,shortDay,week,type,label,time,partner',
      '5 Des,5 Desember 2026,Sabtu,Sab,1,siang,Siang,15:00 - 23:00,"Solo, Fadil"',
    ].join('\n');
    const [item] = await parseUploadedFile(fileFrom('roster.csv', csv));
    expect(item.partner).toBe('Solo, Fadil');
    expect(item.date).toBe('5 Des');
  });

  it('rejects CSV with missing headers', async () => {
    const file = fileFrom('roster.csv', 'date,type\n5 Des,libur');
    await expect(parseUploadedFile(file)).rejects.toContain('Missing CSV headers');
  });

  it('rejects PDF files', async () => {
    const file = fileFrom('roster.pdf', '');
    await expect(parseUploadedFile(file)).rejects.toBe('PDF parsing requires server-side extraction. Use JSON or CSV format.');
  });

  it('rejects unsupported formats', async () => {
    const file = fileFrom('roster.txt', '');
    await expect(parseUploadedFile(file)).rejects.toBe('Unsupported file format. Use .json or .csv');
  });
});
