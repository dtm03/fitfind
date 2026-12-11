import { createContext, useContext, type Dispatch } from 'react';
import { uid } from '../lib/format';
import type { Category, CategoryGroup, MeasurementKey, Need, Profile } from '../types';

interface State {
  profile: Profile;
  needs: Need[];
  wishlist: string[];
}

type Action =
  | { type: 'profile/preferredSize'; group: CategoryGroup; size: string }
  | { type: 'profile/measurement'; category: Category; key: MeasurementKey; value: number | undefined }
  | { type: 'profile/clearCategory'; category: Category }
  | { type: 'profile/tolerance'; value: number }
  | { type: 'needs/add'; need: Pick<Need, 'category' | 'note' | 'maxPrice'> }
  | { type: 'needs/toggleDone'; id: string }
  | { type: 'needs/remove'; id: string }
  | { type: 'wishlist/toggle'; productId: string }
  | { type: 'reset' };

const STORAGE_KEY = 'fitfind:v1';

const initialState: State = {
  profile: {
    preferredSizes: { top: 'M', bottom: '32' },
    fit: {
      tshirt: { chest: 54, shoulder: 47, length: 72, sleeve: 21 },
      shirt: { chest: 54, shoulder: 47, length: 72, sleeve: 21 },
      jeans: { waist: 41.5, inseam: 81, rise: 28, thigh: 32 },
    },
    tolerance: 2,
  },
  needs: [
    { id: 'n1', category: 'tshirt', note: 'white tee, boxy fit', done: false },
    { id: 'n2', category: 'jeans', note: 'dark straight jeans', maxPrice: 120, done: false },
    { id: 'n3', category: 'jacket', note: 'light transitional jacket', done: false },
  ],
  wishlist: [],
};

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'profile/preferredSize':
      return {
        ...state,
        profile: { ...state.profile, preferredSizes: { ...state.profile.preferredSizes, [action.group]: action.size } },
      };
    case 'profile/measurement': {
      const current = { ...state.profile.fit[action.category] };
      if (action.value == null || Number.isNaN(action.value)) delete current[action.key];
      else current[action.key] = action.value;
      return { ...state, profile: { ...state.profile, fit: { ...state.profile.fit, [action.category]: current } } };
    }
    case 'profile/clearCategory': {
      const fit = { ...state.profile.fit };
      delete fit[action.category];
      return { ...state, profile: { ...state.profile, fit } };
    }
    case 'profile/tolerance':
      return { ...state, profile: { ...state.profile, tolerance: action.value } };
    case 'needs/add':
      return {
        ...state,
        needs: [...state.needs, { ...action.need, id: uid(), done: false }],
      };
    case 'needs/toggleDone':
      return { ...state, needs: state.needs.map((n) => (n.id === action.id ? { ...n, done: !n.done } : n)) };
    case 'needs/remove':
      return { ...state, needs: state.needs.filter((n) => n.id !== action.id) };
    case 'wishlist/toggle':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.productId)
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      };
    case 'reset':
      return initialState;
  }
}

export function load(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as Partial<State>;
    return { ...initialState, ...parsed, profile: { ...initialState.profile, ...parsed.profile } };
  } catch {
    return initialState;
  }
}

export function save(state: State) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Could not save to localStorage', error);
  }
}

export const StoreContext = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
