export const CATEGORY_COLORS: Record<string, string> = {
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

export const getCategoryColor = (slug: string): string => {
  return CATEGORY_COLORS[slug] || '#ff2d55';
};
