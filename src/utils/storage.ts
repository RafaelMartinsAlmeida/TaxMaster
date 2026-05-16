import { FinancialRecord } from '../types';

const STORAGE_KEY = 'taxmaster_records';

export const saveRecords = (records: FinancialRecord[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

export const loadRecords = (): FinancialRecord[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const exportToJson = (records: FinancialRecord[]) => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", "taxmaster_backup.json");
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
};
