import { Edit, Clock, Truck, DollarSign, LucideIcon } from 'lucide-react';

interface UseCaseProps {
  title: string;
  image: string;
  imgColor?: string;
  buttonColor?: string;
  buttonHoverColor?: string;
  description: string;
}

export const useCaseList: UseCaseProps[] = [
  {
    title: "Gift Shopping",
    image: "/green-orange-gift.png",
    imgColor: "liftly-green-500",
    buttonColor: "liftly-green-600",
    buttonHoverColor: "liftly-green-700",
    description:
      "Easily manage your holiday gift purchases without the stress of high-interest rates.",
  },
  {
    title: "Holiday Gatherings",
    image: "/holiday-gatherings.png",
    imgColor: "liftly-orange-500",
    buttonColor: "liftly-orange-600",
    buttonHoverColor: "liftly-orange-700",
    description:
      "Host memorable holiday events for family and friends with financial ease.",
  },
  {
    title: "Event Planning",
    image: "/event-planning.png",
    imgColor: "liftly-red-500",
    buttonColor: "liftly-red-600",
    buttonHoverColor: "liftly-red-700",
    description:
      "Plan and execute festive events without worrying about interest costs.",
  },
  {
    title: "Family Celebrations",
    image: "/family-celebrations.png",
    imgColor: "liftly-orange-500",
    buttonColor: "liftly-orange-600",
    buttonHoverColor: "liftly-orange-700",
    description:
      "Celebrate special family moments with support from our zero-interest loans.",
  },
];


export interface Step {
  icon: LucideIcon | string;
  title: string;
  description: string;
  note?: string;
  alignment: string;
}

export const howItWorksSteps: Step[] = [
  {
    icon: Edit,
    title: "Apply",
    description: "Fill out a short form to tell us what you need support with.",
    alignment: "col-start-1 md:col-start-2",
  },
  {
    icon: Clock,
    title: "Application Review",
    description: "Our team reviews your request. If approved, you'll receive a confirmation email with next steps.",
    alignment: "col-start-1 md:col-start-3",
  },
  {
    icon: "/truck.png", 
    title: "Check Processing & Mailing",
    description: "Our team Approved checks are issued and mailed directly to your provided address.",
    note: "A $45 processing and delivery fee applies upon check shipment.",
    alignment: "col-start-1 md:col-start-2",
  },
  {
    icon: "/use-money.png",
    title: "Use the Money",
    description: "Cash the check and apply it toward your goals",
    alignment: "col-start-1 md:col-start-3",
  },
];