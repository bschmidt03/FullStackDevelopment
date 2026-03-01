export interface Trip {
  _id?: string;
  code: string;
  name: string;
  length: string;
  start: string;
  resort: string;
  perPerson: string;
  image: string;
  description: string;
}

export class User {
email: string;
name: string;
constructor()
{
this.email = '';
this.name = '';
}
}

export class AuthResponse {
token: string;
constructor()
{
this.token = '';
}
}
