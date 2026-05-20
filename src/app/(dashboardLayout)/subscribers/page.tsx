import SubscribersTable from "@/components/page/subscribers/SubscribersTable";
import { ISubscriber } from "@/types/subscriber";

const mockSubscribers: ISubscriber[] = [
  {
    _id: "1",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "2",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "3",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "4",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "5",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "6",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "7",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "8",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "9",
    name: "Md Shakir Ahmed",
    email: "Shakir.Uxui@Gmail.Com",
    activeDate: "01.02.2026",
    expireDate: "02.02.2026",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=shakir",
  },
  {
    _id: "10",
    name: "Rahad Ullah",
    email: "rahad.dev@gmail.com",
    activeDate: "10.01.2026",
    expireDate: "10.02.2026",
    status: "Expire",
    avatar: "https://i.pravatar.cc/150?u=rahad",
  },
  {
    _id: "11",
    name: "Fahim Uddin",
    email: "fahim.admin@gmail.com",
    activeDate: "15.01.2026",
    expireDate: "15.02.2026",
    status: "Expire",
    avatar: "https://i.pravatar.cc/150?u=fahim",
  },
];

const SubscribersPage = () => {
  return (
    <>
      <SubscribersTable initialSubscribers={mockSubscribers} />
    </>
  );
};

export default SubscribersPage;
