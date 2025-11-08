
export interface TranscriptEntry {
  speaker: string;
  text: string;
  timestamp: string;
}

export interface SentimentDataPoint {
  timestamp: string;
  engagement: number;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
}

export interface CoachingCardData {
  strengths: string[];
  opportunities: string[];
}

export interface AnalysisResult {
  transcript: TranscriptEntry[];
  sentimentData: SentimentDataPoint[];
  coachingCard: CoachingCardData;
}
