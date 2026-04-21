import { ENDPOINTS } from '@/api/endpoints';
import type { SettingCreate, SettingResponse, SettingUpdate } from '@/models/Setting';
import { BaseService } from '@/services/BaseService';

export class SettingsService extends BaseService<SettingResponse, SettingCreate, SettingUpdate> {
  protected readonly endpoint = ENDPOINTS.SETTINGS;
}

export const settingsService = new SettingsService();
