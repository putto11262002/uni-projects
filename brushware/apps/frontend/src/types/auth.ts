export interface IAuth {
    _id: string;
    resourceId: String;
    resourceType: string;
    isLoggedOut?: boolean;
    credentials: {
      key: string;
      secret: string;
      name: string;
    }[];
    role: string;
    createdAt: Date;
    updatedAt: Date;
  }
  