import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { unstable_cache } from 'next/cache';
import type { MonthlyReport } from './ProfitabilityAnalytics';
import { branchSlug } from './branchSlug';

export { branchSlug } from './branchSlug';

export function normalizeBranchName(name: string) {
  return name.normalize('NFKC').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
}

function parseCsvLine(line: string) {
  const fields: string[] = [];
  let field = '';
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') { field += '"'; index += 1; }
      else quoted = !quoted;
    } else if (character === ',' && !quoted) { fields.push(field); field = ''; }
    else field += character;
  }
  fields.push(field);
  return fields;
}

function parseAmount(raw: string | undefined): number | null {
  const value = raw?.trim() ?? '';
  if (!value || value === '-' || value === '—') return null;
  const negative = value.startsWith('(') && value.endsWith(')');
  const amount = Number(value.replace(/[(),\s]/g, ''));
  return Number.isFinite(amount) ? (negative ? -amount : amount) : null;
}

// Some monthly tabs use accounting format, where a dash means zero. Read the at-risk amount that
// way so branches with no at-risk loans still get a PAR of 0% instead of a missing month.
function parseAccountingAmount(raw: string | undefined): number | null {
  const value = raw?.trim() ?? '';
  return value === '-' || value === '—' ? 0 : parseAmount(value);
}

const PUBLISHED_REPORT_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS0yxxJEC4fvJn5Ks1LTQCARZbf7COFw2MCefKlgdhS9eIpb78tUFBxqVyOwPqkGvc7xH1M9fbmyTlS';
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

function monthOrdinal(month: string, year: number) {
  const normalizedMonth = month.toLowerCase().trim().split(/\s+/)[0];
  const monthIndex = MONTHS.indexOf(normalizedMonth ?? '');
  return monthIndex >= 0 ? year * 12 + monthIndex : -1;
}

