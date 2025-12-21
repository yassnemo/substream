// Category colors - distinct, vibrant colors for each category
export const CATEGORY_COLORS: Record<string, string> = {
  'entertainment': '#E50914',
  'music': '#1DB954',
  'productivity': '#0066FF',
  'design': '#F24E1E',
  'development': '#6E5494',
  'ai tools': '#10A37F',
  'storage': '#3693F3',
  'gaming': '#107C10',
  'vpn': '#4687FF',
  'security': '#175DDC',
  'communication': '#6264A7',
  'news': '#000000',
  'reading': '#FF6719',
  'fitness': '#FC4C02',
  'health': '#4A90D9',
  'social': '#0A66C2',
  'finance': '#00D632',
  'education': '#FF9500',
  'cloud': '#0078D4',
  'other': '#6B7280',
};

export const getCategoryColor = (category: string): string => {
  const normalizedCategory = category.toLowerCase().trim();
  return CATEGORY_COLORS[normalizedCategory] || CATEGORY_COLORS['other'];
};
