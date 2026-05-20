export interface ISubscriber {
  _id: string;
  name: string;
  email: string;
  activeDate: string;
  expireDate: string;
  status: "Active" | "Expire";
  avatar?: string;
}