export async function readSummaryReports(): Promise<MonthlyReport[]> {
  const workbookResponse = await fetch(`${PUBLISHED_REPORT_URL}/pubhtml`, { next: { revalidate: 86_400 } });
  if (!workbookResponse.ok) throw new Error(`Unable to read published monthly reports (${workbookResponse.status})`);
  const workbookHtml = await workbookResponse.text();
  const year = Number(workbookHtml.match(/monthly-reports-(\d{4})/i)?.[1] ?? new Date().getUTCFullYear());
  const worksheets = [...workbookHtml.matchAll(/items\.push\(\{name:\s*"([^"]+)"[^}]*?gid:\s*"([^"]+)"/g)]
    .map(([, rawName, gid]) => {
      const [month = '', tabYear] = rawName.trim().split(/\s+/);
      return { month, year: Number(tabYear) || year, gid };
    })
    .filter(({ month, year: reportYear }) => monthOrdinal(month, reportYear) >= 0);
  if (!worksheets.length) throw new Error('No monthly tabs were found in the published report workbook.');

  const reports = await Promise.all(worksheets.map(async ({ month, year: reportYear, gid }) => {
    const sourceFile = `${month.toLowerCase()} ${reportYear}`;
    const csvResponse = await fetch(`${PUBLISHED_REPORT_URL}/pub?output=csv&gid=${encodeURIComponent(gid)}`, { next: { revalidate: 86_400 } });
    if (!csvResponse.ok) throw new Error(`Unable to read the ${sourceFile} report tab (${csvResponse.status})`);
    const csv = (await csvResponse.text()).replace(/^\uFEFF/, '');
    const lines = csv.split(/\r?\n/);
    const headers = parseCsvLine(lines[0] ?? '').map((header) => header.trim());
    const column = (name: string) => headers.indexOf(name);
    const branchColumn = column('Bank Association');
    const monthlyProfitColumn = column('Monthly Profit');
    const ytdProfitColumn = column('Profit to Date');
    const loanColumns = {
      outstandingLoanAmount: 'Outstanding Loan Amount', numberOfBorrowers: 'Number of Borrowers',
      monthlyLoanDisbursement: 'Monthly Loan Disbursement', monthlyBorrowerCount: 'Monthly Borrower Count',
      atRiskLoanAmount: 'At-Risk Loan Amount', totalArrearsLoanAmount: 'Total Arrears Loan Amount',
      numberOfArrearsBorrowers: 'Number of Arrears Borrowers',
    } as const;
    const membershipColumns = {
      totalMembers: 'Total Members', savingsMembers: 'Savings Members', activeMembers: 'Active Members', aTypeMembers: 'A-Type Members',
      sharesCompleted: '500 Shares Completed', sharesIncomplete: '500 Shares Incomplete', totalGroups: 'Total Number of Groups', aGroupCount: 'A Group Count',
      activeGroupCount: 'Active Group Count', inactiveGroupCount: 'Inactive Group Count', aPlusGroupCount: 'A+ Group Count', totalSocieties: "Total Women's Societies", aSocietyCount: 'A Society Count', dSocietyCount: 'D Society Count',
      seniorCitizensSocietyCount: "Senior Citizens' Society Count", seniorCitizenMemberCount: 'Senior Citizen Member Count',
      childrensSocietyCount: "Children's Society Count", childrensSocietyMemberCount: "Children's Society Member Count",
      modelHomeGardenCount: 'Model Home Garden Count', homeGardenDemonstrationCount: 'Home Garden Demonstration Count',
      supportServicesMonthly: 'Support Services Provided (Monthly)', specialDayCelebrationsMonthly: 'Special Day Celebrations (Monthly)',
      creativeProgrammesMonthly: 'Creative Programmes (Monthly)', deviSocietyMemberCount: 'Devi Society Member Count', deviSocietyCount: 'Devi Society Count',
    } as const;
    const loanIndexes = Object.fromEntries(Object.entries(loanColumns).map(([key, name]) => [key, column(name)])) as Record<keyof typeof loanColumns, number>;
    const membershipIndexes = Object.fromEntries(Object.entries(membershipColumns).map(([key, name]) => [key, column(name)])) as Record<keyof typeof membershipColumns, number>;
    const savingsColumn = column('Total Savings Amount');
    const savingsMembersColumn = column('Savings Members');
    if ([branchColumn, monthlyProfitColumn, ytdProfitColumn, savingsColumn, savingsMembersColumn].some((index) => index < 0)) {
      throw new Error(`The ${sourceFile} report tab is missing a required core column.`);
    }
    const rows = lines.slice(1).filter(Boolean).map(parseCsvLine).filter((row) => row[branchColumn]?.trim() && /^\d+$/.test(row[0]?.trim() ?? ''));
    const sum = (index: number, parse = parseAmount) => {
      const values = rows.map((row) => parse(row[index])).filter((value): value is number => value !== null);
      return values.length ? values.reduce((total, value) => total + value, 0) : null;
    };
    const branches = rows.map((row) => {
      const outstandingLoanAmount = parseAmount(row[loanIndexes.outstandingLoanAmount]);
      const atRiskLoanAmount = parseAccountingAmount(row[loanIndexes.atRiskLoanAmount]);
      return {
        name: row[branchColumn].trim(), monthlyProfit: parseAmount(row[monthlyProfitColumn]), yearToDateProfit: parseAmount(row[ytdProfitColumn]),
        loans: {
          outstandingLoanAmount, numberOfBorrowers: parseAmount(row[loanIndexes.numberOfBorrowers]),
          monthlyLoanDisbursement: parseAmount(row[loanIndexes.monthlyLoanDisbursement]), monthlyBorrowerCount: parseAmount(row[loanIndexes.monthlyBorrowerCount]),
          atRiskLoanAmount, parPercentage: atRiskLoanAmount !== null && outstandingLoanAmount !== null && outstandingLoanAmount > 0 ? atRiskLoanAmount / outstandingLoanAmount * 100 : null,
          totalArrearsLoanAmount: parseAmount(row[loanIndexes.totalArrearsLoanAmount]), numberOfArrearsBorrowers: parseAmount(row[loanIndexes.numberOfArrearsBorrowers]),
        },
        savings: { totalSavingsAmount: parseAmount(row[savingsColumn]), savingsMembers: parseAmount(row[savingsMembersColumn]) },
        membership: Object.fromEntries(Object.entries(membershipIndexes).map(([key, index]) => [key, parseAmount(row[index])])) as MonthlyReport['membership'],
      };
    });
    const outstandingLoanAmount = sum(loanIndexes.outstandingLoanAmount);
    const atRiskLoanAmount = sum(loanIndexes.atRiskLoanAmount, parseAccountingAmount);
    const loans: MonthlyReport['loans'] = {
      outstandingLoanAmount, numberOfBorrowers: sum(loanIndexes.numberOfBorrowers), monthlyLoanDisbursement: sum(loanIndexes.monthlyLoanDisbursement),
      monthlyBorrowerCount: sum(loanIndexes.monthlyBorrowerCount), atRiskLoanAmount,
      parPercentage: atRiskLoanAmount !== null && outstandingLoanAmount !== null && outstandingLoanAmount > 0 ? atRiskLoanAmount / outstandingLoanAmount * 100 : null,
      totalArrearsLoanAmount: sum(loanIndexes.totalArrearsLoanAmount), numberOfArrearsBorrowers: sum(loanIndexes.numberOfArrearsBorrowers),
    };
    return {
      branches, loans, savings: { totalSavingsAmount: sum(savingsColumn), savingsMembers: sum(savingsMembersColumn) },
      membership: Object.fromEntries(Object.entries(membershipIndexes).map(([key, index]) => [key, sum(index)])) as MonthlyReport['membership'],
      reportMonth: `${month.toUpperCase()} ${reportYear}`, sourceFile: `${month.toLowerCase()}_${reportYear}`,
    };
  }));
  return reports.sort((a, b) => {
    const [aMonth, aYear] = a.reportMonth.split(' ');
    const [bMonth, bYear] = b.reportMonth.split(' ');
    return monthOrdinal(bMonth, Number(bYear)) - monthOrdinal(aMonth, Number(aYear));
  });
}

export type BranchRecord = {
  district: string;
  division: string;
  name: string;
  manager: string;
  phone: string;
  address: string;
  email: string;
};

const PUBLISHED_BRANCH_DIRECTORY_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRakwLUuEddZbZn19s8Yj5ETdE-TxYM5-h-l58520mlA6OuWCxzmvPasgE4WQcKlciUB6st61PL7ED1/pub?output=csv&gid=160419777';

function parseBranchDirectoryCsv(csv: string): BranchRecord[] {
  const lines = csv.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean);
  const headers = parseCsvLine(lines[0] ?? '').map((header) => header.trim());
  const index = (header: string) => headers.indexOf(header);
  const columns = {
    district: index('District'), division: index('Divsion'), name: index('Bank Association'),
    manager: index('Manager'), phone: index('Phone'), address: index('Address'), email: index('Email'),
  };
  if (Object.values(columns).some((column) => column < 0)) throw new Error('The branch region CSV is missing a required column.');
  const branches = lines.slice(1).map((line) => {
    const fields = parseCsvLine(line);
    return {
      district: fields[columns.district].trim(), division: fields[columns.division].trim(), name: fields[columns.name].trim(),
      manager: fields[columns.manager].trim(), phone: fields[columns.phone].trim(), address: fields[columns.address].trim(), email: fields[columns.email].trim(),
    };
  }).filter((branch) => branch.name);
  if (!branches.length) throw new Error('The branch directory is empty.');
  return branches;
}

export async function readBranches(): Promise<BranchRecord[]> {
  try {
    const response = await fetch(PUBLISHED_BRANCH_DIRECTORY_URL, { next: { revalidate: 300 } });
    if (!response.ok) throw new Error(`Unable to read the published branch directory (${response.status}).`);
    return parseBranchDirectoryCsv(await response.text());
  } catch {
    const snapshot = readFileSync(join(process.cwd(), 'src/data/Janashakthi Bank_Region breakdown.csv'), 'utf8');
    return parseBranchDirectoryCsv(snapshot);
  }
}

export async function readBranchNames(): Promise<string[]> {
  return (await readBranches()).map((branch) => branch.name);
}

export type InsuranceYtdMetric = { label: string; value: number | null; kind: 'quantity' | 'amount'; group: 'Treasurers Insurance' | 'Divisarana Insurance' | null };

export type InsuranceYtdData = { reportMonth: string | null; reports: { branchName: string; metrics: InsuranceYtdMetric[] }[] };

const PUBLISHED_INSURANCE_REPORT_URL = 'https://docs.google.com/spreadsheets/d/e/2PACx-1vT02Id3ITBhiEIW-XIDvHckSTCjmKGBS0P1cY2Y6_LplZQLhNIzENtOL4Qd5PPLrY1VxMKYcBPjNYxS';
const MONTH_SUFFIX = /\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\s*(?:\d{4})?\s*$/i;

function parseInsuranceYtdCsv(csv: string): InsuranceYtdData {
  const lines = csv.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean);
  const headers = parseCsvLine(lines[0] ?? '').map((header) => header.trim());
  const bankColumn = headers.indexOf('Bank Name');
  if (bankColumn < 0) throw new Error('The insurance YTD CSV is missing the Bank Name column.');
  const reportMonthColumn = headers.findIndex((header) => /^report month$/i.test(header));
  const dataRows = lines.slice(1).map(parseCsvLine).filter((row) => row[bankColumn]?.trim());
  return { reportMonth: reportMonthColumn >= 0 ? dataRows[0]?.[reportMonthColumn]?.trim() || null : null, reports: dataRows.map((row) => ({
    branchName: row[bankColumn].trim(),
    metrics: headers.flatMap((header, index) => {
      if (header === 'No' || index === bankColumn || index === reportMonthColumn) return [];
      const isQuantity = /quantity/i.test(header);
      const group = /Treasurers Insurance/i.test(header) ? 'Treasurers Insurance' as const : /Divisarana Insurance/i.test(header) || header === 'Amount (Rs.)' ? 'Divisarana Insurance' as const : null;
      const baseLabel = header === 'Amount (Rs.)' ? 'Amount' : header.replace(/^(Treasurers|Divisarana) Insurance\s*/i, '').replace(/\s*\(Rs\.\)/i, '').trim();
      const label = group ? baseLabel : baseLabel.replace(/\s+Amount$/i, '');
      return [{ label, value: parseAmount(row[index]), kind: isQuantity ? 'quantity' as const : 'amount' as const, group }];
    }),
  })) };
}

