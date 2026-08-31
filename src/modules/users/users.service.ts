import { User } from '../../models/User.model';

export class UsersService {
  public async getUserById(userId: string) {
    return await User.findById(userId).select('-password');
  }

  public async updateUserProfile(userId: string, updateData: any) {
    return await User.findByIdAndUpdate(userId, updateData, { new: true }).select('-password');
  }
}

export const usersService = new UsersService();
