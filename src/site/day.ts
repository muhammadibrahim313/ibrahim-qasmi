const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 2025-09-01 becomes "1 Sep 2025", 2025-09 becomes "Sep 2025". */
export const day = (d: string) => { const [y, m, n] = d.split('-').map(Number); return d ? [n, m && MONTHS[m - 1], y].filter(Boolean).join(' ') : ''; };
