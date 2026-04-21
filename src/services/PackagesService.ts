import { ENDPOINTS } from '@/api/endpoints';
import type { PackageCreate, PackageResponse, PackageUpdate } from '@/models/Package';
import { BaseService } from '@/services/BaseService';

export class PackagesService extends BaseService<PackageResponse, PackageCreate, PackageUpdate> {
  protected readonly endpoint = ENDPOINTS.PACKAGES;
}

export const packagesService = new PackagesService();
