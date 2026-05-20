const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

const BENGALI_MONTHS = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
];

const ENGLISH_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const CATEGORY_COLOR_MAP: Record<string, string> = {
  tech: '#00d4ff',
  sports: '#00c853',
  entertainment: '#ff2d55',
  gaming: '#7c4dff',
  business: '#ffd60a',
  politics: '#ff6d00',
  health: '#00e676',
  science: '#448aff',
  world: '#18ffff',
  bangladesh: '#006a4e',
  lifestyle: '#f50057',
  education: '#651fff',
};

/**
 * Convert a number to Bengali digit string.
 */
export function bengaliDigits(num: number): string {
  return num
    .toString()
    .split('')
    .map((ch) => {
      const digit = parseInt(ch, 10);
      return isNaN(digit) ? ch : BENGALI_DIGITS[digit];
    })
    .join('');
}

/**
 * Format an ISO date string to a readable format.
 * For Bengali, converts digits to Bengali numerals.
 */
export function formatDate(dateString: string, language: 'bn' | 'en'): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return dateString;
  }

  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  if (language === 'bn') {
    return `${bengaliDigits(day)} ${BENGALI_MONTHS[month]}, ${bengaliDigits(year)}`;
  }

  return `${ENGLISH_MONTHS[month]} ${day}, ${year}`;
}

/**
 * Calculate estimated reading time from HTML content.
 * Strips HTML, counts words, divides by 200 wpm. Returns minutes (min 1).
 */
export function calculateReadingTime(htmlContent: string): number {
  const text = stripHtml(htmlContent);
  const wordCount = text.split(/\s+/).filter((word) => word.length > 0).length;
  const minutes = Math.ceil(wordCount / 200);
  return Math.max(1, minutes);
}

/**
 * Remove all HTML tags and decode common HTML entities.
 */
export function stripHtml(html: string): string {
  let text = html.replace(/<[^>]*>/g, '');
  text = text.replace(/&amp;/g, '&');
  text = text.replace(/&lt;/g, '<');
  text = text.replace(/&gt;/g, '>');
  text = text.replace(/&quot;/g, '"');
  text = text.replace(/&#039;/g, "'");
  text = text.replace(/&nbsp;/g, ' ');
  text = text.replace(/&#8211;/g, '-');
  text = text.replace(/&#8212;/g, '-');
  text = text.replace(/&#8216;/g, "'");
  text = text.replace(/&#8217;/g, "'");
  text = text.replace(/&#8220;/g, '"');
  text = text.replace(/&#8221;/g, '"');
  return text.trim();
}

/**
 * Truncate text to a maximum length, appending ellipsis if truncated.
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength).trimEnd() + '...';
}

/**
 * Format a view count to a compact string (e.g., 1.2K, 3.5M).
 */
export function formatViewCount(count: number): string {
  if (count >= 1_000_000) {
    const value = count / 1_000_000;
    return value % 1 === 0 ? `${value}M` : `${value.toFixed(1)}M`;
  }
  if (count >= 1_000) {
    const value = count / 1_000;
    return value % 1 === 0 ? `${value}K` : `${value.toFixed(1)}K`;
  }
  return count.toString();
}

/**
 * Get a color for a category slug from the predefined color map.
 */
export function getCategoryColor(slug: string): string {
  return CATEGORY_COLOR_MAP[slug] || '#ff2d55';
}

/**
 * Get a color representing a game score.
 * Green for >= 7, Yellow for >= 5, Red for < 5.
 */
export function getScoreColor(score: number): string {
  if (score >= 7) return '#00c853';
  if (score >= 5) return '#ffab00';
  return '#ff1744';
}

/**
 * Format a date string as a relative time ago string.
 * Supports Bengali and English output.
 */
export function timeAgo(dateString: string, language: 'bn' | 'en'): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return dateString;
  }

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (language === 'bn') {
    if (diffSeconds < 60) return 'এইমাত্র';
    if (diffMinutes < 60) return `${bengaliDigits(diffMinutes)} মিনিট আগে`;
    if (diffHours < 24) return `${bengaliDigits(diffHours)} ঘণ্টা আগে`;
    if (diffDays < 7) return `${bengaliDigits(diffDays)} দিন আগে`;
    if (diffWeeks < 5) return `${bengaliDigits(diffWeeks)} সপ্তাহ আগে`;
    if (diffMonths < 12) return `${bengaliDigits(diffMonths)} মাস আগে`;
    return `${bengaliDigits(diffYears)} বছর আগে`;
  }

  if (diffSeconds < 60) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffWeeks < 5) return `${diffWeeks} week${diffWeeks > 1 ? 's' : ''} ago`;
  if (diffMonths < 12) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
  return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
}
