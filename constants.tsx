
import { Crystal, HealingMethod } from './types';

export const CRYSTALS: Crystal[] = [
  {
    id: '1',
    name: 'Amethyst',
    color: 'Purple',
    element: 'Air',
    chakra: 'Third Eye',
    description: 'A powerful and protective stone with a high spiritual vibration.',
    properties: ['Calms the mind', 'Enhances intuition', 'Aids sleep', 'Relieves stress'],
    image: 'https://images.unsplash.com/photo-1567606401053-904000305886?q=80&w=400&h=400&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Rose Quartz',
    color: 'Pink',
    element: 'Water',
    chakra: 'Heart',
    description: 'The stone of universal love. It restores trust and harmony in relationships.',
    properties: ['Self-love', 'Emotional healing', 'Compassion', 'Deep inner healing'],
    image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?q=80&w=400&h=400&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Citrine',
    color: 'Yellow',
    element: 'Fire',
    chakra: 'Solar Plexus',
    description: 'A stone of abundance, manifestation, and personal power.',
    properties: ['Success', 'Positivity', 'Creativity', 'Energy booster'],
    image: 'https://images.unsplash.com/photo-1628108502360-14197c36a282?q=80&w=400&h=400&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Lapis Lazuli',
    color: 'Deep Blue',
    element: 'Wind',
    chakra: 'Throat',
    description: 'The stone of truth and friendship. It encourages self-awareness.',
    properties: ['Communication', 'Inner truth', 'Wisdom', 'Intellectual ability'],
    image: 'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?q=80&w=400&h=400&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Black Tourmaline',
    color: 'Black',
    element: 'Earth',
    chakra: 'Root',
    description: 'The ultimate protection stone. Repels negative energy and grounds the user.',
    properties: ['Protection', 'Grounding', 'Stress relief', 'EMF shielding'],
    image: 'https://images.unsplash.com/photo-1614064548237-096f735f344f?q=80&w=400&h=400&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Carnelian',
    color: 'Orange',
    element: 'Fire',
    chakra: 'Sacral',
    description: 'Restores vitality and motivation, and stimulates creativity.',
    properties: ['Courage', 'Energy', 'Creativity', 'Social confidence'],
    image: 'https://images.unsplash.com/photo-1605374828135-01e49b80b27e?q=80&w=400&h=400&auto=format&fit=crop'
  },
  {
    id: '7',
    name: 'Clear Quartz',
    color: 'White',
    element: 'All',
    chakra: 'Crown',
    description: 'The Master Healer. Amplifies energy and the effects of other crystals.',
    properties: ['Amplification', 'Clarity', 'Focus', 'Healing'],
    image: 'https://images.unsplash.com/photo-1596434449084-3c66280436ce?q=80&w=400&h=400&auto=format&fit=crop'
  }
];

export const METHODS: HealingMethod[] = [
  {
    id: 'm1',
    title: 'Jewelry & Wearing',
    description: 'Continuous benefits by keeping the stone within your auric field.',
    howTo: [
      'Pendants: Heart & Throat chakras.',
      'Rings: Different fingers correspond to different energies (e.g., Thumb for Willpower).',
      'Bracelets: Left (Receptive), Right (Projective).'
    ]
  },
  {
    id: 'm2',
    title: 'Crystal Grids',
    description: 'Placing multiple stones in geometric patterns to manifest intentions.',
    howTo: [
      'Select a center stone to focus the intention.',
      'Use supporting stones to create a geometric flow.',
      'Activate with a clear quartz wand.'
    ]
  }
];
