export interface CorridorOption {
  id: string;
  name: string;
  shortLabel: string;
  stageLabel: string;
  focusArea: string;
  primaryUsers: string;
  challengeAddressed: string;
  proposedApproach: string;
  pickupConcept: string;
}

export const TARGET_CORRIDORS: CorridorOption[] = [
  {
    id: 'accra-central',
    name: 'Accra Central Peak Corridor',
    shortLabel: 'Accra Central',
    stageLabel: 'Proposed Concept Route · Not Yet Operational',
    focusArea: 'Central Business District & Institutional Hubs',
    primaryUsers: 'Working professionals & tertiary students',
    challengeAddressed:
      'During morning and evening rush hours, commuters heading toward or out of central Accra often face long unorganised queues and limited vehicle availability.',
    proposedApproach:
      'Pre-reserved peak-hour seating designed to give office workers and students predictable morning inbound and evening outbound departures.',
    pickupConcept: 'Designated central boarding bays (concept design)',
  },
  {
    id: 'makola-market',
    name: 'Makola Market Commuter Corridor',
    shortLabel: 'Makola Market',
    stageLabel: 'Proposed Concept Route · Not Yet Operational',
    focusArea: 'Makola Commercial District & Surrounding Arterials',
    primaryUsers: 'Market traders, wholesale buyers & city commuters',
    challengeAddressed:
      'Commercial congestion around Makola frequently leads drivers to shorten or avoid full-corridor trips during peak trading hours.',
    proposedApproach:
      'Dedicated peak-hour vehicle allocation aimed at maintaining full-route reliability for traders and daily passengers carrying everyday market parcels.',
    pickupConcept: 'Organised perimeter pickup zones near Makola (concept design)',
  },
  {
    id: 'accra-makola-link',
    name: 'Accra – Makola Cross-City Link',
    shortLabel: 'Accra – Makola Link',
    stageLabel: 'Proposed Concept Route · Not Yet Operational',
    focusArea: 'High-Demand Rush-Hour Connector',
    primaryUsers: 'Students, professionals & traders travelling across hubs',
    challengeAddressed:
      'Split-route trotro practices force passengers to transfer mid-journey and pay unpredictable multi-leg costs when traffic builds.',
    proposedApproach:
      'Direct peak-hour point-to-point coordination so reserved passengers complete their trip without mid-route scrambling.',
    pickupConcept: 'Matched morning & evening peak boarding windows (concept design)',
  },
];

export const TRAVEL_WINDOWS = [
  {
    id: 'morning-early',
    label: 'Morning Peak · Early Window',
    description: 'Concept window for early commuters and market openings',
  },
  {
    id: 'morning-main',
    label: 'Morning Peak · Main Rush',
    description: 'Concept window for lectures and office start hours',
  },
  {
    id: 'evening-early',
    label: 'Evening Peak · Early Return',
    description: 'Concept window for closing market stalls and afternoon departures',
  },
  {
    id: 'evening-late',
    label: 'Evening Peak · Main Return',
    description: 'Concept window for peak post-work homebound travel',
  },
] as const;

export const COMMUTER_PROFILES = [
  {
    id: 'student',
    label: 'Student',
    summary: 'Reliable morning departures to make lectures on time without roadside delays.',
  },
  {
    id: 'professional',
    label: 'Working Professional',
    summary: 'Predictable seat availability during rush hours so workdays start and end calmly.',
  },
  {
    id: 'trader',
    label: 'Market Trader',
    summary: 'Organised peak-hour boarding on routes drivers frequently avoid around commercial hubs.',
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01.',
    title: 'Select Your Route & Peak Window',
    description:
      'Choose a proposed GoSwift peak-hour corridor—such as Accra Central or Makola Market—and pick your preferred morning or evening rush window.',
  },
  {
    stepNumber: '02.',
    title: 'Reserve Your Seat Ahead of Time',
    description:
      'Submit a quick seat reservation before heading to the roadside so your spot is accounted for before congestion peaks.',
  },
  {
    stepNumber: '03.',
    title: 'Board Calmly at an Organised Point',
    description:
      'Arrive at a designated GoSwift pickup bay and step straight onto your assigned vehicle—no chasing moving trotros or crowding queues.',
  },
] as const;
