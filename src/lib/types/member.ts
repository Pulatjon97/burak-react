import { MemberStatus, MemberType } from "../enums/member.enum"; // Brings a module or named value into this file so the code can use it.

export interface Member { // Defines member, a named data shape or group of allowed values.
  _id: string; // Declares  id with type string.
  memberType: MemberType; // Sets member type to MemberType.
  memberStatus: MemberStatus; // Sets member status to MemberStatus.
  memberNick: string; // Declares member nick with type string.
  memberPhone: string; // Declares member phone with type string.
  memberPassword: string; // Declares member password with type string.
  memberAddress?: string; // Continues the current program step.
  memberDesc?: string; // Continues the current program step.
  memberImage?: string; // Continues the current program step.
  memberPoints: number; // Declares member points with type number.
  createdAt: Date; // Declares created at with type Date.
  updatedAt: Date; // Declares updated at with type Date.
} // Closes the current function, condition, or object.

export interface MemberInput { // Defines member input, a named data shape or group of allowed values.
  memberType?: MemberType; // Continues the current program step.
  memberStatus?: MemberStatus; // Continues the current program step.
  memberNick: string; // Declares member nick with type string.
  memberPhone: string; // Declares member phone with type string.
  memberPassword: string; // Declares member password with type string.
  memberAddress?: string; // Continues the current program step.
  memberDesc?: string; // Continues the current program step.
  memberImage?: string; // Continues the current program step.
  memberPoints?: number; // Continues the current program step.
} // Closes the current function, condition, or object.

export interface LoginInput { // Defines login input, a named data shape or group of allowed values.
  memberNick: string; // Declares member nick with type string.
  memberPassword: string; // Declares member password with type string.
} // Closes the current function, condition, or object.

export interface MemberUpdateInput { // Defines member update input, a named data shape or group of allowed values.
  memberNick?: string; // Continues the current program step.
  memberPhone?: string; // Continues the current program step.
  memberPassword?: string; // Continues the current program step.
  memberAddress?: string; // Continues the current program step.
  memberDesc?: string; // Continues the current program step.
  memberImage?: string; // Continues the current program step.
} // Closes the current function, condition, or object.