async function loadInsuranceYtdData(): Promise<InsuranceYtdData> {
  try {
    const workbookResponse = await fetch(`${PUBLISHED_INSURANCE_REPORT_URL}/pubhtml`, { next: { revalidate: 86_400 } });
    if (!workbookResponse.ok) throw new Error(`Unable to read the published insurance report (${workbookResponse.status}).`);
    const workbookHtml = await workbookResponse.text();
    const sheets = [...workbookHtml.matchAll(/items\.push\(\{name:\s*"([^"]+)"[^}]*?gid:\s*"([^"]+)"/g)]
      .map(([, name, gid]) => ({ name: name.trim(), gid }))
      .filter(({ name }) => MONTH_SUFFIX.test(name));
    const latestSheet = sheets.at(-1);
    if (!latestSheet) throw new Error('No month-ending tab was found in the published insurance report.');
    const csvResponse = await fetch(`${PUBLISHED_INSURANCE_REPORT_URL}/pub?output=csv&gid=${encodeURIComponent(latestSheet.gid)}`, { next: { revalidate: 86_400 } });
    if (!csvResponse.ok) throw new Error(`Unable to read the latest insurance report tab (${csvResponse.status}).`);
    const monthSuffix = latestSheet.name.match(MONTH_SUFFIX)?.[0].trim();
    const reportMonth = monthSuffix ? monthSuffix.replace(/^([a-z]+)/i, (month) => month[0].toUpperCase() + month.slice(1)) : latestSheet.name;
    return { ...parseInsuranceYtdCsv(await csvResponse.text()), reportMonth };
  } catch {
    const snapshot = readFileSync(join(process.cwd(), 'src/data/insurance_report_ytd.csv'), 'utf8');
    return parseInsuranceYtdCsv(snapshot);
  }
}

export const readInsuranceYtdData = unstable_cache(loadInsuranceYtdData, ['insurance-ytd-report'], { revalidate: 86_400 });

