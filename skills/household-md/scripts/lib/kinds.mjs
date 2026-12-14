// The section kinds of a binder. Each kind has a page title, a tab label and the columns
// of its table. The first column is required on every row. Two kinds are special:
// "wifi" is a guest card, and "sitter" is free text.

export const KINDS = {
  contacts: {
    label: 'Emergency contacts',
    tab: 'Contacts',
    cols: [['name', 'Who'], ['role', 'Role'], ['phone', 'Phone'], ['notes', 'Notes']],
  },
  services: {
    label: 'Who to call',
    tab: 'Who to call',
    cols: [['name', 'Name'], ['role', 'Trade'], ['phone', 'Phone'], ['notes', 'Notes']],
  },
  utilities: {
    label: 'Utilities and meters',
    tab: 'Utilities',
    cols: [['name', 'Utility'], ['provider', 'Provider'], ['location', 'Where to find it'], ['notes', 'Notes']],
  },
  appliances: {
    label: 'Appliances',
    tab: 'Appliances',
    cols: [['name', 'Appliance'], ['model', 'Model'], ['warranty', 'Warranty until'], ['notes', 'Notes']],
  },
  rota: {
    label: 'Cleaning rota',
    tab: 'Rota',
    cols: [['task', 'Task'], ['who', 'Who'], ['when', 'When'], ['notes', 'Notes']],
  },
  bins: {
    label: 'Bin days',
    tab: 'Bins',
    cols: [['name', 'Bin'], ['day', 'Day'], ['notes', 'Notes']],
  },
  wifi: { label: 'Guest Wi-Fi', tab: 'Wi-Fi', cols: null },
  sitter: { label: 'House-sitter notes', tab: 'House-sitter', cols: null },
  pets: {
    label: 'Pet care',
    tab: 'Pets',
    cols: [['name', 'Pet'], ['feeding', 'Feeding'], ['notes', 'Notes']],
  },
  medicine: {
    label: 'Medicine schedule',
    tab: 'Medicine',
    cols: [['who', 'Who'], ['medicine', 'Medicine'], ['schedule', 'When'], ['notes', 'Notes']],
  },
  dates: {
    label: 'Important dates',
    tab: 'Dates',
    cols: [['label', 'What'], ['date', 'When'], ['notes', 'Notes']],
  },
};
export const KIND_IDS = Object.keys(KINDS);
