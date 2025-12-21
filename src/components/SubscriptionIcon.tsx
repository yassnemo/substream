import { useState } from 'react';
import { getCategoryColor } from '@/lib/subscriptionLogos';

interface SubscriptionIconProps {
  name: string;
  category?: string | null;
  color?: string | null;
  websiteUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

const imgSizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

// Get favicon URL from a website URL using Google's favicon service
const getFaviconUrl = (websiteUrl: string, size: number = 64): string => {
  try {
    const url = new URL(websiteUrl.startsWith('http') ? websiteUrl : `https://${websiteUrl}`);
    return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=${size}`;
  } catch {
    return '';
  }
};

const SubscriptionIcon = ({ 
  name, 
  category, 
  color, 
  websiteUrl,
  size = 'md',
  className = '' 
}: SubscriptionIconProps) => {
  const [imgError, setImgError] = useState(false);
  const categoryColor = category ? getCategoryColor(category) : '#6B7280';
  const displayColor = color || categoryColor;
  
  const faviconUrl = websiteUrl ? getFaviconUrl(websiteUrl) : '';
  const hasFavicon = faviconUrl && !imgError;

  if (hasFavicon) {
    return (
      <div 
        className={`${sizeClasses[size]} rounded-xl flex items-center justify-center shrink-0 overflow-hidden bg-muted/50 ${className}`}
      >
        <img 
          src={faviconUrl} 
          alt={`${name} logo`}
          className={imgSizeClasses[size]}
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  // Fallback to letter with category color
  return (
    <div
      className={`${sizeClasses[size]} rounded-xl flex items-center justify-center font-bold shrink-0 text-sm ${className}`}
      style={{ 
        backgroundColor: `${displayColor}15`,
        color: displayColor,
      }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

export default SubscriptionIcon;
