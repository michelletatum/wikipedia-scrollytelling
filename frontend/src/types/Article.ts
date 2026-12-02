export interface Article {
  article_id: number;
  title: string;
  article_url: string;
  article_age_days: number;


  bertopic_id: number;
  bertopic_label: string;

  umap_x: number;
  umap_y: number;

  overall_score: number;

  age_adjusted_popularity: number;

  total_views_2015_2025: number;

  flesch_score: number;
  smog_score: number;
  lexical_diversity: number;

  num_persons: number;
  num_organizations: number;
  num_locations: number;
  num_events: number;
}