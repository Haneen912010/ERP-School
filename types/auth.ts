export type UserRole = 'admin' | 'staff' | 'teacher' | 'student' | 'parent';

export interface RoleOption {
  id: UserRole;
  title: string;
  description: string;
  redirectPath: string;
}
