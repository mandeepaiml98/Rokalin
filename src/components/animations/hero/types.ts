// ============================================================================
// Shared types for the Rokalin Hero Visualization
// ============================================================================

/** The four clinical signal modalities the visualization narrates. */
export type SignalId = 'movement' | 'speech' | 'mri' | 'emg';

/** The brain region a given signal illuminates once it "arrives". */
export type RegionId = 'motor' | 'language' | 'cortex' | 'brainstem';

export interface SignalSource {
  id: SignalId;
  label: string;
  /** Position of the source dot in the shared 480x480 viewBox. */
  x: number;
  y: number;
  /** SVG path (cubic bezier) the signal travels from source to brain. */
  pathD: string;
  /** Region this signal lights up on arrival. */
  region: RegionId;
  /** Point (in viewBox units) where the signal enters brain tissue. */
  entry: { x: number; y: number };
}

export interface RegionDefinition {
  id: RegionId;
  /** Ellipse center + radii describing the soft illumination area. */
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

/** One entry in the outcome pill row beneath the visualization. */
export interface OutcomePill {
  id: string;
  label: string;
}
