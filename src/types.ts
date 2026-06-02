export interface VideoMetadata {
  title: string;
  creator: string;
  subscribers: string;
  views: string;
  engagement: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  statusText: string;
  thumbnailUrl?: string;
  avatarUrl?: string;
}

export interface RetentionPoint {
  second: number;
  youtube: number;
  reel: number;
}

export interface HookEffectivenessPoint {
  second: number;
  youtube: number;
  reel: number;
  label?: string;
}

export interface Citation {
  id: string;
  platform: 'youtube' | 'reel';
  timestamp: string;
  text: string;
}

export interface ComparisonData {
  youtubeUrl: string;
  reelUrl: string;
  ytMeta: VideoMetadata;
  reelMeta: VideoMetadata;
  retention: RetentionPoint[];
  hooks: HookEffectivenessPoint[];
  citations: Citation[];
  analysisSummary: string;
  systemHealth: {
    postgresql: 'healthy' | 'unhealthy';
    qdrant: 'active' | 'inactive';
    redis: 'online' | 'offline';
  };
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}
