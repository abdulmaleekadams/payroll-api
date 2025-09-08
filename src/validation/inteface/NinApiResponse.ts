export interface NinApiResponseDef {
  id: number;
  applicant: {
    firstname: string;
    lastname: string;
  };
  summary: {
    nin_check: {
      status: string;
      fieldMatches: {
        firstname: boolean;
        lastname: boolean;
        gender: boolean;
        emailAddress: boolean;
        phoneNumber: boolean;
        dob: boolean;
      };
    };
  };
  status: {
    state: string;
    status: string;
  };
  nin: {
    nin: string;
    firstname: string;
    lastname: string;
    middlename: string;
    phone: string;
    gender: string;
    birthdate: string;
    photo: string;
    residence: {
      address1: string;
      lga: string;
      state: string;
    };
  };
}
