export interface CompanyInfo {
  name: string;
  sector: string;
  emoji: string;
  demoPrice: number;
}

export const COMPANY_META: Record<string, CompanyInfo> = {
  AAPL:  { name: 'Apple',                  sector: 'Technology',    emoji: '🍎', demoPrice: 185 },
  MSFT:  { name: 'Microsoft',              sector: 'Technology',    emoji: '🪟', demoPrice: 415 },
  GOOGL: { name: 'Alphabet (Google)',      sector: 'Technology',    emoji: '🔍', demoPrice: 170 },
  GOOG:  { name: 'Alphabet (Google) C',    sector: 'Technology',    emoji: '🔍', demoPrice: 172 },
  AMZN:  { name: 'Amazon',                 sector: 'Retail/Cloud',  emoji: '📦', demoPrice: 190 },
  META:  { name: 'Meta (Facebook)',        sector: 'Social Media',  emoji: '👍', demoPrice: 550 },
  TSLA:  { name: 'Tesla',                  sector: 'Electric Cars', emoji: '⚡', demoPrice: 250 },
  NVDA:  { name: 'NVIDIA',                 sector: 'Technology',    emoji: '🎮', demoPrice: 130 },
  NFLX:  { name: 'Netflix',                sector: 'Entertainment', emoji: '🎬', demoPrice: 700 },
  DIS:   { name: 'Disney',                 sector: 'Entertainment', emoji: '🏰', demoPrice: 95  },
  WMT:   { name: 'Walmart',                sector: 'Retail',        emoji: '🛒', demoPrice: 85  },
  JPM:   { name: 'JPMorgan Chase',         sector: 'Banking',       emoji: '🏦', demoPrice: 230 },
  BAC:   { name: 'Bank of America',        sector: 'Banking',       emoji: '💳', demoPrice: 42  },
  GS:    { name: 'Goldman Sachs',          sector: 'Banking',       emoji: '💰', demoPrice: 580 },
  XOM:   { name: 'ExxonMobil',             sector: 'Energy',        emoji: '⛽', demoPrice: 115 },
  CVX:   { name: 'Chevron',                sector: 'Energy',        emoji: '🛢️', demoPrice: 158 },
  SONY:  { name: 'Sony',                   sector: 'Electronics',   emoji: '🕹️', demoPrice: 23  },
  AMD:   { name: 'AMD',                    sector: 'Technology',    emoji: '💻', demoPrice: 155 },
  MU:    { name: 'Micron Technology',      sector: 'Technology',    emoji: '🧠', demoPrice: 110 },
  INTC:  { name: 'Intel',                  sector: 'Technology',    emoji: '🔬', demoPrice: 22  },
  AVGO:  { name: 'Broadcom',               sector: 'Technology',    emoji: '📡', demoPrice: 165 },
  TSM:   { name: 'TSMC',                   sector: 'Technology',    emoji: '🏭', demoPrice: 175 },
  MRVL:  { name: 'Marvell Technology',     sector: 'Technology',    emoji: '⚙️', demoPrice: 90  },
  ORCL:  { name: 'Oracle',                 sector: 'Technology',    emoji: '🗄️', demoPrice: 190 },
  CRM:   { name: 'Salesforce',             sector: 'Technology',    emoji: '☁️', demoPrice: 325 },
  PLTR:  { name: 'Palantir',               sector: 'Technology',    emoji: '🔭', demoPrice: 55  },
  WBD:   { name: 'Warner Bros. Discovery', sector: 'Entertainment', emoji: '🎥', demoPrice: 12  },
  BLK:   { name: 'BlackRock',              sector: 'Finance',       emoji: '📊', demoPrice: 970 },
  SPCX:  { name: 'SPAC Index',             sector: 'Index Fund',    emoji: '🚀', demoPrice: 20  },
  PSKY:  { name: 'Parsons Corp',           sector: 'Defense/Tech',  emoji: '🛸', demoPrice: 85  },
};

export function getMeta(symbol: string): CompanyInfo {
  return COMPANY_META[symbol] ?? { name: symbol, sector: 'Unknown', emoji: '📈', demoPrice: 50 };
}
