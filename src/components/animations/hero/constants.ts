// ============================================================================
// Clinical Modalities & Decision Support Data Mappings
// Cautious, clinician-appropriate language consistent with premium medical platforms.
// ============================================================================

export interface ModalityDefinition {
  id: 'speech' | 'kinematics' | 'emg' | 'mri';
  label: string;
  metric: string;
  status: string;
  isElevated: boolean;
  color: string; // Brand teal/cyan color
  badge: string; // Cautious clinical findings badge text
  evidenceText: string; // Cautious explainable AI text evidence
  riskScore: number; // 0 to 100 positioning on the clinical risk scale
}

export const MODALITIES: ModalityDefinition[] = [
  {
    id: 'speech',
    label: 'Acoustic Speech Analysis',
    metric: 'Phonetic variance: Mild deviation',
    status: 'Monitoring recommended',
    isElevated: true,
    color: '#18C3A4', // Rokalin brand teal
    badge: 'Potential vocal indicators observed',
    evidenceText: 'Observations indicate potential phonetic variance. Further clinical assessment recommended to evaluate bulbar function.',
    riskScore: 68,
  },
  {
    id: 'kinematics',
    label: 'Gait Kinematics (Wearable)',
    metric: 'Stride asymmetry: Elevated',
    status: 'Further assessment recommended',
    isElevated: true,
    color: '#18C3A4', // Rokalin brand teal
    badge: 'Potential motor imbalance observed',
    evidenceText: 'Bilateral coordination asymmetry observed. Evidence supports additional clinical evaluation of gait dynamics.',
    riskScore: 60,
  },
  {
    id: 'emg',
    label: 'Neuromuscular Pathway (EMG)',
    metric: 'Conduction latency: Stable',
    status: 'Within expected range',
    isElevated: false,
    color: '#18C3A4', // Rokalin brand teal
    badge: 'Clinically relevant observations',
    evidenceText: 'Neuromuscular conduction parameters are within expected clinical baseline ranges.',
    riskScore: 12,
  },
  {
    id: 'mri',
    label: 'Structural Brain Volume (MRI)',
    metric: 'Subcortical volume index: Stable',
    status: 'Within expected range',
    isElevated: false,
    color: '#18C3A4', // Rokalin brand teal
    badge: 'Clinically relevant observations',
    evidenceText: 'Volumetric neuroimaging indicators display stable subcortical mapping.',
    riskScore: 18,
  },
];

export const MODALITY_SEQUENCE: ModalityDefinition['id'][] = ['speech', 'kinematics', 'emg', 'mri'];
export const STEP_DURATION_MS = 4500; // Slow, readable loop for clinical evaluation
