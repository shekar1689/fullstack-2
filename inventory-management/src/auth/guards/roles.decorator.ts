import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../users/schemas/user.schema';

// Define the key for role metadata
export const ROLES_KEY = 'roles';

// Create a decorator to set allowed roles on endpoints
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
