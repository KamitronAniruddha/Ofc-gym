import { GymBusinessConfig } from '../types';
import { DEFAULT_GYM_CONFIG } from '../config/gymConfig';

const STORAGE_KEY = 'ofc_gym_custom_config_v1';

export function getStoredGymConfig(): GymBusinessConfig {
  try {
    const item = localStorage.getItem(STORAGE_KEY);
    if (!item) return DEFAULT_GYM_CONFIG;
    const parsed = JSON.parse(item);
    return {
      ...DEFAULT_GYM_CONFIG,
      ...parsed,
      announcement: {
        ...DEFAULT_GYM_CONFIG.announcement,
        ...(parsed.announcement || {}),
      },
      operatingHours: {
        ...DEFAULT_GYM_CONFIG.operatingHours,
        ...(parsed.operatingHours || {}),
      },
    };
  } catch (err) {
    console.error('Failed to parse gym config from localStorage:', err);
    return DEFAULT_GYM_CONFIG;
  }
}

export function saveGymConfig(config: GymBusinessConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Failed to save gym config to localStorage:', err);
  }
}

export function resetGymConfigToDefaults(): GymBusinessConfig {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear gym config from localStorage:', err);
  }
  return DEFAULT_GYM_CONFIG;
}
