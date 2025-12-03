import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

// Inherit all fields from CreateUserDto and make them optional
export class UpdateUserDto extends PartialType(CreateUserDto) {}
